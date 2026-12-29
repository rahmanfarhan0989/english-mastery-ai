import { describe, expect, it } from 'vitest';
import {
  buildSpeakingFeedback,
  buildWritingFeedback,
  checkWriting,
  promptAt,
  SPEAKING_PROMPTS,
} from '../../data/mayaTeacher';
import { askMayaTeacher } from '../../services/teacherService';
import { isBridgeConfigured } from '../../services/teacherBridge';

describe('maya teacher prompts', () => {
  it('rotates daily, client-call and IELTS prompts and wraps safely', () => {
    expect(SPEAKING_PROMPTS.length).toBeGreaterThanOrEqual(6);
    expect(promptAt(0).category).toBe('daily');
    expect(promptAt(1).category).toBe('client-call');
    expect(promptAt(2).category).toBe('ielts-speaking');
    expect(promptAt(SPEAKING_PROMPTS.length)).toBe(promptAt(0));
    expect(promptAt(-1)).toBe(promptAt(SPEAKING_PROMPTS.length - 1));
  });
});

describe('maya teacher writing checks', () => {
  it('fixes capitalisation, article, repeated word and punctuation', () => {
    const feedback = checkWriting('i am student and i learn learn english');
    expect(feedback.corrected).toBe('I am a student and I learn english.');
    expect(feedback.issues.length).toBeGreaterThan(0);
    expect(feedback.issues.length).toBeLessThanOrEqual(3);
  });

  it('fixes verb agreement and past tense patterns', () => {
    expect(checkWriting('He go to office every day.').corrected).toContain('He goes');
    expect(checkWriting("She don't like tea.").corrected).toContain("She doesn't");
    expect(checkWriting('Yesterday I go to Chattogram.').corrected).toContain('I went');
    expect(checkWriting('This is more better.').corrected).toContain('This is better');
  });

  it('praises clean writing without inventing corrections', () => {
    const feedback = buildWritingFeedback(
      'I am a Local SEO specialist and I help businesses get more calls from Google Maps.',
    );
    expect(feedback.corrections).toHaveLength(0);
    expect(feedback.replyText).toContain('Khub valo');
  });

  it('handles empty writing honestly', () => {
    expect(checkWriting('   ').wordCount).toBe(0);
  });
});

describe('maya teacher speaking feedback', () => {
  it('gives a better sentence to repeat and a follow-up', () => {
    const prompt = promptAt(0);
    const feedback = buildSpeakingFeedback('i am student from chattogram', prompt);
    expect(feedback.betterSentence).toContain('I am a student');
    expect(feedback.followUp).toBe(prompt.followUp);
    expect(feedback.replyText).toContain('repeat');
  });
});

describe('maya teacher bridge fallback', () => {
  it('uses honest local practice when the bridge is not configured', async () => {
    // No VITE_FIREBASE_* vars exist in the test environment.
    expect(isBridgeConfigured()).toBe(false);
    const reply = await askMayaTeacher({
      mode: 'writing',
      message: 'i am student',
      uid: 'test-user',
    });
    expect(reply.source).toBe('local');
    expect(reply.bridgeNote).toBe('not-configured');
    expect(reply.replyText).toContain('a student');
  });
});
