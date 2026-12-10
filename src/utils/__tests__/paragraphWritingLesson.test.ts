import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('B1 paragraph writing pack', () => {
  it('turns the paragraph writing placeholder into one ready writing lesson in sequence', () => {
    const lesson = getLessonById('communicator-12');
    expect(lesson?.titleEn).toContain('Paragraph Writing');
    expect(lesson?.courseId).toBe('communicator');
    expect(lesson?.order).toBe(12);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'communicator-12')).toHaveLength(1);
    expect(getNextLessonId('communicator-13')).toBe('communicator-12');
    // Small talk follows paragraph writing; the Communicator path now has 14 lessons.
    expect(getNextLessonId('communicator-12')).toBe('communicator-14');
  });

  it('contains examples, practice, a task and answerable quiz questions', () => {
    const lesson = getLessonById('communicator-12');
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

  it('is findable in My Learning as B1 writing', () => {
    const lesson = getLessonById('communicator-12');
    expect(lesson && skillForLesson(lesson)).toBe('Writing');
    const found = filterLessons(ALL_LESSONS, {
      query: 'paragraph writing',
      level: 'B1',
      skill: 'Writing',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('communicator-12');
  });
});
