import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';
import { evaluatePlacement } from '../placement';

describe('B1 present perfect grammar pack', () => {
  it('turns the Communicator placeholder into one ready lesson in sequence', () => {
    const lesson = getLessonById('communicator-1');
    expect(lesson?.titleEn).toContain('Present Perfect');
    expect(lesson?.courseId).toBe('communicator');
    expect(lesson?.order).toBe(1);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'communicator-1')).toHaveLength(1);
    expect(getNextLessonId('builder-15')).toBe('communicator-1');
    expect(getNextLessonId('communicator-1')).toBe('communicator-2');
  });

  it('contains examples, practice, task and answerable quiz questions', () => {
    const lesson = getLessonById('communicator-1');
    expect(lesson?.stages.examples.items.length).toBeGreaterThanOrEqual(8);
    expect(lesson?.stages.practice.drills.map((drill) => drill.type)).toEqual([
      'listen_type',
      'fill_blank',
      'speak_check',
    ]);
    expect(lesson?.stages.quiz.questions).toHaveLength(5);
    for (const question of lesson?.stages.quiz.questions ?? []) {
      expect(question.explanationEn.length).toBeGreaterThan(0);
      if (question.type === 'mcq') {
        expect(question.options).toContain(question.answer);
      }
    }
    expect(JSON.stringify(lesson)).not.toContain('/app/');
  });

  it('is findable in My Learning as B1 grammar and unlocks at B1 placement', () => {
    const lesson = getLessonById('communicator-1');
    expect(lesson && skillForLesson(lesson)).toBe('Grammar');
    const found = filterLessons(ALL_LESSONS, {
      query: 'present perfect',
      level: 'B1',
      skill: 'Grammar',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('communicator-1');

    const placement = evaluatePlacement(
      [{ id: 'q1', section: 'listening', difficulty: 3, prompt: 'Q', promptBn: 'Q', options: ['a'], answer: 'a' }],
      { q1: 'a' },
    );
    // difficulty-3 correct answer alone scores 100% (B2), which also unlocks it
    expect(placement.unlockedLessonIds).toContain('communicator-1');
  });
});
