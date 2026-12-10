import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('B2 talk listening pack', () => {
  it('adds one ready listening lesson in sequence after workplace collocations', () => {
    const lesson = getLessonById('advanced-10');
    expect(lesson?.titleEn).toContain('Follow a Talk for Main Points');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(10);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-10')).toHaveLength(1);
    expect(getNextLessonId('advanced-5')).toBe('advanced-10');
    expect(getNextLessonId('advanced-10')).toBe('advanced-7');
  });

  it('contains examples, practice, a writing task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-10');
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

  it('is findable in My Learning as B2 listening', () => {
    const lesson = getLessonById('advanced-10');
    expect(lesson && skillForLesson(lesson)).toBe('Listening');
    const found = filterLessons(ALL_LESSONS, {
      query: 'follow a talk',
      level: 'B2',
      skill: 'Listening',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('advanced-10');
  });
});
