# Writing and reviewing questions

Questions live in `src/data/questions/` (one file per topic) and are combined in `src/data/questionBank.ts`.

```ts
{
  id: 'q47',                          // unique, next free number
  category: 'road_signs',             // road_signs | road_markings | hand_signals | rules_regulations | general_knowledge
  signId: 'stop',                     // optional: draws the sign from src/components/TrafficSign.tsx
  question:    { si: '...', en: '...', ta: '...' },
  options:     { si: [a, b, c, d], en: [a, b, c, d], ta: [a, b, c, d] },   // exactly 4, same order in all languages
  correctAnswerIndex: 0,              // index in the list you wrote; the app shuffles the display order itself
  explanation: { si: '...', en: '...', ta: '...' },
  reviewed: false,                    // set to true only after checking the official DMT manual
}
```

Rules
- All three languages are mandatory, and options must keep the **same order** in each language (the test checks completeness and script).
- Write explanations in your own words. Do not copy text from the DMT book or other copyrighted material.
- Keep distractors plausible but clearly wrong; avoid "all of the above".
- Avoid numbers that change by law (fines, speed limits) unless verified; set `reviewed: true` only after verification.
- Run `npm test`: the data tests fail if an option is duplicated, a translation is missing, or the wrong script is used.

New traffic sign: add a case to `TrafficSign.tsx`, add the id to `TrafficSignId` in `src/types/quiz.ts`, and to the lists in `data.test.ts` and `trafficSign.test.tsx`.

Review workflow: a native speaker checks Sinhala and Tamil; someone checks facts against the official manual; then flip `reviewed` to `true`.
