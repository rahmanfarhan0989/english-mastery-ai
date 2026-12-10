import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('B2 reported speech pack', () => {
  it('turns the reported speech placeholder into one ready grammar lesson in sequence', () => {
    const lesson = getLessonById('advanced-2');
    expect(lesson?.titleEn).toContain('Reported Speech');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(2);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-2')).toHaveLength(1);
    expect(getNextLessonId('advanced-12')).toBe('advanced-2');
    expect(getNextLessonId('advanced-2')).toBe('advanced-3');
  });

  it('contains examples, practice, a task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-2');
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

  it('teaches backshift, say vs tell and reported questions', () => {
    const lesson = getLessonById('advanced-2');
    expect(lesson?.stages.explanation.structure).toContain('backshift');
    expect(lesson?.stages.explanation.commonMistake.wrong).toContain('told that');
    const sample = lesson?.stages.task.sampleAnswer ?? '';
    expect(sample).toContain('said that he was learning to cook');
    expect(sample).toContain('asked me if I had seen his blue bag');
    expect(sample).toContain('asked me to bring my notebook the next day');
  });

  it('is findable in My Learning as B2 grammar', () => {
    const lesson = getLessonById('advanced-2');
    expect(lesson && skillForLesson(lesson)).toBe('Grammar');
    const found = filterLessons(ALL_LESSONS, {
      query: 'reported speech',
      level: 'B2',
      skill: 'Grammar',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('advanced-2');
  });
});
