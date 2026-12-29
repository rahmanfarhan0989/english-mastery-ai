import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('for-and-against essay writing pack', () => {
  it('adds one ready B2 writing lesson after compare two sources', () => {
    const lesson = getLessonById('advanced-69');
    expect(lesson?.titleEn).toContain('Writing: Write a For-and-Against Essay');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(69);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-69')).toHaveLength(1);
    expect(getNextLessonId('advanced-68')).toBe('advanced-69');
    expect(getNextLessonId('advanced-69')).toBe('advanced-70');
  });
  it('contains examples, practice, a writing task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-69');
    expect(lesson?.stages.examples.items.length).toBeGreaterThanOrEqual(8);
    expect(lesson?.stages.practice.drills.map((d) => d.type)).toEqual(['listen_type','fill_blank','speak_check']);
    expect(lesson?.stages.task.mode).toBe('writing');
    expect(lesson?.stages.quiz.questions).toHaveLength(5);
    for (const q of lesson?.stages.quiz.questions ?? []) {
      expect(q.explanationEn.length).toBeGreaterThan(0);
      if (q.type === 'mcq') expect(q.options).toContain(q.answer);
    }
    expect(JSON.stringify(lesson)).not.toContain('/app/');
  });
  it('is findable in My Learning as B2 writing', () => {
    const lesson = getLessonById('advanced-69');
    expect(lesson && skillForLesson(lesson)).toBe('Writing');
    const found = filterLessons(ALL_LESSONS, { query: 'for-and-against essay', level: 'B2', skill: 'Writing', savedOnly: false, savedLessonIds: [] });
    expect(found.map((i) => i.id)).toContain('advanced-69');
  });
});
