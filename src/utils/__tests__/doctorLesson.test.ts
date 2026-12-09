import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';
import { evaluatePlacement } from '../placement';

describe('A2 doctor lesson pack', () => {
  it('adds one ready Builder lesson in sequence without duplicates', () => {
    const lesson = getLessonById('builder-9');
    expect(lesson?.titleEn).toContain('At the Doctor');
    expect(lesson?.courseId).toBe('builder');
    expect(lesson?.order).toBe(9);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'builder-9')).toHaveLength(1);
    expect(getNextLessonId('builder-8')).toBe('builder-9');
    expect(getNextLessonId('builder-9')).toBe('communicator-1');
  });

  it('contains dialogue, practice, task and answerable quiz questions', () => {
    const lesson = getLessonById('builder-9');
    expect(lesson?.stages.examples.items.length).toBeGreaterThanOrEqual(8);
    expect(lesson?.stages.practice.drills.map((drill) => drill.type)).toEqual([
      'listen_type',
      'speak_check',
      'fill_blank',
    ]);
    expect(lesson?.stages.task.promptEn).toContain('Writing:');
    for (const question of lesson?.stages.quiz.questions ?? []) {
      expect(question.explanationEn.length).toBeGreaterThan(0);
      if (question.type === 'mcq') {
        expect(question.options).toContain(question.answer);
      }
    }
    expect(JSON.stringify(lesson)).not.toContain('/app/');
  });

  it('is findable in My Learning as A2 speaking and unlocks at B1 placement', () => {
    const lesson = getLessonById('builder-9');
    expect(lesson && skillForLesson(lesson)).toBe('Speaking');
    const found = filterLessons(ALL_LESSONS, {
      query: 'doctor',
      level: 'A2',
      skill: 'Speaking',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('builder-9');

    const placement = evaluatePlacement(
      [{ id: 'q1', section: 'speaking', difficulty: 3, prompt: 'Q', promptBn: 'Q', options: ['a'], answer: 'a' }],
      { q1: 'a' },
    );
    expect(placement.unlockedLessonIds).toContain('builder-9');
  });
});
