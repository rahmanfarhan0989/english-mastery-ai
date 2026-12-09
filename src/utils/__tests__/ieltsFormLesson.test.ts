import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('IELTS listening form completion pack', () => {
  it('turns the paragraph placeholder slot into one ready IELTS lesson in sequence', () => {
    const lesson = getLessonById('communicator-8');
    expect(lesson?.titleEn).toContain('IELTS Listening: Form Completion');
    expect(lesson?.courseId).toBe('communicator');
    expect(lesson?.order).toBe(8);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'communicator-8')).toHaveLength(1);
    expect(getNextLessonId('communicator-7')).toBe('communicator-8');
    expect(getNextLessonId('communicator-8')).toBe('communicator-9');
    expect(getLessonById('communicator-11')?.titleEn).toContain('Paragraph Writing');
  });

  it('contains examples, practice, a task and answerable quiz questions', () => {
    const lesson = getLessonById('communicator-8');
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
    const lesson = getLessonById('communicator-8');
    expect(lesson && skillForLesson(lesson)).toBe('Listening');
    const found = filterLessons(ALL_LESSONS, {
      query: 'form completion',
      level: 'B1',
      skill: 'Listening',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('communicator-8');
  });
});
