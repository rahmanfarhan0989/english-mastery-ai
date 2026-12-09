import type { CefrLevel, PlacementQuestion } from '../types/domain';

export function evaluatePlacement(
  questions: PlacementQuestion[],
  answers: Record<string, string>
): {
  scorePct: number;
  level: CefrLevel;
  unlockedLessonIds: string[];
} {
  if (questions.length === 0) {
    return { scorePct: 0, level: 'A0-A1', unlockedLessonIds: ['foundation-1'] };
  }

  let earnedPoints = 0;
  let maxPoints = 0;

  for (const q of questions) {
    maxPoints += q.difficulty;
    const given = (answers[q.id] ?? '').trim().toLowerCase();
    const expected = q.answer.trim().toLowerCase();
    if (given && given === expected) {
      earnedPoints += q.difficulty;
    }
  }

  const scorePct = Math.round((earnedPoints / maxPoints) * 100);

  let level: CefrLevel = 'A0-A1';
  const unlocked = ['foundation-1'];

  if (scorePct >= 80) {
    level = 'B2';
    for (let i = 1; i <= 8; i++) unlocked.push(`foundation-${i}`);
    for (let i = 1; i <= 10; i++) unlocked.push(`builder-${i}`);
    unlocked.push('communicator-1', 'advanced-1');
  } else if (scorePct >= 60) {
    level = 'B1';
    for (let i = 1; i <= 8; i++) unlocked.push(`foundation-${i}`);
    for (let i = 1; i <= 10; i++) unlocked.push(`builder-${i}`);
    unlocked.push('communicator-1');
  } else if (scorePct >= 35) {
    level = 'A2';
    for (let i = 1; i <= 8; i++) unlocked.push(`foundation-${i}`);
    unlocked.push('builder-1');
  }

  return {
    scorePct,
    level,
    unlockedLessonIds: Array.from(new Set(unlocked)),
  };
}
