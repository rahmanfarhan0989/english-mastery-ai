import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('IELTS Speaking Part 3 pack', () => {
  it('adds one ready B2 IELTS speaking lesson after the B2 sixth check quiz', () => {
    const lesson = getLessonById('advanced-48');
    expect(lesson?.titleEn).toContain('IELTS Speaking Part 3');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(48);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-48')).toHaveLength(1);
    expect(getNextLessonId('advanced-47')).toBe('advanced-48');
    expect(getNextLessonId('advanced-48')).toBe('advanced-49');
  });
  it('contains examples, practice, a speaking task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-48');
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
    const lesson = getLessonById('advanced-48');
    expect(lesson && skillForLesson(lesson)).toBe('Speaking');
    const found = filterLessons(ALL_LESSONS, { query: 'speaking part 3', level: 'B2', skill: 'Speaking', savedOnly: false, savedLessonIds: [] });
    expect(found.map((i) => i.id)).toContain('advanced-48');
  });
});
