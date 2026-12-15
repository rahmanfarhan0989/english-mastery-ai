import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('IELTS Listening multiple choice pack', () => {
  it('adds one ready B2 IELTS listening lesson after the B2 eighth check', () => {
    const lesson = getLessonById('advanced-64');
    expect(lesson?.titleEn).toContain('IELTS Listening: Multiple Choice');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(64);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-64')).toHaveLength(1);
    expect(getNextLessonId('advanced-63')).toBe('advanced-64');
    expect(getNextLessonId('advanced-64')).toBe('advanced-65');
  });
  it('contains examples, practice, a writing task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-64');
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
  it('is findable in My Learning as B2 listening', () => {
    const lesson = getLessonById('advanced-64');
    expect(lesson && skillForLesson(lesson)).toBe('Listening');
    const found = filterLessons(ALL_LESSONS, { query: 'ielts listening: multiple choice', level: 'B2', skill: 'Listening', savedOnly: false, savedLessonIds: [] });
    expect(found.map((i) => i.id)).toContain('advanced-64');
  });
});
