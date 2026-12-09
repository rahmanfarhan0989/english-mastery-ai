import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';
import { evaluatePlacement } from '../placement';

describe('A2 everyday English quiz pack', () => {
  it('adds one ready Builder lesson in sequence without duplicates', () => {
    const lesson = getLessonById('builder-14');
    expect(lesson?.titleEn).toContain('A2 Everyday English Check');
    expect(lesson?.courseId).toBe('builder');
    expect(lesson?.order).toBe(14);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'builder-14')).toHaveLength(1);
    expect(getNextLessonId('builder-13')).toBe('builder-14');
    expect(getNextLessonId('builder-14')).toBe('communicator-1');
  });

  it('contains review examples, practice, task and answerable quiz questions', () => {
    const lesson = getLessonById('builder-14');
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

  it('is findable in My Learning as A2 quiz and unlocks at B1 placement', () => {
    const lesson = getLessonById('builder-14');
    expect(lesson && skillForLesson(lesson)).toBe('Quiz');
    const found = filterLessons(ALL_LESSONS, {
      query: 'everyday english check',
      level: 'A2',
      skill: 'Quiz',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('builder-14');

    const placement = evaluatePlacement(
      [{ id: 'q1', section: 'listening', difficulty: 3, prompt: 'Q', promptBn: 'Q', options: ['a'], answer: 'a' }],
      { q1: 'a' },
    );
    expect(placement.unlockedLessonIds).toContain('builder-14');
  });
});
