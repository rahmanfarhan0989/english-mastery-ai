import { describe, expect, it } from 'vitest';
import {
  buildDailyMission,
  EXPERT_ROADMAP_LEVELS,
  parseErrorLog,
  roadmapLevelForProfile,
} from '../../data/expertRoadmap';

describe('expert roadmap', () => {
  it('covers A1 to C1 in order with mastery gates', () => {
    expect(EXPERT_ROADMAP_LEVELS.map((level) => level.id)).toEqual(['A1', 'A2', 'B1', 'B2', 'C1']);
    expect(EXPERT_ROADMAP_LEVELS.every((level) => level.gates.length >= 4)).toBe(true);
  });

  it('maps existing profile levels onto roadmap levels', () => {
    expect(roadmapLevelForProfile('A0-A1')).toBe('A1');
    expect(roadmapLevelForProfile('B2-C1')).toBe('C1');
  });

  it('puts placement first until the student is diagnosed', () => {
    const mission = buildDailyMission({
      placementDone: false,
      dueReviews: 3,
      nextLessonTitle: 'Daily Routine',
      completedGates: 1,
      totalGates: 20,
    });
    expect(mission[0].href).toBe('/free-test');
    expect(mission.some((item) => item.title.includes('Review 3 due items'))).toBe(true);
    expect(mission.some((item) => item.title.includes('Daily Routine'))).toBe(true);
  });

  it('parses only valid saved error-log entries', () => {
    const raw = JSON.stringify([
      {
        id: '1',
        mistake: 'I am agree',
        correction: 'I agree',
        skill: 'Grammar',
        reviewed: false,
        createdAt: '2026-12-08T00:00:00.000Z',
      },
      { id: 2, mistake: 'broken' },
    ]);
    expect(parseErrorLog(raw)).toHaveLength(1);
    expect(parseErrorLog('not json')).toEqual([]);
  });
});
