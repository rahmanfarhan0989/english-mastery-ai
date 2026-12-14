import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('register vocabulary pack', () => {
  it('adds one ready B2 vocabulary lesson after the phone message lesson', () => {
    const lesson = getLessonById('advanced-43');
    expect(lesson?.titleEn).toContain('Right Register');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(43);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-43')).toHaveLength(1);
    expect(getNextLessonId('advanced-42')).toBe('advanced-43');
    expect(getNextLessonId('advanced-43')).toBe('advanced-44');
  });
  it('contains examples, practice, a writing task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-43');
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
  it('is findable in My Learning as B2 vocabulary', () => {
    const lesson = getLessonById('advanced-43');
    expect(lesson && skillForLesson(lesson)).toBe('Vocabulary');
    const found = filterLessons(ALL_LESSONS, { query: 'right register', level: 'B2', skill: 'Vocabulary', savedOnly: false, savedLessonIds: [] });
    expect(found.map((i) => i.id)).toContain('advanced-43');
  });
});
