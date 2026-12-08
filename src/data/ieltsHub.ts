import type { QuizQuestion } from '../types/domain';

export interface IeltsModuleStrategy {
  id: 'listening' | 'reading' | 'writing' | 'speaking';
  title: string;
  duration: string;
  format: string;
  summaryBn: string;
  tipsBn: string[];
  bandTrapBn: string;
}

export interface IeltsListeningSection {
  title: string;
  contextBn: string;
  transcript: Array<{ speaker: string; text: string }>;
  questions: QuizQuestion[];
  trapAnalysisBn: string[];
}

export interface IeltsReadingSection {
  title: string;
  topicTag: string;
  paragraphs: Array<{ label: string; text: string }>;
  questions: QuizQuestion[];
}

export interface IeltsWritingModel {
  id: string;
  taskType: 'Task 2 Essay' | 'Task 1 Report';
  prompt: string;
  topic: string;
  estimatedBand: string;
  structureNotesBn: string[];
  modelAnswer: string;
  examinerNoteEn: string;
}

export interface IeltsSpeakingCard {
  id: string;
  part: 'Part 2 Cue Card' | 'Part 3 Discussion';
  prompt: string;
  bullets?: string[];
  timingMapBn: string;
  modelAnswer: string;
  keyVocabulary: string[];
}

export interface IeltsPhasePlan {
  phase: string;
  days: string;
  focusBn: string;
  dailyChecklist: string[];
}

export const IELTS_MODULE_STRATEGIES: IeltsModuleStrategy[] = [
  {
    id: 'listening',
    title: 'Listening',
    duration: '30 min + 10 min transfer',
    format: '4 Sections • 40 Questions',
    summaryBn: 'অডিও মাত্র ১ বার বাজবে। প্রশ্ন আগে পড়ে কীওয়ার্ড ও word-limit (যেমন: ONE WORD AND/OR A NUMBER) দেখে নিতে হবে।',
    tipsBn: [
      'Speaker নিজেকে সংশোধন করলে ("Oh sorry, I meant Tuesday, not Monday") শেষের তথ্যটাই আসল উত্তর।',
      'বানান (Spelling) ও Plural -s ভুল করলে পুরো নম্বর কাটা যায়।',
      'একটা প্রশ্ন মিস করলে আটকে না থেকে পরের প্রশ্নে মন দিন।',
    ],
    bandTrapBn: 'Distractor Trap: বক্তা প্রথমে একটি তারিখ বা দাম বলেই সাথে সাথে "Actually / Sorry" বলে পরিবর্তন করে ফেলে।',
  },
  {
    id: 'reading',
    title: 'Reading',
    duration: '60 minutes',
    format: '3 Passages • 40 Questions',
    summaryBn: 'পুরো প্যাসেজ শব্দে শব্দে না পড়ে Skimming (মূল ভাব) এবং Scanning (তথ্য খোঁজা) ব্যবহার করুন।',
    tipsBn: [
      'True = প্যাসেজের সাথে মিলেছে; False = প্যাসেজের বিপরীত কথা বলেছে; Not Given = প্যাসেজে তথ্যই নেই।',
      'নিজের সাধারণ জ্ঞান দিয়ে উত্তর দেবেন না—শুধু প্যাসেজে যা লেখা আছে তাই দেখুন।',
      'Synonyms খুঁজুন: প্রশ্নে "cost" থাকলে প্যাসেজে "expense" বা "price" থাকতে পারে।',
    ],
    bandTrapBn: 'False vs Not Given: বিপরীত তথ্য থাকলে False, আর তথ্য অনুপস্থিত থাকলে Not Given।',
  },
  {
    id: 'writing',
    title: 'Writing',
    duration: '60 minutes',
    format: 'Task 1 (150+ words) • Task 2 (250+ words)',
    summaryBn: 'Task 2-তে নম্বর দ্বিগুণ (2/3 weightage), তাই ৪০ মিনিট Task 2 এবং ২০ মিনিট Task 1-এ দিন।',
    tipsBn: [
      'Task 2-তে ৪টি প্যারাগ্রাফ: Introduction → Body 1 (PEEL) → Body 2 (PEEL) → Conclusion।',
      'Task 1-এ অবশ্যই একটি পরিষ্কার Overview প্যারাগ্রাফ লিখতে হবে, নাহলে Band 5-এ আটকে যাবেন।',
      'জটিল ভুল শব্দের চেয়ে পরিষ্কার ও সঠিক Grammar বেশি নম্বর আনে।',
    ],
    bandTrapBn: 'Off-topic & Under-length: ২৫০ শব্দের কম লিখলে বা প্রশ্নের সব অংশের উত্তর না দিলে Task Response কমে যায়।',
  },
  {
    id: 'speaking',
    title: 'Speaking',
    duration: '11–14 minutes',
    format: 'Part 1 (Intro) • Part 2 (2-min Cue Card) • Part 3 (Discussion)',
    summaryBn: 'মুখস্থ রোবোটিক উত্তর দেবেন না; স্বাভাবিকভাবে Reason ও Example দিয়ে কথা বলুন।',
    tipsBn: [
      'Part 2-তে ১ মিনিট প্রস্তুতির সময় শুধু keyword লিখুন, পুরো বাক্য নয়।',
      'কথা আটকে গেলে "Let me think about that for a second..." বলুন, চুপ থাকবেন না।',
      'Accent নয়, স্পষ্ট Pronunciation ও natural intonation গুরুত্বপূর্ণ।',
    ],
    bandTrapBn: 'One-word Answers: "Yes/No" বলে থেমে গেলে Fluency ও Lexical Resource কমে যায়।',
  },
];

export const IELTS_LISTENING_SET: IeltsListeningSection = {
  title: 'Section 1 Practice: Community Hall Booking',
  contextBn: 'একজন কাস্টমার এবং হল ম্যানেজারের কথোপকথন। অডিও শুনুন বা স্ক্রিপ্ট পড়ে Distractor ধরার প্র্যাকটিস করুন।',
  transcript: [
    {
      speaker: 'Receptionist',
      text: 'Good morning, Oakwood Community Center. How can I help you today?',
    },
    {
      speaker: 'Caller',
      text: 'Hi! I would like to book a hall for my daughter’s graduation dinner next month.',
    },
    {
      speaker: 'Receptionist',
      text: 'Sure! Let me take your details. What is your full name, please?',
    },
    {
      speaker: 'Caller',
      text: 'It is Nadia Rahman. That is R-A-H-M-A-N.',
    },
    {
      speaker: 'Receptionist',
      text: 'Great, and how many guests are you expecting? Our Garden Room holds up to 50, while the Main Hall holds 120.',
    },
    {
      speaker: 'Caller',
      text: 'We initially thought 60, oh wait—ten cousins cannot make it, so let us say 45 guests.',
    },
    {
      speaker: 'Receptionist',
      text: 'Then the Garden Room is perfect! Would you prefer Saturday the 14th or Sunday the 15th?',
    },
    {
      speaker: 'Caller',
      text: 'Saturday the 14th works best. How much is the deposit?',
    },
    {
      speaker: 'Receptionist',
      text: 'The full rental is 300 pounds, and we only require a 75-pound deposit today. Also, parking is free at the back, though we ask guests not to bring outside fireworks.',
    },
  ],
  questions: [
    {
      id: 'ielts-l1',
      lessonId: 'ielts-listening-1',
      type: 'mcq',
      prompt: 'What is the event being booked?',
      options: ['Wedding reception', 'Graduation dinner', 'Birthday party', 'Office meeting'],
      answer: 'Graduation dinner',
      explanationBn: 'বক্তা শুরুতেই বলেছেন: "my daughter’s graduation dinner" ।',
      explanationEn: 'The caller states it is for her daughter’s graduation dinner.',
    },
    {
      id: 'ielts-l2',
      lessonId: 'ielts-listening-1',
      type: 'mcq',
      prompt: 'How many guests are finally expected?',
      options: ['60', '50', '45', '120'],
      answer: '45',
      explanationBn: 'Distractor Trap! প্রথমে 60 বললেও পরে সংশোধন করে বলেছেন: "ten cousins cannot make it, so let us say 45 guests."',
      explanationEn: 'She initially says 60, then corrects it to 45.',
    },
    {
      id: 'ielts-l3',
      lessonId: 'ielts-listening-1',
      type: 'mcq',
      prompt: 'Which room is suitable for the booking?',
      options: ['Main Hall', 'Garden Room', 'Oakwood Lounge', 'Conference Suite'],
      answer: 'Garden Room',
      explanationBn: '45 জন অতিথির জন্য Garden Room (up to 50) ঠিক করা হয়েছে।',
      explanationEn: 'Since 45 guests are coming, the Garden Room is chosen.',
    },
    {
      id: 'ielts-l4',
      lessonId: 'ielts-listening-1',
      type: 'mcq',
      prompt: 'How much deposit is required today?',
      options: ['£300', '£120', '£75', '£50'],
      answer: '£75',
      explanationBn: 'মোট ভাড়া £300, কিন্তু আজকের Deposit হলো £75 ।',
      explanationEn: 'Full rental is 300 pounds; the deposit required today is 75 pounds.',
    },
    {
      id: 'ielts-l5',
      lessonId: 'ielts-listening-1',
      type: 'mcq',
      prompt: 'Which item is NOT allowed at the venue?',
      options: ['Free parking', 'Catering', 'Outside fireworks', 'Music'],
      answer: 'Outside fireworks',
      explanationBn: 'শেষে বলা হয়েছে: "we ask guests not to bring outside fireworks."',
      explanationEn: 'Guests are asked not to bring outside fireworks.',
    },
  ],
  trapAnalysisBn: [
    'সংখ্যা পরিবর্তন Trap: 60 বলেই 45 বলেছে — সবসময় "oh wait / actually" এর পরের সংখ্যা ধরুন।',
    'Total vs Deposit Trap: 300 পাউন্ড হলো মোট ভাড়া, প্রশ্ন চেয়েছে Deposit (75)।',
  ],
};

export const IELTS_READING_SET: IeltsReadingSection = {
  title: 'Why Cities Are Planting More Trees',
  topicTag: 'Academic Reading • Urban Ecology',
  paragraphs: [
    {
      label: 'A',
      text: 'Over the past two decades, major cities from Singapore to Medellín have invested heavily in urban forestry. Beyond making neighborhoods look greener, dense street canopies can lower summer surface temperatures by up to 4°C, reducing the deadly urban heat-island effect.',
    },
    {
      label: 'B',
      text: 'Tree roots and soil also act like natural sponges during intense monsoon storms. Instead of overwhelming concrete drains all at once, urban soil absorbs a substantial share of rainwater, cutting localized flash-flooding risk and filtering pollutants before water reaches rivers.',
    },
    {
      label: 'C',
      text: 'However, simply planting thousands of saplings is rarely enough. Studies show that up to 30% of newly planted city trees die within five years if municipalities neglect regular watering, root-space planning, and local species selection.',
    },
  ],
  questions: [
    {
      id: 'ielts-r1',
      lessonId: 'ielts-reading-1',
      type: 'mcq',
      prompt: 'TRUE / FALSE / NOT GIVEN: Street tree canopies can lower summer surface temperatures by up to 4°C.',
      options: ['TRUE', 'FALSE', 'NOT GIVEN'],
      answer: 'TRUE',
      explanationBn: 'Paragraph A-তে স্পষ্ট বলা আছে: "can lower summer surface temperatures by up to 4°C."',
      explanationEn: 'Directly stated in Paragraph A.',
    },
    {
      id: 'ielts-r2',
      lessonId: 'ielts-reading-1',
      type: 'mcq',
      prompt: 'TRUE / FALSE / NOT GIVEN: Urban trees increase pressure on concrete drains during heavy rain.',
      options: ['TRUE', 'FALSE', 'NOT GIVEN'],
      answer: 'FALSE',
      explanationBn: 'Paragraph B অনুযায়ী, গাছ ও মাটি বৃষ্টির পানি শোষণ করে ড্রেনের চাপ কমায় (বাড়ায় না), তাই FALSE।',
      explanationEn: 'Contradicts Paragraph B: soil absorbs rainwater instead of overwhelming drains.',
    },
    {
      id: 'ielts-r3',
      lessonId: 'ielts-reading-1',
      type: 'mcq',
      prompt: 'TRUE / FALSE / NOT GIVEN: Singapore spends more money on urban trees than Medellín.',
      options: ['TRUE', 'FALSE', 'NOT GIVEN'],
      answer: 'NOT GIVEN',
      explanationBn: 'দুই শহরেরই নাম আছে, কিন্তু কে বেশি টাকা খরচ করে তা প্যাসেজে বলা নেই — তাই NOT GIVEN।',
      explanationEn: 'Both cities are mentioned, but their budgets are not compared.',
    },
    {
      id: 'ielts-r4',
      lessonId: 'ielts-reading-1',
      type: 'mcq',
      prompt: 'Which paragraph mentions the survival rate of newly planted city trees?',
      options: ['Paragraph A', 'Paragraph B', 'Paragraph C'],
      answer: 'Paragraph C',
      explanationBn: 'Paragraph C-তে লেখা আছে: "up to 30% of newly planted city trees die within five years..."',
      explanationEn: 'Paragraph C discusses the 30% five-year mortality rate.',
    },
  ],
};

export const IELTS_WRITING_MODELS: IeltsWritingModel[] = [
  {
    id: 'w-t2-1',
    taskType: 'Task 2 Essay',
    topic: 'Education & Technology',
    prompt: 'Some people believe online learning is better than classroom learning. To what extent do you agree or disagree?',
    estimatedBand: 'Estimated Band 8.0 Model',
    structureNotesBn: [
      'Introduction: প্রশ্ন paraphrase করুন + পরিষ্কারভাবে আপনার অবস্থান জানান (partly agree)।',
      'Body 1 (Online benefits): Flexibility, lower cost, replayable lessons (PEEL ফরম্যাট)।',
      'Body 2 (Classroom strengths): Real-time discussion, discipline, peer bonding।',
      'Conclusion: দুটোর সমন্বয় (blended learning) সবচেয়ে কার্যকর — নতুন কোনো আইডিয়া যোগ করবেন না।',
    ],
    modelAnswer: `Digital platforms have transformed modern education, leading some to argue that online study surpasses traditional classrooms. While virtual learning offers unmatched flexibility and access, I partly disagree that it is universally superior, because physical classrooms remain essential for deep social engagement and discipline.

On the one hand, online education removes geographic and financial barriers. Students in smaller towns can learn from top instructors worldwide without paying relocation costs. Moreover, recorded lectures allow learners to pause, replay complex explanations, and study at their own pace alongside jobs or family responsibilities.

On the other hand, face-to-face classrooms foster habits that screens struggle to replicate. Immediate eye contact with teachers, spontaneous group debates, and peer accountability keep learners motivated over long courses. In practical subjects such as laboratory science or public speaking, physical presence also builds real-world confidence.

In conclusion, online learning excels in convenience and affordability, whereas classroom instruction provides stronger structure and human connection. Therefore, combining both approaches often delivers the best educational outcome.`,
    examinerNoteEn: 'Clear thesis in the intro, balanced body paragraphs using PEEL, strong cohesive devices (On the one hand, Moreover, Therefore), and 0 memorized clichés.',
  },
  {
    id: 'w-t1-1',
    taskType: 'Task 1 Report',
    topic: 'Academic Line Graph',
    prompt: 'The line graph compares average monthly mobile data usage (GB) across three age groups from 2020 to 2024.',
    estimatedBand: 'Estimated Band 7.5+ Model',
    structureNotesBn: [
      'Introduction: গ্রাফ কী দেখাচ্ছে তা নিজের ভাষায় ১-২ বাক্যে লিখুন।',
      'Overview (সবচেয়ে জরুরি!): কোনো সংখ্যা না লিখে মূল ট্রেন্ড লিখুন (যেমন: সব গ্রুপেই ডেটা ব্যবহার বেড়েছে, ১৮-২৪ বছর বয়সীরা শীর্ষে)।',
      'Details 1 & 2: আসল সংখ্যা ও তুলনা লিখুন (from X to Y, peaked at, whereas)।',
    ],
    modelAnswer: `The line graph illustrates average monthly mobile data consumption in gigabytes across three age brackets between 2020 and 2024.

Overall, mobile data usage rose steadily across all three demographics over the five-year period, with young adults aged 18–24 consistently consuming the most data and seniors aged 55+ using the least, despite recording the fastest percentage growth.

In 2020, the 18–24 group used an average of 12 GB per month, climbing sharply to 34 GB by 2024. Similarly, adults aged 25–54 increased their consumption from 8 GB to 23 GB over the same period, showing a steady upward trend each year.

Meanwhile, the 55+ group started at just 2 GB per month in 2020. Although their total volume remained lower than younger groups, usage more than quadrupled to reach 9 GB in 2024.`,
    examinerNoteEn: 'Includes a crisp Overview without raw figures, accurate trend verbs (rose steadily, climbing sharply, quadrupled), and clear comparisons.',
  },
];

export const IELTS_SPEAKING_CARDS: IeltsSpeakingCard[] = [
  {
    id: 'sp-1',
    part: 'Part 2 Cue Card',
    prompt: 'Describe a skill you would like to learn.',
    bullets: [
      'What the skill is',
      'Why you want to learn it',
      'How you would learn it',
      'And explain how it would help you in the future.',
    ],
    timingMapBn: '0:00–0:20 Intro • 0:20–0:55 Why • 0:55–1:30 How • 1:30–2:00 Future impact',
    modelAnswer: `A practical skill I would really love to master is persuasive public speaking in English. Even though I can communicate in daily situations, speaking confidently in front of a room full of international clients is something I want to take to the next level.

I want to learn this skill mainly because my career in digital marketing involves pitching ideas and explaining complex strategies to business owners. When you present clearly without hesitation, people immediately trust your expertise more.

To build this skill, I plan to follow a simple daily routine: recording a two-minute talk on my phone every evening, reviewing where I pause too often, and practicing in live English speaking rooms twice a week to get real feedback.

In the future, mastering public speaking will open doors to higher-paying international clients, leadership roles, and even mentoring younger freelancers in Bangladesh.`,
    keyVocabulary: ['persuasive', 'pitching ideas', 'without hesitation', 'expertise', 'open doors'],
  },
  {
    id: 'sp-2',
    part: 'Part 3 Discussion',
    prompt: 'Why do some adults find it harder to learn new skills compared to children?',
    timingMapBn: '30–45 seconds: Direct opinion → Reason → Example',
    modelAnswer: `I think there are two main reasons. First, adults have much busier schedules with jobs and family responsibilities, so they rarely get uninterrupted practice time. Second, adults are often afraid of making mistakes or looking foolish, whereas children naturally experiment without worrying about judgment.`,
    keyVocabulary: ['uninterrupted', 'responsibilities', 'fear of judgment', 'naturally experiment'],
  },
];

export const IELTS_90_DAY_PLAN: IeltsPhasePlan[] = [
  {
    phase: 'Phase 1: Foundation & Format',
    days: 'Days 1–30',
    focusBn: 'চারটি মডিউলের ফরম্যাট, গ্রামার ভুল ঠিক করা, এবং প্রতিদিন অ্যাক্টিভ ভোকাবুলারি।',
    dailyChecklist: [
      '1 Listening section + transcript check for missed words',
      '1 Reading passage (focus on True/False/Not Given)',
      '10 minutes Speaking Part 1 recording on phone',
      'Review 10 collocations + error log',
    ],
  },
  {
    phase: 'Phase 2: Strategy & Speed',
    days: 'Days 31–60',
    focusBn: 'টাইম ম্যানেজমেন্ট, Task 2 PEEL স্ট্রাকচার, Task 1 Overview, এবং Part 2 ২-মিনিট স্পিকিং।',
    dailyChecklist: [
      'Timed Reading passage (max 20 min per passage)',
      'Write 1 Task 2 essay every 2 days (40-min timer)',
      '2 Cue Cards with 1-min prep + 2-min recording',
      'Analyze every wrong Listening distractor',
    ],
  },
  {
    phase: 'Phase 3: Full Mocks & Band Polish',
    days: 'Days 61–90',
    focusBn: 'পরীক্ষার মতো পরিবেশে ফুল মক টেস্ট দেওয়া এবং নিজের সবচেয়ে দুর্বল মডিউল ঝালিয়ে নেওয়া।',
    dailyChecklist: [
      '2 Full Mock Tests per week (Listening + Reading + Writing back-to-back)',
      'Dedicated weak-area drill on non-mock days',
      'Speaking Part 2 + Part 3 timed simulation',
      'Final review of top 50 recurring mistakes',
    ],
  },
];
