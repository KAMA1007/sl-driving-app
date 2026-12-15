import { sampleQuestions } from '../data/questionBank';
import type { Question, QuizCategory } from '../types/quiz';

export const allQuestions: Question[] = sampleQuestions;
export const questionById = new Map(allQuestions.map((q) => [q.id, q]));
export const EXAM_QUESTION_COUNT = 40;

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function buildPractice(cat: QuizCategory | 'all'): string[] {
  const pool = cat === 'all' ? allQuestions : allQuestions.filter((q) => q.category === cat);
  return shuffle(pool).map((q) => q.id);
}

export function buildExam(): string[] {
  return shuffle(allQuestions).slice(0, EXAM_QUESTION_COUNT).map((q) => q.id);
}

export function buildRevision(mistakeIds: string[]): string[] {
  return shuffle(mistakeIds.filter((id) => questionById.has(id)));
}

export function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}
