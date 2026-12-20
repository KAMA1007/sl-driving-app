import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { describe, expect, it } from 'vitest';
import { CSP, securityHeaders } from '../../config/securityHeaders';
import { swPlugin } from '../../config/swPlugin';

const root = process.cwd();
const read = (p: string) => fs.readFileSync(path.join(root, p), 'utf8');

function walk(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    return e.isDirectory() ? walk(full) : [full];
  });
}
const appSources = walk(path.join(root, 'src')).filter((f) => /\.(ts|tsx)$/.test(f) && !f.includes(`${path.sep}tests${path.sep}`));

describe('security headers', () => {
  const toml = read('netlify.toml');

  it('netlify.toml uses exactly the CSP and headers defined in config/securityHeaders.ts', () => {
    expect(toml).toContain(`Content-Security-Policy = "${CSP}"`);
    for (const [key, value] of Object.entries(securityHeaders)) {
      expect(toml, key).toContain(`${key} = "${value}"`);
    }
  });

  it('CSP is strict', () => {
    expect(CSP).not.toMatch(/unsafe-inline|unsafe-eval|\*|http:/);
    for (const d of ["object-src 'none'", "frame-ancestors 'none'", "base-uri 'self'", "script-src 'self'"]) {
      expect(CSP).toContain(d);
    }
  });

  it('forces HTTPS and prevents sniffing / framing', () => {
    expect(securityHeaders['Strict-Transport-Security']).toMatch(/max-age=\d{7,}/);
    expect(securityHeaders['X-Content-Type-Options']).toBe('nosniff');
    expect(securityHeaders['X-Frame-Options']).toBe('DENY');
  });

  it('service worker and html are never cached stale', () => {
    expect(toml).toMatch(/for = "\/sw\.js"[\s\S]*?no-cache/);
    expect(toml).toMatch(/for = "\/index\.html"[\s\S]*?no-cache/);
  });
});

describe('source hygiene (strict CSP and XSS)', () => {
  it.each(appSources.map((f) => [path.relative(root, f), f] as const))('%s has no dangerous patterns', (_n, file) => {
    const code = fs.readFileSync(file, 'utf8');
    expect(code).not.toMatch(/dangerouslySetInnerHTML|innerHTML|outerHTML|document\.write|\beval\(|new Function\(/);
    expect(code).not.toMatch(/style=\{/); // inline styles would violate style-src 'self'
    expect(code).not.toMatch(/https?:\/\/(?!www\.w3\.org\/2000\/svg)/); // no external URLs
  });

  it('index.html has no inline scripts, styles or external resources', () => {
    const html = read('index.html');
    for (const tag of html.match(/<script\b[^>]*>/g) ?? []) expect(tag).toMatch(/\bsrc=/);
    expect(html).not.toMatch(/<script\b[^>]*>\s*[^<\s]/); // no inline script bodies
    expect(html).not.toMatch(/<style|\sstyle=|\son[a-z]+=/i);
    expect(html).not.toMatch(/(src|href)="https?:/);
  });

  it('contains no committed secrets', () => {
    const patterns = [/AKIA[0-9A-Z]{16}/, /-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----/, /ghp_[A-Za-z0-9]{36}/, /xox[baprs]-[A-Za-z0-9-]{10,}/, /AIza[0-9A-Za-z_-]{35}/];
    const files = [...walk(path.join(root, 'src')), ...walk(path.join(root, 'config')), ...walk(path.join(root, 'public')), path.join(root, 'index.html'), path.join(root, 'netlify.toml')];
    for (const f of files.filter((x) => !/\.(png|woff2?)$/.test(x))) {
      const text = fs.readFileSync(f, 'utf8');
      for (const p of patterns) expect(text, f).not.toMatch(p);
    }
  });

  it('.gitignore protects keystores, env files and build output', () => {
    const ignore = read('.gitignore');
    for (const entry of ['node_modules', 'dist', '.env', '*.jks', '*.keystore']) expect(ignore).toContain(entry);
  });
});

describe('PWA assets', () => {
  it('manifest is valid and every icon exists', () => {
    const m = JSON.parse(read('public/manifest.webmanifest'));
    expect(m.display).toBe('standalone');
    expect(m.start_url).toBe('/');
    const sizes = m.icons.map((i: { sizes: string }) => i.sizes);
    expect(sizes).toEqual(expect.arrayContaining(['192x192', '512x512']));
    expect(m.icons.some((i: { purpose?: string }) => i.purpose === 'maskable')).toBe(true);
    for (const icon of m.icons) expect(fs.existsSync(path.join(root, 'public', icon.src)), icon.src).toBe(true);
  });

  it('theme-init.js and the service worker template are valid JavaScript', () => {
    expect(() => new vm.Script(read('public/theme-init.js'))).not.toThrow();
    const sw = read('config/sw.template.js').replace('__VERSION__', 'x').replace('__PRECACHE__', '[]');
    expect(() => new vm.Script(sw)).not.toThrow();
  });

  it('service worker plugin precaches build output with a content hash', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sw-'));
    fs.mkdirSync(path.join(dir, 'dist/assets'), { recursive: true });
    fs.mkdirSync(path.join(dir, 'config'));
    fs.copyFileSync(path.join(root, 'config/sw.template.js'), path.join(dir, 'config/sw.template.js'));
    const write = (f: string, c: string) => fs.writeFileSync(path.join(dir, 'dist', f), c);
    write('index.html', '<html></html>');
    write('assets/app-1.js', 'console.log(1)');
    write('assets/font.woff2', 'a');
    write('assets/font.woff', 'a');
    write('assets/app-1.js.map', '{}');

    const plugin = swPlugin() as unknown as { configResolved: (c: unknown) => void; closeBundle: () => void };
    plugin.configResolved({ root: dir, build: { outDir: 'dist' } });
    plugin.closeBundle();
    const sw1 = fs.readFileSync(path.join(dir, 'dist/sw.js'), 'utf8');
    expect(sw1).toContain('"/index.html"');
    expect(sw1).toContain('"/assets/app-1.js"');
    expect(sw1).toContain('"/assets/font.woff2"');
    expect(sw1).not.toContain('font.woff"');
    expect(sw1).not.toContain('app-1.js.map');
    expect(sw1).not.toContain('__VERSION__');
    expect(() => new vm.Script(sw1)).not.toThrow();

    write('assets/app-1.js', 'console.log(2)'); // new build -> new cache name
    plugin.closeBundle();
    const sw2 = fs.readFileSync(path.join(dir, 'dist/sw.js'), 'utf8');
    expect(sw2.match(/VERSION = '(\w+)'/)![1]).not.toBe(sw1.match(/VERSION = '(\w+)'/)![1]);
  });
});
