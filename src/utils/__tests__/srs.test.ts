import { describe, expect, it } from 'vitest';
import { advanceSrsItem, getDueSrsItems, scheduleWrongItem } from '../srs';
import type { QuizQuestion } from '../../types/domain';

describe('Spaced Repetition (1, 3, 7, 14 days)', () => {
  const sampleQ: QuizQuestion = {
    id: 'q1',
    lessonId: 'foundation-7',
    type: 'mcq',
    prompt: 'My father ___ in a school.',
    answer: 'teaches',
    explanationBn: '3rd person singular',
    explanationEn: '3rd person singular',
  };

  it('schedules wrong answers at 1 day and advances 1 -> 3 -> 7 -> 14 on correct reviews', () => {
    const day0 = new Date('2026-12-08T10:00:00.000Z');
    const item1 = scheduleWrongItem(sampleQ, day0);
    expect(item1.intervalDays).toBe(1);

    const item3 = advanceSrsItem(item1, true, day0);
    expect(item3.intervalDays).toBe(3);

    const item7 = advanceSrsItem(item3, true, day0);
    expect(item7.intervalDays).toBe(7);

    const item14 = advanceSrsItem(item7, true, day0);
    expect(item14.intervalDays).toBe(14);

    // Stays at 14 if correct again
    const item14Again = advanceSrsItem(item14, true, day0);
    expect(item14Again.intervalDays).toBe(14);

    // Resets to 1 if wrong
    const resetItem = advanceSrsItem(item14, false, day0);
    expect(resetItem.intervalDays).toBe(1);
    expect(resetItem.repetitions).toBe(0);
  });

  it('filters due items based on nextReviewAt', () => {
    const day0 = new Date('2026-12-08T10:00:00.000Z');
    const item = scheduleWrongItem(sampleQ, day0);

    expect(getDueSrsItems([item], day0)).toHaveLength(0);
    const day2 = new Date('2026-12-10T10:00:00.000Z');
    expect(getDueSrsItems([item], day2)).toHaveLength(1);
  });
});
