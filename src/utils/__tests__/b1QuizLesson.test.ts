import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('B1 everyday English quiz pack', () => {
  it('turns the conditional placeholder slot into one ready quiz lesson in sequence', () => {
    const lesson = getLessonById('communicator-7');
    expect(lesson?.titleEn).toContain('Quiz: B1 Everyday English Check');
    expect(lesson?.courseId).toBe('communicator');
    expect(lesson?.order).toBe(7);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'communicator-7')).toHaveLength(1);
    expect(getNextLessonId('communicator-6')).toBe('communicator-7');
    expect(getNextLessonId('communicator-7')).toBe('communicator-8');
    expect(getLessonById('communicator-10')?.titleEn).toContain('Conditional');
  });

  it('contains examples, practice, a task and answerable quiz questions', () => {
    const lesson = getLessonById('communicator-7');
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

  it('is findable in My Learning as B1 quiz', () => {
    const lesson = getLessonById('communicator-7');
    expect(lesson && skillForLesson(lesson)).toBe('Quiz');
    const found = filterLessons(ALL_LESSONS, {
      query: 'b1 everyday english check',
      level: 'B1',
      skill: 'Quiz',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('communicator-7');
  });
});
