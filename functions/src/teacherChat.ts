/**
 * OPTIONAL alternative backend stub — NOT Tasfiqur's chosen route.
 *
 * Chosen route (2026-12-29): the website chat connects to Maya in Muse
 * through the Firestore teacherMessages queue (see
 * src/services/teacherBridge.ts and functions/README.md). No paid API.
 *
 * This stub only exists if he later wants instant AI replies instead:
 * a server function that calls the Meta Model API (dev.meta.ai, paid per
 * token). The API key is read from server-side env only — never put a
 * real key in this repo, the frontend, or GitHub. Nothing is deployed.
 */

export interface TeacherChatBody {
  mode?: 'speaking' | 'writing';
  message?: string;
  prompt?: { category?: string; question?: string };
  history?: Array<{ role: 'maya' | 'tasfiqur'; text: string }>;
}

export interface TeacherChatEnv {
  META_MODEL_API_KEY?: string;
  /** Verify the current endpoint at dev.meta.ai before deploying. */
  META_MODEL_API_URL?: string;
  META_MODEL_NAME?: string;
}

const SYSTEM_PROMPT = [
  'You are Maya, Tasfiqur\'s English teacher inside his personal practice website.',
  'Help with speaking and writing, basics first, step by step.',
  'Reply in simple English with short Bangla help where useful.',
  'Give: what was good, 1-2 corrections, one better sentence to repeat, one follow-up question.',
  'Never guarantee an IELTS band. Pricing is always a custom quote after a free audit.',
].join(' ');

export async function handleTeacherChat(
  body: TeacherChatBody,
  env: TeacherChatEnv,
  fetchFn: typeof fetch = fetch,
): Promise<{ status: number; json: Record<string, unknown> }> {
  const message = (body.message ?? '').trim();
  if (!message) return { status: 400, json: { error: 'message is required' } };
  if (message.length > 2000) return { status: 400, json: { error: 'message too long' } };
  if (!env.META_MODEL_API_KEY || !env.META_MODEL_API_URL) {
    return {
      status: 501,
      json: {
        error:
          'Teacher API not configured. Set META_MODEL_API_KEY and META_MODEL_API_URL in server-side config only.',
      },
    };
  }

  const history = (body.history ?? []).slice(-8).map((entry) => ({
    role: entry.role === 'maya' ? 'assistant' : 'user',
    content: entry.text.slice(0, 1000),
  }));

  const response = await fetchFn(env.META_MODEL_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${env.META_MODEL_API_KEY}`,
    },
    body: JSON.stringify({
      model: env.META_MODEL_NAME ?? 'meta-model',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        ...history,
        {
          role: 'user',
          content: body.prompt?.question
            ? `[${body.mode ?? 'speaking'} practice. Question: ${body.prompt.question}] ${message}`
            : `[${body.mode ?? 'writing'} practice] ${message}`,
        },
      ],
    }),
  });

  if (!response.ok) {
    return { status: 502, json: { error: 'Model API request failed' } };
  }
  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const reply = data.choices?.[0]?.message?.content?.trim();
  if (!reply) return { status: 502, json: { error: 'Model API returned no reply' } };
  return { status: 200, json: { reply } };
}
