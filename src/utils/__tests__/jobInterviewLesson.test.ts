import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('job interview speaking pack', () => {
  it('adds one ready B2 speaking lesson after summary completion', () => {
    const lesson = getLessonById('advanced-19');
    expect(lesson?.titleEn).toContain('Job Interview Questions');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(19);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-19')).toHaveLength(1);
    expect(getNextLessonId('advanced-18')).toBe('advanced-19');
    expect(getNextLessonId('advanced-19')).toBe('advanced-20');
  });

  it('contains a dialogue, practice, a speaking task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-19');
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

  it('is findable in My Learning as B2 speaking', () => {
    const lesson = getLessonById('advanced-19');
    expect(lesson && skillForLesson(lesson)).toBe('Speaking');
    const found = filterLessons(ALL_LESSONS, {
      query: 'job interview questions',
      level: 'B2',
      skill: 'Speaking',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('advanced-19');
  });
});
