import {
  buildSpeakingFeedback,
  buildWritingFeedback,
  type SpeakingPrompt,
  type TeacherFeedback,
  type TeacherMode,
} from '../data/mayaTeacher';
import { isBridgeConfigured, sendTeacherMessage } from './teacherBridge';

/**
 * Maya Teacher service layer — bridge first, local practice fallback.
 *
 * 1. Bridge (Tasfiqur's chosen design): if Firebase is configured and he
 *    is signed in, his website message goes into the Firestore
 *    teacherMessages queue and Maya replies from the Muse side
 *    (see src/services/teacherBridge.ts). Reply is not instant — a
 *    scheduled check runs about every minute.
 * 2. Local practice: bridge not connected / not signed in / send failed —
 *    rule-based teacher feedback in the browser, honestly labelled.
 *    A Maya reply is never faked.
 */

export type TeacherSource = 'bridge-pending' | 'local';

export interface TeacherReply {
  source: TeacherSource;
  replyText: string;
  feedback?: TeacherFeedback;
  /** Firestore document id when queued for Maya. */
  messageId?: string;
  /** Why local practice was used instead of the bridge. */
  bridgeNote?: 'not-configured' | 'not-signed-in' | 'send-failed';
}

export interface TeacherRequest {
  mode: TeacherMode;
  message: string;
  prompt?: SpeakingPrompt;
  uid?: string | null;
}

function localReply(request: TeacherRequest, bridgeNote: TeacherReply['bridgeNote']): TeacherReply {
  const feedback =
    request.mode === 'speaking' && request.prompt
      ? buildSpeakingFeedback(request.message, request.prompt)
      : buildWritingFeedback(request.message);
  return { source: 'local', replyText: feedback.replyText, feedback, bridgeNote };
}

export async function askMayaTeacher(request: TeacherRequest): Promise<TeacherReply> {
  if (!isBridgeConfigured()) return localReply(request, 'not-configured');
  if (!request.uid) return localReply(request, 'not-signed-in');
  try {
    const messageId = await sendTeacherMessage({
      uid: request.uid,
      mode: request.mode,
      message: request.message,
      promptQuestion: request.prompt?.question,
    });
    return {
      source: 'bridge-pending',
      messageId,
      replyText:
        'Maya ke pathano hoyeche, reply asche... Pray 1 minute lagte pare, Maya ekhan theke reply dibe.',
    };
  } catch {
    return localReply(request, 'send-failed');
  }
}
