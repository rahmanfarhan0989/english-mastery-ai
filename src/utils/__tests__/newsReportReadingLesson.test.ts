import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('news report reading pack', () => {
  it('adds one ready B2 reading lesson after technology vocabulary', () => {
    const lesson = getLessonById('advanced-60');
    expect(lesson?.titleEn).toContain('Read a News Report');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(60);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-60')).toHaveLength(1);
    expect(getNextLessonId('advanced-59')).toBe('advanced-60');
    expect(getNextLessonId('advanced-60')).toBe('advanced-61');
  });
  it('contains examples, practice, a writing task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-60');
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
  it('is findable in My Learning as B2 reading', () => {
    const lesson = getLessonById('advanced-60');
    expect(lesson && skillForLesson(lesson)).toBe('Reading');
    const found = filterLessons(ALL_LESSONS, { query: 'news report', level: 'B2', skill: 'Reading', savedOnly: false, savedLessonIds: [] });
    expect(found.map((i) => i.id)).toContain('advanced-60');
  });
});
