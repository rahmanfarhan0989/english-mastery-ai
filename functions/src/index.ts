/**
 * Firebase Cloud Functions scaffold (Phase 2+ Server-Side AI & Voice Gateway)
 * Keeps LLM/STT/TTS API keys strictly on the server and enforces daily usage caps.
 */

export const DAILY_AI_LIMITS = {
  free: 3,
  premium: 25,
  pro: 60,
} as const;

export type PlanTier = keyof typeof DAILY_AI_LIMITS;

export function canUseAiFeature(plan: PlanTier, usedToday: number): boolean {
  return usedToday < DAILY_AI_LIMITS[plan];
}

export { handleTeacherChat } from './teacherChat';
