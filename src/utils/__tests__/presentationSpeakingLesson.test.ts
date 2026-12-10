import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('B2 presentation speaking pack', () => {
  it('turns the presentation English placeholder into one ready speaking lesson in sequence', () => {
    const lesson = getLessonById('advanced-6');
    expect(lesson?.titleEn).toContain('Give a Short Presentation');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(6);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-6')).toHaveLength(1);
    expect(getNextLessonId('advanced-4')).toBe('advanced-6');
    expect(getNextLessonId('advanced-6')).toBe('advanced-13');
  });

  it('contains examples, practice, a task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-6');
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

  it('teaches the five-part structure, signposts and the slide rule', () => {
    const lesson = getLessonById('advanced-6');
    expect(lesson?.stages.explanation.structure).toContain('five parts');
    expect(lesson?.stages.explanation.structure).toContain('Moving on to');
    expect(lesson?.stages.explanation.commonMistake.wrong).toContain('Thank you for your listening');
    const sample = lesson?.stages.task.sampleAnswer ?? '';
    expect(sample).toContain('I have divided my talk into three parts');
    expect(sample).toContain('I am happy to take any questions');
  });

  it('is findable in My Learning as B2 speaking', () => {
    const lesson = getLessonById('advanced-6');
    expect(lesson && skillForLesson(lesson)).toBe('Speaking');
    const found = filterLessons(ALL_LESSONS, {
      query: 'presentation',
      level: 'B2',
      skill: 'Speaking',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('advanced-6');
  });
});
