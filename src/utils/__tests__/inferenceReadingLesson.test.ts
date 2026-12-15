import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('inference reading pack', () => {
  it('adds one ready B2 reading lesson after the register vocabulary lesson', () => {
    const lesson = getLessonById('advanced-44');
    expect(lesson?.titleEn).toContain('Infer What the Text Suggests');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(44);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-44')).toHaveLength(1);
    expect(getNextLessonId('advanced-43')).toBe('advanced-44');
    expect(getNextLessonId('advanced-44')).toBe('advanced-45');
  });
  it('contains examples, practice, a writing task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-44');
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
    const lesson = getLessonById('advanced-44');
    expect(lesson && skillForLesson(lesson)).toBe('Reading');
    const found = filterLessons(ALL_LESSONS, { query: 'infer what the text suggests', level: 'B2', skill: 'Reading', savedOnly: false, savedLessonIds: [] });
    expect(found.map((i) => i.id)).toContain('advanced-44');
  });
});
