import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('B2 relative clauses pack', () => {
  it('turns the relative clauses placeholder into one ready grammar lesson in sequence', () => {
    const lesson = getLessonById('advanced-1');
    expect(lesson?.titleEn).toContain('Relative Clauses');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(1);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-1')).toHaveLength(1);
    expect(getNextLessonId('communicator-16')).toBe('advanced-1');
    // Reported speech follows relative clauses; the Advanced path now starts with a real lesson.
    expect(getNextLessonId('advanced-1')).toBe('advanced-2');
  });

  it('contains examples, practice, a task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-1');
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

  it('is findable in My Learning as B2 grammar', () => {
    const lesson = getLessonById('advanced-1');
    expect(lesson && skillForLesson(lesson)).toBe('Grammar');
    const found = filterLessons(ALL_LESSONS, {
      query: 'relative clauses',
      level: 'B2',
      skill: 'Grammar',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('advanced-1');
  });
});
