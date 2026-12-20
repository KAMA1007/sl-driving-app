import { describe, expect, it } from 'vitest';
import {
  allQuestions, attemptBreakdown, buildExam, buildPractice, buildRevision, categoryStats, formatTime,
  newOptionOrder, percent, presentQuestion, questionById, readiness, shuffle, questionsIn,
} from '../lib/quizUtils';
import { EXAM_QUESTION_COUNT } from '../lib/config';
import { CATEGORIES, LANGUAGES } from '../types/quiz';
import type { ExamAttempt } from '../types/quiz';

const attempt = (over: Partial<ExamAttempt>): ExamAttempt => ({
  id: 'a', timestamp: 1, mode: 'exam', score: 0, totalQuestions: 1, timeSpentSeconds: 1,
  questionIds: [], userAnswers: {}, ...over,
});

describe('shuffle', () => {
  it('keeps every element and does not mutate the input', () => {
    const input = [1, 2, 3, 4, 5, 6];
    const out = shuffle(input);
    expect([...out].sort()).toEqual(input);
    expect(input).toEqual([1, 2, 3, 4, 5, 6]);
  });
});

describe('question builders', () => {
  it.each(CATEGORIES)('buildPractice(%s) only returns that category', (c) => {
    const ids = buildPractice(c);
    expect(ids.length).toBe(questionsIn(c).length);
    expect(ids.every((id) => questionById.get(id)?.category === c)).toBe(true);
  });
  it('buildPractice("all") returns every question once', () => {
    const ids = buildPractice('all');
    expect(new Set(ids).size).toBe(allQuestions.length);
  });
  it('buildExam is capped and unique', () => {
    const ids = buildExam();
    expect(ids.length).toBe(Math.min(EXAM_QUESTION_COUNT, allQuestions.length));
    expect(new Set(ids).size).toBe(ids.length);
  });
  it('buildRevision drops unknown ids', () => {
    const real = allQuestions[0].id;
    expect(buildRevision([real, 'nope'])).toEqual([real]);
  });
});

describe('option shuffling', () => {
  it('newOptionOrder is a permutation of 0-3', () => {
    for (let i = 0; i < 50; i++) expect([...newOptionOrder()].sort()).toEqual([0, 1, 2, 3]);
  });

  it('presentQuestion keeps the correct answer text in every language', () => {
    for (const q of allQuestions) {
      for (const order of [[0, 1, 2, 3], [3, 2, 1, 0], [2, 0, 3, 1], newOptionOrder()]) {
        const p = presentQuestion(q, order);
        for (const lang of LANGUAGES) {
          expect(p.options[lang][p.correctAnswerIndex]).toBe(q.options[lang][q.correctAnswerIndex]);
        }
      }
    }
  });

  it('falls back to the authored order for an invalid order', () => {
    const q = allQuestions[0];
    expect(presentQuestion(q, [0, 0, 1, 1]).options.en).toEqual(q.options.en);
    expect(presentQuestion(q, []).correctAnswerIndex).toBe(q.correctAnswerIndex);
  });

  it('moves the correct answer around (no position bias)', () => {
    const q = allQuestions[0];
    const seen = new Set<number>();
    for (let i = 0; i < 200; i++) seen.add(presentQuestion(q, newOptionOrder()).correctAnswerIndex);
    expect(seen.size).toBe(4);
  });
});

describe('formatting and scoring helpers', () => {
  it('formatTime', () => {
    expect(formatTime(0)).toBe('0:00');
    expect(formatTime(65)).toBe('1:05');
    expect(formatTime(2700)).toBe('45:00');
    expect(formatTime(-5)).toBe('0:00');
  });
  it('percent', () => {
    expect(percent(3, 4)).toBe(75);
    expect(percent(0, 0)).toBe(0);
  });
  it('readiness averages the last five exams only', () => {
    expect(readiness([])).toBe(0);
    const exams = [100, 100, 100, 100, 100, 0].map((p, i) =>
      attempt({ id: String(i), score: p / 10, totalQuestions: 10 }),
    );
    expect(readiness(exams)).toBe(100); // sixth (oldest) is ignored
    expect(readiness([attempt({ mode: 'practice', score: 1, totalQuestions: 1 })])).toBe(0);
  });
});

describe('category statistics', () => {
  const sign = allQuestions.find((q) => q.category === 'road_signs')!;
  const rule = allQuestions.find((q) => q.category === 'rules_regulations')!;
  const a = attempt({
    questionIds: [sign.id, rule.id, 'unknown'],
    userAnswers: { [sign.id]: sign.correctAnswerIndex, [rule.id]: (rule.correctAnswerIndex + 1) % 4 },
  });
  it('categoryStats counts correct and wrong per topic', () => {
    const s = categoryStats([a]);
    expect(s.road_signs).toEqual({ total: 1, correct: 1, mastery: 100 });
    expect(s.rules_regulations).toEqual({ total: 1, correct: 0, mastery: 0 });
    expect(s.hand_signals.mastery).toBeNull();
  });
  it('attemptBreakdown ignores unknown questions', () => {
    const b = attemptBreakdown(a);
    expect(b.road_signs.total + b.rules_regulations.total).toBe(2);
  });
});
