import { describe, expect, it } from 'vitest';
import { PLACEMENT_QUESTIONS } from '../../data/placementTest';
import { evaluatePlacement } from '../placement';

describe('Placement Test evaluation', () => {
  it('assigns A0-A1 when score is low and unlocks foundation-1', () => {
    const res = evaluatePlacement(PLACEMENT_QUESTIONS, {});
    expect(res.scorePct).toBe(0);
    expect(res.level).toBe('A0-A1');
    expect(res.unlockedLessonIds).toEqual(['foundation-1']);
  });

  it('assigns B2 and unlocks Foundation + Builder when all answers are correct', () => {
    const allCorrect: Record<string, string> = {};
    for (const q of PLACEMENT_QUESTIONS) {
      allCorrect[q.id] = q.answer;
    }
    const res = evaluatePlacement(PLACEMENT_QUESTIONS, allCorrect);
    expect(res.scorePct).toBe(100);
    expect(res.level).toBe('B2');
    expect(res.unlockedLessonIds).toContain('foundation-7');
    expect(res.unlockedLessonIds).toContain('builder-8');
    expect(res.unlockedLessonIds).toContain('advanced-1');
  });
});
