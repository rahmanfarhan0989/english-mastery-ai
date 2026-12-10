import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('IELTS Speaking Part 1 starter pack', () => {
  it('adds one ready speaking lesson after B1 quiz 2, before advanced', () => {
    const lesson = getLessonById('communicator-16');
    expect(lesson?.titleEn).toContain('IELTS Speaking Part 1');
    expect(lesson?.courseId).toBe('communicator');
    expect(lesson?.order).toBe(16);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'communicator-16')).toHaveLength(1);
    expect(getNextLessonId('communicator-15')).toBe('communicator-16');
    expect(getNextLessonId('communicator-16')).toBe('advanced-1');
  });

  it('contains examples, practice, a speaking task and answerable quiz questions', () => {
    const lesson = getLessonById('communicator-16');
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

  it('is findable in My Learning as B1 conversation', () => {
    const lesson = getLessonById('communicator-16');
    expect(lesson && skillForLesson(lesson)).toBe('Conversation');
    const found = filterLessons(ALL_LESSONS, {
      query: 'speaking part 1',
      level: 'B1',
      skill: 'Conversation',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('communicator-16');
  });
});
