import { describe, expect, it } from 'vitest';
import {
  addMistake,
  DAILY_PLAN_STEPS,
  EMPTY_PERSONAL_PLATFORM,
  isMistakeFixed,
  parsePersonalPlatformState,
  practiseMistake,
  toggleChallengeDay,
  toggleDailyCheck,
} from '../../data/personalPlatform';

describe('personal platform state', () => {
  it('daily plan is 30 minutes across 4 steps', () => {
    expect(DAILY_PLAN_STEPS).toHaveLength(4);
    expect(DAILY_PLAN_STEPS.reduce((sum, step) => sum + step.minutes, 0)).toBe(30);
  });

  it('parses empty and broken storage safely', () => {
    expect(parsePersonalPlatformState(null)).toEqual(EMPTY_PERSONAL_PLATFORM);
    expect(parsePersonalPlatformState('not json')).toEqual(EMPTY_PERSONAL_PLATFORM);
  });

  it('toggles daily checks per date', () => {
    const once = toggleDailyCheck(EMPTY_PERSONAL_PLATFORM, '2026-12-29', 'listening');
    expect(once.dailyChecks['2026-12-29'].listening).toBe(true);
    const twice = toggleDailyCheck(once, '2026-12-29', 'listening');
    expect(twice.dailyChecks['2026-12-29'].listening).toBe(false);
  });

  it('challenge day toggle records the start date once', () => {
    const started = toggleChallengeDay(EMPTY_PERSONAL_PLATFORM, 1, '2026-12-29T00:00:00.000Z');
    expect(started.challengeDays['1']).toBe(true);
    expect(started.challengeStartedAt).toBe('2026-12-29T00:00:00.000Z');
  });

  it('mistake needs 2 correct practices to count as fixed, duplicates rejected', () => {
    const added = addMistake(
      EMPTY_PERSONAL_PLATFORM,
      'I am go to market',
      'I am going to the market',
      '',
      '2026-12-29T00:00:00.000Z',
    );
    expect(added.mistakes).toHaveLength(1);
    const duplicate = addMistake(added, 'i am go to market', 'x', '');
    expect(duplicate.mistakes).toHaveLength(1);

    const id = added.mistakes[0].id;
    const once = practiseMistake(added, id);
    expect(isMistakeFixed(once.mistakes[0])).toBe(false);
    const twice = practiseMistake(once, id);
    expect(isMistakeFixed(twice.mistakes[0])).toBe(true);
  });
});
