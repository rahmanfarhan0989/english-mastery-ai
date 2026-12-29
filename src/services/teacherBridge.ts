import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  serverTimestamp,
  type Timestamp,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import type { TeacherMode } from '../data/mayaTeacher';

/**
 * Maya bridge: website chat -> Firestore queue -> Maya (in Muse) -> reply.
 *
 * Tasfiqur's order (2026-12-29): do NOT embed Maya inside the website.
 * Connect the website chat to Maya here, so a message typed/spoken on the
 * website is queued, Maya reads it from the Muse side and writes the
 * reply back into the same document, and the website shows it.
 *
 * Flow:
 * 1. Website (signed in) creates teacherMessages/{id}:
 *    { uid, mode, message, promptQuestion, status: 'pending', reply: '',
 *      createdAt, repliedAt: null }
 * 2. A scheduled Muse agent (about every minute) reads pending docs with
 *    Firebase Admin access, writes Maya's teacher reply, sets
 *    status: 'replied', reply, repliedAt.
 * 3. Website listens to its document and displays the reply when it lands.
 *
 * Security: firestore.rules only let a signed-in owner create/read their
 * own messages; clients cannot write replies. Maya's side uses Admin SDK
 * credentials kept in Muse secure setup — never in this repo or frontend.
 * If Firebase env config is absent (current GitHub Pages build), the
 * bridge is honestly "not connected yet" and local practice is used.
 */

export const TEACHER_MESSAGES_COLLECTION = 'teacherMessages';

export interface TeacherMessageDoc {
  uid: string;
  mode: TeacherMode;
  message: string;
  promptQuestion: string;
  status: 'pending' | 'replied';
  reply: string;
  createdAt: Timestamp | null;
  repliedAt: Timestamp | null;
}

export function isBridgeConfigured(): boolean {
  return isFirebaseConfigured && db !== null;
}

export async function sendTeacherMessage(input: {
  uid: string;
  mode: TeacherMode;
  message: string;
  promptQuestion?: string;
}): Promise<string> {
  if (!db) throw new Error('Bridge not configured');
  const ref = await addDoc(collection(db, TEACHER_MESSAGES_COLLECTION), {
    uid: input.uid,
    mode: input.mode,
    message: input.message.slice(0, 2000),
    promptQuestion: (input.promptQuestion ?? '').slice(0, 500),
    status: 'pending',
    reply: '',
    createdAt: serverTimestamp(),
    repliedAt: null,
  });
  return ref.id;
}

/** Listen for Maya's reply. Returns an unsubscribe function. */
export function watchTeacherReply(
  messageId: string,
  onReply: (reply: string) => void,
  onError?: () => void,
): () => void {
  if (!db) {
    onError?.();
    return () => {};
  }
  return onSnapshot(
    doc(db, TEACHER_MESSAGES_COLLECTION, messageId),
    (snapshot) => {
      const data = snapshot.data() as Partial<TeacherMessageDoc> | undefined;
      if (data?.status === 'replied' && typeof data.reply === 'string' && data.reply.trim()) {
        onReply(data.reply.trim());
      }
    },
    () => onError?.(),
  );
}
