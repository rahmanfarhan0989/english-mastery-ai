import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('B2 everyday English quiz pack', () => {
  it('adds one ready quiz lesson after debate, before reported speech', () => {
    const lesson = getLessonById('advanced-11');
    expect(lesson?.titleEn).toContain('Quiz: B2 Everyday English Check');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(11);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-11')).toHaveLength(1);
    expect(getNextLessonId('advanced-8')).toBe('advanced-11');
    expect(getNextLessonId('advanced-11')).toBe('advanced-12');
  });

  it('contains examples, practice, a task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-11');
    expect(lesson?.stages.examples.items.length).toBeGreaterThanOrEqual(8);
    expect(lesson?.stages.practice.drills.map((drill) => drill.type)).toEqual([
      'listen_type',
      'fill_blank',
      'speak_check',
    ]);
    expect(lesson?.stages.task.mode).toBe('writing');
    expect(lesson?.stages.quiz.questions).toHaveLength(5);
    for (const question of lesson?.stages.quiz.questions ?? []) {
      expect(question.explanationEn.length).toBeGreaterThan(0);
      if (question.type === 'mcq') {
        expect(question.options).toContain(question.answer);
      }
    }
    expect(JSON.stringify(lesson)).not.toContain('/app/');
  });

  it('is findable in My Learning as B2 quiz', () => {
    const lesson = getLessonById('advanced-11');
    expect(lesson && skillForLesson(lesson)).toBe('Quiz');
    const found = filterLessons(ALL_LESSONS, {
      query: 'b2 everyday english check',
      level: 'B2',
      skill: 'Quiz',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('advanced-11');
  });
});
