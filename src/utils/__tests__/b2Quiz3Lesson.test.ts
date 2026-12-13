import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('b2 third check quiz pack', () => {
  it('adds one ready B2 quiz lesson after polite complaint communication', () => {
    const lesson = getLessonById('advanced-23');
    expect(lesson?.titleEn).toContain('B2 Third Check');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(23);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-23')).toHaveLength(1);
    expect(getNextLessonId('advanced-22')).toBe('advanced-23');
    expect(getNextLessonId('advanced-23')).toBe('advanced-24');
  });
  it('contains examples, practice, a writing task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-23');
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
  it('is findable in My Learning as B2 quiz', () => {
    const lesson = getLessonById('advanced-23');
    expect(lesson && skillForLesson(lesson)).toBe('Quiz');
    const found = filterLessons(ALL_LESSONS, { query: 'b2 third check', level: 'B2', skill: 'Quiz', savedOnly: false, savedLessonIds: [] });
    expect(found.map((i) => i.id)).toContain('advanced-23');
  });
});
