import { describe, expect, it } from 'vitest';
import {
  CHAT_SCENARIOS,
  evaluateChatResponse,
} from '../../data/communicationChat';
import { GRAMMAR_50_TEST, TWELVE_TENSES_MASTER } from '../../data/grammarAndErrorClinic';
import { IELTS_LISTENING_SET, IELTS_READING_SET } from '../../data/ieltsHub';
import { CAREER_SKILLS_QUIZ } from '../../data/careerSkills';

describe('PDF Content Data Integrity & Chat Evaluator', () => {
  it('contains 6 chat scenarios with 8 questions each (48 total)', () => {
    expect(CHAT_SCENARIOS).toHaveLength(6);
    const total = CHAT_SCENARIOS.reduce((sum, s) => sum + s.questions.length, 0);
    expect(total).toBe(48);
  });

  it('contains 50 grammar test questions and 12 tenses', () => {
    expect(GRAMMAR_50_TEST).toHaveLength(50);
    expect(TWELVE_TENSES_MASTER).toHaveLength(12);
  });

  it('contains IELTS Listening, Reading, and Career Skills quizzes', () => {
    expect(IELTS_LISTENING_SET.questions.length).toBeGreaterThanOrEqual(5);
    expect(IELTS_READING_SET.questions.length).toBeGreaterThanOrEqual(4);
    expect(CAREER_SKILLS_QUIZ.length).toBeGreaterThanOrEqual(6);
  });

  it('corrects common Bangla-speaker mistakes in evaluateChatResponse', () => {
    const q = CHAT_SCENARIOS[0].questions[0];
    const result = evaluateChatResponse(
      q,
      'i am agree with a seo plan and we can discuss about website speed'
    );
    expect(result.corrected).toContain('I agree');
    expect(result.corrected).toContain('an SEO');
    expect(result.corrected).not.toContain('discuss about');
    expect(result.detectedMistakes.length).toBeGreaterThanOrEqual(3);
  });

  it('handles empty input gracefully with 0 scores', () => {
    const q = CHAT_SCENARIOS[0].questions[0];
    const result = evaluateChatResponse(q, '   ');
    expect(result.scores.grammar).toBe(0);
    expect(result.scores.fluency).toBe(0);
    expect(result.scores.vocabulary).toBe(0);
  });
});
