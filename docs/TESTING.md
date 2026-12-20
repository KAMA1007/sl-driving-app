# Testing

## Automated (runs in CI on every push)

```bash
npm run check        # lint + typecheck + tests with coverage + production build
npm run test:watch   # while developing
```

| Suite | What it protects |
| --- | --- |
| `data.test.ts` | Every question: unique id, 4 distinct options in 3 languages, correct script (Sinhala/Tamil/Latin), valid sign id |
| `quizUtils.test.ts` | Shuffling, exam/practice/review builders, option shuffling keeps the right answer, statistics |
| `store.test.ts` | Practice vs exam rules, 75% boundary, mistakes log, timer expiry on resume, history cap, persistence |
| `persistence.test.ts` | Tampered / outdated `localStorage` data is rejected |
| `app.test.tsx` | End-to-end UI flows: topics, practice feedback, exam flags/palette, results, quit, theme, language, keyboard |
| `security.test.ts` | CSP and headers match `netlify.toml`, no inline script/style, no dangerous APIs, no committed secrets, valid PWA files, service worker generation |
| `i18n.test.ts`, `trafficSign.test.tsx`, `uid.test.ts` | Translation completeness, all signs render, id fallback |

Coverage thresholds are enforced in `vite.config.ts` (85% lines/statements, 80% functions, 75% branches).

## Manual checklist before a release

Devices: one small Android phone (360 px wide), one iPhone if possible, one desktop browser.

- [ ] Home loads; no console errors; tab icon and title are correct
- [ ] Switch **සිංහල / English / தமிழ்** on Home, in a quiz and on Results: all text and fonts render
- [ ] Switch light / dark on every screen: text is readable everywhere
- [ ] Practice: answer wrong, see explanation, answer is locked; wrong answer appears in *Review mistakes*
- [ ] Exam: timer runs, flag a question, jump with the palette, finish with unanswered questions (warning), pass/fail shown
- [ ] Reload during an exam: you return to the same question with the same time left
- [ ] Close the app during an exam until time is up, reopen: results are shown
- [ ] Rotate the phone; zoom text to 150%; keyboard-only navigation on desktop (Tab, 1-4, arrows)
- [ ] Offline (airplane mode) after the first visit: app opens and works (HTTPS / localhost only)
- [ ] Content: spot-check 10 random questions against the official DMT material
