import { describe, expect, it } from 'vitest';
import { gradeQuestion, gradeQuiz } from '../quizGrading';
import { getLessonById } from '../../data/curriculum';
import type { QuizQuestion } from '../../types/domain';

describe('quizGrading', () => {
  it('grades the Master Plan Present Simple sample quiz accurately', () => {
    const lesson7 = getLessonById('foundation-7')!;
    const questions = lesson7.stages.quiz.questions;

    // 1-b (teaches), 2-b (do not), 3-c (Does), 4-boils, 5-I get up early
    const perfect = gradeQuiz(questions, {
      'f7-q1': 'teaches',
      'f7-q2': 'do not',
      'f7-q3': 'Does',
      'f7-q4': 'boils',
      'f7-q5': ['I', 'get', 'up', 'early'],
    });
    expect(perfect.scorePct).toBe(100);
    expect(perfect.passed).toBe(true);
    expect(perfect.wrongQuestions).toHaveLength(0);

    // 3/5 = 60% -> should fail 70% threshold
    const failing = gradeQuiz(questions, {
      'f7-q1': 'teaches',
      'f7-q2': 'do not',
      'f7-q3': 'Does',
      'f7-q4': 'boil',
      'f7-q5': ['early', 'up', 'I', 'get'],
    });
    expect(failing.scorePct).toBe(60);
    expect(failing.passed).toBe(false);
    expect(failing.wrongQuestions.map((q) => q.id)).toEqual(['f7-q4', 'f7-q5']);
  });

  it('supports listen_type, speak_check, and matching question types', () => {
    const listenQ: QuizQuestion = {
      id: 'l1',
      lessonId: 'test',
      type: 'listen_type',
      prompt: 'Listen',
      answer: 'She works in a bank.',
      explanationBn: '',
      explanationEn: '',
    };
    expect(gradeQuestion(listenQ, '  she works in a bank  ')).toBe(true);

    const speakQ: QuizQuestion = {
      id: 's1',
      lessonId: 'test',
      type: 'speak_check',
      prompt: 'Speak',
      answer: 'I read the newspaper every morning',
      explanationBn: '',
      explanationEn: '',
    };
    expect(gradeQuestion(speakQ, 'I read the newspaper every morning')).toBe(true);
    expect(gradeQuestion(speakQ, 'hello')).toBe(false);

    const matchQ: QuizQuestion = {
      id: 'm1',
      lessonId: 'test',
      type: 'matching',
      prompt: 'Match',
      pairs: [
        ['Improve', 'উন্নতি করা'],
        ['Practice', 'অনুশীলন'],
      ],
      answer: 'matched',
      explanationBn: '',
      explanationEn: '',
    };
    expect(
      gradeQuestion(matchQ, { Improve: 'উন্নতি করা', Practice: 'অনুশীলন' })
    ).toBe(true);
    expect(
      gradeQuestion(matchQ, { Improve: 'অনুশীলন', Practice: 'উন্নতি করা' })
    ).toBe(false);
  });
});
