# Security policy

SL DriveMaster is a static, client-side app. It has no backend, no accounts and sends no data anywhere.
All progress (language, theme, history, mistakes) stays in the browser's `localStorage` on the user's device.

## Reporting a vulnerability

Please do **not** open a public issue. Use GitHub's private reporting:
**Repository → Security → Report a vulnerability**. You will get a reply as soon as possible.

## What is already in place

| Area | Control |
| --- | --- |
| XSS | React escaping; ESLint bans `dangerouslySetInnerHTML`; a test scans the source for `innerHTML`, `eval`, `new Function`, `document.write` |
| CSP | `default-src 'self'` with no `unsafe-inline` / `unsafe-eval`; no inline scripts or styles anywhere (ESLint bans the `style` prop, a test checks `index.html`) |
| Transport | HSTS header (HTTPS only); Netlify serves everything over HTTPS |
| Clickjacking / sniffing | `frame-ancestors 'none'`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff` |
| Isolation | `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy: same-origin` |
| Privacy | `Permissions-Policy` disables camera, microphone, geolocation, payment, USB; strict `Referrer-Policy`; no analytics, no cookies, no third-party requests (fonts are self-hosted) |
| Stored data | Everything read from `localStorage` is validated and sanitised (`src/store/persistence.ts`); tampered data is dropped, never trusted |
| Supply chain | Few runtime dependencies (react, react-dom, zustand, lucide-react, 2 self-hosted font packages); `npm audit` in CI fails on any production finding; Dependabot enabled; no dependency has install scripts; lockfile committed |
| Secrets | `.gitignore` blocks `.env*`, keystores and `google-services.json`; a test scans for private keys and common tokens |
| CI | Least-privilege token (`permissions: contents: read`) |
| Offline cache | Service worker only handles same-origin GET requests; cache name is a content hash, old caches are deleted |

The CSP lives in `config/securityHeaders.ts` and **must** match `netlify.toml` (a test enforces this).
`npm run preview:lan` serves the production build with the same headers, so CSP violations show up before you deploy.

## Known limits

- It is an unauthenticated static site, so there is nothing to protect server-side. If you add a backend later, redo this review (auth, rate limiting, input validation).
- `localStorage` is readable by anyone with access to the device/browser profile. Do not store personal data in it.
- GitHub Actions in CI are referenced by major version tag. For stricter supply-chain hygiene, pin them to commit SHAs (Dependabot can then update them).
