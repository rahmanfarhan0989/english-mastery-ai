import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('Storytelling speaking pack', () => {
  it('adds one ready B2 speaking lesson after modal deduction', () => {
    const lesson = getLessonById('advanced-50');
    expect(lesson?.titleEn).toContain('Tell a Short Story');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(50);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-50')).toHaveLength(1);
    expect(getNextLessonId('advanced-49')).toBe('advanced-50');
    expect(getNextLessonId('advanced-50')).toBe('advanced-51');
  });
  it('contains examples, practice, a speaking task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-50');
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
    const lesson = getLessonById('advanced-50');
    expect(lesson && skillForLesson(lesson)).toBe('Speaking');
    const found = filterLessons(ALL_LESSONS, { query: 'tell a short story', level: 'B2', skill: 'Speaking', savedOnly: false, savedLessonIds: [] });
    expect(found.map((i) => i.id)).toContain('advanced-50');
  });
});
