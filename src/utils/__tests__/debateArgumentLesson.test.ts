import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('B2 debate and argument pack', () => {
  it('adds one ready communication lesson in sequence after formal writing', () => {
    const lesson = getLessonById('advanced-8');
    expect(lesson?.titleEn).toContain('Debate and Argue Your Point');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(8);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-8')).toHaveLength(1);
    expect(getNextLessonId('advanced-7')).toBe('advanced-8');
    expect(getNextLessonId('advanced-8')).toBe('advanced-11');
  });

  it('contains examples, practice, a speaking task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-8');
    expect(lesson?.stages.examples.items.length).toBeGreaterThanOrEqual(8);
    expect(lesson?.stages.practice.drills.map((drill) => drill.type)).toEqual([
      'listen_type',
      'fill_blank',
      'speak_check',
    ]);
    expect(lesson?.stages.task.mode).toBe('speaking');
    expect(lesson?.stages.quiz.questions).toHaveLength(5);
    for (const question of lesson?.stages.quiz.questions ?? []) {
      expect(question.explanationEn.length).toBeGreaterThan(0);
      if (question.type === 'mcq') {
        expect(question.options).toContain(question.answer);
      }
    }
    expect(JSON.stringify(lesson)).not.toContain('/app/');
  });

  it('is findable in My Learning as B2 conversation', () => {
    const lesson = getLessonById('advanced-8');
    expect(lesson && skillForLesson(lesson)).toBe('Conversation');
    const found = filterLessons(ALL_LESSONS, {
      query: 'debate',
      level: 'B2',
      skill: 'Conversation',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('advanced-8');
  });
});
