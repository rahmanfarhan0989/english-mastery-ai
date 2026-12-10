import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('B2 problem-solving dialogue pack', () => {
  it('adds one ready speaking dialogue after relative clauses, before reported speech', () => {
    const lesson = getLessonById('advanced-9');
    expect(lesson?.titleEn).toContain('Discuss a Problem');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(9);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-9')).toHaveLength(1);
    expect(getNextLessonId('advanced-1')).toBe('advanced-9');
    expect(getNextLessonId('advanced-9')).toBe('advanced-5');
  });

  it('contains dialogue examples, practice, speaking task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-9');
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

  it('is findable in My Learning as B2 conversation', () => {
    const lesson = getLessonById('advanced-9');
    expect(lesson && skillForLesson(lesson)).toBe('Conversation');
    const found = filterLessons(ALL_LESSONS, {
      query: 'discuss a problem',
      level: 'B2',
      skill: 'Conversation',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('advanced-9');
  });
});
