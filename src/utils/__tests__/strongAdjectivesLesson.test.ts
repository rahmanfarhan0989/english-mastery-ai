import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('B2 strong adjectives and intensifiers pack', () => {
  it('adds one ready vocabulary lesson after the presentation lesson in sequence', () => {
    const lesson = getLessonById('advanced-13');
    expect(lesson?.titleEn).toContain('Strong Adjectives');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(13);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-13')).toHaveLength(1);
    expect(getNextLessonId('advanced-6')).toBe('advanced-13');
    expect(getNextLessonId('advanced-13')).toBe('advanced-14');
  });

  it('contains examples, practice, a writing task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-13');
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

  it('is findable in My Learning as B2 vocabulary', () => {
    const lesson = getLessonById('advanced-13');
    expect(lesson && skillForLesson(lesson)).toBe('Vocabulary');
    const found = filterLessons(ALL_LESSONS, {
      query: 'strong adjectives',
      level: 'B2',
      skill: 'Vocabulary',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('advanced-13');
  });
});
