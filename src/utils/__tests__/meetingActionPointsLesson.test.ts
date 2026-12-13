import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('B2 meeting action points communication pack', () => {
  it('adds one ready communication lesson after the opinion essay writing lesson', () => {
    const lesson = getLessonById('advanced-16');
    expect(lesson?.titleEn).toContain('Action Points');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(16);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-16')).toHaveLength(1);
    expect(getNextLessonId('advanced-15')).toBe('advanced-16');
    expect(getNextLessonId('advanced-16')).toBe('advanced-17');
  });

  it('contains examples, practice, a speaking task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-16');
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
    const lesson = getLessonById('advanced-16');
    expect(lesson && skillForLesson(lesson)).toBe('Conversation');
    const found = filterLessons(ALL_LESSONS, {
      query: 'action points',
      level: 'B2',
      skill: 'Conversation',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('advanced-16');
  });
});
