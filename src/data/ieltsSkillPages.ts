import type { IeltsFaqCategory } from './ieltsFaq';

export type IeltsPageKey =
  | 'overview'
  | 'listening'
  | 'reading'
  | 'writing'
  | 'task-1'
  | 'task-2'
  | 'speaking'
  | 'test-info';

export interface IeltsSkillPageConfig {
  key: IeltsPageKey;
  slug: string;
  titleTag: string;
  metaDescription: string;
  h1: string;
  breadcrumbLabel: string;
  parentBreadcrumb?: { label: string; to: string };
  intro: string;
  formatRows: Array<{ item: string; detail: string }>;
  scoringSummary: string;
  rules: string[];
  questionTypes: string[];
  tips: string[];
  commonMistakes: string[];
  faqCategories: IeltsFaqCategory[];
  practiceTo: string;
  practiceLabel: string;
}

export const IELTS_SKILL_PAGES: Record<IeltsPageKey, IeltsSkillPageConfig> = {
  overview: {
    key: 'overview',
    slug: '/ielts/',
    titleTag: 'IELTS Preparation 2026: Format, Scoring & Free Practice',
    metaDescription: 'Complete 2026 IELTS guide covering Listening, Reading, Writing, Speaking, band scoring, rules, and 150+ FAQs.',
    h1: 'IELTS Preparation Guide 2026: Modules, Format, Scoring & FAQs',
    breadcrumbLabel: 'IELTS Overview',
    intro: 'IELTS tests Listening, Reading, Writing, and Speaking on a 0–9 band scale for study, work, and migration. Explore each module below for exact 2026 timing, official rules, common pitfalls, and interactive practice.',
    formatRows: [
      { item: 'Listening', detail: '~30 minutes • 4 parts • 40 questions (plus 10 min transfer on paper)' },
      { item: 'Reading', detail: '60 minutes • 3 passages/sections • 40 questions (no extra transfer time)' },
      { item: 'Writing', detail: '60 minutes • Task 1 (150+ words) + Task 2 (250+ words)' },
      { item: 'Speaking', detail: '11–14 minutes • 3 parts • Live face-to-face or video call with examiner' },
    ],
    scoringSummary: 'Each module receives a band score from 0 to 9 in 0.5 increments. Your overall score is the average of all four modules rounded to the nearest whole or half band (.25 rounds up to .5; .75 rounds up to the next whole band).',
    rules: [
      'Paper-based Listening & Reading require an HB or 2B pencil for OMR scanning; Writing allows pen or pencil.',
      'Watches (analog, digital, and smartwatches) are strictly prohibited inside the exam room.',
      'Both British and American English spellings are accepted when used consistently.',
    ],
    questionTypes: [
      'Multiple Choice, Matching & Map/Diagram Labeling',
      'True/False/Not Given & Summary Completion',
      'Academic Charts/Maps/Processes (Task 1) & Essays (Task 2)',
      'Live Part 1 Q&A, Part 2 Cue Card & Part 3 Discussion',
    ],
    tips: [
      'Take a diagnostic mock first to identify your lowest module before planning your weekly schedule.',
      'Practice under strict exam timers so you never run out of time on Reading Passage 3 or Writing Task 2.',
      'Review every mistake in Listening transcripts and Reading evidence paragraphs.',
    ],
    commonMistakes: [
      'Leaving blanks when unsure—there is no negative marking in Listening or Reading.',
      'Spending 30 minutes on Task 1 and rushing Task 2, which carries twice the weight.',
      'Giving 1-sentence answers in Speaking instead of explaining with a reason and example.',
    ],
    faqCategories: ['General Test Info', 'Test Changes'],
    practiceCta: undefined as never,
    practiceTo: '/ielts-drills',
    practiceLabel: 'Open Interactive IELTS Practice Hub →',
  } as IeltsSkillPageConfig,
  listening: {
    key: 'listening',
    slug: '/ielts/listening/',
    titleTag: 'IELTS Listening Test: Format, Tips, Scoring & FAQs 2026',
    metaDescription: 'Master IELTS Listening with 2026 format rules, 10-min vs 2-min transfer time, band conversion, distractor tips, and FAQs.',
    h1: 'IELTS Listening Test: Format, Tips, Scoring & FAQs 2026',
    breadcrumbLabel: 'Listening',
    intro: 'IELTS Listening runs for about 30 minutes across four recordings and 40 questions played once only. Paper test takers receive 10 extra minutes to transfer answers, while computer test takers get 2 minutes to check.',
    formatRows: [
      { item: 'Part 1', detail: 'Everyday social dialogue (e.g., booking accommodation or a hall) • Q1–10' },
      { item: 'Part 2', detail: 'Everyday monologue (e.g., campus tour or local event briefing) • Q11–20' },
      { item: 'Part 3', detail: 'Academic discussion among 2–4 speakers (e.g., tutorial) • Q21–30' },
      { item: 'Part 4', detail: 'Academic lecture monologue with no mid-audio break • Q31–40' },
    ],
    scoringSummary: 'Every correct answer earns 1 mark out of 40 with zero negative marking. Typically 23/40 scores around Band 6.0, 30/40 scores Band 7.0, and 35/40 scores Band 8.0.',
    rules: [
      'Audio plays once only; Part 1 no longer includes an example recording.',
      'Use pencil on paper-based Listening; write in ALL CAPITALS for maximum legibility.',
      'Strictly obey word and number limits (e.g., "NO MORE THAN TWO WORDS AND/OR A NUMBER").',
    ],
    questionTypes: [
      'Form, Note, Table & Summary Completion',
      'Multiple Choice (single and multi-select)',
      'Map, Plan & Diagram Labeling',
      'Matching Speakers or Features',
    ],
    tips: [
      'Use the 20–30 second preview window before each part to predict the part of speech (noun, number, date).',
      'Listen for speaker self-corrections ("actually", "oh sorry, I meant...")—the corrected detail is usually the answer.',
      'Write numbers as digits (14 instead of fourteen) to avoid spelling errors and save time.',
    ],
    commonMistakes: [
      'Falling for early distractors before the speaker changes their mind.',
      'Missing plural "-s" endings or misspelling common weekdays and months.',
      'Writing full words instead of option letters (A, B, C) in Multiple Choice.',
    ],
    faqCategories: ['Listening'],
    practiceTo: '/ielts-drills',
    practiceLabel: 'Practice IELTS Listening Drill →',
  },
  reading: {
    key: 'reading',
    slug: '/ielts/reading/',
    titleTag: 'IELTS Reading Test: Format, T/F/NG Rules & Tips 2026',
    metaDescription: 'Learn IELTS Reading timing, Academic vs General Training differences, True/False/Not Given strategy, and band score rules.',
    h1: 'IELTS Reading Test: Format, Tips, Scoring & FAQs 2026',
    breadcrumbLabel: 'Reading',
    intro: 'IELTS Reading lasts 60 minutes with 40 questions across three passages (Academic) or three workplace/everyday sections (General Training). There is no extra transfer time, so manage your pacing carefully.',
    formatRows: [
      { item: 'Duration', detail: '60 minutes total (no extra answer-transfer time)' },
      { item: 'Academic Reading', detail: '3 long analytical passages (~2,200–2,700 words combined)' },
      { item: 'General Training', detail: 'Section 1 (everyday notices), Section 2 (workplace), Section 3 (long article)' },
      { item: 'Recommended Pacing', detail: '15–17 min (Passage 1) • 20 min (Passage 2) • 23–25 min (Passage 3)' },
    ],
    scoringSummary: 'All 40 questions are worth 1 mark each with no penalty for wrong answers. Academic Band 7.0 typically requires 30–32 correct answers, while General Training requires roughly 34–35.',
    rules: [
      'Use an HB/2B pencil on paper-based Reading; write answers directly onto the answer sheet.',
      'Exact spelling copied from the passage is mandatory; check singular vs plural grammar.',
      'Distinguish FALSE (contradicts passage) from NOT GIVEN (not mentioned in passage).',
    ],
    questionTypes: [
      'True / False / Not Given & Yes / No / Not Given',
      'Matching Headings & Matching Paragraph Information',
      'Summary, Sentence & Diagram Completion',
      'Multiple Choice & Short-Answer Questions',
    ],
    tips: [
      'Skim paragraph topic sentences first, then scan for synonyms of question keywords.',
      'Solve order-following questions (T/F/NG, MCQ) alongside paragraph reading to avoid re-reading.',
      'Never use outside personal knowledge—base every answer strictly on the passage text.',
    ],
    commonMistakes: [
      'Confusing "FALSE" with "NOT GIVEN" when an assumption seems logically likely.',
      'Spending 25+ minutes on Passage 1 and running out of time on Passage 3.',
      'Exceeding the word limit when copying phrases into summary blanks.',
    ],
    faqCategories: ['Reading'],
    practiceTo: '/ielts-drills',
    practiceLabel: 'Practice IELTS Reading T/F/NG →',
  },
  writing: {
    key: 'writing',
    slug: '/ielts/writing/',
    titleTag: 'IELTS Writing Test: Task 1 & Task 2 Guide 2026',
    metaDescription: 'Complete 2026 IELTS Writing guide: 60-minute pacing, Task 1 vs Task 2 weight, Academic vs GT, scoring criteria, and FAQs.',
    h1: 'IELTS Writing Test: Format, Scoring, Rules & FAQs 2026',
    breadcrumbLabel: 'Writing',
    intro: 'IELTS Writing gives you 60 minutes to complete Task 1 (at least 150 words) and Task 2 (at least 250 words). Task 2 carries two-thirds of your score, so allocate 40 minutes to Task 2 and 20 minutes to Task 1.',
    formatRows: [
      { item: 'Total Duration', detail: '60 minutes for both tasks combined' },
      { item: 'Task 1 (33% weight)', detail: '150+ words • Academic visual report OR General Training letter' },
      { item: 'Task 2 (67% weight)', detail: '250+ words • Formal essay (same format for Academic & GT)' },
      { item: 'Grading Criteria', detail: 'Task Achievement/Response • Coherence • Vocabulary • Grammar (25% each)' },
    ],
    scoringSummary: 'Certified human examiners grade Task 1 and Task 2 independently across four 0–9 criteria. Because Task 2 carries double weight, improving your essay structure raises your overall Writing band fastest.',
    rules: [
      'Pen or pencil are both allowed on paper tests; computer tests include an automatic word counter.',
      'Leave a clear blank line between paragraphs; never write Task 2 essays in bullet points.',
      'Stick consistently to either British or American spelling within each response.',
    ],
    questionTypes: [
      'Academic Task 1: Line, Bar, Pie, Table, Process & Map',
      'General Training Task 1: Formal, Semi-Formal & Informal Letters',
      'Task 2: Opinion, Discussion, Advantages/Disadvantages, Problem-Solution & Two-Part',
    ],
    tips: [
      'Spend 5 minutes planning Task 2 ideas before writing so every paragraph stays on-topic.',
      'Write Task 2 first if you tend to run short on time near the end of the 60 minutes.',
      'Save 3–4 minutes at the end to fix subject-verb agreement, articles, and plural "-s" slips.',
    ],
    commonMistakes: [
      'Writing under 150 words in Task 1 or under 250 words in Task 2.',
      'Using memorized essay templates that do not directly answer the specific prompt.',
      'Forgetting an Overview paragraph in Academic Task 1.',
    ],
    faqCategories: ['Writing - General'],
    practiceTo: '/ielts-drills',
    practiceLabel: 'View Band-8 Writing Models →',
  },
  'task-1': {
    key: 'task-1',
    slug: '/ielts/writing/task-1/',
    titleTag: 'IELTS Writing Task 1: Charts, Maps & Letters Guide 2026',
    metaDescription: 'How to write Band 7–8 IELTS Writing Task 1 responses: Overview formula, chart comparisons, process/map language, and GT letters.',
    h1: 'IELTS Writing Task 1: Charts, Maps, Letters & Overview Guide 2026',
    breadcrumbLabel: 'Task 1',
    parentBreadcrumb: { label: 'Writing', to: '/ielts/writing/' },
    intro: 'IELTS Writing Task 1 requires at least 150 words in 20 minutes—summarizing a chart, table, map, or process in Academic, or writing a structured letter in General Training.',
    formatRows: [
      { item: 'Recommended Time', detail: '20 minutes (33% of total Writing band)' },
      { item: 'Target Length', detail: '170–195 words (minimum 150 words)' },
      { item: 'Academic Structure', detail: 'Paraphrased Intro → Clear Overview → Body 1 → Body 2 (no conclusion)' },
      { item: 'GT Letter Structure', detail: 'Salutation → Purpose → 3 Bullet Points → Polite Closing & Sign-off' },
    ],
    scoringSummary: 'Examiners look for an explicit Overview of the main trends/stages (Academic) or accurate tone and full coverage of all three bullet points (General Training).',
    rules: [
      'Never include personal opinions or external speculation in Academic Task 1.',
      'Do not write dates or postal addresses at the top of General Training letters.',
      'Report units accurately (percentages vs raw millions vs degrees Celsius).',
    ],
    questionTypes: [
      'Dynamic Charts Over Time (Line, Bar, Table)',
      'Static Comparisons (Pie Charts & Cross-Section Tables)',
      'Process Diagrams (Passive Voice) & Map Comparisons',
      'Formal, Semi-Formal & Informal Letters (GT)',
    ],
    tips: [
      'Put your Overview right after the Introduction so the examiner sees the big picture immediately.',
      'Group similar categories together instead of listing every single number mechanically.',
      'Use passive voice ("is filtered", "was demolished") for process diagrams and map changes.',
    ],
    commonMistakes: [
      'Writing numbers inside the Overview instead of summarizing broad trends.',
      'Using an informal tone ("Hey buddy") in a formal complaint letter to a manager.',
      'Adding a separate conclusion that merely repeats the Overview.',
    ],
    faqCategories: ['Writing - Task 1 & 2'],
    practiceTo: '/ielts-drills',
    practiceLabel: 'Explore Task 1 Chart Models →',
  },
  'task-2': {
    key: 'task-2',
    slug: '/ielts/writing/task-2/',
    titleTag: 'IELTS Writing Task 2: Essay Structure, Topics & Tips 2026',
    metaDescription: 'Write Band 7–8 IELTS Task 2 essays with PEEL paragraphs, thesis formulas, word count strategy, and common Bangla-speaker fixes.',
    h1: 'IELTS Writing Task 2: Essay Types, PEEL Structure & FAQs 2026',
    breadcrumbLabel: 'Task 2',
    parentBreadcrumb: { label: 'Writing', to: '/ielts/writing/' },
    intro: 'IELTS Writing Task 2 is a formal 250+ word essay completed in 40 minutes and worth two-thirds of your Writing score. Clear thesis positioning and well-developed PEEL paragraphs drive Band 7–8+.',
    formatRows: [
      { item: 'Recommended Time', detail: '40 minutes (67% of total Writing band)' },
      { item: 'Target Length', detail: '265–290 words (minimum 250 words)' },
      { item: 'Essay Blueprint', detail: 'Introduction (Thesis) → Body 1 (PEEL) → Body 2 (PEEL) → Conclusion' },
      { item: 'Core Criteria', detail: 'Task Response • Coherence & Cohesion • Vocabulary • Grammar' },
    ],
    scoringSummary: 'To reach Band 7+, every part of the prompt must be answered clearly, each body paragraph needs one central topic sentence supported by explanation and example, and errors must stay infrequent.',
    rules: [
      'Do not write an essay title; begin directly with your Introduction.',
      'Avoid informal contractions ("don’t", "can’t") and slang in academic Task 2 essays.',
      'Never introduce brand-new arguments inside the Conclusion paragraph.',
    ],
    questionTypes: [
      'Opinion (Agree / Disagree)',
      'Discussion (Discuss Both Views & Give Opinion)',
      'Advantages vs Disadvantages',
      'Problem / Cause & Solution, and Two-Part Questions',
    ],
    tips: [
      'Use PEEL (Point → Explain → Example → Link) so body paragraphs feel logical and persuasive.',
      'Use natural collocations ("public infrastructure", "economic disparity") rather than forced rare words.',
      'Double-check common traps: "I agree" (not "I am agree"), "discuss the issue" (not "discuss about").',
    ],
    commonMistakes: [
      'Changing your opinion halfway between the Introduction and Conclusion.',
      'Overusing mechanical linkers ("Firstly", "Secondly", "Moreover") at the start of every sentence.',
      'Answering only one side of a two-part or "discuss both views" prompt.',
    ],
    faqCategories: ['Writing - Task 1 & 2'],
    practiceTo: '/ielts-drills',
    practiceLabel: 'Study Band-8 Task 2 Essays →',
  },
  speaking: {
    key: 'speaking',
    slug: '/ielts/speaking/',
    titleTag: 'IELTS Speaking Test: Parts 1–3, Cue Cards & Tips 2026',
    metaDescription: 'Prepare for IELTS Speaking 2026: 11–14 minute format, 2-min Part 2 cue card strategy, Part 3 PEEL answers, and mock tools.',
    h1: 'IELTS Speaking Test: Format, Cue Cards, Scoring & FAQs 2026',
    breadcrumbLabel: 'Speaking',
    intro: 'IELTS Speaking is an 11–14 minute live conversation with a certified examiner across three parts: everyday Q&A (Part 1), a 2-minute Cue Card talk (Part 2), and abstract discussion (Part 3).',
    formatRows: [
      { item: 'Part 1 (4–5 min)', detail: 'Personal questions on home, work/study, hobbies & daily life' },
      { item: 'Part 2 (3–4 min)', detail: '1 minute prep + 1.5–2 minutes continuous talk on a Cue Card' },
      { item: 'Part 3 (4–5 min)', detail: 'Analytical, society-level follow-up questions linked to Part 2' },
      { item: 'Delivery', detail: 'In-person interview or live encrypted video call with human examiner' },
    ],
    scoringSummary: 'You are graded equally on Fluency & Coherence, Lexical Resource, Grammatical Range & Accuracy, and Pronunciation. Natural clarity matters—no specific British or American accent is required.',
    rules: [
      'You cannot ask to change your assigned Part 2 Cue Card topic.',
      'You receive paper and pencil for 1-minute Part 2 prep notes and may glance at them while speaking.',
      'Asking the examiner to repeat a question once or twice carries zero penalty.',
    ],
    questionTypes: [
      'Part 1: Habits, Preferences, Childhood & Hometown Prompts',
      'Part 2: People, Places, Objects, Experiences & Skills Cue Cards',
      'Part 3: Comparisons, Causes, Future Predictions & Policy Evaluations',
    ],
    tips: [
      'Expand Part 1 answers to 2–4 sentences using a quick reason or personal example.',
      'Write only keywords—not full sentences—during your 1-minute Part 2 preparation.',
      'Speak naturally and self-correct calmly if you notice a slip; avoid robotic memorized scripts.',
    ],
    commonMistakes: [
      'Stopping after 45 seconds on the Part 2 Cue Card instead of aiming for the full 2 minutes.',
      'Repeating filler words ("actually", "basically", "um") in every sentence.',
      'Giving personal stories in Part 3 instead of broader analytical reasons and examples.',
    ],
    faqCategories: ['Speaking'],
    practiceTo: '/ielts-drills',
    practiceLabel: 'Launch Speaking Cue Card Timer →',
  },
  'test-info': {
    key: 'test-info',
    slug: '/ielts/test-information/',
    titleTag: 'IELTS Test Info & Results 2026: Scoring, EOR & Rules',
    metaDescription: 'Official 2026 IELTS Test Information: band calculation, 1–5 vs 13 day results, EOR remarking, One Skill Retake, and exam day ID rules.',
    h1: 'IELTS Test Information, Band Scoring & Results Guide 2026',
    breadcrumbLabel: 'Test Info & Results',
    intro: 'Everything you need before booking IELTS: how band scores are rounded, computer vs paper result timelines, One Skill Retake rules, Enquiry on Results (EOR) remarking, and exam-day ID requirements.',
    formatRows: [
      { item: 'Computer Results', detail: 'Typically 1–5 calendar days via candidate eTRF portal' },
      { item: 'Paper Results', detail: '13 calendar days after the main written test date' },
      { item: 'Score Validity', detail: '2 years from the official test date' },
      { item: 'One Skill Retake', detail: 'Retake 1 module within 60 days (computer-delivered IELTS only)' },
    ],
    scoringSummary: 'Overall band scores average the four module bands and round to the nearest 0.5 (.25 rounds up to .50; .75 rounds up to the next whole band).',
    rules: [
      'Bring the exact original, unexpired passport or national ID used during registration.',
      'Enquiry on Results (EOR) remarking must be requested within 6 weeks; fees are refunded if any score increases.',
      'If you take IELTS multiple times, you may submit whichever valid TRF has your higher score.',
    ],
    questionTypes: [
      'Standard IELTS Academic & General Training',
      'IELTS for UKVI (UK Visas & Immigration)',
      'IELTS Academic Online (proctored at-home option)',
    ],
    tips: [
      'Choose computer-delivered IELTS if you need fast results, prefer typing, or want One Skill Retake eligibility.',
      'Verify with your target university or visa office before booking IELTS Online, as many immigration agencies require in-person center tests.',
      'Take our 15-minute diagnostic test to estimate your readiness before paying exam fees.',
    ],
    commonMistakes: [
      'Forgetting to bring the exact registration ID document on exam day.',
      'Booking IELTS Online for an immigration pathway that only accepts center-based tests.',
      'Confusing IDP vs British Council—both administer the exact same Cambridge-authored exam.',
    ],
    faqCategories: ['Results', 'General Test Info'],
    practiceTo: '/free-test',
    practiceLabel: 'Take Free 15-Min Level Test →',
  },
};
