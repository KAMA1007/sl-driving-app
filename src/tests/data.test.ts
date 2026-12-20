import { describe, expect, it } from 'vitest';
import { questionBank } from '../data/questionBank';
import { CATEGORIES, LANGUAGES } from '../types/quiz';
import type { TrafficSignId } from '../types/quiz';

const SIGN_IDS = {
  stop: 1, give_way: 1, no_entry: 1, speed_50: 1, no_parking: 1, no_stopping: 1, sharp_left: 1,
  pedestrian_crossing: 1, road_narrow: 1, compulsory_left: 1, roundabout: 1, double_white_line: 1,
  broken_white_line: 1, hand_slow_down: 1, hand_turn_right: 1,
} satisfies Record<TrafficSignId, 1>;

const SCRIPT = { si: /[\u0D80-\u0DFF]/, ta: /[\u0B80-\u0BFF]/, en: /[A-Za-z]/ };

describe('question bank integrity', () => {
  it('has enough questions', () => {
    expect(questionBank.length).toBeGreaterThanOrEqual(40);
  });

  it('has unique, well-formed ids', () => {
    const ids = questionBank.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^q\d{2,3}$/);
  });

  it.each(CATEGORIES)('category %s has at least 3 questions', (c) => {
    expect(questionBank.filter((q) => q.category === c).length).toBeGreaterThanOrEqual(3);
  });

  describe.each(questionBank.map((q) => [q.id, q] as const))('%s', (_id, q) => {
    it('has a valid category, answer index and sign', () => {
      expect(CATEGORIES).toContain(q.category);
      expect([0, 1, 2, 3]).toContain(q.correctAnswerIndex);
      if (q.signId) expect(Object.keys(SIGN_IDS)).toContain(q.signId);
    });

    it.each(LANGUAGES)('is complete and written in the right script (%s)', (lang) => {
      for (const text of [q.question[lang], q.explanation[lang], ...q.options[lang]]) {
        expect(text.trim().length).toBeGreaterThan(1);
        expect(text).toMatch(SCRIPT[lang]);
      }
      expect(q.options[lang]).toHaveLength(4);
      const lower = q.options[lang].map((o) => o.trim().toLowerCase());
      expect(new Set(lower).size).toBe(4); // no duplicate options
      expect(q.explanation[lang]).not.toBe(q.question[lang]);
    });
  });
});
