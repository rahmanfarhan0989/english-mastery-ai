import { describe, expect, it } from 'vitest';
import { IELTS_FAQ_CATEGORIES, IELTS_FAQS } from '../../data/ieltsFaq';
import { IELTS_SKILL_PAGES } from '../../data/ieltsSkillPages';
import { READ_LISTEN_STORIES } from '../../data/readAndListen';

describe('IELTS SEO Hub, 150+ Master FAQ & Read-Listen Library', () => {
  it('has 150+ unique IELTS FAQs across all 8 categories', () => {
    expect(IELTS_FAQS.length).toBeGreaterThanOrEqual(150);
    expect(IELTS_FAQ_CATEGORIES).toHaveLength(8);
    const ids = new Set(IELTS_FAQS.map((f) => f.id));
    expect(ids.size).toBe(IELTS_FAQS.length);
  });

  it('has valid SEO metadata on all 8 IELTS skill pages', () => {
    const pages = Object.values(IELTS_SKILL_PAGES);
    expect(pages).toHaveLength(8);
    for (const page of pages) {
      expect(page.titleTag.length).toBeLessThanOrEqual(65);
      expect(page.metaDescription.length).toBeLessThanOrEqual(160);
      expect(page.h1.length).toBeGreaterThan(10);
    }
  });

  it('contains B1, B2, C1 stories in Read & Listen Library', () => {
    expect(READ_LISTEN_STORIES.map((s) => s.level)).toEqual(['B1', 'B2', 'C1']);
    for (const story of READ_LISTEN_STORIES) {
      expect(story.sentences.length).toBeGreaterThanOrEqual(3);
      expect(Object.keys(story.glossary).length).toBeGreaterThanOrEqual(3);
      expect(story.question.options).toContain(story.question.answer);
    }
  });
});
