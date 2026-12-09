import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';
import { evaluatePlacement } from '../placement';

describe('A2 short story writing pack', () => {
  it('adds one ready Builder lesson in sequence without duplicates', () => {
    const lesson = getLessonById('builder-12');
    expect(lesson?.titleEn).toContain('Tell a Short Story');
    expect(lesson?.courseId).toBe('builder');
    expect(lesson?.order).toBe(12);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'builder-12')).toHaveLength(1);
    expect(getNextLessonId('builder-11')).toBe('builder-12');
    expect(getNextLessonId('builder-12')).toBe('communicator-1');
  });

  it('contains examples, practice, task and answerable quiz questions', () => {
    const lesson = getLessonById('builder-12');
    expect(lesson?.stages.examples.items.length).toBeGreaterThanOrEqual(8);
    expect(lesson?.stages.practice.drills.map((drill) => drill.type)).toEqual([
      'listen_type',
      'fill_blank',
      'speak_check',
    ]);
    expect(lesson?.stages.task.promptEn).toContain('35 words or more');
    expect(lesson?.stages.task.sampleAnswer.split(/\s+/).length).toBeGreaterThanOrEqual(35);
    for (const question of lesson?.stages.quiz.questions ?? []) {
      expect(question.explanationEn.length).toBeGreaterThan(0);
      if (question.type === 'mcq') {
        expect(question.options).toContain(question.answer);
      }
    }
    expect(JSON.stringify(lesson)).not.toContain('/app/');
  });

  it('is findable in My Learning as A2 writing and unlocks at B1 placement', () => {
    const lesson = getLessonById('builder-12');
    expect(lesson && skillForLesson(lesson)).toBe('Writing');
    const found = filterLessons(ALL_LESSONS, {
      query: 'short story',
      level: 'A2',
      skill: 'Writing',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('builder-12');

    const placement = evaluatePlacement(
      [{ id: 'q1', section: 'listening', difficulty: 3, prompt: 'Q', promptBn: 'Q', options: ['a'], answer: 'a' }],
      { q1: 'a' },
    );
    expect(placement.unlockedLessonIds).toContain('builder-12');
  });
});
