import type { StoryItem } from './stories40';

export interface StoryVocabWord {
  word: string;
  bangla: string;
  pos: string;
  ipa: string;
  definition: string;
  example: string;
  synonym: string;
  antonym: string;
}

export interface StoryQuestion {
  id: string;
  section: string;
  type: 'mcq' | 'fill_blank' | 'error_fix' | 'tf' | 'short';
  prompt: string;
  options?: string[];
  answer: string;
  explanationBn: string;
  rule?: string;
}

export interface StoryLearningUnit {
  story: StoryItem;
  highlightedExpressions: string[];
  grammarRules: Array<{
    title: string;
    banglaNote: string;
    storySentence: string;
    structure: string;
    forms: { positive: string; negative: string; interrogative: string };
  }>;
  grammarQuestions: StoryQuestion[];
  vocabularyWords: StoryVocabWord[];
  vocabBlanks: StoryQuestion[];
  vocabMatching: Array<{ word: string; match: string }>;
  vocabMcqs: StoryQuestion[];
  comprehensionQuestions: StoryQuestion[];
  criticalThinking: string[];
  speakingSentences: string[];
  speakingQa: Array<{ q: string; sampleCue: string }>;
  writingSentenceWords: string[];
  writingTranslations: Array<{ bn: string; sampleEn: string }>;
  writingParagraphPrompt: string;
  writingSummaryPrompt: string;
  mockQuestions: {
    grammar: StoryQuestion[]; // 10 marks
    vocabulary: StoryQuestion[]; // 10 marks
    comprehension: StoryQuestion[]; // 10 marks
    sentenceFormation: string[]; // 5 marks
    translation: Array<{ bn: string; sampleEn: string }>; // 5 marks
    writingPrompt: string; // 10 marks
    speakingPrompt: string; // 10 marks
  };
}

const COMMON_GLOSSARY: Record<string, Omit<StoryVocabWord, 'example'>> = {
  village: { word: 'village', bangla: 'গ্রাম', pos: 'noun', ipa: '/ˈvɪl.ɪdʒ/', definition: 'A small community in a rural area.', synonym: 'hamlet', antonym: 'city' },
  forest: { word: 'forest', bangla: 'বন / জঙ্গল', pos: 'noun', ipa: '/ˈfɒr.ɪst/', definition: 'A large area covered with trees and plants.', synonym: 'woods', antonym: 'desert' },
  protect: { word: 'protect', bangla: 'রক্ষা করা', pos: 'verb', ipa: '/prəˈtekt/', definition: 'To keep someone or something safe from harm.', synonym: 'guard', antonym: 'harm' },
  danger: { word: 'danger', bangla: 'বিপদ', pos: 'noun', ipa: '/ˈdeɪn.dʒər/', definition: 'The possibility of harm or injury.', synonym: 'risk', antonym: 'safety' },
  believe: { word: 'believe', bangla: 'বিশ্বাস করা', pos: 'verb', ipa: '/bɪˈliːv/', definition: 'To accept something as true.', synonym: 'trust', antonym: 'doubt' },
  mistake: { word: 'mistake', bangla: 'ভুল', pos: 'noun', ipa: '/mɪˈsteɪk/', definition: 'An action or judgment that is wrong.', synonym: 'error', antonym: 'accuracy' },
  honest: { word: 'honest', bangla: 'সৎ', pos: 'adjective', ipa: '/ˈɒn.ɪst/', definition: 'Always telling the truth and not cheating.', synonym: 'truthful', antonym: 'dishonest' },
  greedy: { word: 'greedy', bangla: 'লোভী', pos: 'adjective', ipa: '/ˈɡriː.di/', definition: 'Wanting much more than you need.', synonym: 'selfish', antonym: 'generous' },
  kindness: { word: 'kindness', bangla: 'দয়া / সহানুভূতি', pos: 'noun', ipa: '/ˈkaɪnd.nəs/', definition: 'The quality of being friendly, caring, and generous.', synonym: 'compassion', antonym: 'cruelty' },
  hardworking: { word: 'hardworking', bangla: 'পরিশ্রমী', pos: 'adjective', ipa: '/ˌhɑːdˈwɜː.kɪŋ/', definition: 'Putting effort and care into work.', synonym: 'diligent', antonym: 'lazy' },
  patiently: { word: 'patiently', bangla: 'ধৈর্যের সাথে', pos: 'adverb', ipa: '/ˈpeɪ.ʃənt.li/', definition: 'In a calm way without getting annoyed by waiting.', synonym: 'calmly', antonym: 'impatiently' },
  habit: { word: 'habit', bangla: 'অভ্যাস', pos: 'noun', ipa: '/ˈhæb.ɪt/', definition: 'Something you do regularly, often automatically.', synonym: 'routine', antonym: 'exception' },
  clever: { word: 'clever', bangla: 'বুদ্ধিমান / চতুর', pos: 'adjective', ipa: '/ˈklev.ər/', definition: 'Quick to understand, learn, and solve problems.', synonym: 'smart', antonym: 'foolish' },
  promise: { word: 'promise', bangla: 'প্রতিজ্ঞা করা', pos: 'verb/noun', ipa: '/ˈprɒm.ɪs/', definition: 'To say seriously that you will definitely do something.', synonym: 'vow', antonym: 'break' },
  wisdom: { word: 'wisdom', bangla: 'প্রজ্ঞা / জ্ঞান', pos: 'noun', ipa: '/ˈwɪz.dəm/', definition: 'Good judgment based on knowledge and experience.', synonym: 'insight', antonym: 'folly' },
  education: { word: 'education', bangla: 'শিক্ষা', pos: 'noun', ipa: '/ˌedʒ.ʊˈkeɪ.ʃən/', definition: 'The process of learning knowledge and skills.', synonym: 'learning', antonym: 'ignorance' },
  friendship: { word: 'friendship', bangla: 'বন্ধুত্ব', pos: 'noun', ipa: '/ˈfrend.ʃɪp/', definition: 'A close, supportive relationship between friends.', synonym: 'companionship', antonym: 'hostility' },
  respect: { word: 'respect', bangla: 'সম্মান করা', pos: 'verb/noun', ipa: '/rɪˈspekt/', definition: 'Polite care and admiration for someone.', synonym: 'honor', antonym: 'disrespect' },
  nature: { word: 'nature', bangla: 'প্রকৃতি', pos: 'noun', ipa: '/ˈneɪ.tʃər/', definition: 'The physical world including trees, rivers, and animals.', synonym: 'environment', antonym: 'artificial' },
  happiness: { word: 'happiness', bangla: 'সুখ / আনন্দ', pos: 'noun', ipa: '/ˈhæp.i.nəs/', definition: 'The feeling of joy and contentment.', synonym: 'joy', antonym: 'sorrow' },
  determine: { word: 'determination', bangla: 'দৃঢ় সংকল্প', pos: 'noun', ipa: '/dɪˌtɜː.mɪˈneɪ.ʃən/', definition: 'Firmness of purpose to keep trying.', synonym: 'resolve', antonym: 'hesitation' },
};

function extractCandidateWords(story: StoryItem): StoryVocabWord[] {
  const fullText = story.paragraphs.join(' ');
  const sentences = fullText
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const tokens = Array.from(
    new Set(
      fullText
        .toLowerCase()
        .replace(/[^a-z\s]/g, ' ')
        .split(/\s+/)
        .filter((w) => w.length >= 5)
    )
  );

  const words: StoryVocabWord[] = [];

  // Prefer matched glossary entries first
  for (const key of Object.keys(COMMON_GLOSSARY)) {
    if (fullText.toLowerCase().includes(key)) {
      const entry = COMMON_GLOSSARY[key];
      const exampleSentence =
        sentences.find((s) => s.toLowerCase().includes(key)) ??
        `We learned the word "${entry.word}" from ${story.title}.`;
      words.push({ ...entry, example: exampleSentence });
    }
  }

  // Fill up to 15 unique story words from the story's own text
  for (const tok of tokens) {
    if (words.length >= 15) break;
    if (words.some((w) => w.word === tok)) continue;
    const exampleSentence =
      sentences.find((s) => s.toLowerCase().includes(tok)) ??
      `In "${story.title}", the word "${tok}" is used in context.`;
    words.push({
      word: tok,
      bangla: 'গল্পের গুরুত্বপূর্ণ শব্দ',
      pos: tok.endsWith('ly') ? 'adverb' : tok.endsWith('ed') ? 'verb (past)' : 'noun / verb',
      ipa: `/${tok}/`,
      definition: `Key word appearing in "${story.title}".`,
      example: exampleSentence,
      synonym: 'context-based',
      antonym: 'context-based',
    });
  }

  // Pad with remaining glossary words if a very short story has < 15 long words
  for (const key of Object.keys(COMMON_GLOSSARY)) {
    if (words.length >= 15) break;
    if (!words.some((w) => w.word === COMMON_GLOSSARY[key].word)) {
      const entry = COMMON_GLOSSARY[key];
      words.push({
        ...entry,
        example: `This story highlights the value of ${entry.word}.`,
      });
    }
  }

  return words.slice(0, 16);
}

export function buildStoryLearningUnit(story: StoryItem): StoryLearningUnit {
  const fullText = story.paragraphs.join(' ');
  const sentences = fullText
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 10);

  const vocabWords = extractCandidateWords(story);
  const s1 = sentences[0] ?? story.paragraphs[0];
  const s2 = sentences[1] ?? sentences[0];
  const s3 = sentences[2] ?? sentences[0];
  const lastSentence = sentences[sentences.length - 1] ?? story.moralEn;

  const grammarQuestions: StoryQuestion[] = [
    {
      id: `${story.id}-g1`,
      section: 'Grammar',
      type: 'mcq',
      prompt: `Which tense is primarily used to narrate the events in "${story.title}"?`,
      options: ['Past Simple', 'Future Continuous', 'Present Perfect Continuous'],
      answer: 'Past Simple',
      explanationBn: 'গল্পটি অতীতের ঘটনা বর্ণনা করছে, তাই মূলত Past Simple (V2) ব্যবহৃত হয়েছে।',
      rule: 'Past Simple for storytelling',
    },
    {
      id: `${story.id}-g2`,
      section: 'Grammar',
      type: 'mcq',
      prompt: 'Choose the grammatically correct negative form:',
      options: [
        'He did not believed the story.',
        'He did not believe the story.',
        'He was not believe the story.',
      ],
      answer: 'He did not believe the story.',
      explanationBn: 'did not-এর পর সবসময় verb-এর base form (V1 = believe) বসে।',
      rule: 'did not + base verb (V1)',
    },
    {
      id: `${story.id}-g3`,
      section: 'Grammar',
      type: 'fill_blank',
      prompt: `Complete with the past form: Yesterday, the main character ___ (learn) an important lesson.`,
      answer: 'learned',
      explanationBn: 'Yesterday অতীত নির্দেশ করে, তাই learn-এর past form "learned" (বা learnt) হবে।',
      rule: 'Past Simple regular/irregular verbs',
    },
    {
      id: `${story.id}-g4`,
      section: 'Grammar',
      type: 'error_fix',
      prompt: 'Find and write the correct version: "They was very happy after hearing the news."',
      answer: 'They were very happy after hearing the news.',
      explanationBn: 'Plural subject "They"-এর সাথে "was" নয়, "were" বসে।',
      rule: 'Subject-Verb Agreement (They + were)',
    },
    {
      id: `${story.id}-g5`,
      section: 'Grammar',
      type: 'mcq',
      prompt: 'Which sentence is a correct interrogative (question) in Past Simple?',
      options: [
        'Did he understood his mistake?',
        'Did he understand his mistake?',
        'Does he understood his mistake?',
      ],
      answer: 'Did he understand his mistake?',
      explanationBn: 'Did দিয়ে প্রশ্ন করলে মূল verb base form (understand) হয়।',
      rule: 'Did + Subject + V1',
    },
    {
      id: `${story.id}-g6`,
      section: 'Grammar',
      type: 'fill_blank',
      prompt: 'Fill in the blank with an article (a / an / the): He saw ___ old man near the gate.',
      answer: 'an',
      explanationBn: '"old" শব্দটি vowel sound দিয়ে শুরু হয়েছে, তাই এর আগে "an" বসে।',
      rule: 'Indefinite article before vowel sound',
    },
    {
      id: `${story.id}-g7`,
      section: 'Grammar',
      type: 'error_fix',
      prompt: 'Correct the sentence: "He always tell the truth in the village."',
      answer: 'He always tells the truth in the village.',
      explanationBn: 'Present Simple-এ He/She/It থাকলে verb-এর শেষে -s/-es যুক্ত হয় (tells)।',
      rule: '3rd Person Singular + -s',
    },
    {
      id: `${story.id}-g8`,
      section: 'Grammar',
      type: 'mcq',
      prompt: 'Choose the right preposition: Everyone praised him ___ his honesty.',
      options: ['for', 'to', 'at'],
      answer: 'for',
      explanationBn: 'কোনো গুণের জন্য প্রশংসা করা বোঝাতে "praise someone for something" বসে।',
      rule: 'Verb + Preposition collocation',
    },
    {
      id: `${story.id}-g9`,
      section: 'Grammar',
      type: 'fill_blank',
      prompt: 'Transform into negative: "He helped his friend." → "He ___ ___ his friend."',
      answer: 'did not help',
      explanationBn: 'Past Simple-এর negative করতে "did not + V1 (help)" ব্যবহার হয়।',
      rule: 'Past Simple Negative',
    },
    {
      id: `${story.id}-g10`,
      section: 'Grammar',
      type: 'mcq',
      prompt: 'Reorder into a natural English sentence: lesson / important / an / learned / he',
      options: [
        'He learned an important lesson.',
        'An important lesson learned he.',
        'He an important lesson learned.',
      ],
      answer: 'He learned an important lesson.',
      explanationBn: 'ইংরেজি বাক্যের স্বাভাবিক ক্রম: Subject (He) + Verb (learned) + Object (an important lesson).',
      rule: 'SVO Word Order',
    },
  ];

  const v1 = vocabWords[0];
  const v2 = vocabWords[1];
  const v3 = vocabWords[2];
  const v4 = vocabWords[3];
  const v5 = vocabWords[4];

  const vocabBlanks: StoryQuestion[] = [v1, v2, v3, v4, v5].map((w, idx) => ({
    id: `${story.id}-vb-${idx + 1}`,
    section: 'Vocabulary',
    type: 'fill_blank',
    prompt: `Fill in the missing word (${w.pos} — ${w.bangla}): "${w.example.replace(new RegExp(w.word, 'i'), '_____')}"`,
    answer: w.word,
    explanationBn: `"${w.word}" (${w.bangla}) এখানে অর্থ ও ব্যাকরণ অনুযায়ী সঠিক।`,
  }));

  const vocabMcqs: StoryQuestion[] = [v1, v2, v3, v4, v5].map((w, idx) => ({
    id: `${story.id}-vm-${idx + 1}`,
    section: 'Vocabulary',
    type: 'mcq',
    prompt: `What is the closest meaning of "${w.word}"?`,
    options: [w.definition, 'A type of musical instrument', 'To sleep all afternoon'],
    answer: w.definition,
    explanationBn: `"${w.word}" অর্থ ${w.bangla} (${w.definition})।`,
  }));

  const comprehensionQuestions: StoryQuestion[] = [
    {
      id: `${story.id}-c1`,
      section: 'Comprehension',
      type: 'mcq',
      prompt: `What is the central message of "${story.title}"?`,
      options: [
        story.moralEn,
        'Never talk to neighbors or friends',
        'Avoid working hard every day',
      ],
      answer: story.moralEn,
      explanationBn: `গল্পটির মূল শিক্ষা: ${story.moralBn}`,
    },
    {
      id: `${story.id}-c2`,
      section: 'Comprehension',
      type: 'tf',
      prompt: `TRUE or FALSE: The opening paragraph introduces: "${s1}"`,
      options: ['TRUE', 'FALSE'],
      answer: 'TRUE',
      explanationBn: 'গল্পের প্রথম অংশেই এই তথ্যটি স্পষ্টভাবে দেওয়া আছে।',
    },
    {
      id: `${story.id}-c3`,
      section: 'Comprehension',
      type: 'tf',
      prompt: `TRUE or FALSE: "${story.title}" teaches us to ignore good advice and act carelessly.`,
      options: ['TRUE', 'FALSE'],
      answer: 'FALSE',
      explanationBn: `গল্পটি আসলে শিক্ষা দেয়: ${story.moralBn}`,
    },
    {
      id: `${story.id}-c4`,
      section: 'Comprehension',
      type: 'mcq',
      prompt: `Which detail directly appears in "${story.title}"?`,
      options: [s2, 'They travelled to Mars by rocket.', 'Everyone forgot how to speak.'],
      answer: s2,
      explanationBn: 'গল্পের ভেতর থেকে এই সঠিক তথ্যটি নেওয়া হয়েছে।',
    },
    {
      id: `${story.id}-c5`,
      section: 'Comprehension',
      type: 'mcq',
      prompt: 'How does the story conclude?',
      options: [lastSentence, 'Nothing changed at the end.', 'The story ended before anything happened.'],
      answer: lastSentence,
      explanationBn: 'গল্পের শেষ প্যারাগ্রাফে এই পরিণতি বর্ণিত হয়েছে।',
    },
  ];

  return {
    story,
    highlightedExpressions: [
      s1.split(' ').slice(0, 5).join(' ') + '...',
      story.moralEn,
    ],
    grammarRules: [
      {
        title: story.grammarFocus,
        banglaNote: `এই গল্পে (${story.title}) মূলত অতীতের ঘটনা ও শিক্ষণীয় বাক্য গঠনে ${story.grammarFocus} ব্যবহৃত হয়েছে।`,
        storySentence: s1,
        structure: 'Subject + Past Verb (V2) / Modal + Object',
        forms: {
          positive: s1,
          negative: 'Subject + did not + base verb (V1) ...',
          interrogative: 'Did + Subject + base verb (V1) ...?',
        },
      },
    ],
    grammarQuestions,
    vocabularyWords: vocabWords,
    vocabBlanks,
    vocabMatching: [v1, v2, v3, v4, v5].map((w) => ({
      word: w.word,
      match: `${w.bangla} — ${w.definition}`,
    })),
    vocabMcqs,
    comprehensionQuestions,
    criticalThinking: [
      `If you were the main character in "${story.title}", what decision would you make differently?`,
      `How can you apply the lesson "${story.moralEn}" in your daily student or work life?`,
    ],
    speakingSentences: sentences.slice(0, 10),
    speakingQa: [
      { q: `Who is the main character in "${story.title}"?`, sampleCue: s1 },
      { q: 'What problem happened in the middle of the story?', sampleCue: s3 },
      { q: 'How did the story end?', sampleCue: lastSentence },
      { q: 'What moral or lesson did you learn from this story?', sampleCue: story.moralEn },
      { q: 'Can you retell the story in 3 simple sentences?', sampleCue: `${s1} ${s3} ${lastSentence}` },
    ],
    writingSentenceWords: [v1.word, v2.word, v3.word, v4.word, v5.word],
    writingTranslations: [
      { bn: `গল্পটির মূল শিক্ষা হলো: ${story.moralBn}`, sampleEn: story.moralEn },
      { bn: 'আমি প্রতিদিন ইংরেজি গল্প পড়ে নতুন শব্দ শিখি।', sampleEn: 'I read English stories every day to learn new words.' },
      { bn: 'আমাদের সবসময় সৎ এবং পরিশ্রমী হওয়া উচিত।', sampleEn: 'We should always be honest and hardworking.' },
      { bn: 'ধৈর্য ও বুদ্ধিমত্তা কঠিন সমস্যা সমাধান করে।', sampleEn: 'Patience and intelligence solve difficult problems.' },
      { bn: 'ভুল থেকে শিক্ষা নেওয়া আমাদের আরও ভালো মানুষ করে।', sampleEn: 'Learning from mistakes makes us better people.' },
    ],
    writingParagraphPrompt: `Write a short 5-sentence paragraph explaining the moral of "${story.title}": "${story.moralEn}"`,
    writingSummaryPrompt: `Summarize "${story.title}" in 4–6 sentences using your own words.`,
    mockQuestions: {
      grammar: grammarQuestions.slice(0, 5),
      vocabulary: vocabMcqs,
      comprehension: comprehensionQuestions,
      sentenceFormation: [v1.word, v2.word, v3.word],
      translation: [
        { bn: `মূল শিক্ষা: ${story.moralBn}`, sampleEn: story.moralEn },
        { bn: 'ভালো অভ্যাস আমাদের সফল হতে সাহায্য করে।', sampleEn: 'Good habits help us succeed.' },
      ],
      writingPrompt: `Write a short reflection (4–5 sentences) on "${story.title}" and what lesson it teaches.`,
      speakingPrompt: `Speak for 45–60 seconds retelling "${story.title}" and stating its moral in your own words.`,
    },
  };
}
