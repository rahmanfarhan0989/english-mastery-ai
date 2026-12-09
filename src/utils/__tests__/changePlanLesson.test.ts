import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';
import { evaluatePlacement } from '../placement';

describe('A2 change-a-plan communication pack', () => {
  it('adds one ready Builder lesson in sequence without duplicates', () => {
    const lesson = getLessonById('builder-13');
    expect(lesson?.titleEn).toContain('Change a Plan Politely');
    expect(lesson?.courseId).toBe('builder');
    expect(lesson?.order).toBe(13);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'builder-13')).toHaveLength(1);
    expect(getNextLessonId('builder-12')).toBe('builder-13');
    expect(getNextLessonId('builder-13')).toBe('communicator-1');
  });

  it('contains dialogue, practice, task and answerable quiz questions', () => {
    const lesson = getLessonById('builder-13');
    expect(lesson?.stages.examples.items.length).toBeGreaterThanOrEqual(8);
    expect(lesson?.stages.practice.drills.map((drill) => drill.type)).toEqual([
      'listen_type',
      'fill_blank',
      'speak_check',
    ]);
    expect(lesson?.stages.task.promptEn).toContain('change a plan');
    for (const question of lesson?.stages.quiz.questions ?? []) {
      expect(question.explanationEn.length).toBeGreaterThan(0);
      if (question.type === 'mcq') {
        expect(question.options).toContain(question.answer);
      }
    }
    expect(JSON.stringify(lesson)).not.toContain('/app/');
  });

  it('is findable in My Learning as A2 conversation and unlocks at B1 placement', () => {
    const lesson = getLessonById('builder-13');
    expect(lesson && skillForLesson(lesson)).toBe('Conversation');
    const found = filterLessons(ALL_LESSONS, {
      query: 'change a plan',
      level: 'A2',
      skill: 'Conversation',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('builder-13');

    const placement = evaluatePlacement(
      [{ id: 'q1', section: 'listening', difficulty: 3, prompt: 'Q', promptBn: 'Q', options: ['a'], answer: 'a' }],
      { q1: 'a' },
    );
    expect(placement.unlockedLessonIds).toContain('builder-13');
  });
});
