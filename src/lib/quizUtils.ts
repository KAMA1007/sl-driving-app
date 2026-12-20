import { questionBank } from '../data/questionBank';
import type { AnswerIndex, ExamAttempt, Question, QuizCategory } from '../types/quiz';
import { CATEGORIES } from '../types/quiz';
import { EXAM_QUESTION_COUNT } from './config';

export const allQuestions: Question[] = questionBank;
export const questionById = new Map(allQuestions.map((q) => [q.id, q]));

export function shuffle<T>(arr: readonly T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function questionsIn(cat: QuizCategory | 'all'): Question[] {
  return cat === 'all' ? allQuestions : allQuestions.filter((q) => q.category === cat);
}

export function buildPractice(cat: QuizCategory | 'all'): string[] {
  return shuffle(questionsIn(cat)).map((q) => q.id);
}

export function buildExam(): string[] {
  return shuffle(allQuestions).slice(0, EXAM_QUESTION_COUNT).map((q) => q.id);
}

export function buildRevision(mistakeIds: readonly string[]): string[] {
  return shuffle(mistakeIds.filter((id) => questionById.has(id)));
}

/** Random permutation of [0,1,2,3]: display position -> authored option index. */
export function newOptionOrder(): number[] {
  return shuffle([0, 1, 2, 3]);
}

/** Returns a copy of the question with options (all languages) in display order. */
export function presentQuestion(q: Question, order: readonly number[]): Question {
  const valid = order.length === 4 && [0, 1, 2, 3].every((i) => order.includes(i));
  const ord = valid ? order : [0, 1, 2, 3];
  const pick = <T,>(arr: readonly T[]) => ord.map((i) => arr[i]);
  return {
    ...q,
    options: {
      si: pick(q.options.si) as Question['options']['si'],
      en: pick(q.options.en) as Question['options']['en'],
      ta: pick(q.options.ta) as Question['options']['ta'],
    },
    correctAnswerIndex: ord.indexOf(q.correctAnswerIndex) as AnswerIndex,
  };
}

export function formatTime(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function percent(score: number, total: number): number {
  return total > 0 ? Math.round((score / total) * 100) : 0;
}

export interface CategoryStat {
  total: number;
  correct: number;
  mastery: number | null; // 0-100, null = no data yet
}

/** Accuracy per topic over the most recent attempts (unanswered counts as wrong). */
export function categoryStats(
  attempts: readonly ExamAttempt[],
  limit = 30,
): Record<QuizCategory, CategoryStat> {
  const out = Object.fromEntries(
    CATEGORIES.map((c) => [c, { total: 0, correct: 0, mastery: null }]),
  ) as Record<QuizCategory, CategoryStat>;
  for (const a of attempts.slice(0, limit)) {
    for (const id of a.questionIds) {
      const q = questionById.get(id);
      if (!q) continue;
      out[q.category].total++;
      if (a.userAnswers[id] === q.correctAnswerIndex) out[q.category].correct++;
    }
  }
  for (const c of CATEGORIES) {
    const s = out[c];
    s.mastery = s.total > 0 ? percent(s.correct, s.total) : null;
  }
  return out;
}

/** Average score of the last five mock exams (0 if none). */
export function readiness(attempts: readonly ExamAttempt[]): number {
  const exams = attempts.filter((a) => a.mode === 'exam').slice(0, 5);
  if (exams.length === 0) return 0;
  return Math.round(exams.reduce((sum, a) => sum + percent(a.score, a.totalQuestions), 0) / exams.length);
}

/** Per-topic result of a single attempt. */
export function attemptBreakdown(a: ExamAttempt): Record<QuizCategory, { total: number; correct: number }> {
  const out = Object.fromEntries(CATEGORIES.map((c) => [c, { total: 0, correct: 0 }])) as Record<
    QuizCategory,
    { total: number; correct: number }
  >;
  for (const id of a.questionIds) {
    const q = questionById.get(id);
    if (!q) continue;
    out[q.category].total++;
    if (a.userAnswers[id] === q.correctAnswerIndex) out[q.category].correct++;
  }
  return out;
}
