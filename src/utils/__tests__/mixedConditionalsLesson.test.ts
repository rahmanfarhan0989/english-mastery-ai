import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('mixed conditionals pack', () => {
  it('replaces the advanced-3 placeholder with one ready grammar lesson', () => {
    const lesson = getLessonById('advanced-3');
    expect(lesson?.titleEn).toContain('Mixed Conditionals');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(3);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-3')).toHaveLength(1);
    expect(getNextLessonId('advanced-2')).toBe('advanced-3');
    expect(getNextLessonId('advanced-3')).toBe('advanced-4');
  });

  it('contains examples, practice, a writing task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-3');
    expect(lesson?.stages.examples.items.length).toBeGreaterThanOrEqual(8);
    expect(lesson?.stages.practice.drills.map((drill) => drill.type)).toEqual([
      'listen_type',
      'fill_blank',
      'speak_check',
    ]);
    expect(lesson?.stages.task.mode).toBe('writing');
    expect(lesson?.stages.quiz.questions).toHaveLength(5);
    for (const question of lesson?.stages.quiz.questions ?? []) {
      expect(question.explanationEn.length).toBeGreaterThan(0);
      if (question.type === 'mcq') {
        expect(question.options).toContain(question.answer);
      }
    }
    expect(JSON.stringify(lesson)).not.toContain('/app/');
  });

  it('is findable in My Learning as B2 grammar', () => {
    const lesson = getLessonById('advanced-3');
    expect(lesson && skillForLesson(lesson)).toBe('Grammar');
    const found = filterLessons(ALL_LESSONS, {
      query: 'mixed conditionals',
      level: 'B2',
      skill: 'Grammar',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('advanced-3');
  });
});
