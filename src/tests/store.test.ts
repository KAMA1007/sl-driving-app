import { beforeEach, describe, expect, it, vi } from 'vitest';
import { EXAM_SECONDS, MAX_ATTEMPTS_STORED, STORAGE_KEY } from '../lib/config';
import { allQuestions } from '../lib/quizUtils';
import { useQuizStore } from '../store/useQuizStore';
import type { ExamAttempt } from '../types/quiz';
import { getQ, resetStore, sessionOf } from './helpers';

const IDS = allQuestions.slice(0, 4).map((q) => q.id);
const s = () => useQuizStore.getState();
const answerRight = (id: string) => s().selectAnswer(getQ(id), getQ(id).correctAnswerIndex);
const answerWrong = (id: string) => s().selectAnswer(getQ(id), (getQ(id).correctAnswerIndex + 1) % 4);

beforeEach(() => resetStore());

describe('startSession', () => {
  it('creates a practice session without a deadline and with valid option orders', () => {
    s().startSession('practice', IDS);
    const ses = sessionOf();
    expect(s().view).toBe('quiz');
    expect(ses.endsAt).toBeNull();
    for (const id of IDS) expect([...ses.optionOrder[id]].sort()).toEqual([0, 1, 2, 3]);
  });
  it('creates an exam session with a 45 minute deadline', () => {
    vi.useFakeTimers();
    vi.setSystemTime(1_000_000);
    s().startSession('exam', IDS);
    expect(sessionOf().endsAt).toBe(1_000_000 + EXAM_SECONDS * 1000);
  });
  it('ignores empty or unknown question lists', () => {
    s().startSession('practice', []);
    s().startSession('practice', ['nope']);
    expect(s().session).toBeNull();
    expect(s().view).toBe('home');
  });
});

describe('answering', () => {
  it('locks the answer in practice and records mistakes immediately', () => {
    s().startSession('practice', IDS);
    answerWrong(IDS[0]);
    expect(s().mistakeIds).toEqual([IDS[0]]);
    answerRight(IDS[0]); // ignored: locked
    expect(sessionOf().answers[IDS[0]]).not.toBe(getQ(IDS[0]).correctAnswerIndex);
    expect(s().mistakeIds).toEqual([IDS[0]]);
  });
  it('removes a question from the mistakes log when answered correctly in review', () => {
    resetStore({ mistakeIds: [IDS[0]] });
    s().startSession('revision', [IDS[0]]);
    answerRight(IDS[0]);
    expect(s().mistakeIds).toEqual([]);
  });
  it('allows changing answers in an exam and only updates mistakes on finish', () => {
    s().startSession('exam', IDS);
    answerWrong(IDS[0]);
    answerRight(IDS[0]);
    expect(sessionOf().answers[IDS[0]]).toBe(getQ(IDS[0]).correctAnswerIndex);
    expect(s().mistakeIds).toEqual([]);
  });
  it('ignores invalid indexes and questions outside the session', () => {
    s().startSession('practice', IDS.slice(0, 2));
    s().selectAnswer(getQ(IDS[0]), 7);
    s().selectAnswer(getQ(IDS[0]), -1);
    s().selectAnswer(getQ(IDS[0]), 1.5);
    s().selectAnswer(getQ(IDS[3]), 0);
    expect(sessionOf().answers).toEqual({});
  });
  it('does nothing without a session', () => {
    expect(() => {
      s().selectAnswer(getQ(IDS[0]), 0);
      s().next();
      s().prev();
      s().goTo(2);
      s().toggleFlag(IDS[0]);
      s().finish();
      s().resumeCheck();
    }).not.toThrow();
  });
});

describe('navigation and flags', () => {
  it('clamps goTo / next / prev to the question range', () => {
    s().startSession('practice', IDS);
    s().prev();
    expect(sessionOf().index).toBe(0);
    s().goTo(99);
    expect(sessionOf().index).toBe(3);
    s().next();
    expect(sessionOf().index).toBe(3);
    s().goTo(-4);
    expect(sessionOf().index).toBe(0);
    s().goTo(2.9);
    expect(sessionOf().index).toBe(2);
  });
  it('toggles flags for questions in the session only', () => {
    s().startSession('exam', IDS.slice(0, 2));
    s().toggleFlag(IDS[1]);
    expect(sessionOf().flagged).toEqual([IDS[1]]);
    s().toggleFlag(IDS[1]);
    expect(sessionOf().flagged).toEqual([]);
    s().toggleFlag(IDS[3]);
    expect(sessionOf().flagged).toEqual([]);
  });
});

describe('finish', () => {
  it('passes an exam at exactly 75%', () => {
    s().startSession('exam', IDS);
    IDS.slice(0, 3).forEach(answerRight);
    answerWrong(IDS[3]);
    s().finish();
    expect(s().view).toBe('results');
    expect(s().session).toBeNull();
    expect(s().lastAttempt).toMatchObject({ score: 3, totalQuestions: 4, isPassed: true, mode: 'exam' });
  });
  it('fails an exam below 75% and counts unanswered questions as mistakes', () => {
    s().startSession('exam', IDS);
    answerRight(IDS[0]);
    answerRight(IDS[1]);
    s().finish();
    expect(s().lastAttempt).toMatchObject({ score: 2, isPassed: false });
    expect(s().mistakeIds.sort()).toEqual([IDS[2], IDS[3]].sort());
  });
  it('does not set isPassed for practice and review sessions', () => {
    s().startSession('practice', IDS.slice(0, 2));
    answerRight(IDS[0]);
    s().finish();
    expect(s().lastAttempt?.isPassed).toBeUndefined();
  });
  it('stores answers as authored indexes and keeps history newest first, capped', () => {
    const old: ExamAttempt[] = Array.from({ length: MAX_ATTEMPTS_STORED }, (_, i) => ({
      id: `old${i}`, timestamp: i, mode: 'practice', score: 1, totalQuestions: 1, timeSpentSeconds: 1,
      questionIds: [IDS[0]], userAnswers: {},
    }));
    resetStore({ attempts: old });
    s().startSession('practice', [IDS[0]]);
    answerRight(IDS[0]);
    s().finish();
    expect(s().attempts).toHaveLength(MAX_ATTEMPTS_STORED);
    expect(s().attempts[0].id).toBe(s().lastAttempt?.id);
    expect(s().attempts[0].userAnswers[IDS[0]]).toBe(getQ(IDS[0]).correctAnswerIndex);
  });
});

describe('resumeCheck', () => {
  it('finishes an exam whose time ran out while the app was closed', () => {
    vi.useFakeTimers();
    vi.setSystemTime(10_000_000);
    s().startSession('exam', IDS);
    vi.setSystemTime(10_000_000 + EXAM_SECONDS * 1000 + 1);
    s().resumeCheck();
    expect(s().view).toBe('results');
    expect(s().lastAttempt?.timeSpentSeconds).toBe(EXAM_SECONDS);
  });
  it('leaves a running exam alone', () => {
    s().startSession('exam', IDS);
    s().resumeCheck();
    expect(s().view).toBe('quiz');
  });
});

describe('misc actions', () => {
  it('sets language, toggles theme, goes home and resets progress', () => {
    s().setLanguage('ta');
    expect(s().language).toBe('ta');
    s().toggleTheme();
    expect(s().theme).toBe('light');
    s().toggleTheme();
    expect(s().theme).toBe('dark');
    resetStore({ attempts: [{ id: 'a' } as ExamAttempt], mistakeIds: [IDS[0]] });
    s().resetProgress();
    expect(s()).toMatchObject({ attempts: [], mistakeIds: [], lastAttempt: null, view: 'home' });
    s().startSession('practice', IDS);
    s().goHome();
    expect(s().session).toBeNull();
  });
});

describe('persistence', () => {
  it('only persists data, never actions', () => {
    s().setLanguage('en');
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)!);
    expect(Object.keys(saved.state).sort()).toEqual(
      ['attempts', 'language', 'lastAttempt', 'mistakeIds', 'session', 'theme', 'view'].sort(),
    );
  });
  it('sanitises tampered or outdated localStorage data on load', async () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        version: 1,
        state: { language: 'ta', theme: '<script>', mistakeIds: ['ghost', IDS[0]], view: 'quiz', session: { evil: 1 }, attempts: 'x' },
      }),
    );
    await useQuizStore.persist.rehydrate();
    expect(s().language).toBe('ta');
    expect(s().theme).toBe('dark'); // invalid value ignored
    expect(s().mistakeIds).toEqual([IDS[0]]);
    expect(s().session).toBeNull();
    expect(s().view).toBe('home');
    expect(s().attempts).toEqual([]);
  });
  it('survives corrupt JSON', async () => {
    localStorage.setItem(STORAGE_KEY, '{not json');
    await expect(useQuizStore.persist.rehydrate()).resolves.not.toThrow();
    expect(s().view).toBe('home');
  });
});
