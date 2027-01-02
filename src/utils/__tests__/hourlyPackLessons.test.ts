import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById } from '../../data/curriculum';

const hourlyIds = Array.from({ length: 76 }, (_, i) => `advanced-${70 + i}`);

describe('Rhea hourly pack lessons 2026-12-29', () => {
  it('adds 76 unique lessons for a 184 lesson library', () => {
    expect(ALL_LESSONS).toHaveLength(184);
    expect(new Set(ALL_LESSONS.map((l) => l.id)).size).toBe(184);
    expect(new Set(ALL_LESSONS.map((l) => l.titleEn)).size).toBe(184);
    for (const id of hourlyIds) {
      expect(ALL_LESSONS.filter((l) => l.id === id)).toHaveLength(1);
    }
  });

  it('each hourly lesson has practice, task and quiz', () => {
    for (const id of hourlyIds) {
      const lesson = getLessonById(id);
      expect(lesson?.isReady).toBe(true);
      expect(lesson?.stages.practice.drills.length).toBeGreaterThan(0);
      expect(lesson?.stages.task.sampleAnswer.length).toBeGreaterThan(20);
      expect(lesson?.stages.quiz.questions.length).toBeGreaterThan(0);
    }
  });

  it('keeps the final-answer and proof rules findable by title', () => {
    expect(getLessonById('advanced-70')?.titleEn).toContain('Final Answer');
    expect(getLessonById('advanced-71')?.titleEn).toContain('Not Given');
    expect(getLessonById('advanced-80')?.titleEn).toContain('Matching Headings');
    expect(getLessonById('advanced-81')?.titleEn).toContain('Process Diagram');
    expect(getLessonById('advanced-82')?.titleEn).toContain('Describe Around the Gap');
    expect(getLessonById('advanced-83')?.titleEn).toContain('First Verb Decides');
    expect(getLessonById('advanced-84')?.titleEn).toContain('Vocabulary Health');
    expect(getLessonById('advanced-85')?.titleEn).toContain('Progress Update');
    expect(getLessonById('advanced-86')?.titleEn).toContain('Connected Speech');
    expect(getLessonById('advanced-87')?.titleEn).toContain('Drop the Extra Word');
    expect(getLessonById('advanced-88')?.titleEn).toContain('Sentence Completion');
    expect(getLessonById('advanced-89')?.titleEn).toContain('Matching Information');
    expect(getLessonById('advanced-90')?.titleEn).toContain('Body Paragraph');
    expect(getLessonById('advanced-91')?.titleEn).toContain('Self-Correct');
    expect(getLessonById('advanced-92')?.titleEn).toContain('Quantifiers');
    expect(getLessonById('advanced-93')?.titleEn).toContain('Education Chunks');
    expect(getLessonById('advanced-94')?.titleEn).toContain('Delay News');
    expect(getLessonById('advanced-95')?.titleEn).toContain('-ed Endings');
    expect(getLessonById('advanced-96')?.titleEn).toContain('One of My Friends Is');
    expect(getLessonById('advanced-97')?.titleEn).toContain('Short Answer');
    expect(getLessonById('advanced-98')?.titleEn).toContain('Multiple Choice');
    expect(getLessonById('advanced-99')?.titleEn).toContain('No New Idea');
    expect(getLessonById('advanced-100')?.titleEn).toContain('Past vs Now');
    expect(getLessonById('advanced-101')?.titleEn).toContain('Too Blocks');
    expect(getLessonById('advanced-102')?.titleEn).toContain('Work and Career Chunks');
    expect(getLessonById('advanced-103')?.titleEn).toContain('Price Question');
    expect(getLessonById('advanced-104')?.titleEn).toContain('Final -s');
    expect(getLessonById('advanced-105')?.titleEn).toContain('Past Once Only');
    expect(getLessonById('advanced-106')?.titleEn).toContain('Spelling Names and Numbers');
    expect(getLessonById('advanced-107')?.titleEn).toContain('Whose View Is It');
    expect(getLessonById('advanced-108')?.titleEn).toContain('Last Line Decides');
    expect(getLessonById('advanced-109')?.titleEn).toContain('Soft Opinion');
    expect(getLessonById('advanced-110')?.titleEn).toContain('Used To vs Be Used To');
    expect(getLessonById('advanced-111')?.titleEn).toContain('City Transport Chunks');
    expect(getLessonById('advanced-112')?.titleEn).toContain('Client Call Closing');
    expect(getLessonById('advanced-113')?.titleEn).toContain('TH Sounds');
    expect(getLessonById('advanced-114')?.titleEn).toContain('This Morning, Last Night');
    expect(getLessonById('advanced-115')?.titleEn).toContain('Flow-Chart');
    expect(getLessonById('advanced-116')?.titleEn).toContain('Matching Sentence Endings');
    expect(getLessonById('advanced-117')?.titleEn).toContain('Dates Decide Tense');
    expect(getLessonById('advanced-118')?.titleEn).toContain('Thinking Phrases');
    expect(getLessonById('advanced-119')?.titleEn).toContain('So vs Such');
    expect(getLessonById('advanced-120')?.titleEn).toContain('Media and Advertising Chunks');
    expect(getLessonById('advanced-121')?.titleEn).toContain('Client Call Opening');
    expect(getLessonById('advanced-122')?.titleEn).toContain('Consonant Clusters');
    expect(getLessonById('advanced-123')?.titleEn).toContain('One Negative Only');
    expect(getLessonById('advanced-124')?.titleEn).toContain('Table Completion');
    expect(getLessonById('advanced-125')?.titleEn).toContain('Matching Features');
    expect(getLessonById('advanced-126')?.titleEn).toContain('Pie Chart');
    expect(getLessonById('advanced-127')?.titleEn).toContain('Question Word Decides');
    expect(getLessonById('advanced-128')?.titleEn).toContain('Unless Means If Not');
    expect(getLessonById('advanced-129')?.titleEn).toContain('Housing Chunks');
    expect(getLessonById('advanced-130')?.titleEn).toContain('Explain the Finding');
    expect(getLessonById('advanced-131')?.titleEn).toContain('V vs W');
    expect(getLessonById('advanced-132')?.titleEn).toContain('No S on Information');
    expect(getLessonById('advanced-133')?.titleEn).toContain('Note Completion');
    expect(getLessonById('advanced-134')?.titleEn).toContain('Diagram Label Completion');
    expect(getLessonById('advanced-135')?.titleEn).toContain('Group the Rows');
    expect(getLessonById('advanced-136')?.titleEn).toContain('Cause vs Effect');
    expect(getLessonById('advanced-137')?.titleEn).toContain('Both Either Neither');
    expect(getLessonById('advanced-138')?.titleEn).toContain('Crime and Law Chunks');
    expect(getLessonById('advanced-139')?.titleEn).toContain('Extra Work');
    expect(getLessonById('advanced-140')?.titleEn).toContain('Intonation');
    expect(getLessonById('advanced-141')?.titleEn).toContain('I Know, Not I Am Knowing');
    expect(getLessonById('advanced-142')?.titleEn).toContain('Paraphrase Bridge');
    expect(getLessonById('advanced-143')?.titleEn).toContain('Reading Time Plan');
    expect(getLessonById('advanced-144')?.titleEn).toContain('Line Graph');
    expect(getLessonById('advanced-145')?.titleEn).toContain('Prefer vs Would Rather');
  });
});
