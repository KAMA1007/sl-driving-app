import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';

function walk(dir: string, base = dir): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full, base) : [path.relative(base, full).split(path.sep).join('/')];
  });
}

const SKIP = new Set(['sw.js', '_headers', '_redirects']);

/** Writes dist/sw.js with a content-hashed cache name and the list of files to precache. */
export function swPlugin(): Plugin {
  let outDir = 'dist';
  let root = process.cwd();
  return {
    name: 'sl-service-worker',
    apply: 'build',
    enforce: 'post',
    configResolved(config) {
      root = config.root;
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      if (!fs.existsSync(outDir)) return;
      const files = walk(outDir)
        .filter((f) => !SKIP.has(f) && !f.endsWith('.map') && !f.endsWith('.woff')) // woff2 is enough
        .sort();
      const hash = createHash('sha256');
      for (const f of files) {
        hash.update(f);
        hash.update(fs.readFileSync(path.join(outDir, f)));
      }
      const version = hash.digest('hex').slice(0, 12);
      const urls = ['/', ...files.map((f) => '/' + f)];
      const template = fs.readFileSync(path.resolve(root, 'config/sw.template.js'), 'utf8');
      fs.writeFileSync(
        path.join(outDir, 'sw.js'),
        template.replace('__VERSION__', version).replace('__PRECACHE__', JSON.stringify(urls, null, 2)),
      );
    },
  };
}
