import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('B1 conditional speaking dialogue pack', () => {
  it('turns the Communicator conditional placeholder into one ready speaking lesson in sequence', () => {
    const lesson = getLessonById('communicator-10');
    expect(lesson?.titleEn).toContain('Plans with If');
    expect(lesson?.courseId).toBe('communicator');
    expect(lesson?.order).toBe(10);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'communicator-10')).toHaveLength(1);
    expect(getNextLessonId('communicator-9')).toBe('communicator-10');
    expect(getNextLessonId('communicator-10')).toBe('communicator-11');
  });

  it('contains dialogue examples, practice, speaking task and answerable quiz questions', () => {
    const lesson = getLessonById('communicator-10');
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

  it('is findable in My Learning as B1 conversation', () => {
    const lesson = getLessonById('communicator-10');
    expect(lesson && skillForLesson(lesson)).toBe('Conversation');
    const found = filterLessons(ALL_LESSONS, {
      query: 'plans with if',
      level: 'B1',
      skill: 'Conversation',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('communicator-10');
  });
});
