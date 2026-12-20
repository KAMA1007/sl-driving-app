import { describe, expect, it } from 'vitest';
import { sanitizeAttempt, sanitizePersisted, sanitizeSession } from '../store/persistence';

const known = (id: string) => ['q01', 'q02', 'q03'].includes(id);
const goodAttempt = {
  id: 'x', timestamp: 1000, mode: 'exam', score: 2, totalQuestions: 3, timeSpentSeconds: 30,
  questionIds: ['q01', 'q02', 'q03'], userAnswers: { q01: 0 }, isPassed: false,
};
const goodSession = {
  mode: 'exam', questionIds: ['q01', 'q02'], answers: { q01: 2 }, index: 1, startedAt: 5, endsAt: 99,
  optionOrder: { q01: [3, 2, 1, 0] }, flagged: ['q02', 'ghost'],
};

describe('sanitizeAttempt', () => {
  it('accepts a valid attempt', () => expect(sanitizeAttempt(goodAttempt)).toEqual(goodAttempt));
  it.each([
    ['not an object', 'hello'],
    ['score above total', { ...goodAttempt, score: 9 }],
    ['negative time', { ...goodAttempt, timeSpentSeconds: -1 }],
    ['bad mode', { ...goodAttempt, mode: 'hack' }],
    ['answer out of range', { ...goodAttempt, userAnswers: { q01: 7 } }],
    ['non-string question id', { ...goodAttempt, questionIds: [1] }],
    ['missing id', { ...goodAttempt, id: '' }],
  ])('rejects %s', (_n, v) => expect(sanitizeAttempt(v)).toBeNull());
});

describe('sanitizeSession', () => {
  it('cleans flags and fills in missing option orders', () => {
    const s = sanitizeSession(goodSession, known)!;
    expect(s.flagged).toEqual(['q02']);
    expect(s.optionOrder.q01).toEqual([3, 2, 1, 0]);
    expect(s.optionOrder.q02).toEqual([0, 1, 2, 3]);
  });
  it('rejects unknown questions, bad index and bad endsAt', () => {
    expect(sanitizeSession({ ...goodSession, questionIds: ['q01', 'zzz'] }, known)).toBeNull();
    expect(sanitizeSession({ ...goodSession, index: 5 }, known)).toBeNull();
    expect(sanitizeSession({ ...goodSession, endsAt: 'soon' }, known)).toBeNull();
    expect(sanitizeSession({ ...goodSession, questionIds: [] }, known)).toBeNull();
  });
  it('replaces an invalid option order with the identity order', () => {
    const s = sanitizeSession({ ...goodSession, optionOrder: { q01: [0, 0, 1, 1] } }, known)!;
    expect(s.optionOrder.q01).toEqual([0, 1, 2, 3]);
  });
});

describe('sanitizePersisted', () => {
  it('ignores non-objects', () => expect(sanitizePersisted(null, known)).toEqual({}));
  it('drops tampered fields but keeps good ones', () => {
    const out = sanitizePersisted(
      {
        language: 'xx', theme: 'light', attempts: [goodAttempt, { nope: 1 }],
        mistakeIds: ['q01', 'q01', 'ghost', 42], view: 'quiz', session: null, lastAttempt: null,
      },
      known,
    );
    expect(out.language).toBeUndefined();
    expect(out.theme).toBe('light');
    expect(out.attempts).toHaveLength(1);
    expect(out.mistakeIds).toEqual(['q01']);
    expect(out.view).toBe('home'); // quiz without session -> home
  });
  it('restores results view only when there is a lastAttempt', () => {
    expect(sanitizePersisted({ view: 'results', lastAttempt: goodAttempt }, known).view).toBe('results');
    expect(sanitizePersisted({ view: 'results', lastAttempt: null }, known).view).toBe('home');
  });
  it('keeps a valid quiz session', () => {
    const out = sanitizePersisted({ view: 'quiz', session: goodSession }, known);
    expect(out.view).toBe('quiz');
    expect(out.session?.index).toBe(1);
  });
});
