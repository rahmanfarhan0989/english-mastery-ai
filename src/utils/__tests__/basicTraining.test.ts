import { describe, expect, it } from 'vitest';
import {
  BASIC_TRAINING_QUIZ_A,
  BASIC_TRAINING_QUIZ_B,
  BASIC_TRAINING_QUIZ_C,
  BASIC_TRAINING_QUIZ_STEP2,
  BASIC_TRAINING_TRACKS,
  STEP2_DRILL_12,
  THIRTY_DAY_MASTER_PLAN,
} from '../../data/basicTraining';

describe('Step-by-Step Basic Training', () => {
  it('contains all 5 tracks and 51 total steps', () => {
    expect(BASIC_TRAINING_TRACKS).toHaveLength(5);
    const totalSteps = BASIC_TRAINING_TRACKS.reduce((sum, t) => sum + t.steps.length, 0);
    expect(totalSteps).toBe(51);
  });

  it('contains Step 2 12-sentence drill and 40 quiz questions across 4 quizzes', () => {
    expect(STEP2_DRILL_12).toHaveLength(12);
    expect(BASIC_TRAINING_QUIZ_STEP2).toHaveLength(10);
    expect(BASIC_TRAINING_QUIZ_A).toHaveLength(10);
    expect(BASIC_TRAINING_QUIZ_B).toHaveLength(10);
    expect(BASIC_TRAINING_QUIZ_C).toHaveLength(10);
    expect(THIRTY_DAY_MASTER_PLAN).toHaveLength(4);
  });
});
