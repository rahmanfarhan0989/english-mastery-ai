import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('Wish and if only grammar pack', () => {
  it('adds one ready B2 grammar lesson after IELTS Speaking Part 2', () => {
    const lesson = getLessonById('advanced-41');
    expect(lesson?.titleEn).toContain('Wish and If Only');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(41);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-41')).toHaveLength(1);
    expect(getNextLessonId('advanced-40')).toBe('advanced-41');
    expect(getNextLessonId('advanced-41')).toBe('advanced-42');
  });
  it('contains examples, practice, a writing task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-41');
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
  it('is findable in My Learning as B2 grammar', () => {
    const lesson = getLessonById('advanced-41');
    expect(lesson && skillForLesson(lesson)).toBe('Grammar');
    const found = filterLessons(ALL_LESSONS, { query: 'wish and if only', level: 'B2', skill: 'Grammar', savedOnly: false, savedLessonIds: [] });
    expect(found.map((i) => i.id)).toContain('advanced-41');
  });
});
