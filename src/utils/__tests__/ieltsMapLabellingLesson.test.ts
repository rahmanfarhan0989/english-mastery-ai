import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('ielts map labelling lesson pack', () => {
  it('adds one ready B2 IELTS listening lesson after the B2 third check quiz', () => {
    const lesson = getLessonById('advanced-24');
    expect(lesson?.titleEn).toContain('Map & Plan Labelling');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(24);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-24')).toHaveLength(1);
    expect(getNextLessonId('advanced-23')).toBe('advanced-24');
    expect(getNextLessonId('advanced-24')).toBe('advanced-25');
  });
  it('contains examples, practice, a writing task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-24');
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
    const lesson = getLessonById('advanced-24');
    expect(lesson && skillForLesson(lesson)).toBe('Listening');
    const found = filterLessons(ALL_LESSONS, { query: 'map & plan labelling', level: 'B2', skill: 'Listening', savedOnly: false, savedLessonIds: [] });
    expect(found.map((i) => i.id)).toContain('advanced-24');
  });
});
