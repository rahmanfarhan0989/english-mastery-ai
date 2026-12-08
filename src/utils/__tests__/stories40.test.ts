import { describe, expect, it } from 'vitest';
import { STORIES_40 } from '../../data/stories40';
import { buildStoryLearningUnit } from '../../data/storyLessonBuilder';
import { createEmptyStoryProgress, isStoryComplete } from '../storyProgress';

describe('40 Stories Based Learning System', () => {
  it('contains all 40 stories in exact order with progressive difficulty', () => {
    expect(STORIES_40).toHaveLength(40);
    expect(STORIES_40[0].id).toBe(1);
    expect(STORIES_40[0].title).toBe('The Boy Who Cried Wolf');
    expect(STORIES_40[0].difficulty).toBe('Beginner');
    expect(STORIES_40[14].difficulty).toBe('Beginner to Elementary');
    expect(STORIES_40[24].difficulty).toBe('Elementary');
    expect(STORIES_40[39].id).toBe(40);
    expect(STORIES_40[39].title).toBe('The Power of Dreams');
    expect(STORIES_40[39].difficulty).toBe('Elementary to Intermediate');
  });

  it('builds all 7 independent sections for every story', () => {
    for (const story of STORIES_40) {
      const unit = buildStoryLearningUnit(story);
      expect(unit.grammarQuestions).toHaveLength(10);
      expect(unit.vocabularyWords.length).toBeGreaterThanOrEqual(15);
      expect(unit.comprehensionQuestions).toHaveLength(5);
      expect(unit.speakingQa).toHaveLength(5);
      expect(unit.writingTranslations).toHaveLength(5);
      expect(unit.mockQuestions.grammar).toHaveLength(5);
      expect(unit.mockQuestions.vocabulary).toHaveLength(5);
      expect(unit.mockQuestions.comprehension).toHaveLength(5);
    }
  });

  it('requires all 7 sections before marking a story complete', () => {
    const p = createEmptyStoryProgress();
    expect(isStoryComplete(p)).toBe(false);
    p.reading = true;
    p.grammar = true;
    p.vocabulary = true;
    p.comprehension = true;
    p.speaking = true;
    p.writing = true;
    expect(isStoryComplete(p)).toBe(false);
    p.mockTest = true;
    expect(isStoryComplete(p)).toBe(true);
  });
});
