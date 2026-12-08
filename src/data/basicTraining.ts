import type { QuizQuestion } from '../types/domain';

export interface TrainingStep {
  step: number;
  title: string;
  coreIdea: string;
  rule: string;
  examples: string[];
  commonMistake: string;
  practiceTask: string;
}

export interface TrainingTrack {
  id: 'grammar' | 'communication' | 'ielts' | 'marketing' | 'leadership';
  title: string;
  subtitle: string;
  outcome: string;
  steps: TrainingStep[];
}

export const BASIC_TRAINING_TRACKS: TrainingTrack[] = [
  {
    id: 'grammar',
    title: 'Track 1: English Grammar',
    subtitle: 'Words to accurate sentences (10 Steps)',
    outcome: 'Build, speak, and write accurate sentences and catch your own mistakes.',
    steps: [
      {
        step: 1,
        title: 'Words first: the 8 parts of speech',
        coreIdea: 'Every English word has a clear job: naming, acting, describing, or joining.',
        rule: 'Noun = name; Pronoun = replaces noun; Verb = action/state; Adjective = describes noun; Adverb = describes verb; Preposition = position/relation; Conjunction = joins; Interjection = sudden feeling.',
        examples: ['This is a good (adj) book (noun).', 'He (pronoun) works (verb) hard (adverb) daily.', 'I live in (prep) Dhaka and (conj) I love it.'],
        commonMistake: 'Treating every word as a noun. In "works daily", "daily" is an adverb describing the verb.',
        practiceTask: 'Write 10 sentences about your day and label the noun, verb, and adjective in each.',
      },
      {
        step: 2,
        title: 'Sentence: Subject + Verb + Object',
        coreIdea: 'The backbone of an English sentence is Subject + Verb + Object.',
        rule: 'Formula: Subject (who) + Verb (does) + Object (what/who). Word order changes meaning, so always place Subject before Verb.',
        examples: ['I (S) check (V) the map listing (O) daily.', 'She (S) sends (V) a report (O) every Friday.', 'The client (S) called (V) me (O) yesterday.'],
        commonMistake: 'Using Bangla word order like "English I learn" instead of "I learn English."',
        practiceTask: 'Write 5 S+V+O sentences about your daily work: "I check...", "I write...", "I call...".',
      },
      {
        step: 3,
        title: 'Present Simple: habits and facts',
        coreIdea: 'Use Present Simple for daily routines, habits, and general truths.',
        rule: 'Subject + base verb (add -s/-es for he/she/it; -es after s/ss/sh/ch/x/z; consonant+y -> ies). Negative: do/does not + V1. Question: Do/Does + S + V1?',
        examples: ['I work from home. He works in an office.', 'She does not check email at night.', 'Do you speak English? — Yes, I do.'],
        commonMistake: 'Forgetting -s on he/she/it ("He work" instead of "He works").',
        practiceTask: 'Write an 8-sentence daily routine: "I wake up at...", "I start work at...".',
      },
      {
        step: 4,
        title: 'Past Simple: finished time',
        coreIdea: 'Use Past Simple for actions completed in a finished time (yesterday, last week, in 2024).',
        rule: 'Subject + V2 (worked, went, saw). In negatives and questions with "did", the main verb returns to base form (V1): "Did you go?"',
        examples: ['We launched the page last month.', 'He went to Chattogram yesterday.', 'Did you finish the report?'],
        commonMistake: 'Writing "Did you went?" — "did" already marks past tense, so use "go".',
        practiceTask: 'Write 6 sentences about what you did yesterday using at least 2 irregular verbs.',
      },
      {
        step: 5,
        title: 'Future: will, going to, Present Continuous',
        coreIdea: 'Choose the future form based on whether it is instant, planned, or fixed.',
        rule: 'Will = instant decision/promise; Going to = decided plan; Present Continuous = fixed time/place arrangement.',
        examples: ['I will help you with the listing.', 'We are going to publish 15 posts this month.', 'She is visiting Dhaka next week.'],
        commonMistake: 'Using "will" for already-decided plans where "going to" sounds natural.',
        practiceTask: 'Write 5 sentences about your next 7 days (2 going to, 2 will, 1 Present Continuous).',
      },
      {
        step: 6,
        title: 'Present Continuous vs Present Perfect',
        coreIdea: 'Continuous = happening right now. Perfect = finished action with a present result.',
        rule: 'Continuous: am/is/are + V-ing (now). Perfect: have/has + V3 (already, just, yet, ever).',
        examples: ['I am writing a post right now.', 'I have already sent the email.', 'Have you ever visited Cox’s Bazar?'],
        commonMistake: 'Using Present Perfect with finished past time ("I have sent it yesterday" -> "I sent it yesterday").',
        practiceTask: 'Write 2 sentences about what you are doing now and 2 about tasks you have finished today.',
      },
      {
        step: 7,
        title: 'Questions: Yes/No and WH',
        coreIdea: 'Form questions by moving the helping verb (Do, Does, Did, Is, Are, Have, Will) before the subject.',
        rule: 'Yes/No: Helping verb + Subject + main verb? WH: WH-word + helping verb + Subject + main verb?',
        examples: ['Where do you live?', 'Why did he leave early?', 'How many reviews does the shop have?'],
        commonMistake: 'Keeping statement order ("Where you live?" instead of "Where do you live?").',
        practiceTask: 'Write 6 client discovery questions: 3 Yes/No and 3 WH questions.',
      },
      {
        step: 8,
        title: 'Articles and prepositions: a, an, the, in, on, at',
        coreIdea: 'A/An = one new item; The = specific/known item; At/On/In = exact point to broad time/place.',
        rule: 'A + consonant sound; An + vowel sound. Time: at 10 am, on Monday, in December. Place: at home, on the road, in Dhaka.',
        examples: ['I saw a new shop. The shop was closed.', 'The meeting is at 10 am on Monday.', 'He lives in Dhaka, on Mirpur Road.'],
        commonMistake: 'Putting "the" before every noun or using "a" before vowel sounds ("an hour", "an SEO").',
        practiceTask: 'Write 5 sentences about your neighborhood using articles and at/on/in.',
      },
      {
        step: 9,
        title: 'Joining sentences: and, but, because, so, if, when',
        coreIdea: 'Connectors turn choppy short lines into smooth, natural sentences.',
        rule: 'And = addition; But = contrast; Because = reason; So = result; If = condition; When = time. Add a comma after an opening If/When clause.',
        examples: ['I was tired, but I finished the work.', 'He called because his shop was missing on Maps.', 'If you post daily, people will trust you.'],
        commonMistake: 'Leaving "Because he was late." as a standalone fragment without a main clause.',
        practiceTask: 'Write 3 combined sentences using because, but, and if.',
      },
      {
        step: 10,
        title: 'Accuracy clinic: 10 errors learners repeat',
        coreIdea: 'Fixing these 10 high-frequency traps instantly upgrades speaking and writing.',
        rule: 'He doesn’t (not don’t) • I agree (not am agree) • Discuss (no about) • Return (no back) • Better (not more better) • I have a question • I am [name] • One of my friends • Suggested to me / advised me • Didn’t know.',
        examples: ['She doesn’t know. I agree with you.', 'Let us discuss the plan today.', 'One of my friends works in SEO.'],
        commonMistake: 'Repeating the wrong form out of habit—drill the correct sentence aloud 3 times.',
        practiceTask: 'Write 10 original sentences using the 10 corrected structures.',
      },
    ],
  },
  {
    id: 'communication',
    title: 'Track 2: Communication Skills',
    subtitle: 'Listening to confident client calls (10 Steps)',
    outcome: 'Speak calmly and clearly in daily life, meetings, job interviews, and client calls.',
    steps: [
      { step: 1, title: 'Listen first: hearing vs listening', coreIdea: 'True listening means understanding and paraphrasing back.', rule: '1) Listen without interrupting. 2) Note keywords. 3) Summarize: "So you mean...?" 4) Clarify politely.', examples: ['Other: "Our calls dropped." You: "So you mean fewer customers are calling from Google?"'], commonMistake: 'Planning your reply while the other person is still speaking.', practiceTask: 'Listen to someone for 2 minutes without interrupting and summarize their point in 1 line.' },
      { step: 2, title: 'Answer in 3 parts: Point, Reason, Example (PRE)', coreIdea: 'A 3-line structure keeps every answer clear and persuasive.', rule: 'Point (direct answer) + Reason ("Because...") + Example ("For example...").', examples: ['I like Chattogram (P) because my work and family are here (R). For example, my office is 15 minutes away (E).'], commonMistake: 'Stopping at a 1-word "Yes/No" or jumping into reasons without stating your Point.', practiceTask: 'Write and speak PRE answers for: "Do you like your work?" and "What did you do yesterday?"' },
      { step: 3, title: 'Daily conversation: greetings, small talk, closing', coreIdea: '80% of everyday English uses short, friendly fixed phrases.', rule: 'Open -> Small talk -> React ("That’s great / I see") -> Close ("See you tomorrow / Take care").', examples: ['"Hi, how is your day going?" — "Good, thanks. Busy with a new client."'], commonMistake: 'Translating greetings word-for-word from Bangla instead of using natural phrases.', practiceTask: 'Memorize 3 openers, 3 reactions, and 3 closers and practice aloud.' },
      { step: 4, title: 'Asking clearly: requests & clarification', coreIdea: 'Asking to clarify prevents costly misunderstandings.', rule: 'Polite request ("Could you please..."), Clarify ("Do you mean X or Y?"), Confirm ("So I will send it by 5 pm, right?").', examples: ['"Sorry, could you say that again a little slower, please?"'], commonMistake: 'Saying "Yes, yes" when confused out of shyness.', practiceTask: 'Write 4 polite ways to say "I did not understand" and speak each aloud.' },
      { step: 5, title: 'Speaking without fear: the 5-step loop', coreIdea: 'Confidence comes from daily repetition, not waiting to feel fearless.', rule: 'Listen -> Repeat question -> Answer (PRE) -> Correct mistake -> Repeat correct line 2x.', examples: ['Q: "What did you do?" -> Wrong: "I work." -> Fix: "I worked on a report." x3.'], commonMistake: 'Only reading grammar silently without speaking aloud.', practiceTask: 'Run the 5-step loop on 3 questions for 10 minutes.' },
      { step: 6, title: 'Meetings & polite disagreement', coreIdea: 'Short entry phrases help you participate in any meeting.', rule: 'Enter ("Can I add something?"), Agree ("That makes sense"), Disagree politely ("I see your point, however...").', examples: ['"I see your point, but I think fixing photos comes first."'], commonMistake: 'Saying "You are wrong" directly, which damages rapport.', practiceTask: 'Write 1 agreement and 1 polite disagreement sentence on a work topic.' },
      { step: 7, title: 'Client call: Open, Diagnose, Promise, Close', coreIdea: 'Structure builds instant client trust.', rule: 'Open (thank & set agenda) -> Diagnose (ask about leads/problems) -> Promise (explain steps) -> Close (clear next step).', examples: ['"First we fix the category, photos, and reviews. I will send the audit tonight—does tomorrow work?"'], commonMistake: 'Quoting a price before diagnosing the client’s actual problem.', practiceTask: 'Record a 60-second mock client call covering all 4 parts.' },
      { step: 8, title: 'Interview talk: yourself, strength, weakness, questions', coreIdea: 'Preparing 4 core answers covers 80% of any interview.', rule: 'Intro (Now-Past-Goal), Strength (skill + proof), Weakness (real gap + active fix), Question ("What does success in month 1 look like?").', examples: ['"My strength is attention to detail—I use a tracker for every deliverable."'], commonMistake: 'Claiming "I have no weakness"—interviewers know it is unrealistic.', practiceTask: 'Write and time 3–4 line answers for all 4 interview questions.' },
      { step: 9, title: 'Problem talk: What happened, Tried, Need', coreIdea: 'Report blockers calmly with facts and solutions.', rule: 'What happened (fact) + What I tried + What I need now (no blame).', examples: ['"The post failed to publish. I tried twice from desktop. Could you check permissions?"'], commonMistake: 'Hiding a problem until the deadline has already passed.', practiceTask: 'Write a 3-line problem update using Happened / Tried / Need.' },
      { step: 10, title: '30-day speaking routine (20 min/day)', coreIdea: '20 focused minutes daily beats 3 hours once a week.', rule: '5 min listening + 10 min 5-step loop + 5 min reading aloud & recording.', examples: ['Week 1: Daily lines • Week 2: PRE + past stories • Week 3: Meetings • Week 4: Mock calls.'], commonMistake: 'Studying 3 hours on Friday and skipping the next 6 days.', practiceTask: 'Lock a fixed 20-minute daily slot on your calendar.' },
    ],
  },
  {
    id: 'ielts',
    title: 'Track 3: IELTS Preparation',
    subtitle: 'Format to full method across all 4 skills (10 Steps)',
    outcome: 'Take timed mocks, calculate your band, and target your weakest module systematically.',
    steps: [
      { step: 1, title: 'Know the test first: 4 skills, one day', coreIdea: 'Learn the exact format before taking practice tests.', rule: 'Listening (40 Qs, 30m, plays once), Reading (40 Qs, 60m), Writing (Task 1 150w + Task 2 250w, 60m), Speaking (11–14m).', examples: ['Writing Task 2 carries double the weight of Task 1.'], commonMistake: 'Taking full mocks without understanding timing or word limits.', practiceTask: 'Write down the timing and question count of all 4 modules.' },
      { step: 2, title: 'Band system: how marks really work', coreIdea: 'Higher bands come from clarity, structure, and low error rates—not rare words.', rule: 'Average of 4 modules rounded to nearest .0 or .5 (e.g., 6.5 + 6.0 + 6.0 + 5.5 = 24 / 4 = 6.0).', examples: ['Simple accurate sentences score higher than complex broken sentences.'], commonMistake: 'Forcing memorized rare words that do not fit the context.', practiceTask: 'Estimate your 4 module scores and identify your lowest one.' },
      { step: 3, title: 'Listening steps: predict, listen, check spelling', coreIdea: 'Predict the answer type before the audio starts.', rule: '1) Predict noun/number. 2) Listen for synonyms & self-corrections. 3) Move on immediately if you miss one. 4) Check spelling & plural -s.', examples: ['"The course was reduced to forty." -> 40.'], commonMistake: 'Freezing on one missed blank and missing the next 3 answers.', practiceTask: 'Practice predicting word types for 10 Listening blanks before playing audio.' },
      { step: 4, title: 'Reading steps: skim, scan, then answer', coreIdea: 'Never read word-for-word from start to finish.', rule: 'Skim 2 min (title + topic sentences) -> Scan for keywords/synonyms -> Verify exact line. False = contradicts; Not Given = unmentioned.', examples: ['Spend ~17 min Passage 1, 20 min Passage 2, 23 min Passage 3.'], commonMistake: 'Using outside knowledge for True/False/Not Given.', practiceTask: 'Complete 1 Reading passage under a strict 20-minute timer.' },
      { step: 5, title: 'Writing Task 1: overview is king', coreIdea: 'No clear Overview = stuck at Band 5 for Task Achievement.', rule: 'Intro (paraphrase) -> Overview (2–3 main trends, no raw numbers) -> Body 1 & 2 (grouped figures + comparisons).', examples: ['"Overall, car usage rose steadily while bus travel declined."'], commonMistake: 'Listing every number without an Overview paragraph.', practiceTask: 'Write just the Intro + Overview for one chart in 10 minutes.' },
      { step: 6, title: 'Writing Task 2: position, plan, 4 paragraphs', coreIdea: '5 minutes of planning prevents going off-topic.', rule: 'Plan 5m -> Intro (paraphrase + thesis) -> Body 1 & 2 (Topic + Explain + Example + Result) -> Conclusion (5m proofread). Target 260–285 words.', examples: ['"I partly agree because both online flexibility and classroom structure matter."'], commonMistake: 'Hiding your opinion or contradicting yourself between intro and conclusion.', practiceTask: 'Plan thesis + 2 topic sentences for 1 essay prompt in 5 minutes.' },
      { step: 7, title: 'Speaking Part 1 & 2: short answers, then a story', coreIdea: 'Part 1 = 2–3 sentences; Part 2 = 2-minute structured story.', rule: 'Part 1: Answer + reason. Part 2: Write only keywords in 1 min (What, Where, Who, Happened, Feeling) and speak 1.5–2 min.', examples: ['End Part 2 with a reflection: "That is why I still remember that day."'], commonMistake: 'Reciting memorized Cue Card scripts.', practiceTask: 'Take 1 minute of keyword notes and record a 2-minute Cue Card talk.' },
      { step: 8, title: 'Speaking Part 3: discuss like an adult', coreIdea: 'Part 3 focuses on society and ideas, not personal stories.', rule: 'Opinion + Reason + Example + Other Side ("However, some people argue..."). Buy thinking time naturally ("That is an interesting question...").', examples: ['"In my view, city life offers more jobs; however, rural life is calmer."'], commonMistake: 'Going silent or repeating personal family stories in Part 3.', practiceTask: 'Answer 3 Part 3 questions aloud using the 4-part frame.' },
      { step: 9, title: 'Vocabulary & sentence upgrade: Band 6 to 7', coreIdea: 'Combine simple sentences with "because/although/which" and topic vocabulary.', rule: 'Use 2–3 upgraded structures per essay/talk (because, although, relative clauses) + topic collocations.', examples: ['"Although cities are crowded, they create wider job opportunities."'], commonMistake: 'Trying to make every single sentence overly long.', practiceTask: 'Upgrade 5 short simple sentences using "although" or "because".' },
      { step: 10, title: '30-day IELTS ladder & exam rules', coreIdea: 'Improvement happens when you analyze every mistake.', rule: 'Week 1: Format + Listening • Week 2: Reading + Task 1 • Week 3: Task 2 + Speaking • Week 4: Timed Mocks + Error Log.', examples: ['Log every lost mark (e.g., "Listening spelling: 4 marks") and drill it daily.'], commonMistake: 'Checking your score without analyzing why you missed each question.', practiceTask: 'Start a dedicated IELTS Error Log for your next mock.' },
    ],
  },
  {
    id: 'marketing',
    title: 'Track 4: Marketing',
    subtitle: 'Customer psychology to sales conversation (11 Steps)',
    outcome: 'Diagnose where a business leaks leads, craft a clear offer, and handle sales calls.',
    steps: [
      { step: 1, title: 'Marketing is not selling', coreIdea: 'Marketing builds trust with the right person before a sales call.', rule: 'Right person + Right problem + Right offer + Right time = Marketing. Sales is the final step.', examples: ['An updated Maps profile with real photos brings inbound calls naturally.'], commonMistake: 'Confusing random social media posting with marketing strategy.', practiceTask: 'Write your 1-line positioning: "I help [who] get [what result]."' },
      { step: 2, title: 'The 5 layers of the marketing brain', coreIdea: 'Always start from Layer 1 (Customer), not Layer 4 (Content).', rule: '1. Customer -> 2. Offer -> 3. Funnel -> 4. Message -> 5. Data.', examples: ['Likes with zero calls = Layer 3 Funnel/CTA leak.'], commonMistake: 'Posting more content when the real issue is a weak Offer.', practiceTask: 'Map all 5 layers in 1 sentence each for a service you offer.' },
      { step: 3, title: 'Customer psychology: why people buy & fear', coreIdea: 'Address the 5 buyer fears with proof and low-risk first steps.', rule: '5 fears: Losing money, Getting scammed, Wasting time, Embarrassment, Risk. Sell benefits ("more calls"), not jargon ("citations").', examples: ['Offer a free mini-audit first so the client sees value before paying.'], commonMistake: 'Making fake promises ("100% #1 ranking") that destroy credibility.', practiceTask: 'Rewrite 3 technical features into clear client benefits.' },
      { step: 4, title: 'Offer: promise, steps, safety', coreIdea: 'A clear offer reduces price objections automatically.', rule: 'I help [who] get [result] by [steps], starting with [safe first step].', examples: ['"Help local shops get more Maps calls by fixing categories, photos, and reviews—starting with a free audit."'], commonMistake: 'Sending prices in the very first message before showing value.', practiceTask: 'Write 2 clean offer lines: one for DM/Facebook and one for calls.' },
      { step: 5, title: 'Funnel: Seen, Trust, Call, Kept', coreIdea: 'Fix the exact stage where prospects drop off.', rule: 'Seen (Maps/search) -> Trust (reviews/photos) -> Call (easy CTA) -> Kept (monthly reporting).', examples: ['High views + low calls = Trust/Review problem.'], commonMistake: 'Buying more ads when the profile lacks trust signals.', practiceTask: 'Audit one local business across all 4 funnel stages.' },
      { step: 6, title: 'Content & copy: hook, problem, proof, action', coreIdea: 'If the first line does not stop the scroll, nobody reads the rest.', rule: 'Hook (number/question/mistake) -> Problem -> Proof -> One clear CTA (PAS / AIDA).', examples: ['"Your shop is on Google Maps—but invisible to callers. Here is why."'], commonMistake: 'Opening posts with generic greetings instead of a strong hook.', practiceTask: 'Write 3 different hooks for one topic (question, number, mistake).' },
      { step: 7, title: 'Local SEO: Google Business Profile basics', coreIdea: 'Google Maps is often the #1 call driver for local businesses.', rule: 'Primary category, real business name (no stuffing), active phone/WhatsApp, accurate hours, 10+ real photos, review replies, weekly post.', examples: ['Wrong primary category = missing high-intent "near me" searches.'], commonMistake: 'Using fake reviews or keyword stuffing that risks suspension.', practiceTask: 'Run a 10-minute GBP checklist audit on one business.' },
      { step: 8, title: 'Data: measure calls, not likes', coreIdea: 'Track the 4 numbers that actually pay bills.', rule: 'Weekly review: Views, Calls/Messages, New Clients, Source. Repeat what worked; replace what did not.', examples: ['"200 likes, 0 calls" = entertainment, not leads.'], commonMistake: 'Optimizing for vanity likes instead of phone calls and quotes.', practiceTask: 'Write down your 4 weekly outreach/call metrics.' },
      { step: 9, title: 'Sales conversation: diagnose before pitch', coreIdea: 'Ask questions like a doctor before prescribing a package.', rule: 'Rapport -> Diagnose (calls/leads/value) -> Mirror ("So reviews are the gap?") -> Offer -> Small next step.', examples: ['"Roughly how many enquiries do you get from Google each month?"'], commonMistake: 'Delivering a 10-minute monologue about your services first.', practiceTask: 'Prepare 5 diagnostic questions before your next client call.' },
      { step: 10, title: 'Objections: price, time, trust, guarantee', coreIdea: 'Every objection is an unanswered fear.', rule: 'Price -> compare to 1 client value or offer starter step; Guarantee -> guarantee process & transparent reporting, never fake rankings.', examples: ['"If one new job brings $1,000+, this audit pays for itself."'], commonMistake: 'Slashing your price by 50% immediately when challenged.', practiceTask: 'Write calm 2-line responses to all 4 common objections.' },
      { step: 11, title: 'Marketing 30-day ladder', coreIdea: 'Daily small outputs build real momentum.', rule: 'Week 1: Customer & Offer • Week 2: Daily Hooks • Week 3: 3 Real Audits • Week 4: Mock Calls & Data Review.', examples: ['Day 1 output: 1-line offer complete.'], commonMistake: 'Watching tutorials for 30 days without shipping real work.', practiceTask: 'Publish your Week 1 Day 1 offer line today.' },
    ],
  },
  {
    id: 'leadership',
    title: 'Track 5: Leadership',
    subtitle: 'Self-management to team systems (10 Steps)',
    outcome: 'Give crystal-clear instructions, delegate cleanly, and give constructive feedback.',
    steps: [
      { step: 1, title: 'Leader vs Boss: the basic difference', coreIdea: 'A boss orders and blames; a leader clarifies, coaches, and shares credit.', rule: 'Explain "why" and "how", coach through mistakes, and praise publicly.', examples: ['"We need this report by 5 pm because the client reviews it at 6 pm."'], commonMistake: 'Expecting team punctuality while arriving late yourself.', practiceTask: 'Pick one daily habit to model for your team starting tomorrow.' },
      { step: 2, title: 'Self-leadership: manage yourself first', coreIdea: 'Organize your own day before managing others.', rule: 'Morning Top-3 tasks -> Time blocks (phone silent) -> 5-min evening review.', examples: ['"Today’s Top 3: 1) Audit 2) Post 3) Client call."'], commonMistake: 'Writing a 15-item to-do list and ending the day frustrated.', practiceTask: 'Write tomorrow’s Top 3 priorities right now.' },
      { step: 3, title: 'Clear instruction: What, Who, When, Show', coreIdea: 'Most missed deadlines come from unclear instructions.', rule: 'State What (exact task), Who (1 owner), When (day + time), Show (proof screenshot/link), then ask: "Tell me in 1 line what you will do."', examples: ['"Rahim, prepare tomorrow’s GBP post with photo by 9 pm tonight and send a screenshot."'], commonMistake: 'Sending 5 unrelated tasks in one messy message.', practiceTask: 'Rewrite your last instruction using What-Who-When-Show.' },
      { step: 4, title: 'Delegation: give work without losing control', coreIdea: 'Delegate with a midpoint check so mistakes are caught early.', rule: 'Pick the right person -> 4-part instruction -> Midpoint sample check -> Final review.', examples: ['"Show me one sample by 2 pm before doing the rest."'], commonMistake: 'Checking delegated work only on the final deadline.', practiceTask: 'Plan one small task to delegate with a midpoint check.' },
      { step: 5, title: 'Feedback: SBI+N (fix the work, not the person)', coreIdea: 'Address observable behavior, never attack character.', rule: 'Situation -> Behavior -> Impact -> Next step. Praise in public; correct in private.', examples: ['"In yesterday’s post (S), the CTA was missing (B), so we got no DMs (I). Let’s add a checklist (N)."'], commonMistake: 'Labeling someone "lazy" or giving feedback while angry.', practiceTask: 'Draft one real SBI+N feedback note.' },
      { step: 6, title: 'Late or weak work: the leader sequence', coreIdea: 'Ask before accusing.', rule: '1) Listen ("What happened?") -> 2) Identify root cause (unclear / overload / motivation) -> 3) New checkpoint.', examples: ['"What blocked you? Let’s review the first half at noon tomorrow."'], commonMistake: 'Scolding someone publicly in front of the group.', practiceTask: 'Write the 3-step response for a missed deadline.' },
      { step: 7, title: 'Meetings that work: agenda, decision, owner', coreIdea: 'Every meeting must end with Decision, Owner, and Deadline.', rule: 'Send 3-point agenda before -> Stay on topic -> Send 3-line summary after.', examples: ['"Decision: 3 posts/week. Owner: Rahim. Deadline: Thursday 5 pm."'], commonMistake: 'Starting a 1-hour call with "So, what’s going on?" and zero agenda.', practiceTask: 'Draft a 3-point agenda for your next meeting.' },
      { step: 8, title: 'Conflict & difficult people: calm first', coreIdea: 'Stay calm, hear both sides separately, and focus on the shared goal.', rule: 'Listen separately -> Discuss work facts -> Align on shared goal -> Agree on a 1-week trial + review date.', examples: ['"Our shared goal is keeping the client happy. Let’s test this workflow for 7 days."'], commonMistake: 'Taking sides after hearing only one person.', practiceTask: 'Outline the 4 calm steps for resolving a team disagreement.' },
      { step: 9, title: 'Motivation: growth, respect & visible results', coreIdea: 'Fear brings short compliance; growth builds lasting commitment.', rule: 'Give specific praise, teach new skills, and show how their work created real results.', examples: ['"Your hook brought 3 client calls this week—great work!"'], commonMistake: 'Only pointing out errors while ignoring good results.', practiceTask: 'Send one specific, genuine praise message to a teammate today.' },
      { step: 10, title: 'Leader’s daily system & 30-day ladder', coreIdea: 'Leadership is a daily 60-minute operating rhythm.', rule: 'Morning 10m plan + Midday check + Evening 5m review. Week 1: Self • Week 2: Instructions • Week 3: Feedback • Week 4: Full system.', examples: ['Daily 1h split: 20m own skill, 20m team check, 20m planning.'], commonMistake: 'Expecting the team to follow systems you do not follow yourself.', practiceTask: 'Write tomorrow morning’s 3-item leadership plan.' },
    ],
  },
];

export const STEP2_DRILL_12: QuizQuestion[] = [
  { id: 's2d-1', lessonId: 'bt-step2', type: 'fill_blank', prompt: 'I ___ (check) the listing every morning.', answer: 'check', explanationBn: 'I-এর পরে base verb বসে (-s ছাড়া)।', explanationEn: 'With "I", use base verb "check".' },
  { id: 's2d-2', lessonId: 'bt-step2', type: 'fill_blank', prompt: 'She ___ (check) the reviews every Friday.', answer: 'checks', explanationBn: 'She (3rd person singular) হলে verb + s (checks)।', explanationEn: 'With "she", add -s -> "checks".' },
  { id: 's2d-3', lessonId: 'bt-step2', type: 'fill_blank', prompt: 'The shop owner ___ (want) more calls.', answer: 'wants', explanationBn: 'একজন মালিক (singular), তাই wants।', explanationEn: 'Singular subject -> "wants".' },
  { id: 's2d-4', lessonId: 'bt-step2', type: 'fill_blank', prompt: 'They ___ (want) a new website.', answer: 'want', explanationBn: 'They plural, তাই -s হবে না।', explanationEn: 'Plural "they" -> "want".' },
  { id: 's2d-5', lessonId: 'bt-step2', type: 'fill_blank', prompt: 'He ___ (watch) the ranking report daily.', answer: 'watches', explanationBn: 'শেষে ch থাকলে -es যোগ হয় (watches)।', explanationEn: 'Ends in -ch -> add -es ("watches").' },
  { id: 's2d-6', lessonId: 'bt-step2', type: 'fill_blank', prompt: 'My team ___ (try) a new idea every week.', answer: 'tries', explanationBn: 'consonant + y থাকলে y বাদ দিয়ে -ies হয় (tries)।', explanationEn: 'Consonant + y -> "tries".' },
  { id: 's2d-7', lessonId: 'bt-step2', type: 'fill_blank', prompt: 'It ___ (rain) a lot in Chattogram.', answer: 'rains', explanationBn: 'It-এর সাথে verb + s (rains)।', explanationEn: 'With "it", add -s -> "rains".' },
  { id: 's2d-8', lessonId: 'bt-step2', type: 'fill_blank', prompt: 'We ___ (play) football on Friday.', answer: 'play', explanationBn: 'We-এর সাথে base verb (play)।', explanationEn: 'With "we", use "play".' },
  { id: 's2d-9', lessonId: 'bt-step2', type: 'fill_blank', prompt: 'Rahim ___ (study) English at night.', answer: 'studies', explanationBn: 'Rahim singular এবং consonant + y -> studies।', explanationEn: 'Singular + consonant+y -> "studies".' },
  { id: 's2d-10', lessonId: 'bt-step2', type: 'fill_blank', prompt: 'The clients ___ (call) after 10 am.', answer: 'call', explanationBn: 'clients plural, তাই call।', explanationEn: 'Plural "clients" -> "call".' },
  { id: 's2d-11', lessonId: 'bt-step2', type: 'fill_blank', prompt: 'She ___ (do) the GBP post herself.', answer: 'does', explanationBn: 'do-এর special he/she form হলো does।', explanationEn: 'Special form for "she": "does".' },
  { id: 's2d-12', lessonId: 'bt-step2', type: 'fill_blank', prompt: 'He ___ (have) two shops.', answer: 'has', explanationBn: 'have-এর he/she form হলো has।', explanationEn: 'Special form for "he": "has".' },
];

export const BASIC_TRAINING_QUIZ_STEP2: QuizQuestion[] = [
  { id: 'btq2-1', lessonId: 'bt-q2', type: 'mcq', prompt: 'She ___ the map listing daily.', options: ['check', 'checks', 'checking'], answer: 'checks', explanationBn: 'She হলে verb-এ -s লাগে।', explanationEn: 'Third-person singular takes -s.' },
  { id: 'btq2-2', lessonId: 'bt-q2', type: 'mcq', prompt: 'What is the he/she form of "watch"?', options: ['watchs', 'watches', 'watchies'], answer: 'watches', explanationBn: 'শেষে ch থাকলে -es হয়।', explanationEn: 'Verbs ending in -ch take -es.' },
  { id: 'btq2-3', lessonId: 'bt-q2', type: 'mcq', prompt: 'In the PRE frame, what does "R" stand for?', options: ['Repeat', 'Reason', 'Result'], answer: 'Reason', explanationBn: 'Point, Reason, Example।', explanationEn: 'Point + Reason + Example.' },
  { id: 'btq2-4', lessonId: 'bt-q2', type: 'mcq', prompt: 'What is the job of "Example" in a strong answer?', options: ['Add filler lines', 'Give real proof or a short story', 'Waste time'], answer: 'Give real proof or a short story', explanationBn: 'Example কথাকে বিশ্বাসযোগ্য করে।', explanationEn: 'Examples make your answer believable.' },
  { id: 'btq2-5', lessonId: 'bt-q2', type: 'mcq', prompt: 'How is the IELTS overall band calculated?', options: ['Sum of 4 skills', 'Average of 4 skills rounded to .0 or .5', 'Writing only'], answer: 'Average of 4 skills rounded to .0 or .5', explanationBn: '৪ স্কিলের গড় করে নিকটতম .0 বা .5-এ রাউন্ড করা হয়।', explanationEn: 'Average of 4 modules rounded to nearest 0.5.' },
  { id: 'btq2-6', lessonId: 'bt-q2', type: 'mcq', prompt: 'L 6.5, R 6.0, W 6.0, S 5.5 gives what overall band?', options: ['6.0', '6.5', '5.5'], answer: '6.0', explanationBn: 'যোগফল 24 ÷ 4 = 6.0।', explanationEn: '24 divided by 4 = 6.0.' },
  { id: 'btq2-7', lessonId: 'bt-q2', type: 'mcq', prompt: 'When a customer says "I do not need SEO", what is often true?', options: ['They want calls/clients, not SEO jargon', 'They are lying', 'Marketing never works'], answer: 'They want calls/clients, not SEO jargon', explanationBn: 'তারা সার্ভিসের নাম নয়, ফলাফল (কল ও ক্লায়েন্ট) চায়।', explanationEn: 'Clients buy calls and results, not technical jargon.' },
  { id: 'btq2-8', lessonId: 'bt-q2', type: 'mcq', prompt: 'What is Layer 3 of the 3-layer customer problem?', options: ['Surface', 'Logo', 'Money (lost revenue)'], answer: 'Money (lost revenue)', explanationBn: 'Layer 3 হলো টাকার ক্ষতি (competitors taking jobs)।', explanationEn: 'Money layer quantifies lost jobs/revenue.' },
  { id: 'btq2-9', lessonId: 'bt-q2', type: 'mcq', prompt: 'What is the 4th part of a clear instruction (What-Who-When-Show)?', options: ['Show (how they prove completion)', 'Anger', 'Wait'], answer: 'Show (how they prove completion)', explanationBn: 'What, Who, When, Show।', explanationEn: 'Show defines the proof of completion.' },
  { id: 'btq2-10', lessonId: 'bt-q2', type: 'mcq', prompt: 'What is the best check right after giving an instruction?', options: ['"Understood?"', '"Tell me in one line what you will do"', 'Say nothing'], answer: '"Tell me in one line what you will do"', explanationBn: 'নিজের কথায় বললেই বোঝা যায় কোথাও গ্যাপ আছে কিনা।', explanationEn: 'Having them restate it reveals any gap.' },
];

export const BASIC_TRAINING_QUIZ_A: QuizQuestion[] = [
  { id: 'btqa-1', lessonId: 'bt-qa', type: 'mcq', prompt: 'He ___ to the office every day.', options: ['go', 'goes', 'going'], answer: 'goes', explanationBn: 'He/she/it-এর পরে -es লাগে (goes)।', explanationEn: 'Third-person singular "goes".' },
  { id: 'btqa-2', lessonId: 'bt-qa', type: 'mcq', prompt: 'Which question is correct?', options: ['Did you went?', 'Did you go?', 'Do you went?'], answer: 'Did you go?', explanationBn: 'did থাকলে মূল verb base form (go) হয়।', explanationEn: 'Use base verb after "did".' },
  { id: 'btqa-3', lessonId: 'bt-qa', type: 'mcq', prompt: 'I have ___ finished the work.', options: ['already', 'yesterday', 'tomorrow'], answer: 'already', explanationBn: 'Present Perfect-এ already বসে, yesterday নয়।', explanationEn: 'Present Perfect pairs with "already".' },
  { id: 'btqa-4', lessonId: 'bt-qa', type: 'mcq', prompt: '___ sun rises in the east.', options: ['A', 'An', 'The'], answer: 'The', explanationBn: 'অনন্য (unique) জিনিসের আগে The বসে।', explanationEn: 'Unique nouns take "The".' },
  { id: 'btqa-5', lessonId: 'bt-qa', type: 'mcq', prompt: 'If it rains, we ___ home.', options: ['stay', 'will stay', 'stayed'], answer: 'will stay', explanationBn: 'First conditional-এ ফলাফলে will + V1 বসে।', explanationEn: 'First conditional result uses "will".' },
  { id: 'btqa-6', lessonId: 'bt-qa', type: 'mcq', prompt: 'She does not ___ English.', options: ['speaks', 'speak', 'spoke'], answer: 'speak', explanationBn: 'does not-এর পরে base verb বসে।', explanationEn: 'Base verb after "does not".' },
  { id: 'btqa-7', lessonId: 'bt-qa', type: 'mcq', prompt: 'I am ___ a post right now.', options: ['write', 'writing', 'wrote'], answer: 'writing', explanationBn: 'am + verb-ing (Present Continuous)।', explanationEn: 'Present Continuous: am + writing.' },
  { id: 'btqa-8', lessonId: 'bt-qa', type: 'mcq', prompt: 'One of my ___ is a teacher.', options: ['friend', 'friends', 'friend’s'], answer: 'friends', explanationBn: 'one of-এর পরে plural noun (friends) বসে।', explanationEn: 'One of + plural noun.' },
  { id: 'btqa-9', lessonId: 'bt-qa', type: 'mcq', prompt: '___ you ever visited Sylhet?', options: ['Has', 'Have', 'Do'], answer: 'Have', explanationBn: 'you-এর সাথে Have বসে।', explanationEn: '"You" takes "Have".' },
  { id: 'btqa-10', lessonId: 'bt-qa', type: 'mcq', prompt: 'He suggested ___ the plan again.', options: ['checking', 'check me', 'about check'], answer: 'checking', explanationBn: 'suggest-এর পর V-ing (checking) অথবা that-clause বসে।', explanationEn: '"Suggest" is followed by a gerund (-ing).' },
];

export const BASIC_TRAINING_QUIZ_B: QuizQuestion[] = [
  { id: 'btqb-1', lessonId: 'bt-qb', type: 'mcq', prompt: 'Which is the most professional way to ask for repetition?', options: ['Yes yes', 'Could you say that again, please?', 'Stay silent'], answer: 'Could you say that again, please?', explanationBn: 'ভদ্রভাবে clarify করাই পেশাদারিত্ব।', explanationEn: 'Polite clarification prevents errors.' },
  { id: 'btqb-2', lessonId: 'bt-qb', type: 'mcq', prompt: 'In the PRE frame, "P" stands for:', options: ['Please', 'Point', 'Practice'], answer: 'Point', explanationBn: 'Point, Reason, Example।', explanationEn: 'Point -> Reason -> Example.' },
  { id: 'btqb-3', lessonId: 'bt-qb', type: 'mcq', prompt: 'What comes first in a client call after greeting?', options: ['Quoting price', 'Diagnosing their problem', 'Giving a discount'], answer: 'Diagnosing their problem', explanationBn: 'আগে সমস্যা বুঝুন, তারপর অফার দিন।', explanationEn: 'Diagnose before pitching price.' },
  { id: 'btqb-4', lessonId: 'bt-qb', type: 'mcq', prompt: 'How many times does the IELTS Listening audio play?', options: ['Twice', 'As many times as needed', 'Once only'], answer: 'Once only', explanationBn: 'একবারই বাজে, তাই prediction জরুরি।', explanationEn: 'Audio plays once only.' },
  { id: 'btqb-5', lessonId: 'bt-qb', type: 'mcq', prompt: 'What happens if Writing Task 1 has no Overview?', options: ['Nothing', 'Hard to score above Band 5', 'Saves time'], answer: 'Hard to score above Band 5', explanationBn: 'Overview ছাড়া Band 5-এ আটকে যেতে হয়।', explanationEn: 'Overview is mandatory for Band 6+.' },
  { id: 'btqb-6', lessonId: 'bt-qb', type: 'mcq', prompt: 'What should you write in Speaking Part 2 prep notes?', options: ['Full sentences', 'Keywords only', 'Bangla translation'], answer: 'Keywords only', explanationBn: 'শুধু keywords লিখলে বলতে সুবিধা হয়।', explanationEn: 'Write short keywords only.' },
  { id: 'btqb-7', lessonId: 'bt-qb', type: 'mcq', prompt: 'In Reading, "NOT GIVEN" means:', options: ['Passage says the opposite', 'Passage does not mention the information', 'Answer is on the last page'], answer: 'Passage does not mention the information', explanationBn: 'প্যাসেজে তথ্যটি নেই।', explanationEn: 'Information is absent from the text.' },
  { id: 'btqb-8', lessonId: 'bt-qb', type: 'mcq', prompt: 'What is the final part of a Speaking Part 3 answer frame?', options: ['Personal story', 'Other side ("However...")', 'Goodbye'], answer: 'Other side ("However...")', explanationBn: 'Opinion, Reason, Example, Other side।', explanationEn: 'Balance with the other side.' },
  { id: 'btqb-9', lessonId: 'bt-qb', type: 'mcq', prompt: 'Which phrase enters a meeting politely?', options: ['You are wrong', 'Can I add something?', 'Stay quiet'], answer: 'Can I add something?', explanationBn: 'ভদ্রভাবে কথায় যুক্ত হওয়ার লাইন।', explanationEn: 'Polite meeting entry phrase.' },
  { id: 'btqb-10', lessonId: 'bt-qb', type: 'mcq', prompt: 'What is the most important step after a mock test?', options: ['Look only at the score', 'Analyze your mistakes in an error log', 'Buy a new book'], answer: 'Analyze your mistakes in an error log', explanationBn: 'ভুল বিশ্লেষণ করলেই ব্যান্ড বাড়ে।', explanationEn: 'Error analysis drives band growth.' },
];

export const BASIC_TRAINING_QUIZ_C: QuizQuestion[] = [
  { id: 'btqc-1', lessonId: 'bt-qc', type: 'mcq', prompt: 'What is Layer 1 of the Marketing Brain?', options: ['Message (posts)', 'Customer', 'Data'], answer: 'Customer', explanationBn: 'সবসময় Customer থেকে শুরু করতে হয়।', explanationEn: 'Start with the Customer.' },
  { id: 'btqc-2', lessonId: 'bt-qc', type: 'mcq', prompt: 'When a client says "Price is too high", what is the first step?', options: ['Cut price immediately', 'Clarify value or offer a smaller starter step', 'Get angry'], answer: 'Clarify value or offer a smaller starter step', explanationBn: 'আগে ভ্যালু ও ভয় দূর করুন।', explanationEn: 'Address value and fear first.' },
  { id: 'btqc-3', lessonId: 'bt-qc', type: 'mcq', prompt: 'High views on Maps but few calls usually points to a leak in:', options: ['Seen', 'Trust / Call', 'Price'], answer: 'Trust / Call', explanationBn: 'রিভিউ, ফটো ও CTA চেক করতে হবে।', explanationEn: 'Check reviews, photos, and CTA.' },
  { id: 'btqc-4', lessonId: 'bt-qc', type: 'mcq', prompt: 'What can fake reviews on Google Business Profile cause?', options: ['Safe permanent growth', 'Profile suspension & lost trust', 'Nothing'], answer: 'Profile suspension & lost trust', explanationBn: 'প্রোফাইল সাসপেন্ড হতে পারে এবং বিশ্বাস নষ্ট হয়।', explanationEn: 'Risk of suspension and lost trust.' },
  { id: 'btqc-5', lessonId: 'bt-qc', type: 'mcq', prompt: 'Which marketing metric pays the bills?', options: ['Likes only', 'Calls & booked clients', 'Follower count'], answer: 'Calls & booked clients', explanationBn: 'টাকা আসে কল ও ক্লায়েন্ট থেকে।', explanationEn: 'Measure calls and clients.' },
  { id: 'btqc-6', lessonId: 'bt-qc', type: 'mcq', prompt: 'Which is NOT part of What-Who-When-Show?', options: ['What', 'Why/When', 'Showing anger'], answer: 'Showing anger', explanationBn: 'What, Who, When, Show।', explanationEn: 'Anger is never part of clear instructions.' },
  { id: 'btqc-7', lessonId: 'bt-qc', type: 'mcq', prompt: 'When a teammate misses a deadline, what is Step 1?', options: ['Scold publicly', 'Listen & ask what happened', 'Do it yourself silently'], answer: 'Listen & ask what happened', explanationBn: 'আগে শুনুন, কারণ জানুন, তারপর নতুন প্ল্যান দিন।', explanationEn: 'Listen first to diagnose the cause.' },
  { id: 'btqc-8', lessonId: 'bt-qc', type: 'mcq', prompt: 'Where should corrective feedback be given?', options: ['In front of everyone', 'In private', 'In a public group chat'], answer: 'In private', explanationBn: 'প্রশংসা সবার সামনে, সংশোধন ব্যক্তিগতভাবে।', explanationEn: 'Praise publicly, correct privately.' },
  { id: 'btqc-9', lessonId: 'bt-qc', type: 'mcq', prompt: 'What 3 things must every meeting end with?', options: ['Tea and chat', 'Decision, Owner, Deadline', 'Group photo'], answer: 'Decision, Owner, Deadline', explanationBn: 'সিদ্ধান্ত, দায়িত্বপ্রাপ্ত ব্যক্তি এবং সময়সীমা।', explanationEn: 'Decision, Owner, Deadline.' },
  { id: 'btqc-10', lessonId: 'bt-qc', type: 'mcq', prompt: 'What is a leader’s first morning task?', options: ['Order everyone around', 'Write your own Top 3 priorities', 'Scroll phone'], answer: 'Write your own Top 3 priorities', explanationBn: 'Self-leadership দিয়ে দিন শুরু হয়।', explanationEn: 'Self-leadership comes first.' },
];

export const THIRTY_DAY_MASTER_PLAN = [
  { week: 'Week 1 — BASE', focus: 'Grammar Steps 1–3 + Communication Steps 1–3', output: 'Build accurate SVO sentences & memorize daily lines' },
  { week: 'Week 2 — TENSE + TALK', focus: 'Grammar Steps 4–7 + Communication Steps 4–7', output: 'Speak in Past/Future & run mock client calls' },
  { week: 'Week 3 — TEST + MARKET', focus: 'IELTS Steps 1–6 + Marketing Steps 1–5', output: 'Master IELTS format & craft your 1-line offer' },
  { week: 'Week 4 — GROW', focus: 'IELTS Steps 7–10 + Marketing 6–11 + Leadership', output: 'Timed mocks, sales calls & team leadership system' },
];
