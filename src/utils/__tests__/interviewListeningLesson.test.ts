import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('B1 interview listening pack', () => {
  it('turns the next Communicator placeholder into one ready listening lesson in sequence', () => {
    const lesson = getLessonById('communicator-4');
    expect(lesson?.titleEn).toContain('Listening: Follow an Interview');
    expect(lesson?.courseId).toBe('communicator');
    expect(lesson?.order).toBe(4);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'communicator-4')).toHaveLength(1);
    expect(getNextLessonId('communicator-3')).toBe('communicator-4');
    expect(getNextLessonId('communicator-4')).toBe('communicator-5');
    // The passive voice topic displaced from order 4 stays in the B1 syllabus.
    expect(getLessonById('communicator-9')?.titleEn).toContain('Passive Voice');
  });

  it('contains examples, practice, a task and answerable quiz questions', () => {
    const lesson = getLessonById('communicator-4');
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

  it('is findable in My Learning as B1 listening', () => {
    const lesson = getLessonById('communicator-4');
    expect(lesson && skillForLesson(lesson)).toBe('Listening');
    const found = filterLessons(ALL_LESSONS, {
      query: 'follow an interview',
      level: 'B1',
      skill: 'Listening',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('communicator-4');
  });
});
