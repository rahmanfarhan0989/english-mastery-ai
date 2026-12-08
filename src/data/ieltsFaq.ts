export type IeltsFaqCategory =
  | 'General Test Info'
  | 'Test Changes'
  | 'Results'
  | 'Listening'
  | 'Reading'
  | 'Writing - General'
  | 'Writing - Task 1 & 2'
  | 'Speaking';

export interface IeltsFaqItem {
  id: string;
  category: IeltsFaqCategory;
  question: string;
  answer: string;
}

export const IELTS_FAQ_CATEGORIES: IeltsFaqCategory[] = [
  'General Test Info',
  'Test Changes',
  'Results',
  'Listening',
  'Reading',
  'Writing - General',
  'Writing - Task 1 & 2',
  'Speaking',
];

type RawFaq = [IeltsFaqCategory, string, string, string];

const RAW_FAQS: RawFaq[] = [
  // 1. General Test Info (18)
  ['General Test Info', 'what-does-ielts-mean', 'What does IELTS stand for?', 'IELTS stands for International English Language Testing System. It is a globally recognized proficiency exam used for higher education, skilled migration, and professional registration in English-speaking countries.'],
  ['General Test Info', 'how-many-skills-tested', 'How many skills are tested in IELTS?', 'IELTS assesses four core language skills: Listening, Reading, Writing, and Speaking. Every candidate receives an individual band score for each module plus an overall average band score from 0 to 9.'],
  ['General Test Info', 'idp-vs-british-council', 'Is there any difference between IDP and British Council IELTS?', 'No. Both IDP and the British Council co-own IELTS with Cambridge English, so the test papers, scoring criteria, difficulty level, and global recognition are completely identical.'],
  ['General Test Info', 'what-is-ielts-ukvi', 'What is IELTS for UKVI and when is it required?', 'IELTS for UKVI is a UK government-approved Secure English Language Test required for certain UK visa and university foundation pathways. The test format and questions match standard IELTS, with extra security verification at the center.'],
  ['General Test Info', 'american-english-accepted', 'Is American English accepted in IELTS?', 'Yes. Both British and American English spelling and vocabulary are accepted across all four IELTS modules. Simply stay consistent with one spelling style within your Writing responses.'],
  ['General Test Info', 'skills-on-same-day', 'Which IELTS skills are taken on the same day?', 'Listening, Reading, and Writing are always completed back-to-back in one sitting on the main test day. Speaking may take place on the same day or up to seven days before or after.'],
  ['General Test Info', 'break-between-reading-writing', 'Is there a break between Listening, Reading, and Writing?', 'No. Listening, Reading, and Writing run continuously for about 2 hours and 40 minutes with no scheduled rest break, though you can request supervised restroom access during Reading or Writing.'],
  ['General Test Info', 'pen-allowed-in-ielts', 'Are pens allowed in paper-based IELTS?', 'Listening and Reading require an HB or 2B pencil because answer sheets are scanned electronically. Writing allows either pen or pencil, though most examiners recommend pencil for clean erasing.'],
  ['General Test Info', 'how-many-times-take-ielts', 'How many times can I take the IELTS exam?', 'There is no lifetime limit on IELTS attempts. You can book a new test as often as you wish whenever official test dates are available at your local center.'],
  ['General Test Info', 'can-i-wear-a-watch', 'Can I wear a watch inside the IELTS exam room?', 'No. Analog, digital, and smartwatches are strictly prohibited inside the exam hall. Test centers display wall clocks or an on-screen countdown timer on computer-delivered tests.'],
  ['General Test Info', 'colour-blindness-ielts', 'Are accommodations available for colour-blind candidates?', 'Yes. Candidates with colour-vision deficiency or other medical needs can request modified test materials or extra support at least six weeks before the exam date with medical documentation.'],
  ['General Test Info', 'general-training-vs-academic', 'How is IELTS General Training different from Academic?', 'Listening and Speaking are identical for both versions. However, Academic Reading and Writing focus on university-style passages and data reports, while General Training uses everyday workplace texts and letters.'],
  ['General Test Info', 'ielts-online-at-home', 'Can I take IELTS Online from home?', 'Yes, IELTS Academic Online allows eligible candidates in supported countries to take the test from a quiet private room using a webcam and secure proctoring software.'],
  ['General Test Info', 'advantages-online-ielts', 'What are the main advantages of IELTS Online?', 'IELTS Online removes travel time to a test center, offers flexible weekly slots, and delivers results quickly—usually within 6 to 8 days after completing all four sections.'],
  ['General Test Info', 'is-online-ielts-marked-by-computer', 'Is IELTS Online marked only by a computer?', 'No. While Listening and Reading are auto-scored, Writing responses are graded by certified human examiners and Speaking is conducted live via video call with a human examiner.'],
  ['General Test Info', 'is-online-ielts-accepted-everywhere', 'Is IELTS Online accepted by immigration authorities?', 'Not always. Most universities accept IELTS Academic Online, whereas immigration departments typically require you to sit the exam at an official in-person test center.'],
  ['General Test Info', 'online-speaking-format', 'How does the Speaking test work in IELTS Online?', 'In IELTS Online, you join a live encrypted video call with a certified examiner who asks Part 1, Part 2, and Part 3 questions in real time.'],
  ['General Test Info', 'id-document-needed', 'Which ID document must I bring on IELTS test day?', 'You must bring the exact same valid, original passport or national ID card that you used during registration. Photocopies and expired documents are not accepted.'],

  // 2. Test Changes (10)
  ['Test Changes', 'no-example-in-listening', 'Why is there no example answer in IELTS Listening anymore?', 'Cambridge removed the Part 1 example audio and introductory pause to streamline the test. Audio now begins directly with the first question after a brief instruction to read Questions 1 to 4.'],
  ['Test Changes', 'computer-vs-paper-options', 'Are paper-based and computer-delivered IELTS still both offered?', 'Yes, though computer-delivered IELTS has expanded to most major cities with daily slots and 1–5 day results, while paper-based sessions remain available on fixed monthly dates.'],
  ['Test Changes', 'order-of-sections-computer', 'Can the order of sections vary on computer-delivered IELTS?', 'Listening, Reading, and Writing still follow the standard sequence in one sitting, while your Speaking slot is scheduled separately on the same day or nearby dates.'],
  ['Test Changes', 'listening-timing-computer-vs-paper', 'How does Listening timing differ on computer vs paper?', 'On paper, you get 10 minutes at the end to transfer answers to the answer sheet. On computer, you type answers directly while listening and get 2 minutes at the end to check them.'],
  ['Test Changes', 'computer-ielts-pros-cons', 'What are the pros and cons of computer-delivered IELTS?', 'Pros include faster results, an on-screen word counter in Writing, and easy editing. Cons include reading long passages on a screen and needing comfortable typing speed.'],
  ['Test Changes', 'one-skill-retake-rule', 'What is IELTS One Skill Retake?', 'One Skill Retake lets computer-delivered IELTS candidates retake just one module (Listening, Reading, Writing, or Speaking) within 60 days instead of repeating the entire exam.'],
  ['Test Changes', 'one-skill-retake-eligibility', 'Who is eligible for One Skill Retake?', 'You must have completed a full computer-delivered IELTS test at a participating center and apply within 60 days of your original test date.'],
  ['Test Changes', 'part-1-renamed-from-section', 'Why do newer books say Listening Part 1 instead of Section 1?', 'Official materials updated "Sections 1–4" to "Parts 1–4" to match the Speaking test terminology. The question count (40) and difficulty progression remain unchanged.'],
  ['Test Changes', 'video-call-speaking-centers', 'Why do some centers use video-call Speaking instead of in-person?', 'Many test centers now conduct Speaking via a high-definition video call inside a private booth at the center with a remote certified examiner to offer more test dates.'],
  ['Test Changes', 'digital-trf-certificates', 'Are IELTS Test Report Forms now digital?', 'Yes. Most computer-delivered and online test takers receive an electronic eTRF downloadable from the candidate portal, which institutions verify digitally.'],

  // 3. Results (12)
  ['Results', 'how-ielts-is-scored', 'How is the overall IELTS band score calculated?', 'Your overall band score is the average of your four module scores (Listening, Reading, Writing, Speaking), rounded to the nearest whole or half band (.25 rounds up to .5; .75 rounds up to the next whole band).'],
  ['Results', 'band-rounding-examples', 'How does IELTS rounding work for .25 and .75?', 'If your four-skill average ends in .25 (like 6.25), it rounds up to 6.5. If it ends in .75 (like 6.75), it rounds up to 7.0. Averages ending in .125 round down.'],
  ['Results', 'how-long-results-take', 'How long does it take to get IELTS results?', 'Computer-delivered IELTS results typically arrive in 1 to 5 days. Paper-based IELTS results are released 13 days after the written test date.'],
  ['Results', 'how-long-results-valid', 'How long is an IELTS score valid?', 'An official IELTS Test Report Form is generally valid for 2 years from the test date, though some immigration agencies may set slightly different rules.'],
  ['Results', 'what-is-eor-remarking', 'What is an Enquiry on Results (EOR) or remarking?', 'An EOR is a formal request to have one or more of your IELTS sections re-marked by a senior examiner within 6 weeks of the test date.'],
  ['Results', 'eor-fee-refund', 'Do I get a refund if my IELTS score increases after EOR?', 'Yes. If your band score increases in any requested section after remarking, the center refunds your full EOR fee.'],
  ['Results', 'which-result-to-use-twice', 'If I take IELTS twice, which score can I use?', 'You can submit whichever valid Test Report Form has your higher score—you are not required to send an older lower score unless an institution specifically asks for all attempts.'],
  ['Results', 'why-results-delayed', 'Why are IELTS results sometimes delayed?', 'Results can occasionally be held beyond 13 days for routine quality-assurance checks or score verification audits conducted by Cambridge or the test partner.'],
  ['Results', 'minimum-band-for-abroad', 'What is a good IELTS band score for university admission?', 'Most undergraduate and postgraduate programs require an overall Band 6.0 to 7.0, often with no individual module below 5.5 or 6.0.'],
  ['Results', 'send-scores-to-universities', 'Can I send my IELTS score directly to universities?', 'Yes. You can nominate up to five institutions during registration or request electronic score sharing from your candidate portal after results are published.'],
  ['Results', 'lost-trf-replacement', 'What if I lose my printed IELTS certificate?', 'You cannot get a second printed copy of a lost paper TRF, but your test center can still send official electronic verification directly to institutions while your score is valid.'],
  ['Results', 'can-i-fail-ielts', 'Can you pass or fail the IELTS exam?', 'No. IELTS has no pass or fail mark; it measures your current English level from Band 1 (Non-user) to Band 9 (Expert user).'],

  // 4. Listening (30)
  ['Listening', 'listening-sections-count', 'How many parts are in IELTS Listening?', 'IELTS Listening has 4 parts with 10 questions each, moving from everyday conversations in Part 1 to an academic lecture in Part 4.'],
  ['Listening', 'listening-same-gt-academic', 'Is IELTS Listening the same for Academic and General Training?', 'Yes. Both Academic and General Training candidates take the exact same Listening test and are scored on the same 40-question scale.'],
  ['Listening', 'listening-total-questions', 'How many questions are in IELTS Listening?', 'There are 40 questions in total—10 questions per part—worth 1 mark each.'],
  ['Listening', 'listening-duration', 'How long does the IELTS Listening test take?', 'The audio recording lasts roughly 30 minutes, followed by 10 minutes to transfer answers on paper (or 2 minutes to review on computer).'],
  ['Listening', 'listening-audio-plays-once', 'How many times is the IELTS Listening audio played?', 'The recording is played once only. You cannot pause or replay the official exam audio.'],
  ['Listening', 'read-questions-before-audio', 'Can I read the questions before the Listening audio starts?', 'Yes. Before each part begins, you are given about 20–30 seconds to preview the upcoming questions and underline keywords.'],
  ['Listening', 'see-questions-while-listening', 'Can I see the questions while listening to the audio?', 'Yes. The questions stay visible on your paper booklet or computer screen throughout the recording.'],
  ['Listening', 'listening-answer-sheet', 'What is the Listening answer sheet?', 'On paper-based IELTS, you write your final answers onto a separate optical answer sheet during the 10-minute transfer window at the end.'],
  ['Listening', 'computer-listening-entry', 'How do I enter answers in computer-delivered Listening?', 'You type short answers directly into input boxes, click multiple-choice options, or drag and drop labels onto maps and diagrams.'],
  ['Listening', 'prepare-computer-with-paper-books', 'Can I prepare for computer IELTS using paper practice books?', 'Yes. The question types and audio are identical; just practice typing while listening and using the 2-minute check window instead of 10 minutes.'],
  ['Listening', 'listening-band-23-30-35', 'What Listening band score do 23, 30, or 35 correct answers give?', 'Roughly 23/40 equals Band 6.0, 30/40 equals Band 7.0, and 35/40 equals Band 8.0, though exact boundaries vary slightly by test version.'],
  ['Listening', 'listening-negative-marking', 'Is there negative marking in IELTS Listening?', 'No. Wrong or blank answers receive zero marks—no points are deducted—so never leave any question blank.'],
  ['Listening', 'listening-answers-in-order', 'Do Listening answers appear in order in the audio?', 'Yes. Questions follow the exact chronological order of the recording, including matching and map-labeling tasks.'],
  ['Listening', 'write-on-listening-booklet', 'Can I write notes on the Listening question paper?', 'Yes. On paper tests you can underline keywords and write rough notes freely on the question booklet; only the answer sheet is marked.'],
  ['Listening', 'extra-paper-listening', 'Do I get extra rough paper for Listening?', 'You can write notes on the paper question booklet, while computer-based candidates receive a clean sheet of rough note paper and a pen/pencil.'],
  ['Listening', 'listening-transcripts-exam', 'Do you get transcripts during the real IELTS Listening test?', 'No, transcripts are only included in practice materials to help you review missed words and distractor traps after a test.'],
  ['Listening', 'listening-capital-letters', 'Should I write Listening answers in ALL CAPITAL LETTERS?', 'Writing in ALL CAPITALS is allowed and recommended on paper tests because it keeps handwriting clear and avoids capitalization mistakes on proper nouns.'],
  ['Listening', 'listening-pen-or-pencil', 'Should I use a pen or pencil in paper Listening?', 'You must use a pencil in paper-based Listening so OMR scanners can read your answer sheet accurately.'],
  ['Listening', 'mcq-letters-vs-words', 'In Listening multiple choice, do I write the letter or the word?', 'Write only the letter (A, B, or C) on the answer sheet—never write out the full option text.'],
  ['Listening', 'improve-listening-mcq', 'How can I improve at IELTS Listening multiple-choice questions?', 'Read the question stem first, listen for speaker self-corrections ("actually", "oh wait"), and eliminate options that match only a distractor phrase.'],
  ['Listening', 'listening-accents', 'Which accents appear in IELTS Listening?', 'You will hear a range of standard English accents, primarily British, Australian, New Zealand, North American, and occasionally South African.'],
  ['Listening', 'listening-spelling-importance', 'Does spelling count in IELTS Listening?', 'Yes. Any misspelled word is marked completely incorrect, even if you heard the right word clearly.'],
  ['Listening', 'how-to-improve-listening', 'How can I improve my IELTS Listening score quickly?', 'Practice daily dictation, analyze why you missed answers using transcripts, and train yourself to predict whether a blank needs a noun, number, or verb.'],
  ['Listening', 'how-to-improve-section-4', 'How do I score higher in Listening Part 4?', 'Part 4 is an academic monologue with no mid-audio break, so scan all 10 questions beforehand and listen closely for signpost phrases like "however" and "in contrast".'],
  ['Listening', 'two-words-and-or-a-number', 'What does "NO MORE THAN TWO WORDS AND/OR A NUMBER" mean?', 'You can write 1 word, 2 words, 1 number, 1 word + 1 number, or 2 words + 1 number—never exceed the stated word limit.'],
  ['Listening', 'include-the-or-a', 'Should I write "a" or "the" before a noun in fill-in-the-blank?', 'Usually omit articles unless they are needed to fit a sentence completion grammatically and still stay within the word limit.'],
  ['Listening', 'digits-vs-words-numbers', 'Should I write numbers as digits (15) or words (fifteen)?', 'Always write numbers as digits (e.g., 15 instead of fifteen). Digits are faster to write, impossible to misspell, and count as one number.'],
  ['Listening', 'writing-time-and-dates', 'How should I write times and dates in Listening?', 'Standard formats like "14 October", "14th October", "9:30 am", or "9.30" are all accepted as long as they respect the word/number limit.'],
  ['Listening', 'two-letter-answers-multiselect', 'How do I write two-letter multi-select answers?', 'If Questions 11–12 ask for two letters, write one letter per question box (e.g., 11: A, 12: D) in either order.'],
  ['Listening', 'compound-words-house-numbers', 'How are hyphenated words and house numbers like "Flat 36B" counted?', 'Hyphenated words like "part-time" count as one word, and alphanumeric codes like "36B" count as one number.'],

  // 5. Reading (25)
  ['Reading', 'reading-duration', 'How long is the IELTS Reading test?', 'Both Academic and General Training Reading last 60 minutes in total, with no extra transfer time at the end.'],
  ['Reading', 'reading-passages-count', 'How many passages are in IELTS Reading?', 'Academic Reading has 3 long passages. General Training Reading has 3 sections containing 5 to 6 shorter workplace and everyday texts plus one longer article.'],
  ['Reading', 'reading-same-everyone', 'Is IELTS Reading the same for Academic and General Training?', 'No. Academic Reading uses university-level analytical texts, while General Training uses advertisements, notices, company handbooks, and general-interest articles.'],
  ['Reading', 'reading-question-count', 'How many questions are in IELTS Reading?', 'There are 40 questions in total, and every correct answer is worth 1 mark.'],
  ['Reading', 'reading-band-calculation', 'How are IELTS Reading scores calculated?', 'Raw scores out of 40 convert to a 0–9 band score. Because General Training texts are simpler, GT candidates need slightly more correct answers (about 34 vs 30) for Band 7.0.'],
  ['Reading', 'reading-negative-marking', 'Is there negative marking in IELTS Reading?', 'No. Incorrect answers do not subtract marks, so always make an educated guess if time is running out.'],
  ['Reading', 'reading-transfer-time', 'Do I get extra time to transfer answers in Reading?', 'No. Unlike paper Listening, you must write all Reading answers onto the answer sheet within the 60-minute limit.'],
  ['Reading', 'time-per-reading-passage', 'How should I divide 60 minutes across 3 Reading passages?', 'Aim for 15–17 minutes on Passage 1, 20 minutes on Passage 2, and 23–25 minutes on Passage 3, since passages get progressively harder.'],
  ['Reading', 'reading-question-types', 'What question types appear in IELTS Reading?', 'Common types include True/False/Not Given, Yes/No/Not Given, Matching Headings, Multiple Choice, Summary Completion, and Matching Information.'],
  ['Reading', 'write-on-reading-paper', 'Can I underline or write on the Reading question paper?', 'Yes, on paper tests you may underline and make notes on the booklet, and on computer tests you can right-click to highlight text and add digital notes.'],
  ['Reading', 'reading-capitals', 'Can I write Reading answers in ALL CAPITALS?', 'Yes. Using ALL CAPITALS on the paper answer sheet keeps handwriting legible and prevents capitalization errors.'],
  ['Reading', 'highlighter-pen-reading', 'Can I bring a highlighter pen into the Reading exam?', 'Highlighter pens are generally not permitted in paper-based exam halls; stick to a standard HB/2B pencil. Computer tests provide an on-screen highlighter tool.'],
  ['Reading', 'reading-pen-or-pencil', 'Do I need a pen or pencil for paper Reading?', 'You must use a pencil for paper-based Reading so the OMR machine can scan your answer sheet.'],
  ['Reading', 'reading-spelling-rules', 'Does spelling matter in IELTS Reading?', 'Yes. Words copied from the passage must be spelled accurately—even a minor typo makes the answer wrong.'],
  ['Reading', 'tfng-t-instead-of-true', 'In True/False/Not Given, can I write T, F, or NG?', 'Yes, standard abbreviations T, F, NG (or Y, N, NG for Yes/No/Not Given) are accepted, though writing the full word is always safest.'],
  ['Reading', 'false-vs-not-given', 'What is the difference between FALSE and NOT GIVEN?', 'FALSE means the passage directly contradicts the statement. NOT GIVEN means the passage does not contain enough information to prove or disprove it.'],
  ['Reading', 'how-to-improve-reading', 'How can I improve my IELTS Reading score?', 'Stop reading every word slowly—skim paragraphs for main ideas, scan for synonyms of question keywords, and verify every answer in the exact sentence.'],
  ['Reading', 'reading-answers-in-order', 'Do IELTS Reading questions follow passage order?', 'Most types (T/F/NG, Multiple Choice, Short Answer) follow passage order, whereas Matching Headings and Matching Information do not.'],
  ['Reading', 'matching-headings-tips', 'What is the fastest strategy for Matching Headings?', 'Read the first and last sentences of a paragraph to grasp its central topic before looking at the heading list, and cross out headings you have already used.'],
  ['Reading', 'reading-sections-any-order', 'Can I answer Reading passages in any order?', 'Yes. You can tackle questions or passages in any order you like during the 60 minutes.'],
  ['Reading', 'write-directly-reading-sheet', 'Should I write answers directly onto the Reading answer sheet?', 'Yes. Writing answers straight onto the answer sheet as you solve each passage saves crucial minutes at the end.'],
  ['Reading', 'yes-no-not-given-vs-tfng', 'When do I use YES/NO/NOT GIVEN instead of TRUE/FALSE/NOT GIVEN?', 'Use TRUE/FALSE/NOT GIVEN for factual claims and YES/NO/NOT GIVEN when questions ask about the writer’s opinions or beliefs. Always follow the exact prompt instruction.'],
  ['Reading', 'reading-singular-plural', 'Does singular vs plural matter in Reading fill-in-the-blank?', 'Yes. Check the grammar around the blank—writing "tree" when the sentence requires "trees" can lose the mark.'],
  ['Reading', 'reading-band-7-academic', 'How many correct answers do I need for Band 7.0 in Academic Reading?', 'Typically 30 to 32 out of 40 correct answers earns Band 7.0 in IELTS Academic Reading.'],
  ['Reading', 'reading-vocabulary-synonyms', 'Why are exact words from the question rarely in the passage?', 'IELTS tests paraphrasing—questions almost always use synonyms (e.g., "annual" in the question vs "every year" in the text).'],

  // 6. Writing - General (10)
  ['Writing - General', 'writing-parts-count', 'How many tasks are in IELTS Writing?', 'There are two compulsory tasks: Task 1 (a visual data report in Academic, or a letter in General Training) and Task 2 (an essay).'],
  ['Writing - General', 'writing-duration', 'How long is the IELTS Writing test?', 'You have 60 minutes in total to complete both Task 1 and Task 2.'],
  ['Writing - General', 'writing-word-counts', 'What are the minimum word counts for Task 1 and Task 2?', 'Write at least 150 words for Task 1 and at least 250 words for Task 2. Writing slightly more (170–190 and 265–285) is ideal.'],
  ['Writing - General', 'writing-gt-vs-academic', 'How do Academic and General Training Writing differ?', 'Task 2 is an essay in both versions, though GT topics are slightly more everyday. Task 1 is a chart/process/map description in Academic, and a letter in General Training.'],
  ['Writing - General', 'which-writing-task-first', 'Should I write Task 1 or Task 2 first?', 'Task 2 carries two-thirds of your Writing score, so many candidates write Task 2 first (40 minutes) and then complete Task 1 (20 minutes).'],
  ['Writing - General', 'writing-20-40-split', 'Is the 20/40 minute split strict?', 'No, you manage your own 60 minutes, though spending 20 minutes on Task 1 and 40 minutes on Task 2 matches their scoring weight.'],
  ['Writing - General', 'blank-line-between-paragraphs', 'Should I leave a blank line between paragraphs?', 'Yes. Leaving a clear blank line between paragraphs makes your essay structure easy for the examiner to scan and boosts Coherence & Cohesion.'],
  ['Writing - General', 'uk-vs-us-spelling-writing', 'Can I use US or UK spelling in IELTS Writing?', 'Both are fully accepted, provided you use one convention consistently throughout the same essay.'],
  ['Writing - General', 'writing-extra-paper', 'Can I get extra writing paper if I run out of space?', 'Yes, invigilators will provide extra official writing sheets upon request on paper tests, and computer tests have no space limit.'],
  ['Writing - General', 'writing-pen-or-pencil', 'Should I use a pen or pencil for paper IELTS Writing?', 'Both pen and pencil are officially allowed in Writing, though pencil makes fixing mistakes cleaner without messy scribbles.'],

  // 7. Writing - Task 1 & 2 (32)
  ['Writing - Task 1 & 2', 'task-1-types', 'What types of Task 1 visuals appear in Academic IELTS?', 'There are six main visual types: line graphs, bar charts, pie charts, tables, process diagrams, and maps (including combination charts).'],
  ['Writing - Task 1 & 2', 'task-1-weight', 'How much is Task 1 worth in the Writing score?', 'Task 1 accounts for one-third (33%) of your total Writing band score, while Task 2 accounts for two-thirds (67%).'],
  ['Writing - Task 1 & 2', 'task-1-gt-letter-types', 'What types of letters appear in General Training Task 1?', 'Letters are formal (to a manager or authority), semi-formal (to a landlord or colleague), or informal (to a friend or family member).'],
  ['Writing - Task 1 & 2', 'task-1-organisation', 'How should I structure Academic Task 1?', 'Use four paragraphs: a paraphrased Introduction, a clear Overview of main trends without raw numbers, and two Body paragraphs grouping key figures and comparisons.'],
  ['Writing - Task 1 & 2', 'task-1-overview-needed', 'Is an Overview paragraph mandatory in Academic Task 1?', 'Yes. Missing a clear overview of the major trends limits your Task Achievement score to Band 5 or lower.'],
  ['Writing - Task 1 & 2', 'task-1-conclusion-needed', 'Do I need a conclusion in Academic Task 1?', 'No. Your Overview paragraph already summarizes the big picture; adding a separate conclusion repeats information unnecessarily.'],
  ['Writing - Task 1 & 2', 'task-1-compare-contrast', 'Should I compare data in Academic Task 1?', 'Yes. The prompt instructs you to "make comparisons where relevant"—do not just list numbers mechanically one by one.'],
  ['Writing - Task 1 & 2', 'task-1-gt-invent-details', 'Can I invent realistic details in a General Training letter?', 'Yes, you should invent natural details (like dates, names, or reasons) to cover all three bullet points convincingly.'],
  ['Writing - Task 1 & 2', 'task-1-gt-date-address', 'Should I write a date or address at the top of a GT letter?', 'No. Begin directly with the salutation (e.g., "Dear Sir or Madam," or "Dear Alex,") and end with an appropriate sign-off and name.'],
  ['Writing - Task 1 & 2', 'task-2-essay-types', 'What are the five main IELTS Writing Task 2 essay types?', 'The five types are Opinion (Agree/Disagree), Discussion (Both Views), Advantages/Disadvantages, Problem/Cause-Solution, and Two-Part Questions.'],
  ['Writing - Task 1 & 2', 'task-2-scoring-criteria', 'How is IELTS Writing Task 2 graded?', 'Examiners score four equally weighted criteria (25% each): Task Response, Coherence & Cohesion, Lexical Resource, and Grammatical Range & Accuracy.'],
  ['Writing - Task 1 & 2', 'task-2-give-opinion', 'Do I always need to give my opinion in Task 2?', 'Give your opinion whenever the prompt asks ("To what extent do you agree?", "Discuss both views and give your own opinion", or "Do advantages outweigh disadvantages?").'],
  ['Writing - Task 1 & 2', 'task-2-paragraph-count', 'How many paragraphs should a Task 2 essay have?', 'Four or five paragraphs work best: Introduction, two (or three) focused Body paragraphs, and a concise Conclusion.'],
  ['Writing - Task 1 & 2', 'task-2-conclusion-needed', 'Do I need a conclusion in Task 2?', 'Yes. Every Task 2 essay requires a brief conclusion restating your main stance without introducing brand-new arguments.'],
  ['Writing - Task 1 & 2', 'task-2-write-title', 'Should I write a title on the Task 2 answer sheet?', 'No. IELTS essays do not use titles—start immediately with your Introduction paragraph.'],
  ['Writing - Task 1 & 2', 'task-2-spelling-punctuation', 'Do spelling and punctuation affect my Writing band?', 'Yes. Frequent spelling slips, missing commas, or run-on sentences lower your Lexical Resource and Grammatical Accuracy bands.'],
  ['Writing - Task 1 & 2', 'task-2-topics', 'What are the most common Task 2 essay topics?', 'Frequent themes include education, technology, environment, health, work, urbanization, government spending, media, and crime.'],
  ['Writing - Task 1 & 2', 'task-2-templates-penalty', 'Are memorized essay templates penalized?', 'Yes. Examiners recognize memorized filler sentences immediately and will discount them under Task Response and Lexical Resource.'],
  ['Writing - Task 1 & 2', 'task-2-word-limit-max', 'Is there a maximum word limit for IELTS Writing?', 'There is no official upper limit, though writing 260–290 words gives you enough time to plan, write clearly, and proofread errors.'],
  ['Writing - Task 1 & 2', 'task-2-contractions', 'Should I avoid contractions like "don’t" in Task 2?', 'Yes, in formal academic essays it is safer to write full forms ("do not", "cannot") rather than casual contractions.'],

  // 8. Speaking (22)
  ['Speaking', 'speaking-parts-count', 'How many parts are in the IELTS Speaking test?', 'IELTS Speaking has three parts: Part 1 (Introduction & short Q&A), Part 2 (2-minute Cue Card talk), and Part 3 (Two-way analytical discussion).'],
  ['Speaking', 'speaking-duration', 'How long does the IELTS Speaking test last?', 'The full Speaking interview takes between 11 and 14 minutes with a certified examiner.'],
  ['Speaking', 'speaking-face-to-face-or-computer', 'Is IELTS Speaking face-to-face or computer-based?', 'It is always a live conversation with a certified human examiner—either in person at a desk or via a live video call at the test center.'],
  ['Speaking', 'speaking-how-marked', 'How is IELTS Speaking scored?', 'Examiners assess four criteria equally: Fluency & Coherence, Lexical Resource, Grammatical Range & Accuracy, and Pronunciation.'],
  ['Speaking', 'speaking-when-marked', 'Does the examiner score me live or from the recording?', 'The examiner grades you during the live interview, while the audio recording is kept for quality-control checks and EOR remarking if requested.'],
  ['Speaking', 'speaking-part-1-topics', 'What topics are asked in Speaking Part 1?', 'Part 1 covers familiar everyday subjects such as your hometown, work or studies, daily routine, weather, food, hobbies, and technology.'],
  ['Speaking', 'speaking-expand-answers', 'Why should I avoid one-word answers in Speaking?', 'Short "Yes/No" answers give the examiner too little language to grade; aim for 2–4 natural sentences with a quick reason or example.'],
  ['Speaking', 'speaking-part-2-two-minutes', 'Do I have to speak for the full 2 minutes in Part 2?', 'Aim to speak smoothly for 1.5 to 2 full minutes until the examiner says "Thank you", showing strong fluency and topic development.'],
  ['Speaking', 'speaking-past-2-minutes', 'What happens if the examiner stops me at 2 minutes?', 'Nothing is wrong—the examiner is strictly timing Part 2 and always stops candidates once the 2-minute mark is reached.'],
  ['Speaking', 'speaking-choose-topic', 'Can I choose or change my Speaking Part 2 cue card topic?', 'No. You must speak on the cue card assigned by the examiner; asking to change it is not permitted.'],
  ['Speaking', 'speaking-follow-cue-card-bullets', 'Must I cover every bullet point on the Part 2 cue card?', 'The bullet points are helpful guides rather than strict rules, though covering all four naturally keeps your talk well structured for 2 minutes.'],
  ['Speaking', 'speaking-look-at-notes', 'Can I look at my notes and cue card while speaking?', 'Yes. You keep both the cue card and your 1-minute prep notes on the table and may glance at them while you talk.'],
  ['Speaking', 'speaking-notes-marked', 'Does the examiner read or grade my Part 2 notes?', 'No. Your rough notes are never graded and are collected at the end for test security.'],
  ['Speaking', 'speaking-pencil-needed', 'Do I get paper and a pencil for Speaking Part 2?', 'Yes, the examiner provides a small notepad and pencil (or erasable board) during your 1-minute preparation window.'],
  ['Speaking', 'speaking-part-1-vs-part-3', 'What is the difference between Speaking Part 1 and Part 3?', 'Part 1 asks personal questions about your own life, whereas Part 3 asks broader, abstract questions about society, trends, and policy.'],
  ['Speaking', 'speaking-ask-to-repeat', 'Is there any penalty for asking the examiner to repeat a question?', 'No penalty at all. Saying "Could you please repeat that?" once or twice is completely natural and much better than guessing off-topic.'],
  ['Speaking', 'speaking-accent-penalty', 'Do I lose marks for having a Bangladeshi or non-native accent?', 'No. Any regional accent is fine as long as your individual sounds, word stress, and intonation are clear and easy to understand.'],
  ['Speaking', 'speaking-self-correction', 'What if I realize I made a grammar mistake while speaking?', 'Calmly correct yourself once ("I mean, she went...") and keep flowing. Occasional self-correction actually shows awareness and does not hurt your score.'],
  ['Speaking', 'speaking-give-examples', 'Should I use examples in Speaking Part 3?', 'Yes. Supporting an abstract opinion with one brief real-world example makes your Part 3 answer clearer and more persuasive.'],
  ['Speaking', 'speaking-dress-code', 'Is there a dress code for the IELTS Speaking test?', 'No formal dress code exists, though neat, comfortable clothing helps you feel relaxed and confident.'],
  ['Speaking', 'speaking-filler-words', 'Do "um" and "uh" lower my Speaking band score?', 'Occasional natural pauses are normal, but frequent hesitation or repeating fillers like "actually" or "basically" reduces Fluency & Coherence.'],
  ['Speaking', 'speaking-memorized-answers', 'What happens if I recite memorized Speaking answers?', 'Examiners are trained to spot memorized scripts immediately and will adjust your Fluency and Vocabulary scores downward if speech sounds rehearsed.'],
  ['Writing - Task 1 & 2', 'task-2-ielts-vs-normal-essay', 'How is an IELTS Task 2 essay different from a school essay?', 'IELTS Task 2 requires a direct thesis, balanced PEEL body paragraphs, and concise academic clarity within 40 minutes rather than long narrative storytelling.'],
  ['Writing - Task 1 & 2', 'task-2-opinion-vs-argumentative', 'What is the difference between an Opinion essay and a Discussion essay?', 'An Opinion essay asks how strongly you agree or disagree with one claim, whereas a Discussion essay asks you to examine both sides before stating your view.'],
  ['Writing - Task 1 & 2', 'task-1-how-to-write-intro', 'How should I write the Academic Task 1 introduction?', 'Write one or two sentences paraphrasing the prompt by changing the verb, time frame, and unit without copying the exact wording.'],
  ['Writing - Task 1 & 2', 'task-1-overview-two-features', 'Should my Task 1 Overview cover only two features?', 'Highlighting two to three standout trends—such as the highest/lowest categories and the overall direction—makes a crisp, high-scoring Overview.'],
  ['Listening', 'listening-brackets-in-answers', 'What do brackets in official Listening answer keys mean?', 'Brackets show optional words (such as "(the) library")—any of those variants is marked correct on the exam.'],
  ['Listening', 'listening-six-vs-words', 'Is "6" marked the same as "six" in Listening?', 'Yes, both "6" and "six" are correct if spelled properly, though writing digits ("6") is faster and avoids spelling slips.'],
  ['Listening', 'listening-dob-word-count', 'Does a date of birth like "14 June 1998" count as one number?', 'Usually dates like "14 June" count as one number and one word; always check the prompt limit ("ONE WORD AND/OR A NUMBER").'],
  ['Reading', 'reading-matching-information-tips', 'How do I solve Matching Information to Paragraphs faster?', 'Scan for unique anchors first—names, dates, percentages, and technical terms—and remember one paragraph may match more than one statement.'],
];

export const IELTS_FAQS: IeltsFaqItem[] = RAW_FAQS.map(
  ([category, id, question, answer]) => ({
    id,
    category,
    question,
    answer,
  })
);
