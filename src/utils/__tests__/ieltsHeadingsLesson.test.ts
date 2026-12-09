import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';
import { evaluatePlacement } from '../placement';

describe('IELTS starter matching headings pack', () => {
  it('adds one ready Builder lesson in sequence without duplicates', () => {
    const lesson = getLessonById('builder-15');
    expect(lesson?.titleEn).toContain('Matching Headings by Main Idea');
    expect(lesson?.courseId).toBe('builder');
    expect(lesson?.order).toBe(15);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'builder-15')).toHaveLength(1);
    expect(getNextLessonId('builder-14')).toBe('builder-15');
    expect(getNextLessonId('builder-15')).toBe('communicator-1');
  });

  it('contains original paragraphs, practice, task and answerable quiz questions', () => {
    const lesson = getLessonById('builder-15');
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
    expect(JSON.stringify(lesson).toLowerCase()).not.toContain('guaranteed');
  });

  it('is findable in My Learning as A2 reading and unlocks at B1 placement', () => {
    const lesson = getLessonById('builder-15');
    expect(lesson && skillForLesson(lesson)).toBe('Reading');
    const found = filterLessons(ALL_LESSONS, {
      query: 'matching headings',
      level: 'A2',
      skill: 'Reading',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('builder-15');

    const placement = evaluatePlacement(
      [{ id: 'q1', section: 'listening', difficulty: 3, prompt: 'Q', promptBn: 'Q', options: ['a'], answer: 'a' }],
      { q1: 'a' },
    );
    expect(placement.unlockedLessonIds).toContain('builder-15');
  });
});
