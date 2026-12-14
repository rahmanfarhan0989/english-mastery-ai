import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('causative have something done grammar pack', () => {
  it('adds one ready B2 grammar lesson after the IELTS true false not given lesson', () => {
    const lesson = getLessonById('advanced-33');
    expect(lesson?.titleEn).toContain('Have Something Done');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(33);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-33')).toHaveLength(1);
    expect(getNextLessonId('advanced-32')).toBe('advanced-33');
    expect(getNextLessonId('advanced-33')).toBe('advanced-34');
  });
  it('contains examples, practice, a writing task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-33');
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
    const lesson = getLessonById('advanced-33');
    expect(lesson && skillForLesson(lesson)).toBe('Grammar');
    const found = filterLessons(ALL_LESSONS, { query: 'have something done', level: 'B2', skill: 'Grammar', savedOnly: false, savedLessonIds: [] });
    expect(found.map((i) => i.id)).toContain('advanced-33');
  });
});
