import { vi } from 'vitest';
import { act } from '@testing-library/react';
import { questionById } from '../lib/quizUtils';
import { useQuizStore } from '../store/useQuizStore';
import type { Language, Question } from '../types/quiz';

export function resetStore(over: Partial<ReturnType<typeof useQuizStore.getState>> = {}) {
  useQuizStore.setState({
    language: 'en',
    theme: 'dark',
    view: 'home',
    session: null,
    lastAttempt: null,
    attempts: [],
    mistakeIds: [],
    ...over,
  });
  localStorage.clear();
}

export const mockConfirm = (answer: boolean) => vi.spyOn(window, 'confirm').mockReturnValue(answer);

export const getQ = (id: string): Question => {
  const q = questionById.get(id);
  if (!q) throw new Error(`unknown question ${id}`);
  return q;
};

export const correctText = (q: Question, lang: Language = 'en') => q.options[lang][q.correctAnswerIndex];

/** Select the option with authored index `orig` for the question currently shown. */
export function answerCurrent(orig: number) {
  const s = useQuizStore.getState().session;
  if (!s) throw new Error('no session');
  const q = getQ(s.questionIds[s.index]);
  act(() => useQuizStore.getState().selectAnswer(q, orig));
}

export const sessionOf = () => {
  const s = useQuizStore.getState().session;
  if (!s) throw new Error('no session');
  return s;
};
