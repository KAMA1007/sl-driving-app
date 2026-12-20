# Changelog

## 1.0.0

### Fixed
- Correct answers were only ever in positions A and B. Options are now shuffled for every question in every session (stored per session, stable across language switches).
- Light theme was half-broken (quiz, results and timer used hard-coded dark colours). Theming now uses Tailwind `dark:` variants everywhere.
- Finishing a quiz crashed on plain-http LAN testing (`crypto.randomUUID` needs a secure context). Added a safe fallback.
- Leaving a quiz from the title discarded an exam without asking; refreshing mid-exam lost the session. There is now a quit button with confirmation, and the active session (including the timer deadline) survives a reload.
- Sign images announced their name to screen readers (revealing the answer, English only). They now use a generic, translated label.
- `<html lang>`, document title, `theme-color` and the favicon now follow language/theme (the tab icon was still the Vite logo).

### Added
- New UI: hero with illustration, readiness ring, per-topic mastery, recent activity, question palette with flagging, keyboard shortcuts (1-4, arrows), topic breakdown and retry on the results page.
- Offline support and installable PWA (manifest, icons, hash-versioned service worker), self-hosted Sinhala and Tamil fonts.
- 26 additional draft questions (46 total) and a `reviewed` flag for tracking verification against the official DMT manual; questions split by topic in `src/data/questions/`.
- `localStorage` validation/versioning, error boundary, CI workflow, Dependabot, SECURITY.md, docs.
- Test suite grew from 5 to 331 tests (data integrity, store, persistence, i18n, components, security, service worker).

### Removed
- Unused dependencies (`i18next`, `react-i18next`), duplicate sign SVG folders, `src/assets`, `App.css`, `vercel.json`, unused image field and alias exports.
