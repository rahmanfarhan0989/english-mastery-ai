import { describe, expect, it } from 'vitest';
import { listEnglishVoices } from '../speech';

describe('natural voice picker', () => {
  it('returns an empty list safely without speechSynthesis voices', () => {
    expect(Array.isArray(listEnglishVoices())).toBe(true);
  });
});
