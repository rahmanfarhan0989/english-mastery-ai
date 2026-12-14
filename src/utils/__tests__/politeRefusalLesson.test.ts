import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('polite refusal pack', () => {
  it('adds one ready B2 communication lesson after the article writing lesson', () => {
    const lesson = getLessonById('advanced-38');
    expect(lesson?.titleEn).toContain('Say No Politely');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(38);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-38')).toHaveLength(1);
    expect(getNextLessonId('advanced-37')).toBe('advanced-38');
    expect(getNextLessonId('advanced-38')).toBe('advanced-39');
  });
  it('contains examples, practice, a speaking task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-38');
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
  it('is findable in My Learning as B2 conversation', () => {
    const lesson = getLessonById('advanced-38');
    expect(lesson && skillForLesson(lesson)).toBe('Conversation');
    const found = filterLessons(ALL_LESSONS, { query: 'say no politely', level: 'B2', skill: 'Conversation', savedOnly: false, savedLessonIds: [] });
    expect(found.map((i) => i.id)).toContain('advanced-38');
  });
});
