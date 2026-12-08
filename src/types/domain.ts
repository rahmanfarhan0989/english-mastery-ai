export type Lang = 'bn' | 'en';
export type Theme = 'dark' | 'light';
export type StageId = 'foundation' | 'builder' | 'communicator' | 'advanced' | 'ielts' | 'skills';
export type CefrLevel = 'A0-A1' | 'A2' | 'B1' | 'B2' | 'B2-C1';
export type PlanTier = 'free' | 'premium' | 'pro';
export type AgeGroup = 'under18' | 'adult';

export type QuizType =
  | 'mcq'
  | 'fill_blank'
  | 'reorder'
  | 'listen_type'
  | 'speak_check'
  | 'matching';

export interface BilingualText {
  bn: string;
  en: string;
}

export interface QuizQuestion {
  id: string;
  lessonId: string;
  type: QuizType;
  prompt: string;
  promptBn?: string;
  options?: string[];
  /** For matching: pairs of [english, bangla] */
  pairs?: Array<[string, string]>;
  /** Expected answer: string for mcq/fill_blank/listen_type/speak_check, string[] for reorder */
  answer: string | string[];
  explanationBn: string;
  explanationEn: string;
  audioText?: string;
}

export interface LessonExample {
  en: string;
  bn: string;
}

export interface LessonContent {
  id: string;
  courseId: StageId;
  order: number;
  titleEn: string;
  titleBn: string;
  durationMin: number; // 20 min standard
  unlockThreshold: number; // 70%
  isFree: boolean;
  /** True if full 6-stage interactive content is authored (Phase 1: Foundation + Builder) */
  isReady: boolean;
  stages: {
    warmUp: {
      durationMin: number;
      promptEn: string;
      promptBn: string;
      quickQuestion: string;
      quickOptions: string[];
      quickAnswer: string;
    };
    explanation: {
      durationMin: number;
      whenToUseBn: string;
      whenToUseEn: string;
      structure: string;
      rulesBn: string[];
      commonMistake: {
        wrong: string;
        right: string;
        noteBn: string;
      };
    };
    examples: {
      durationMin: number;
      items: LessonExample[];
    };
    practice: {
      durationMin: number;
      drills: QuizQuestion[];
    };
    task: {
      durationMin: number;
      mode: 'speaking' | 'writing';
      promptBn: string;
      promptEn: string;
      sampleAnswer: string;
    };
    quiz: {
      durationMin: number;
      questions: QuizQuestion[];
    };
  };
}

export interface CourseStage {
  id: StageId;
  titleEn: string;
  titleBn: string;
  level: CefrLevel;
  weeks: string;
  goalEn: string;
  goalBn: string;
  accent: string;
}

export interface LessonProgress {
  lessonId: string;
  unlocked: boolean;
  completed: boolean;
  bestScore: number;
  attempts: number;
  completedAt?: string;
}

export interface SrsItem {
  questionId: string;
  lessonId: string;
  prompt: string;
  answerText: string;
  explanationBn: string;
  intervalDays: 1 | 3 | 7 | 14;
  repetitions: number;
  nextReviewAt: string; // ISO date
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  ageGroup: AgeGroup;
  lang: Lang;
  level: CefrLevel;
  placementDone: boolean;
  placementScore?: number;
  xp: number;
  streak: number;
  lastActiveDate: string;
  dailyGoalMin: number;
  plan: PlanTier;
  aiUsageToday: number;
}

export interface PlacementQuestion {
  id: string;
  section: 'vocabulary' | 'grammar' | 'listening' | 'speaking';
  difficulty: 1 | 2 | 3 | 4; // 1=A0-A1, 2=A2, 3=B1, 4=B2
  prompt: string;
  promptBn: string;
  audioText?: string;
  options?: string[];
  answer: string;
}
