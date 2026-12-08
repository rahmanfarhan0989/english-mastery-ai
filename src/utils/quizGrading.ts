import type { QuizQuestion } from '../types/domain';

export type UserAnswer = string | string[] | Record<string, string>;

function normalizeText(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[.!?]+$/g, '')
    .replace(/\s+/g, ' ');
}

export function gradeQuestion(question: QuizQuestion, userAnswer: UserAnswer | undefined): boolean {
  if (userAnswer === undefined || userAnswer === null) return false;

  switch (question.type) {
    case 'mcq':
    case 'fill_blank':
    case 'listen_type': {
      if (typeof userAnswer !== 'string' || typeof question.answer !== 'string') return false;
      return normalizeText(userAnswer) === normalizeText(question.answer);
    }

    case 'speak_check': {
      if (typeof userAnswer !== 'string' || typeof question.answer !== 'string') return false;
      const targetWords = normalizeText(question.answer).split(' ').filter(Boolean);
      const spokenWords = normalizeText(userAnswer).split(' ').filter(Boolean);
      if (targetWords.length === 0) return false;
      const matched = targetWords.filter((w) => spokenWords.includes(w)).length;
      return matched / targetWords.length >= 0.7;
    }

    case 'reorder': {
      if (!Array.isArray(userAnswer)) return false;
      const expected = Array.isArray(question.answer)
        ? question.answer.join(' ')
        : question.answer;
      return normalizeText(userAnswer.join(' ')) === normalizeText(expected);
    }

    case 'matching': {
      if (!question.pairs || typeof userAnswer !== 'object' || Array.isArray(userAnswer)) {
        return false;
      }
      return question.pairs.every(([left, right]) => {
        const chosen = userAnswer[left];
        return chosen !== undefined && normalizeText(chosen) === normalizeText(right);
      });
    }

    default:
      return false;
  }
}

export function gradeQuiz(
  questions: QuizQuestion[],
  answers: Record<string, UserAnswer>
): {
  correctCount: number;
  total: number;
  scorePct: number;
  passed: boolean;
  wrongQuestions: QuizQuestion[];
} {
  if (questions.length === 0) {
    return { correctCount: 0, total: 0, scorePct: 0, passed: false, wrongQuestions: [] };
  }

  const wrongQuestions: QuizQuestion[] = [];
  let correctCount = 0;

  for (const q of questions) {
    if (gradeQuestion(q, answers[q.id])) {
      correctCount += 1;
    } else {
      wrongQuestions.push(q);
    }
  }

  const scorePct = Math.round((correctCount / questions.length) * 100);
  return {
    correctCount,
    total: questions.length,
    scorePct,
    passed: scorePct >= 70,
    wrongQuestions,
  };
}
