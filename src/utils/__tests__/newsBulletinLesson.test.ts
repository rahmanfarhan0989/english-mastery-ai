import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('B1 radio news bulletin listening pack', () => {
  it('adds one ready listening lesson after opinion vocabulary, before the paragraph writing placeholder', () => {
    const lesson = getLessonById('communicator-13');
    expect(lesson?.titleEn).toContain('Radio News Bulletin');
    expect(lesson?.courseId).toBe('communicator');
    expect(lesson?.order).toBe(13);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'communicator-13')).toHaveLength(1);
    expect(getNextLessonId('communicator-11')).toBe('communicator-13');
    expect(getNextLessonId('communicator-13')).toBe('communicator-12');
    // The paragraph writing topic stays in the B1 syllabus as the next slot.
    expect(getLessonById('communicator-12')?.titleEn).toContain('Paragraph Writing');
  });

  it('contains bulletin examples, practice, a task and answerable quiz questions', () => {
    const lesson = getLessonById('communicator-13');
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
    const lesson = getLessonById('communicator-13');
    expect(lesson && skillForLesson(lesson)).toBe('Listening');
    const found = filterLessons(ALL_LESSONS, {
      query: 'radio news bulletin',
      level: 'B1',
      skill: 'Listening',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('communicator-13');
  });
});
