# Maya Teacher bridge — website chat <-> Maya in Muse

Tasfiqur's chosen design (2026-12-29): do NOT embed Maya inside the
website. Connect the website chat to Maya here, so when he messages on
the website, Maya replies from the Muse side.

## How it works

1. On the homepage "Maya Teacher" section he speaks (mic) or types and
   taps **Pathao**.
2. If the bridge is connected and he is signed in, the website creates a
   Firestore document in `teacherMessages`:
   `{ uid, mode: 'speaking'|'writing', message, promptQuestion,
      status: 'pending', reply: '', createdAt, repliedAt: null }`
   and shows "Maya ke pathano hoyeche, reply asche...".
3. A scheduled Muse agent (about every minute) reads pending documents,
   Maya writes the teacher reply, and the agent updates the document:
   `status: 'replied'`, `reply: '<Maya reply>'`, `repliedAt: <now>`.
4. The website listens to its document and shows (and can speak) the
   reply as soon as it lands. Expected delay: about a minute, not instant.
5. If the bridge is not connected, not signed in, or sending fails, the
   website gives honest local practice feedback instead. A Maya reply is
   never faked.

## What is already done in code

- `src/components/MayaTeacher.tsx` — chat UI, voice in/out, pending state.
- `src/services/teacherBridge.ts` — queue send + reply listener.
- `src/services/teacherService.ts` — bridge first, local fallback.
- `src/data/mayaTeacher.ts` — local speaking/writing practice logic.
- `firestore.rules` — `teacherMessages`: signed-in owner can create a
  pending message and read their own; clients cannot write replies.

## What Tasfiqur / Maya must set up to switch it on

Nothing is deployed and no account was created by this build. To switch on:

1. **Firebase project**: use (or create) the Firebase project for this
   site, enable Authentication (email/Google sign-in he will use) and
   Cloud Firestore.
2. **Deploy rules**: deploy the updated `firestore.rules` to that project
   (Firebase console or CLI). Review before deploying.
3. **Website config**: set the public web config at build time —
   `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`,
   `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`,
   `VITE_FIREBASE_MESSAGING_SENDER_ID`, `VITE_FIREBASE_APP_ID` —
   then rebuild/redeploy the GitHub Pages site. These web config values
   are public identifiers, not secrets; security comes from the rules.
4. **Sign in on the website** with his account (bridge messages are
   owner-only, so signed-out messages stay local practice).
5. **Maya side access**: give the scheduled Muse agent Firebase Admin
   access to that one project through Muse secure setup — e.g. a service
   account key stored in the secure vault/connector config, never in
   this repo, chat, or the frontend. The agent then, each run:
   - queries `teacherMessages` where `status == 'pending'`, oldest first;
   - for each, Maya writes a teacher reply (speaking: good point, 1-2
     corrections, better sentence to repeat, follow-up; writing:
     corrected version + one follow-up);
   - updates the document to `status: 'replied'` with `reply` and
     `repliedAt`, and never replies twice to the same document.
6. **Schedule**: a Muse cron about every 1 minute in Asia/Dhaka, until
   Tasfiqur says stop. That is why replies take about a minute.

## Optional alternative (not chosen)

`functions/src/teacherChat.ts` is a ready-to-deploy stub for instant AI
replies via the Meta Model API (dev.meta.ai, paid per token, key in
server-side config only). Tasfiqur chose the Maya bridge instead, so
this stays unused unless he changes his mind. No key exists anywhere.
