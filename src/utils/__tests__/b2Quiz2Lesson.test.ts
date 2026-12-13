import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('B2 second check quiz pack', () => {
  it('adds one ready quiz lesson after the meeting action points lesson', () => {
    const lesson = getLessonById('advanced-17');
    expect(lesson?.titleEn).toContain('B2 Second Check');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(17);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-17')).toHaveLength(1);
    expect(getNextLessonId('advanced-16')).toBe('advanced-17');
    expect(getNextLessonId('advanced-17')).toBe('advanced-18');
  });

  it('contains examples, practice, a writing task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-17');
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

  it('is findable in My Learning as B2 quiz', () => {
    const lesson = getLessonById('advanced-17');
    expect(lesson && skillForLesson(lesson)).toBe('Quiz');
    const found = filterLessons(ALL_LESSONS, {
      query: 'b2 second check',
      level: 'B2',
      skill: 'Quiz',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('advanced-17');
  });
});
