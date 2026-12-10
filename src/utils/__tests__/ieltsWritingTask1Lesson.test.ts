import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('IELTS Writing Task 1 chart description pack', () => {
  it('adds one ready writing lesson after the B2 quiz, before reported speech', () => {
    const lesson = getLessonById('advanced-12');
    expect(lesson?.titleEn).toContain('IELTS Writing Task 1: Describe a Chart');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(12);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-12')).toHaveLength(1);
    expect(getNextLessonId('advanced-11')).toBe('advanced-12');
    expect(getNextLessonId('advanced-12')).toBe('advanced-2');
  });

  it('contains examples, practice, a task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-12');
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

  it('teaches a 150-word Task 1 answer with an overview and no opinion', () => {
    const lesson = getLessonById('advanced-12');
    const sample = lesson?.stages.task.sampleAnswer ?? '';
    const wordCount = sample.split(/\s+/).filter(Boolean).length;
    expect(wordCount).toBeGreaterThanOrEqual(150);
    expect(wordCount).toBeLessThanOrEqual(170);
    expect(sample).toContain('Overall,');
    expect(lesson?.stages.explanation.structure).toContain('overview');
    expect(lesson?.stages.explanation.commonMistake.wrong).toContain('I think');
  });

  it('is findable in My Learning as B2 writing', () => {
    const lesson = getLessonById('advanced-12');
    expect(lesson && skillForLesson(lesson)).toBe('Writing');
    const found = filterLessons(ALL_LESSONS, {
      query: 'ielts writing task 1',
      level: 'B2',
      skill: 'Writing',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('advanced-12');
  });
});
