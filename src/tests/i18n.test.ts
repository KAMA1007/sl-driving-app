import { describe, expect, it } from 'vitest';
import { ui } from '../lib/ui';
import type { UI } from '../lib/ui';

const SCRIPT = { si: /[\u0D80-\u0DFF]/, ta: /[\u0B80-\u0BFF]/ };
const keys = Object.keys(ui.en) as (keyof UI)[];

describe('translations', () => {
  it.each(['si', 'ta'] as const)('%s has exactly the same keys as English', (lang) => {
    expect(Object.keys(ui[lang]).sort()).toEqual([...keys].sort());
  });

  it.each(['si', 'ta'] as const)('%s strings are translated and use the right script', (lang) => {
    for (const k of keys) {
      const value = ui[lang][k];
      expect(typeof value).toBe(typeof ui.en[k]);
      if (k === 'appTitle') continue;
      const text = typeof value === 'function' ? (value as (...a: number[]) => string)(5, 7, 75) : (value as string);
      expect(text, `${lang}.${k}`).toMatch(SCRIPT[lang]);
      if (typeof value === 'function') expect(text).toContain('5');
    }
  });

  it('English template functions interpolate their arguments', () => {
    expect(ui.en.questionOf(3, 10)).toBe('Question 3 of 10');
    expect(ui.en.examMeta(40, 45, 75)).toContain('75%');
    expect(ui.en.confirmFinish(2)).toContain('2');
  });
});
