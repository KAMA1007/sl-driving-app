import { afterEach, describe, expect, it, vi } from 'vitest';
import { uid } from '../lib/uid';

afterEach(() => vi.unstubAllGlobals());

describe('uid', () => {
  it('returns unique ids', () => {
    expect(uid()).not.toBe(uid());
  });
  it('works when crypto.randomUUID is unavailable (plain-http LAN testing)', () => {
    vi.stubGlobal('crypto', { getRandomValues: (a: Uint8Array) => a.fill(7) });
    expect(uid()).toMatch(/^[0-9a-f]{32}$/);
  });
  it('works without any crypto at all', () => {
    vi.stubGlobal('crypto', undefined);
    expect(uid().length).toBeGreaterThan(8);
  });
});
