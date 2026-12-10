import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('B1 opinion vocabulary pack', () => {
  it('turns the next Communicator placeholder into one ready vocabulary lesson in sequence', () => {
    const lesson = getLessonById('communicator-11');
    expect(lesson?.titleEn).toContain('Opinions, Reasons');
    expect(lesson?.courseId).toBe('communicator');
    expect(lesson?.order).toBe(11);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'communicator-11')).toHaveLength(1);
    expect(getNextLessonId('communicator-10')).toBe('communicator-11');
    expect(getNextLessonId('communicator-11')).toBe('communicator-13');
    // The paragraph writing topic displaced from order 11 stays in the B1 syllabus.
    expect(getLessonById('communicator-12')?.titleEn).toContain('Paragraph Writing');
  });

  it('contains examples, practice, a task and answerable quiz questions', () => {
    const lesson = getLessonById('communicator-11');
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

  it('is findable in My Learning as B1 vocabulary', () => {
    const lesson = getLessonById('communicator-11');
    expect(lesson && skillForLesson(lesson)).toBe('Vocabulary');
    const found = filterLessons(ALL_LESSONS, {
      query: 'opinions, reasons',
      level: 'B1',
      skill: 'Vocabulary',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('communicator-11');
  });
});
