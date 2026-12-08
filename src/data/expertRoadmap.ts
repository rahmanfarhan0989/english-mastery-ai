import type { CefrLevel } from '../types/domain';

export type RoadmapLevelId = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

export interface MasteryGate {
  id: string;
  label: string;
  check: string;
}

export interface RoadmapLevel {
  id: RoadmapLevelId;
  title: string;
  focus: string;
  canDo: string;
  gates: MasteryGate[];
  nextStep: string;
}

export const EXPERT_ROADMAP_LEVELS: RoadmapLevel[] = [
  {
    id: 'A1',
    title: 'Build the base',
    focus: 'Sounds, core words, and simple sentences',
    canDo: 'Introduce yourself and handle very simple daily exchanges.',
    gates: [
      { id: 'a1-sentence', label: 'Sentence order', check: 'Make 10 Subject + Verb + Object sentences without help.' },
      { id: 'a1-present', label: 'Present simple', check: 'Talk about your daily routine with I / he / she correctly.' },
      { id: 'a1-words', label: 'Core vocabulary', check: 'Use 100 everyday words in your own sentences.' },
      { id: 'a1-listen', label: 'Slow listening', check: 'Understand names, numbers, time, and simple questions.' },
    ],
    nextStep: 'Move to A2 when you can pass these checks on two different days.',
  },
  {
    id: 'A2',
    title: 'Handle daily life',
    focus: 'Past and future, shopping, travel, and short messages',
    canDo: 'Describe your past, plans, family, work, and immediate needs.',
    gates: [
      { id: 'a2-past', label: 'Past simple', check: 'Tell a 1-minute story about yesterday or last week.' },
      { id: 'a2-future', label: 'Future plans', check: 'Explain tomorrow and next month using will / going to.' },
      { id: 'a2-questions', label: 'Questions', check: 'Ask and answer 10 common questions without translating first.' },
      { id: 'a2-writing', label: 'Short writing', check: 'Write a clear 80-word message or email.' },
    ],
    nextStep: 'Move to B1 when daily conversations feel manageable, not memorised.',
  },
  {
    id: 'B1',
    title: 'Become independent',
    focus: 'Opinions, stories, problems, and connected speech',
    canDo: 'Explain opinions, describe experiences, and solve common problems.',
    gates: [
      { id: 'b1-opinion', label: 'Opinion frame', check: 'Give Point + Reason + Example for 5 topics.' },
      { id: 'b1-story', label: 'Storytelling', check: 'Speak for 2 minutes with a clear beginning, middle, and end.' },
      { id: 'b1-perfect', label: 'Present perfect', check: 'Use have / has + past participle for life experience.' },
      { id: 'b1-reading', label: 'Independent reading', check: 'Read a short article and summarise it in 5 sentences.' },
    ],
    nextStep: 'Move to B2 when you can keep going even when you do not know a word.',
  },
  {
    id: 'B2',
    title: 'Work and study in English',
    focus: 'Argument, professional communication, and accuracy',
    canDo: 'Discuss abstract topics, present ideas, and write structured texts.',
    gates: [
      { id: 'b2-argument', label: 'Balanced argument', check: 'Present both sides of an issue and defend your view.' },
      { id: 'b2-conditional', label: 'Conditionals', check: 'Use real and unreal conditions accurately in speech.' },
      { id: 'b2-writing', label: 'Structured writing', check: 'Write a 250-word essay with clear paragraphs and linking.' },
      { id: 'b2-listening', label: 'Natural listening', check: 'Follow the main points and details of a clear talk or interview.' },
    ],
    nextStep: 'Move to C1 when accuracy stays strong under time pressure.',
  },
  {
    id: 'C1',
    title: 'Use English with precision',
    focus: 'Nuance, academic/professional range, and self-correction',
    canDo: 'Express complex ideas precisely and adapt tone to the audience.',
    gates: [
      { id: 'c1-nuance', label: 'Precise vocabulary', check: 'Choose collocations and register for formal and informal contexts.' },
      { id: 'c1-complex', label: 'Complex grammar', check: 'Use inversion, cleft sentences, and passive forms only when they help.' },
      { id: 'c1-synthesis', label: 'Synthesis', check: 'Compare two sources and write a clear conclusion.' },
      { id: 'c1-review', label: 'Self-review', check: 'Find and fix most errors in your own recorded speech and writing.' },
    ],
    nextStep: 'Maintain expertise with weekly speaking, writing feedback, and error review.',
  },
];

export function roadmapLevelForProfile(level: CefrLevel): RoadmapLevelId {
  switch (level) {
    case 'A2':
      return 'A2';
    case 'B1':
      return 'B1';
    case 'B2':
      return 'B2';
    case 'B2-C1':
      return 'C1';
    case 'A0-A1':
    default:
      return 'A1';
  }
}

export interface DailyMissionInput {
  placementDone: boolean;
  dueReviews: number;
  nextLessonTitle?: string;
  completedGates: number;
  totalGates: number;
}

export interface DailyMission {
  title: string;
  detail: string;
  href: string;
  minutes: number;
}

export function buildDailyMission(input: DailyMissionInput): DailyMission[] {
  const mission: DailyMission[] = [];

  if (!input.placementDone) {
    mission.push({
      title: 'Find your starting level',
      detail: 'Take the placement test first, so you do not study too easy or too hard material.',
      href: '/free-test',
      minutes: 15,
    });
  }

  mission.push({
    title: input.nextLessonTitle ? `Learn: ${input.nextLessonTitle}` : 'Learn one core lesson',
    detail: 'Finish one lesson and say the examples out loud.',
    href: '/app/learn',
    minutes: 20,
  });

  mission.push({
    title:
      input.dueReviews > 0
        ? `Review ${input.dueReviews} due item${input.dueReviews === 1 ? '' : 's'}`
        : 'Review yesterday’s mistakes',
    detail: 'Retrieval practice is how words and rules stay in memory.',
    href: '/app/practice',
    minutes: 10,
  });

  mission.push({
    title: 'Speak for 5 minutes',
    detail: 'Answer one communication question. Record, listen, and fix one error.',
    href: '/app/practice',
    minutes: 5,
  });

  if (input.completedGates < input.totalGates) {
    mission.push({
      title: 'Check one mastery gate',
      detail: `${input.completedGates} of ${input.totalGates} gates checked. Prove one skill, then tick it.`,
      href: '#mastery-gates',
      minutes: 5,
    });
  }

  return mission;
}

export interface ErrorLogEntry {
  id: string;
  mistake: string;
  correction: string;
  skill: 'Grammar' | 'Vocabulary' | 'Speaking' | 'Writing' | 'Listening' | 'Reading' | 'IELTS';
  reviewed: boolean;
  createdAt: string;
}

export function parseErrorLog(raw: string | null): ErrorLogEntry[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is ErrorLogEntry =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as ErrorLogEntry).id === 'string' &&
        typeof (item as ErrorLogEntry).mistake === 'string' &&
        typeof (item as ErrorLogEntry).correction === 'string'
    );
  } catch {
    return [];
  }
}
