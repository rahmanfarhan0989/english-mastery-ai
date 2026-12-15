import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('Explain how it works speaking dialogue pack', () => {
  it('adds one ready B2 speaking lesson after the participle clauses lesson', () => {
    const lesson = getLessonById('advanced-66');
    expect(lesson?.titleEn).toContain('Speaking Dialogue: Explain How It Works');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(66);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-66')).toHaveLength(1);
    expect(getNextLessonId('advanced-65')).toBe('advanced-66');
    expect(getNextLessonId('advanced-66')).toBe('advanced-67');
  });
  it('contains examples, practice, a speaking task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-66');
    expect(lesson?.stages.examples.items.length).toBeGreaterThanOrEqual(8);
    expect(lesson?.stages.practice.drills.map((d) => d.type)).toEqual(['listen_type','fill_blank','speak_check']);
    expect(lesson?.stages.task.mode).toBe('speaking');
    expect(lesson?.stages.quiz.questions).toHaveLength(5);
    for (const q of lesson?.stages.quiz.questions ?? []) {
      expect(q.explanationEn.length).toBeGreaterThan(0);
      if (q.type === 'mcq') expect(q.options).toContain(q.answer);
    }
    expect(JSON.stringify(lesson)).not.toContain('/app/');
  });
  it('is findable in My Learning as B2 speaking', () => {
    const lesson = getLessonById('advanced-66');
    expect(lesson && skillForLesson(lesson)).toBe('Speaking');
    const found = filterLessons(ALL_LESSONS, { query: 'explain how it works', level: 'B2', skill: 'Speaking', savedOnly: false, savedLessonIds: [] });
    expect(found.map((i) => i.id)).toContain('advanced-66');
  });
});
