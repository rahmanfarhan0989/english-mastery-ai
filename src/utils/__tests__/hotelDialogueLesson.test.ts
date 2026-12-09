import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('B1 hotel speaking dialogue pack', () => {
  it('turns the Communicator modal placeholder into one ready speaking lesson in sequence', () => {
    const lesson = getLessonById('communicator-2');
    expect(lesson?.titleEn).toContain('Hotel Problem');
    expect(lesson?.courseId).toBe('communicator');
    expect(lesson?.order).toBe(2);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'communicator-2')).toHaveLength(1);
    expect(getNextLessonId('communicator-1')).toBe('communicator-2');
    expect(getNextLessonId('communicator-2')).toBe('communicator-3');
  });

  it('contains dialogue examples, practice, speaking task and answerable quiz questions', () => {
    const lesson = getLessonById('communicator-2');
    expect(lesson?.stages.examples.items.length).toBeGreaterThanOrEqual(8);
    expect(lesson?.stages.practice.drills.map((drill) => drill.type)).toEqual([
      'listen_type',
      'fill_blank',
      'speak_check',
    ]);
    expect(lesson?.stages.task.mode).toBe('speaking');
    expect(lesson?.stages.quiz.questions).toHaveLength(5);
    for (const question of lesson?.stages.quiz.questions ?? []) {
      expect(question.explanationEn.length).toBeGreaterThan(0);
      if (question.type === 'mcq') {
        expect(question.options).toContain(question.answer);
      }
    }
    expect(JSON.stringify(lesson)).not.toContain('/app/');
  });

  it('is findable in My Learning as B1 speaking', () => {
    const lesson = getLessonById('communicator-2');
    expect(lesson && skillForLesson(lesson)).toBe('Speaking');
    const found = filterLessons(ALL_LESSONS, {
      query: 'hotel problem',
      level: 'B1',
      skill: 'Speaking',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('communicator-2');
  });
});
