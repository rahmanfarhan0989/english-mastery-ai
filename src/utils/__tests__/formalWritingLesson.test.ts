import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('B2 formal writing pack', () => {
  it('adds one ready writing lesson in sequence after talk listening', () => {
    const lesson = getLessonById('advanced-7');
    expect(lesson?.titleEn).toContain('Write a Formal Email');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(7);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-7')).toHaveLength(1);
    expect(getNextLessonId('advanced-10')).toBe('advanced-7');
    expect(getNextLessonId('advanced-7')).toBe('advanced-2');
  });

  it('contains examples, practice, a writing task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-7');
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

  it('is findable in My Learning as B2 writing', () => {
    const lesson = getLessonById('advanced-7');
    expect(lesson && skillForLesson(lesson)).toBe('Writing');
    const found = filterLessons(ALL_LESSONS, {
      query: 'formal email',
      level: 'B2',
      skill: 'Writing',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('advanced-7');
  });
});
