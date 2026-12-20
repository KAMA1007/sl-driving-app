import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { EXAM_SECONDS, MAX_ATTEMPTS_STORED, PASS_PERCENT, STORAGE_KEY, STORAGE_VERSION } from '../lib/config';
import { newOptionOrder, percent, questionById } from '../lib/quizUtils';
import { uid } from '../lib/uid';
import type { ExamAttempt, Language, Question, QuizMode, Theme } from '../types/quiz';
import { sanitizePersisted } from './persistence';
import type { PersistedState, Session, View } from './persistence';

export type { Session, View };

interface QuizActions {
  setLanguage: (lang: Language) => void;
  toggleTheme: () => void;
  startSession: (mode: QuizMode, questionIds: string[]) => void;
  /** answerIndex is the authored option index (not the display position). */
  selectAnswer: (question: Question, answerIndex: number) => void;
  goTo: (index: number) => void;
  next: () => void;
  prev: () => void;
  toggleFlag: (questionId: string) => void;
  finish: () => void;
  /** Auto-finishes an exam whose time ran out while the app was closed. */
  resumeCheck: () => void;
  goHome: () => void;
  resetProgress: () => void;
}

export type QuizState = PersistedState & QuizActions;

function initialTheme(): Theme {
  try {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: light)').matches) return 'light';
  } catch {
    /* ignore */
  }
  return 'dark';
}

function updateMistakes(ids: string[], qid: string, correct: boolean): string[] {
  const has = ids.includes(qid);
  if (correct) return has ? ids.filter((i) => i !== qid) : ids;
  return has ? ids : [...ids, qid];
}

export const useQuizStore = create<QuizState>()(
  persist(
    (set, get) => ({
      language: 'si',
      theme: initialTheme(),
      view: 'home',
      session: null,
      lastAttempt: null,
      attempts: [],
      mistakeIds: [],

      setLanguage: (language) => set({ language }),
      toggleTheme: () => set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),

      startSession: (mode, questionIds) => {
        const ids = questionIds.filter((id) => questionById.has(id));
        if (ids.length === 0) return;
        const now = Date.now();
        set({
          view: 'quiz',
          session: {
            mode,
            questionIds: ids,
            answers: {},
            index: 0,
            startedAt: now,
            endsAt: mode === 'exam' ? now + EXAM_SECONDS * 1000 : null,
            optionOrder: Object.fromEntries(ids.map((id) => [id, newOptionOrder()])),
            flagged: [],
          },
        });
      },

      selectAnswer: (question, answerIndex) => {
        const { session, mistakeIds } = get();
        if (!session || !Number.isInteger(answerIndex) || answerIndex < 0 || answerIndex > 3) return;
        if (!session.questionIds.includes(question.id)) return;
        const isExam = session.mode === 'exam';
        if (!isExam && session.answers[question.id] !== undefined) return; // practice: locked after first pick
        const correct = answerIndex === question.correctAnswerIndex;
        set({
          session: { ...session, answers: { ...session.answers, [question.id]: answerIndex } },
          // exam: mistakes are recorded when the exam is finished
          mistakeIds: isExam ? mistakeIds : updateMistakes(mistakeIds, question.id, correct),
        });
      },

      goTo: (index) => {
        const { session } = get();
        if (!session) return;
        const last = session.questionIds.length - 1;
        set({ session: { ...session, index: Math.min(Math.max(Math.trunc(index), 0), last) } });
      },
      next: () => {
        const { session } = get();
        if (session) get().goTo(session.index + 1);
      },
      prev: () => {
        const { session } = get();
        if (session) get().goTo(session.index - 1);
      },

      toggleFlag: (questionId) => {
        const { session } = get();
        if (!session || !session.questionIds.includes(questionId)) return;
        const flagged = session.flagged.includes(questionId)
          ? session.flagged.filter((f) => f !== questionId)
          : [...session.flagged, questionId];
        set({ session: { ...session, flagged } });
      },

      finish: () => {
        const { session, attempts, mistakeIds } = get();
        if (!session) return;
        let score = 0;
        let mistakes = mistakeIds;
        for (const id of session.questionIds) {
          const q = questionById.get(id);
          if (!q) continue;
          const ok = session.answers[id] === q.correctAnswerIndex;
          if (ok) score++;
          if (session.mode === 'exam') mistakes = updateMistakes(mistakes, id, ok);
        }
        const total = session.questionIds.length;
        const elapsed = Math.round((Date.now() - session.startedAt) / 1000);
        const attempt: ExamAttempt = {
          id: uid(),
          timestamp: Date.now(),
          mode: session.mode,
          score,
          totalQuestions: total,
          timeSpentSeconds: session.mode === 'exam' ? Math.min(elapsed, EXAM_SECONDS) : Math.max(elapsed, 0),
          questionIds: session.questionIds,
          userAnswers: session.answers,
          ...(session.mode === 'exam' ? { isPassed: percent(score, total) >= PASS_PERCENT } : {}),
        };
        set({
          attempts: [attempt, ...attempts].slice(0, MAX_ATTEMPTS_STORED),
          mistakeIds: mistakes,
          lastAttempt: attempt,
          session: null,
          view: 'results',
        });
      },

      resumeCheck: () => {
        const { session } = get();
        if (session?.endsAt && Date.now() >= session.endsAt) get().finish();
      },

      goHome: () => set({ view: 'home', session: null }),
      resetProgress: () =>
        set({ attempts: [], mistakeIds: [], lastAttempt: null, session: null, view: 'home' }),
    }),
    {
      name: STORAGE_KEY,
      version: STORAGE_VERSION,
      partialize: (s): PersistedState => ({
        language: s.language,
        theme: s.theme,
        view: s.view,
        session: s.session,
        lastAttempt: s.lastAttempt,
        attempts: s.attempts,
        mistakeIds: s.mistakeIds,
      }),
      migrate: (persisted) => persisted as PersistedState,
      // Never trust stored data: validate every field before it reaches the app.
      merge: (persisted, current) => ({
        ...current,
        ...sanitizePersisted(persisted, (id) => questionById.has(id)),
      }),
    },
  ),
);
