import type { QuizQuestion, SrsItem } from '../types/domain';

const INTERVALS: Array<1 | 3 | 7 | 14> = [1, 3, 7, 14];

export function addDaysIso(baseDate: Date, days: number): string {
  const next = new Date(baseDate.getTime() + days * 86_400_000);
  return next.toISOString();
}

export function scheduleWrongItem(
  question: QuizQuestion,
  now: Date = new Date()
): SrsItem {
  const answerText = Array.isArray(question.answer)
    ? question.answer.join(' ')
    : question.answer;

  return {
    questionId: question.id,
    lessonId: question.lessonId,
    prompt: question.prompt,
    answerText,
    explanationBn: question.explanationBn,
    intervalDays: 1,
    repetitions: 0,
    nextReviewAt: addDaysIso(now, 1),
  };
}

export function advanceSrsItem(
  item: SrsItem,
  wasCorrect: boolean,
  now: Date = new Date()
): SrsItem {
  if (!wasCorrect) {
    return {
      ...item,
      intervalDays: 1,
      repetitions: 0,
      nextReviewAt: addDaysIso(now, 1),
    };
  }

  const currentIdx = INTERVALS.indexOf(item.intervalDays);
  const nextIdx = Math.min(currentIdx + 1, INTERVALS.length - 1);
  const nextInterval = INTERVALS[nextIdx];

  return {
    ...item,
    intervalDays: nextInterval,
    repetitions: item.repetitions + 1,
    nextReviewAt: addDaysIso(now, nextInterval),
  };
}

export function getDueSrsItems(items: SrsItem[], now: Date = new Date()): SrsItem[] {
  const nowMs = now.getTime();
  return items.filter((item) => new Date(item.nextReviewAt).getTime() <= nowMs);
}
