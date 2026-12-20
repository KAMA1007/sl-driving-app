# Deploying (free)

## Netlify (recommended, already configured)

1. Push the repo to GitHub.
2. Netlify → **Add new site → Import an existing project → GitHub** → pick the repo.
3. Settings are read from `netlify.toml` (build `npm run build`, publish `dist`, Node 22, security headers, SPA fallback). Click **Deploy**.
4. Every push to `main` deploys to production; every pull request gets a Deploy Preview URL for phone testing.
5. Optional: Site settings → Domain management → add a custom domain (HTTPS certificate is automatic).

After the first deploy, check the headers: open DevTools → Network → the document request → Response headers must show `Content-Security-Policy`, `Strict-Transport-Security`, etc. Console must show no CSP violations.

## Other hosts

The app is static (`dist/`), so any static host works. Copy the headers from `netlify.toml`
(`_headers` on Cloudflare Pages, `vercel.json` on Vercel). GitHub Pages cannot set custom headers, so the CSP and HSTS
would be missing there; prefer Netlify or Cloudflare Pages.

## Updating the app

Merge to `main`. The service worker uses a content-hashed cache and network-first navigation, so users get the new version on their next visit while online.
