import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ExamAttempt, Language, Question, QuizMode } from '../types/quiz';

export const PASS_PERCENT = 75; // DMT නිල අගය බලලා වෙනස් කරන්න
export const EXAM_SECONDS = 45 * 60;

export type View = 'home' | 'quiz' | 'results';
export type Theme = 'dark' | 'light';

interface Session {
  mode: QuizMode;
  questionIds: string[];
  answers: Record<string, number>;
  index: number;
  startedAt: number;
  endsAt: number | null; // exam only (timestamp)
}

interface QuizState {
  language: Language;
  theme: Theme;
  view: View;
  session: Session | null;
  lastAttempt: ExamAttempt | null;
  attempts: ExamAttempt[];
  mistakeIds: string[];

  setLanguage: (lang: Language) => void;
  toggleTheme: () => void;
  startSession: (mode: QuizMode, questionIds: string[]) => void;
  selectAnswer: (question: Question, answerIndex: number) => void;
  next: () => void;
  prev: () => void;
  finish: (questions: Question[]) => void;
  goHome: () => void;
}

function updateMistakes(ids: string[], qid: string, correct: boolean) {
  const has = ids.includes(qid);
  if (correct) return has ? ids.filter((i) => i !== qid) : ids;
  return has ? ids : [...ids, qid];
}

export const useQuizStore = create<QuizState>()(
  persist(
    (set, get) => ({
      language: 'si',
      theme: 'dark', // Default Dark mode
      view: 'home',
      session: null,
      lastAttempt: null,
      attempts: [],
      mistakeIds: [],

      setLanguage: (language) => set({ language }),

      toggleTheme: () =>
        set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),

      startSession: (mode, questionIds) => {
        if (questionIds.length === 0) return;
        const now = Date.now();
        set({
          view: 'quiz',
          session: {
            mode,
            questionIds,
            answers: {},
            index: 0,
            startedAt: now,
            endsAt: mode === 'exam' ? now + EXAM_SECONDS * 1000 : null,
          },
        });
      },

      selectAnswer: (question, answerIndex) => {
        const { session, mistakeIds } = get();
        if (!session) return;
        const answered = session.answers[question.id] !== undefined;
        if (answered && session.mode !== 'exam') return; // practice: lock after first pick

        const correct = answerIndex === question.correctAnswerIndex;
        set({
          session: { ...session, answers: { ...session.answers, [question.id]: answerIndex } },
          // exam එකේ mistakes update වෙන්නේ finish වෙද්දී
          mistakeIds:
            session.mode === 'exam' ? mistakeIds : updateMistakes(mistakeIds, question.id, correct),
        });
      },

      next: () => {
        const { session } = get();
        if (!session) return;
        const last = session.questionIds.length - 1;
        set({ session: { ...session, index: Math.min(session.index + 1, last) } });
      },

      prev: () => {
        const { session } = get();
        if (!session) return;
        set({ session: { ...session, index: Math.max(session.index - 1, 0) } });
      },

      finish: (questions) => {
        const { session, attempts, mistakeIds } = get();
        if (!session) return;

        const byId = new Map(questions.map((q) => [q.id, q]));
        let score = 0;
        let mistakes = mistakeIds;
        for (const id of session.questionIds) {
          const q = byId.get(id);
          if (!q) continue;
          const ok = session.answers[id] === q.correctAnswerIndex;
          if (ok) score++;
          if (session.mode === 'exam') mistakes = updateMistakes(mistakes, id, ok);
        }

        const total = session.questionIds.length;
        const attempt: ExamAttempt = {
          id: crypto.randomUUID(),
          timestamp: Date.now(),
          mode: session.mode,
          score,
          totalQuestions: total,
          timeSpentSeconds: Math.round((Date.now() - session.startedAt) / 1000),
          questionIds: session.questionIds,
          userAnswers: session.answers,
          ...(session.mode === 'exam' ? { isPassed: (score / total) * 100 >= PASS_PERCENT } : {}),
        };

        set({
          attempts: [attempt, ...attempts].slice(0, 50),
          mistakeIds: mistakes,
          lastAttempt: attempt,
          session: null,
          view: 'results',
        });
      },

      goHome: () => set({ view: 'home', session: null }),
    }),
    {
      name: 'sl-driving-quiz',
      partialize: (s) => ({
        language: s.language,
        theme: s.theme, // theme එකත් localStorage එකේ save වේ
        attempts: s.attempts,
        mistakeIds: s.mistakeIds,
      }),
    }
  )
);