import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('B1 everyday English quiz 2 pack', () => {
  it('adds one ready quiz lesson after small talk, before advanced', () => {
    const lesson = getLessonById('communicator-15');
    expect(lesson?.titleEn).toContain('Quiz: B1 Everyday English Check 2');
    expect(lesson?.courseId).toBe('communicator');
    expect(lesson?.order).toBe(15);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'communicator-15')).toHaveLength(1);
    expect(getNextLessonId('communicator-14')).toBe('communicator-15');
    expect(getNextLessonId('communicator-15')).toBe('communicator-16');
  });

  it('contains examples, practice, a task and answerable quiz questions', () => {
    const lesson = getLessonById('communicator-15');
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
    const lesson = getLessonById('communicator-15');
    expect(lesson && skillForLesson(lesson)).toBe('Quiz');
    const found = filterLessons(ALL_LESSONS, {
      query: 'everyday english check 2',
      level: 'B1',
      skill: 'Quiz',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('communicator-15');
  });
});
