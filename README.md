# SL DriveMaster

Free, offline-capable practice app for the **Sri Lanka driving licence written (theory) exam**, in **Sinhala, English and Tamil**.

> Unofficial study aid. It is not affiliated with the Department of Motor Traffic (DMT). Question content is still a draft until each question is marked `reviewed` (see [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md)).

## Features

- **Mock exam**: timed (45 min), pass mark 75%, question palette, flag for review, warning before finishing with unanswered questions, session survives a page reload
- **Practice by topic**: road signs, road markings, hand signals, road rules, safety & knowledge, with instant feedback and explanations
- **Review mistakes**: only the questions you got wrong
- **Progress**: readiness (average of last 5 mock exams), best score, per-topic mastery, history
- **Three languages**, switchable at any time, with self-hosted Sinhala/Tamil fonts
- **Light and dark theme**, mobile-first, keyboard accessible (1-4 to answer, arrows to move)
- **Installable and offline** (PWA). No account, no tracking, no network requests: all data stays on the device
- Answer options are **shuffled every session**, so the correct answer is never in a predictable position

## Tech stack

React 19 · TypeScript (strict) · Vite · Tailwind CSS v4 · Zustand (persisted) · Vitest + Testing Library · ESLint · Netlify

## Getting started

```bash
nvm use            # Node 22 (see .nvmrc)
npm ci
npm run dev        # http://localhost:5173
```

| Script | Purpose |
| --- | --- |
| `npm run dev` / `dev:lan` | Dev server (`dev:lan` is reachable from your phone on the same Wi-Fi) |
| `npm run build` | Typecheck + production build into `dist/` (also generates the service worker) |
| `npm run preview` / `preview:lan` | Serve the production build **with the production security headers** |
| `npm run lint` · `typecheck` | ESLint · TypeScript |
| `npm test` · `test:coverage` | Unit and UI tests · with coverage thresholds |
| `npm run check` | Everything CI runs: lint, typecheck, tests with coverage, build |
| `npm run audit:prod` | Vulnerability audit of production dependencies |

## Project structure

```
config/                 securityHeaders.ts (CSP & headers), swPlugin.ts + sw.template.js (offline service worker)
public/                 manifest, icons, theme-init.js (runs before first paint)
src/
  components/           Home, QuizView, QuestionCard, QuestionPalette, ResultsView, Timer, Navbar, TrafficSign, ...
  data/questions/       one file per topic; questionBank.ts combines them
  lib/                  quizUtils (builders, shuffling, stats), ui.ts (si/en/ta dictionary), config, uid, styles
  store/                useQuizStore (Zustand) and persistence.ts (validates localStorage data)
  tests/                unit, component and security tests
  types/quiz.ts         shared types
docs/                   MOBILE_TESTING, TESTING, DEPLOY, CONTENT_GUIDE
```

How it fits together: `quizUtils` builds a list of question ids → `startSession` stores them with a random option order per question → `QuizView` presents each question with options in that order (`presentQuestion`) and stores answers as the **authored** option index → `finish` scores, updates history and the mistakes log → `persist` saves only data (never actions) and re-validates everything on load.

## Testing

`npm run check` runs 331 automated tests (98% line coverage). Details and the manual checklist for real devices: [docs/TESTING.md](docs/TESTING.md). Phone testing guide: [docs/MOBILE_TESTING.md](docs/MOBILE_TESTING.md).

## Security

Strict CSP (no inline script or style, no third-party requests), HSTS, framing and sniffing protection, validated local storage, zero known vulnerabilities in `npm audit`, secret scanning test. See [SECURITY.md](SECURITY.md).

## Deployment

Netlify (free): connect the GitHub repo, everything is configured in `netlify.toml`. See [docs/DEPLOY.md](docs/DEPLOY.md).

## Adding or reviewing questions

See [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md). The data tests catch missing translations, duplicate options and wrong scripts.

## Roadmap

- Verify all questions against the official DMT manual and grow the bank to 100+ (set `reviewed: true`)
- Native Android build (Capacitor) once the web app is signed off
- Optional: cloud sync of progress (would need a backend and a new security review)

## License

MIT, see [LICENSE](LICENSE).
