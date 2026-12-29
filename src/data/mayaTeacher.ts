/**
 * Maya Teacher — on-website speaking + writing practice logic.
 *
 * Honest scope: this is local, rule-based teacher practice that runs in
 * the browser. It is NOT a live Muse AI chat. If a backend endpoint is
 * configured (see src/services/teacherService.ts), replies come from
 * that API instead and this module is only the offline fallback.
 */

export type TeacherMode = 'speaking' | 'writing';
export type PromptCategory = 'daily' | 'client-call' | 'ielts-speaking';

export interface SpeakingPrompt {
  id: string;
  category: PromptCategory;
  categoryLabel: string;
  question: string;
  banglaHelp: string;
  followUp: string;
}

export const SPEAKING_PROMPTS: SpeakingPrompt[] = [
  {
    id: 'daily-intro',
    category: 'daily',
    categoryLabel: 'Daily English',
    question: 'Tell me about yourself. What is your name, where do you live, and what do you do?',
    banglaHelp: '3 ta sentence bolo: name, city, kaj. Aste aste bolo, voy nai.',
    followUp: 'Now tell me one thing you like about your city.',
  },
  {
    id: 'client-intro',
    category: 'client-call',
    categoryLabel: 'Client call',
    question:
      'A new client asks: "What do you do, and how can you help my business?" Answer in 3 or 4 sentences.',
    banglaHelp: 'Age bolo tumi Local SEO specialist, tarpor bolo Google Maps e customer paite help koro.',
    followUp: 'The client asks about price. Answer politely without giving a fixed price.',
  },
  {
    id: 'ielts-hometown',
    category: 'ielts-speaking',
    categoryLabel: 'IELTS Speaking Part 1',
    question: 'Where is your hometown, and what do you like most about it?',
    banglaHelp: 'IELTS Part 1: choto answer, 3-4 sentence. Ekta karon obosshoi bolo.',
    followUp: 'Has your hometown changed in recent years? How?',
  },
  {
    id: 'daily-yesterday',
    category: 'daily',
    categoryLabel: 'Daily English',
    question: 'What did you do yesterday? Tell me 3 things, in the past tense.',
    banglaHelp: 'Past tense use koro: went, worked, studied. "Yesterday I go" hobe na, "went" hobe.',
    followUp: 'What will you do tomorrow?',
  },
  {
    id: 'client-audit',
    category: 'client-call',
    categoryLabel: 'Client call',
    question:
      'Explain to a client, in simple English, why their business is not showing on Google Maps.',
    banglaHelp: 'Simple word use koro. Bolo: profile incomplete, review kom, competitor age ache.',
    followUp: 'Now tell the client your first step to fix it.',
  },
  {
    id: 'ielts-work',
    category: 'ielts-speaking',
    categoryLabel: 'IELTS Speaking Part 1',
    question: 'Do you work or are you a student? What do you enjoy about it?',
    banglaHelp: 'Answer + karon. "Because" diye sentence lomba koro.',
    followUp: 'Would you like to change your job in the future? Why?',
  },
  {
    id: 'daily-opinion',
    category: 'daily',
    categoryLabel: 'Daily English',
    question: 'Do you prefer working from home or working in an office? Why?',
    banglaHelp: 'Age opinion: "I prefer..." tarpor "because..." diye karon.',
    followUp: 'What is one problem with working from home?',
  },
  {
    id: 'ielts-technology',
    category: 'ielts-speaking',
    categoryLabel: 'IELTS Speaking Part 3',
    question: 'How has technology changed the way people learn English?',
    banglaHelp: 'Part 3: ektu lomba answer. Example dao: apps, videos, online classes.',
    followUp: 'Do you think teachers will still be needed in the future?',
  },
];

/** Rotate daily -> client call -> IELTS so every session mixes all three. */
export function promptAt(index: number): SpeakingPrompt {
  const safe = ((index % SPEAKING_PROMPTS.length) + SPEAKING_PROMPTS.length) % SPEAKING_PROMPTS.length;
  return SPEAKING_PROMPTS[safe];
}

export interface WritingIssue {
  type: string;
  message: string;
  wrong?: string;
  correct?: string;
}

export interface WritingFeedback {
  wordCount: number;
  praise: string;
  issues: WritingIssue[];
  corrected: string;
  followUp: string;
}

const BASE_TO_PAST: Record<string, string> = {
  go: 'went',
  work: 'worked',
  study: 'studied',
  visit: 'visited',
  meet: 'met',
  buy: 'bought',
  eat: 'ate',
  see: 'saw',
  come: 'came',
  take: 'took',
  write: 'wrote',
  speak: 'spoke',
};

const THIRD_PERSON: Record<string, string> = {
  go: 'goes',
  work: 'works',
  study: 'studies',
  live: 'lives',
  speak: 'speaks',
  write: 'writes',
  help: 'helps',
  need: 'needs',
  want: 'wants',
  like: 'likes',
};

function replaceWord(text: string, pattern: RegExp, replacement: string): string {
  return text.replace(pattern, (match) => {
    const first = match.charAt(0);
    if (first === first.toUpperCase() && first !== first.toLowerCase()) {
      return replacement.charAt(0).toUpperCase() + replacement.slice(1);
    }
    return replacement;
  });
}

/**
 * Local basics check: capitalisation, punctuation, repeated words and a
 * small set of common Bangla-speaker patterns that are safe to correct
 * automatically. Anything uncertain is flagged, never silently rewritten.
 */
export function checkWriting(raw: string): WritingFeedback {
  const original = raw.trim();
  const issues: WritingIssue[] = [];
  let text = original.replace(/\s+/g, ' ');
  const wordCount = text ? text.split(' ').length : 0;

  if (!text) {
    return {
      wordCount: 0,
      praise: 'Age kichu likho, tarpor ami check korbo.',
      issues: [],
      corrected: '',
      followUp: 'Ekta simple sentence diye start koro: "I am learning English."',
    };
  }

  // Repeated word: "the the" -> "the"
  const repeated = text.match(/\b(\w+)\s+\1\b/i);
  if (repeated) {
    text = text.replace(/\b(\w+)\s+\1\b/gi, '$1');
    issues.push({
      type: 'repeated-word',
      message: `"${repeated[1]}" duibar hoye geche — ekbar-i hobe.`,
      wrong: repeated[0],
      correct: repeated[1],
    });
  }

  // Standalone "i" -> "I"
  if (/\bi\b/.test(text)) {
    text = text.replace(/\bi\b/g, 'I');
    issues.push({
      type: 'capital-i',
      message: 'Nijer kotha bolle "I" sobsomoy boro hater hobe.',
      wrong: 'i',
      correct: 'I',
    });
  }

  // he/she/it don't -> doesn't ; I/you/we/they doesn't -> don't
  if (/\b(he|she|it) don't\b/i.test(text)) {
    const wrong = text.match(/\b(he|she|it) don't\b/i)?.[0] ?? "he don't";
    text = replaceWord(text, /\b(he|she|it) don't\b/i, `${wrong.split(' ')[0]} doesn't`);
    issues.push({
      type: 'verb-agreement',
      message: 'He/she/it er pore "doesn\'t" hobe, "don\'t" na.',
      wrong,
      correct: `${wrong.split(' ')[0]} doesn't`,
    });
  }
  if (/\b(I|you|we|they) doesn't\b/i.test(text)) {
    const wrong = text.match(/\b(I|you|we|they) doesn't\b/i)?.[0] ?? "I doesn't";
    text = replaceWord(text, /\b(I|you|we|they) doesn't\b/i, `${wrong.split(' ')[0]} don't`);
    issues.push({
      type: 'verb-agreement',
      message: 'I/you/we/they er pore "don\'t" hobe.',
      wrong,
      correct: `${wrong.split(' ')[0]} don't`,
    });
  }

  // he go -> he goes (common verbs only)
  for (const [base, third] of Object.entries(THIRD_PERSON)) {
    const pattern = new RegExp(`\\b(he|she|it) ${base}\\b`, 'i');
    const match = text.match(pattern);
    if (match) {
      text = replaceWord(text, pattern, `${match[1]} ${third}`);
      issues.push({
        type: 'verb-agreement',
        message: `He/she/it er pore verb e "s/es" lage: "${third}".`,
        wrong: match[0],
        correct: `${match[1]} ${third}`,
      });
      break;
    }
  }

  // I goes -> I go
  for (const [base, third] of Object.entries(THIRD_PERSON)) {
    const pattern = new RegExp(`\\b(I|you|we|they) ${third}\\b`, 'i');
    const match = text.match(pattern);
    if (match) {
      text = replaceWord(text, pattern, `${match[1]} ${base}`);
      issues.push({
        type: 'verb-agreement',
        message: `I/you/we/they er pore verb er simple form: "${base}".`,
        wrong: match[0],
        correct: `${match[1]} ${base}`,
      });
      break;
    }
  }

  // Missing article: "I am student" -> "I am a student"
  const articleMatch = text.match(
    /\b(am|is|are) (student|teacher|specialist|engineer|doctor|designer|developer|freelancer|manager|writer|driver|farmer)\b/i,
  );
  if (articleMatch) {
    const noun = articleMatch[2];
    const article = /^[aeiou]/i.test(noun) ? 'an' : 'a';
    text = replaceWord(text, new RegExp(`\\b(am|is|are) ${noun}\\b`, 'i'), `${articleMatch[1]} ${article} ${noun}`);
    issues.push({
      type: 'article',
      message: `Profession er age "${article}" lage: "${article} ${noun}".`,
      wrong: articleMatch[0],
      correct: `${articleMatch[1]} ${article} ${noun}`,
    });
  }

  // more better / discuss about / return back
  const fixedPhrases: Array<[RegExp, string, string]> = [
    [/\bmore better\b/i, 'better', '"more better" hobe na, sudhu "better".'],
    [/\bdiscuss about\b/i, 'discuss', '"discuss" er pore "about" lage na.'],
    [/\breturn back\b/i, 'return', '"return back" hobe na, sudhu "return".'],
  ];
  for (const [pattern, replacement, message] of fixedPhrases) {
    const match = text.match(pattern);
    if (match) {
      text = replaceWord(text, pattern, replacement);
      issues.push({ type: 'phrase', message, wrong: match[0], correct: replacement });
    }
  }

  // Yesterday + present verb -> past
  if (/\b(yesterday|last night|last week)\b/i.test(text)) {
    for (const [base, past] of Object.entries(BASE_TO_PAST)) {
      const pattern = new RegExp(`\\b(I|he|she|we|they|you) ${base}\\b`, 'i');
      const match = text.match(pattern);
      if (match) {
        text = replaceWord(text, pattern, `${match[1]} ${past}`);
        issues.push({
          type: 'past-tense',
          message: `Yesterday mane past: "${base}" na, "${past}" hobe.`,
          wrong: match[0],
          correct: `${match[1]} ${past}`,
        });
        break;
      }
    }
  }

  // Capital first letter
  if (/^[a-z]/.test(text)) {
    text = text.charAt(0).toUpperCase() + text.slice(1);
    issues.push({
      type: 'capitalisation',
      message: 'Sentence er prothom letter boro hater hobe.',
    });
  }

  // End punctuation
  if (!/[.!?]$/.test(text)) {
    text = `${text}.`;
    issues.push({
      type: 'punctuation',
      message: 'Sentence seshe full stop (.) dao.',
    });
  }

  if (wordCount > 0 && wordCount < 4) {
    issues.push({
      type: 'too-short',
      message: 'Answer ta onek choto. "Because" diye ekta karon jog koro.',
    });
  }
  if (wordCount > 35) {
    issues.push({
      type: 'too-long',
      message: 'Ek sentence onek lomba hoye geche. Duita choto sentence e vag koro, pora shohoj hobe.',
    });
  }

  const praise =
    issues.length === 0
      ? 'Khub valo! Ei lekha te basic vul pai nai. Eivabe chaliye jao.'
      : wordCount >= 12
        ? 'Valo try! Lombba kore likhecho, ekhon choto vul gula fix kori.'
        : 'Valo start! Ekhon ekta-duta jinish thik kori.';

  return {
    wordCount,
    praise,
    issues: issues.slice(0, 3),
    corrected: text,
    followUp:
      wordCount < 8
        ? 'Ekhon "because" diye karon jog kore abar likho to.'
        : 'Ekhon corrected sentence ta ekbar jore pore bolo, tarpor notun ekta sentence likho.',
  };
}

export interface TeacherFeedback {
  praise: string;
  corrections: WritingIssue[];
  betterSentence: string;
  followUp: string;
  /** Plain-text reply for the chat bubble (and voice reading). */
  replyText: string;
}

export function buildSpeakingFeedback(transcript: string, prompt: SpeakingPrompt): TeacherFeedback {
  const check = checkWriting(transcript);
  const corrections = check.issues.slice(0, 2);
  const lines = [
    check.wordCount >= 10
      ? 'Valo bolecho, Tasfiqur! Lombba answer diyecho.'
      : 'Valo try! Ektu lomba kore bolle aro valo hobe.',
  ];
  if (corrections.length > 0) {
    lines.push(`Correction: ${corrections.map((issue) => issue.message).join(' ')}`);
    lines.push(`Better sentence: "${check.corrected}" — eita ekbar jore repeat koro.`);
  } else if (check.corrected) {
    lines.push(`Sentence ta thik ache: "${check.corrected}"`);
  }
  lines.push(`Next: ${prompt.followUp}`);
  return {
    praise: lines[0],
    corrections,
    betterSentence: check.corrected,
    followUp: prompt.followUp,
    replyText: lines.join('\n'),
  };
}

export function buildWritingFeedback(text: string): TeacherFeedback {
  const check = checkWriting(text);
  const lines = [check.praise];
  if (check.issues.length > 0) {
    lines.push(check.issues.map((issue) => `• ${issue.message}`).join('\n'));
    if (check.corrected && check.corrected !== text.trim()) {
      lines.push(`Corrected: "${check.corrected}"`);
    }
  }
  lines.push(check.followUp);
  return {
    praise: check.praise,
    corrections: check.issues,
    betterSentence: check.corrected,
    followUp: check.followUp,
    replyText: lines.join('\n'),
  };
}
