import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('IELTS true false not given reading pack', () => {
  it('adds one ready B2 IELTS reading lesson after the B2 fourth check quiz', () => {
    const lesson = getLessonById('advanced-32');
    expect(lesson?.titleEn).toContain('True, False or Not Given');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(32);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-32')).toHaveLength(1);
    expect(getNextLessonId('advanced-31')).toBe('advanced-32');
    expect(getNextLessonId('advanced-32')).toBe('advanced-33');
  });
  it('contains examples, practice, a writing task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-32');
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
    const lesson = getLessonById('advanced-32');
    expect(lesson && skillForLesson(lesson)).toBe('Reading');
    const found = filterLessons(ALL_LESSONS, { query: 'true, false or not given', level: 'B2', skill: 'Reading', savedOnly: false, savedLessonIds: [] });
    expect(found.map((i) => i.id)).toContain('advanced-32');
  });
});
