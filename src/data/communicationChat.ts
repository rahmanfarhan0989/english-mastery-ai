export type ScenarioId =
  | 'client-call-seo'
  | 'daily-life'
  | 'meeting'
  | 'interview'
  | 'small-talk'
  | 'problem-clarification';

export interface ChatQuestion {
  id: string;
  question: string;
  easyQuestion: string;
  hardQuestion: string;
  hintBn: string;
  starterPhrase: string;
  sampleNaturalAnswer: string;
  targetKeywords: string[];
}

export interface ChatScenario {
  id: ScenarioId;
  titleEn: string;
  titleBn: string;
  roleEn: string;
  roleBn: string;
  descriptionBn: string;
  badge: string;
  questions: ChatQuestion[];
}

export interface PhraseBankCategory {
  id: string;
  titleEn: string;
  titleBn: string;
  phrases: Array<{
    en: string;
    bn: string;
    whenToUse: string;
  }>;
}

export interface GoldenFormula {
  id: string;
  name: string;
  pattern: string;
  example: string;
  meaningBn: string;
}

export interface ChatEvaluation {
  corrected: string;
  betterWay: string;
  whyEn: string;
  whyBn: string;
  scores: {
    grammar: number;
    fluency: number;
    vocabulary: number;
  };
  detectedMistakes: string[];
  nextStepTipBn: string;
}

export const CHAT_SCENARIOS: ChatScenario[] = [
  {
    id: 'client-call-seo',
    titleEn: 'Client Call (SEO / Freelancing)',
    titleBn: 'ক্লায়েন্ট কল (SEO ও ফ্রিল্যান্সিং)',
    roleEn: 'Small Business Owner',
    roleBn: 'বিদেশি বিজনেস ওনার',
    descriptionBn: 'ক্লায়েন্টের সাথে ওয়েবসাইট ট্রাফিক, অডিট, প্রাইসিং ও টাইমলাইন নিয়ে কথা বলার প্র্যাকটিস।',
    badge: 'Freelancing',
    questions: [
      {
        id: 'seo-1',
        question: 'Hi! Thanks for hopping on the call. Can you briefly tell me what you noticed on our website?',
        easyQuestion: 'Hi! What did you see on our website?',
        hardQuestion: 'Thanks for joining. Walk me through the top three technical or content bottlenecks you spotted on our site.',
        hintBn: 'আপনি ওয়েবসাইটে ২-৩টা সমস্যা দেখেছেন (যেমন: পেজ স্পিড কম, মেটা টাইটেল মিসিং, বা লোকাল কীওয়ার্ড নেই) — সহজভাবে বলুন।',
        starterPhrase: 'Thanks for having me. When I checked your website, I noticed two main things...',
        sampleNaturalAnswer: 'Thanks for having me. I reviewed your website and noticed that your main service pages are missing local keywords and load a bit slowly on mobile.',
        targetKeywords: ['website', 'noticed', 'keywords', 'speed', 'pages', 'seo'],
      },
      {
        id: 'seo-2',
        question: 'We tried SEO with an agency last year and did not see many leads. Why would this time be different?',
        easyQuestion: 'Why should we try SEO again?',
        hardQuestion: 'After a disappointing ROI with our previous agency, how do you ensure your strategy generates qualified leads rather than vanity traffic?',
        hintBn: 'আগের বার হয়তো শুধু ট্রাফিক বা র‍্যাঙ্কিং দেখা হয়েছিল, আপনি হাই-ইনটেন্ট বায়ার কীওয়ার্ড ও কনভার্শনে ফোকাস করবেন।',
        starterPhrase: 'I completely understand your concern. Unlike generic SEO, my focus is on...',
        sampleNaturalAnswer: 'I understand your concern. Instead of chasing random traffic, I focus on high-intent local keywords and conversion-ready service pages that actually bring phone calls.',
        targetKeywords: ['understand', 'leads', 'focus', 'keywords', 'conversion', 'calls'],
      },
      {
        id: 'seo-3',
        question: 'How long does it usually take before we start seeing real movement in Google rankings?',
        easyQuestion: 'How many months will SEO take?',
        hardQuestion: 'Given our competitive niche, what realistic timeline and milestone KPIs should we expect over the first two quarters?',
        hintBn: 'সৎভাবে বলুন: সাধারণত ৩ থেকে ৬ মাস সময় লাগে, তবে প্রথম মাসে টেকনিক্যাল ফিক্স ও Quick wins দেখা যায়।',
        starterPhrase: 'Usually, you start seeing early improvements in 4 to 8 weeks, while stronger results take...',
        sampleNaturalAnswer: 'Usually, technical fixes and Google Business Profile updates show early traction within 4 to 6 weeks, while competitive keyword rankings typically take 3 to 6 months.',
        targetKeywords: ['weeks', 'months', 'usually', 'results', 'rankings', 'fixes'],
      },
      {
        id: 'seo-4',
        question: 'Can you explain your monthly pricing and what deliverables are included?',
        easyQuestion: 'How much do you charge per month and what do you do?',
        hardQuestion: 'Break down your retainer structure and how deliverables map to measurable monthly outcomes.',
        hintBn: 'মাসিক ফি এবং প্রতি মাসে কী কী দেবেন (যেমন: অন-পেজ অপ্টিমাইজেশন, কনটেন্ট, ব্যাকলিংক ও রিপোর্ট) পরিষ্কার করে বলুন।',
        starterPhrase: 'My monthly retainer is $500, and it includes full on-page optimization, ...',
        sampleNaturalAnswer: 'My monthly package starts at $500 and includes technical fixes, four optimized pages or articles, Google Business Profile management, and a clear monthly progress report.',
        targetKeywords: ['monthly', 'includes', 'report', 'pages', 'optimization', 'package'],
      },
      {
        id: 'seo-5',
        question: 'Our budget is a bit tight right now. Is there a smaller starter option we could test first?',
        easyQuestion: 'Can we start with a smaller budget?',
        hardQuestion: 'We have cash-flow constraints this quarter. Could you structure a phased pilot before we commit to a full retainer?',
        hintBn: 'হ্যাঁ বলুন! আগে একটি এককালীন অডিট বা ১ মাসের স্টার্টার প্যাকেজ অফার করুন যাতে ক্লায়েন্ট আস্থা পায়।',
        starterPhrase: 'Definitely. We can start with a smaller 30-day starter sprint focused on...',
        sampleNaturalAnswer: 'Definitely. We can start with a one-time full audit and priority fixes for your top three pages so you can see the quality of my work first.',
        targetKeywords: ['start', 'audit', 'first', 'smaller', 'priority', 'quality'],
      },
      {
        id: 'seo-6',
        question: 'What access or information would you need from our team if we decide to move forward?',
        easyQuestion: 'What do you need from us to start?',
        hardQuestion: 'Walk me through your onboarding checklist and the exact permissions required from our engineering and marketing teams.',
        hintBn: 'Google Analytics, Search Console, এবং ওয়েবসাইট অ্যাডমিন অ্যাক্সেসের কথা বলুন।',
        starterPhrase: 'To get started, I will only need access to your Google Search Console, ...',
        sampleNaturalAnswer: 'To get started smoothly, I will just need editor access to your website, Google Search Console, Google Analytics, and your Google Business Profile.',
        targetKeywords: ['access', 'search console', 'analytics', 'website', 'need'],
      },
      {
        id: 'seo-7',
        question: 'How often will you update us, and what does a monthly report look like?',
        easyQuestion: 'How will you send us updates?',
        hardQuestion: 'What is your reporting cadence, and how do you present ROI to non-technical stakeholders?',
        hintBn: 'প্রতি সপ্তাহে শর্ট আপডেট আর মাস শেষে সহজ ১ পাতার রিপোর্ট + ১৫ মিনিট কলের কথা বলুন।',
        starterPhrase: 'I send a quick update every Friday and a full, easy-to-read report at the end of...',
        sampleNaturalAnswer: 'I send a quick summary every Friday so you are never in the dark, plus a simple monthly report showing traffic, rankings, and actual leads generated.',
        targetKeywords: ['update', 'report', 'monthly', 'every', 'leads', 'traffic'],
      },
      {
        id: 'seo-8',
        question: 'That sounds clear. What is the best next step if we want to get started this week?',
        easyQuestion: 'What should we do next to start?',
        hardQuestion: 'Assuming internal sign-off today, what does the kickoff sequence look like for this week?',
        hintBn: 'পরের ধাপ খুব সহজ রাখুন: আজ ইনভয়েস/অ্যাগ্রিমেন্ট পাঠানো, তারপর কিকঅফ কল।',
        starterPhrase: 'Great! I will send over a short proposal and onboarding checklist today, and once...',
        sampleNaturalAnswer: 'Awesome! I will email you a short one-page agreement and the access checklist today. Once that is signed, we can kick off your site audit tomorrow.',
        targetKeywords: ['send', 'agreement', 'today', 'kick off', 'audit', 'checklist'],
      },
    ],
  },
  {
    id: 'daily-life',
    titleEn: 'Daily Life & Routine',
    titleBn: 'দৈনন্দিন জীবন ও রুটিন',
    roleEn: 'Friendly Neighbor / Language Partner',
    roleBn: 'ইংরেজি কথোপকথন পার্টনার',
    descriptionBn: 'সকাল থেকে রাত পর্যন্ত নিজের রুটিন, খাবার, শখ এবং উইকেন্ড প্ল্যান নিয়ে সাবলীলভাবে কথা বলা।',
    badge: 'Everyday',
    questions: [
      {
        id: 'daily-1',
        question: 'Hey! What does a typical morning look like for you on weekdays?',
        easyQuestion: 'What do you do in the morning?',
        hardQuestion: 'How do you structure your morning routine to stay productive before work or study starts?',
        hintBn: 'কয়টায় ঘুম থেকে ওঠেন, নাস্তা কী করেন, আর কাজের আগে কী করেন তা ২-৩ লাইনে বলুন।',
        starterPhrase: 'On weekdays, I usually wake up around 7 a.m., and the first thing I do is...',
        sampleNaturalAnswer: 'On weekdays, I usually wake up around 7 a.m., freshen up, have a quick breakfast with tea, and review my top tasks for the day.',
        targetKeywords: ['wake up', 'breakfast', 'usually', 'morning', 'tea', 'tasks'],
      },
      {
        id: 'daily-2',
        question: 'Do you prefer cooking at home or ordering food when you are busy?',
        easyQuestion: 'Do you cook or order food?',
        hardQuestion: 'When your schedule gets hectic, how do you balance healthy home-cooked meals with convenience?',
        hintBn: 'দুইটার মধ্যে কোনটা পছন্দ করেন এবং কেন তা বলুন।',
        starterPhrase: 'I mostly prefer home-cooked food because it is healthier, though on busy days I...',
        sampleNaturalAnswer: 'I mostly prefer home-cooked meals because they feel healthier and lighter, though when I have tight deadlines I occasionally order in.',
        targetKeywords: ['prefer', 'cook', 'home', 'busy', 'order', 'healthy'],
      },
      {
        id: 'daily-3',
        question: 'How do you usually commute or get around your city?',
        easyQuestion: 'How do you travel in your city?',
        hardQuestion: 'What is your daily commute like, and how do you handle traffic delays?',
        hintBn: 'বাস, রিকশা, মেট্রো বা হেঁটে যাওয়ার কথা এবং ট্র্যাফিক নিয়ে অনুভূতি বলুন।',
        starterPhrase: 'I mostly travel by bus or metro, which takes about...',
        sampleNaturalAnswer: 'I mostly use the metro or a rickshaw for short distances. Traffic can be intense in the evening, so I like listening to podcasts on the way.',
        targetKeywords: ['travel', 'bus', 'metro', 'traffic', 'takes', 'minutes'],
      },
      {
        id: 'daily-4',
        question: 'What do you like doing in the evening to relax after a long day?',
        easyQuestion: 'What do you do to relax at night?',
        hardQuestion: 'How do you intentionally unwind and disconnect from screens after an exhausting workday?',
        hintBn: 'চা খাওয়া, হাঁটা, পরিবারের সাথে গল্প করা বা বই পড়ার কথা বলুন।',
        starterPhrase: 'After work, I like to take a short walk and then spend some time...',
        sampleNaturalAnswer: 'After a long day, I enjoy taking a short evening walk, having tea with my family, and watching something light before bed.',
        targetKeywords: ['relax', 'walk', 'family', 'evening', 'tea', 'watch'],
      },
      {
        id: 'daily-5',
        question: 'Tell me about a hobby or skill you have been trying to improve lately.',
        easyQuestion: 'What hobby do you enjoy right now?',
        hardQuestion: 'What personal skill have you been deliberately practicing lately, and what progress have you noticed?',
        hintBn: 'ইংরেজি বলা প্র্যাকটিস, কোডিং, ফটোগ্রাফি বা রান্না — যেকোনো একটি নিয়ে বলুন।',
        starterPhrase: 'Lately, I have been spending 20 minutes every day practicing...',
        sampleNaturalAnswer: 'Lately, I have been practicing spoken English for 20 minutes every day because I want to feel much more confident in client meetings.',
        targetKeywords: ['lately', 'practicing', 'every day', 'improve', 'confident'],
      },
      {
        id: 'daily-6',
        question: 'Could you tell me about a recent day when everything did not go as planned?',
        easyQuestion: 'Did you have a busy or messy day recently?',
        hardQuestion: 'Describe a recent unexpected disruption to your routine and how you adapted.',
        hintBn: 'Past tense ব্যবহার করুন (যেমন: missed, rained, got stuck) — ছোট একটা ঘটনা বলুন।',
        starterPhrase: 'Last week, my morning started late because...',
        sampleNaturalAnswer: 'Last Tuesday, heavy rain delayed my commute by an hour, so I rescheduled my morning call and worked from a quiet cafe instead.',
        targetKeywords: ['last', 'because', 'delayed', 'so', 'rescheduled', 'worked'],
      },
      {
        id: 'daily-7',
        question: 'How do your weekends usually differ from your weekdays?',
        easyQuestion: 'What do you do on weekends?',
        hardQuestion: 'How do you structure your weekends so you both rest and prepare for the upcoming week?',
        hintBn: 'শুক্রবার বা শনিবারে দেরিতে ওঠা, পরিবার/বন্ধুদের সাথে সময় কাটানো নিয়ে বলুন।',
        starterPhrase: 'Unlike weekdays, my weekends are much slower. I usually...',
        sampleNaturalAnswer: 'Unlike weekdays, my weekends are much more relaxed. I sleep in a bit, catch up with friends over lunch, and plan my next week on Saturday night.',
        targetKeywords: ['weekends', 'relaxed', 'friends', 'sleep', 'plan'],
      },
      {
        id: 'daily-8',
        question: 'If you had an extra free hour every day, how would you spend it?',
        easyQuestion: 'What would you do with one extra free hour?',
        hardQuestion: 'If you gained an extra unscheduled hour daily, how would you invest it for long-term impact?',
        hintBn: '"I would..." ব্যবহার করে বলুন আপনি বই পড়তেন, ব্যায়াম করতেন নাকি নতুন স্কিল শিখতেন।',
        starterPhrase: 'If I had an extra free hour every day, I would probably...',
        sampleNaturalAnswer: 'If I had an extra hour every day, I would spend half of it exercising and the other half reading non-fiction books.',
        targetKeywords: ['would', 'extra', 'hour', 'spend', 'reading', 'exercising'],
      },
    ],
  },
  {
    id: 'meeting',
    titleEn: 'Team & Client Meetings',
    titleBn: 'টিম ও প্রজেক্ট মিটিং',
    roleEn: 'Project Manager',
    roleBn: 'প্রজেক্ট ম্যানেজার',
    descriptionBn: 'মিটিংয়ে স্ট্যাটাস আপডেট দেওয়া, মতামত জানানো, ভদ্রভাবে দ্বিমত করা এবং সময় চাওয়া।',
    badge: 'Workplace',
    questions: [
      {
        id: 'meet-1',
        question: 'Good morning everyone! Can you give us a quick status update on your tasks this week?',
        easyQuestion: 'What did you finish this week?',
        hardQuestion: 'Summarize your sprint progress, highlighting completed deliverables and anything still in review.',
        hintBn: 'কী শেষ করেছেন আর এখন কোন কাজ চলছে তা ছোট ২ বাক্যে বলুন।',
        starterPhrase: 'Sure! So far this week I have completed..., and right now I am working on...',
        sampleNaturalAnswer: 'Sure! So far this week I have completed the landing page audit, and right now I am finalizing the keyword roadmap for Friday.',
        targetKeywords: ['completed', 'working on', 'this week', 'progress', 'finalizing'],
      },
      {
        id: 'meet-2',
        question: 'Are there any blockers slowing you down that the team should know about?',
        easyQuestion: 'Is anything blocking your work?',
        hardQuestion: 'Identify any cross-team dependencies or technical blockers putting our deadline at risk.',
        hintBn: 'যদি কোনো ক্লায়েন্ট ফিডব্যাক বা অ্যাক্সেসের অপেক্ষায় থাকেন, ভদ্রভাবে বলুন।',
        starterPhrase: 'Yes, one small blocker is that I am still waiting for...',
        sampleNaturalAnswer: 'Nothing major, except I am still waiting on the client to approve the draft copy so I can push the page live.',
        targetKeywords: ['waiting', 'blocker', 'approve', 'need', 'team'],
      },
      {
        id: 'meet-3',
        question: 'Do you agree with the timeline we proposed, or do you think we need extra buffer?',
        easyQuestion: 'Is this deadline okay for you?',
        hardQuestion: 'Assess whether our current delivery timeline is realistic without compromising quality.',
        hintBn: 'সরাসরি "No" না বলে বলুন: "I see your point, however adding two extra days would help quality."',
        starterPhrase: 'The timeline looks mostly good, though adding two extra days would let us...',
        sampleNaturalAnswer: 'The timeline is workable for the draft, though I recommend adding two buffer days for QA testing before launch.',
        targetKeywords: ['timeline', 'recommend', 'days', 'buffer', 'quality', 'testing'],
      },
      {
        id: 'meet-4',
        question: 'Sorry, could you clarify what you meant by optimizing the onboarding flow?',
        easyQuestion: 'Can you explain that point again?',
        hardQuestion: 'Unpack what specific UX friction points you want to remove in the onboarding flow.',
        hintBn: 'উদাহরণ দিয়ে সহজ করে বুঝিয়ে দিন — "What I mean is..." ব্যবহার করুন।',
        starterPhrase: 'Of course. What I mean is that new users currently have too many steps before...',
        sampleNaturalAnswer: 'Of course. What I mean is that new users currently fill out five screens before seeing value, so reducing it to two steps will boost sign-ups.',
        targetKeywords: ['mean', 'steps', 'users', 'example', 'simply'],
      },
      {
        id: 'meet-5',
        question: 'Between Option A (faster launch) and Option B (full features), which would you pick and why?',
        easyQuestion: 'Which option do you prefer, A or B?',
        hardQuestion: 'Weigh the trade-offs between speed-to-market and feature completeness for this release.',
        hintBn: 'আপনার পছন্দ বলুন এবং ১টা যুক্তি দিন (যেমন: আগে লঞ্চ করে ফিডব্যাক নেওয়া ভালো)।',
        starterPhrase: 'I would lean toward Option A because launching early lets us...',
        sampleNaturalAnswer: 'I would lean toward Option A because launching sooner lets us gather real user feedback instead of guessing for another month.',
        targetKeywords: ['option', 'because', 'feedback', 'faster', 'launch'],
      },
      {
        id: 'meet-6',
        question: 'Could you take the lead on preparing the client deck before Thursday?',
        easyQuestion: 'Can you make the presentation before Thursday?',
        hardQuestion: 'Can you own the client presentation deck by Thursday noon, including metrics from marketing?',
        hintBn: 'হ্যাঁ বলুন অথবা অন্য কাজের চাপ থাকলে প্রায়োরিটি জেনে নিন।',
        starterPhrase: 'Yes, I can definitely handle the deck by Thursday, as long as...',
        sampleNaturalAnswer: 'Yes, I can take care of the client deck by Thursday morning if the marketing numbers are shared by Wednesday afternoon.',
        targetKeywords: ['yes', 'thursday', 'handle', 'deck', 'if'],
      },
      {
        id: 'meet-7',
        question: 'Before we wrap up, did we miss anything important?',
        easyQuestion: 'Do you want to add anything else?',
        hardQuestion: 'Any final risks, action items, or owners we need to confirm before adjourning?',
        hintBn: 'একটা অ্যাকশন আইটেম রিক্যাপ করুন অথবা বলুন সব ক্লিয়ার।',
        starterPhrase: 'Just one quick thing: let us confirm who is sending the summary email to...',
        sampleNaturalAnswer: 'Everything looks clear. Just to confirm, I will send the recap email by 4 p.m. and tag everyone on the action items.',
        targetKeywords: ['confirm', 'summary', 'email', 'clear', 'action'],
      },
      {
        id: 'meet-8',
        question: 'Thanks everyone! When works best for our next check-in?',
        easyQuestion: 'When should we meet next?',
        hardQuestion: 'Propose an optimal cadence and slot for our next checkpoint.',
        hintBn: 'নির্দিষ্ট দিন ও সময় সাজেস্ট করুন: "How about Tuesday at 10 a.m.?"',
        starterPhrase: 'How about next Tuesday at 10 a.m. so we have time to review...',
        sampleNaturalAnswer: 'How about next Tuesday at 10 a.m.? That gives us two full days to test the changes first.',
        targetKeywords: ['tuesday', 'next', 'time', 'how about', 'works'],
      },
    ],
  },
  {
    id: 'interview',
    titleEn: 'Job Interview Practice',
    titleBn: 'চাকরির ইন্টারভিউ প্র্যাকটিস',
    roleEn: 'Hiring Manager',
    roleBn: 'হায়ারিং ম্যানেজার',
    descriptionBn: 'নিজের পরিচয়, শক্তি-দুর্বলতা, STAR মেথডে সাফল্যের গল্প এবং বেতন নিয়ে প্রশ্নোত্তর।',
    badge: 'Career',
    questions: [
      {
        id: 'int-1',
        question: 'Welcome! To start off, tell me a little about yourself and your background.',
        easyQuestion: 'Tell me about yourself.',
        hardQuestion: 'Give me a concise 60-second pitch connecting your experience to why you are right for this role.',
        hintBn: 'Present → Past → Future সূত্র ব্যবহার করুন: এখন কী করছেন, আগে কী করেছেন, আর কেন এখানে আবেদন করেছেন।',
        starterPhrase: 'Thank you for having me. Currently I work as..., where I have spent the last...',
        sampleNaturalAnswer: 'Thank you for having me. Currently I focus on digital marketing and SEO, where I have helped local businesses grow organic leads over the past two years.',
        targetKeywords: ['currently', 'experience', 'helped', 'years', 'role'],
      },
      {
        id: 'int-2',
        question: 'What attracted you to this role and our company specifically?',
        easyQuestion: 'Why do you want to work here?',
        hardQuestion: 'What makes our product or team stand out compared to other opportunities you are exploring?',
        hintBn: 'কোম্পানির কাজের ধরন বা শেখার সুযোগের সাথে নিজের স্কিলের মিল দেখান।',
        starterPhrase: 'I have been following your company’s work on..., and I really admire how...',
        sampleNaturalAnswer: 'I really admire how customer-focused your product is, and this role matches my strength in solving real user problems with clear communication.',
        targetKeywords: ['company', 'role', 'admire', 'matches', 'skills'],
      },
      {
        id: 'int-3',
        question: 'What would you say is your biggest professional strength?',
        easyQuestion: 'What is your biggest strength?',
        hardQuestion: 'Describe your core superpower and back it up with a concrete work example.',
        hintBn: 'শুধু "hardworking" না বলে নির্দিষ্ট স্কিল বলুন এবং ১টা ছোট প্রমাণ দিন।',
        starterPhrase: 'My biggest strength is breaking complex problems into simple steps. For example...',
        sampleNaturalAnswer: 'My biggest strength is staying calm under deadlines and breaking large tasks into clear daily milestones so projects always ship on time.',
        targetKeywords: ['strength', 'example', 'clear', 'deadlines', 'projects'],
      },
      {
        id: 'int-4',
        question: 'Every candidate has areas they are still improving. What is one weakness you are working on?',
        easyQuestion: 'What is one weakness you are improving?',
        hardQuestion: 'Share a genuine developmental gap and the system you built to overcome it.',
        hintBn: 'সত্যিকারের একটা ছোট দুর্বলতা বলুন, তবে শেষে অবশ্যই বলুন কীভাবে সেটা ঠিক করছেন।',
        starterPhrase: 'Earlier, I used to spend too much time perfecting small details, so now I...',
        sampleNaturalAnswer: 'I used to hesitate before speaking up in large international meetings, so I now practice daily role-plays and prepare two key points before every call.',
        targetKeywords: ['used to', 'now', 'practice', 'improving', 'prepare'],
      },
      {
        id: 'int-5',
        question: 'Tell me about a time you solved a difficult problem or handled an unhappy client.',
        easyQuestion: 'Tell me about a problem you solved.',
        hardQuestion: 'Walk me through a high-stakes conflict or failure using Situation, Task, Action, and Result.',
        hintBn: 'STAR মেথড ব্যবহার করুন: পরিস্থিতি কী ছিল, আপনি কী করলেন, আর ফলাফল কী হলো।',
        starterPhrase: 'Sure. A few months ago, a client was upset about..., so I listened carefully and...',
        sampleNaturalAnswer: 'A few months ago, a client felt progress was slow. I listened to their concern, sent a clear breakdown of our quick wins, and adjusted our weekly reporting—keeping them for another six months.',
        targetKeywords: ['client', 'listened', 'action', 'result', 'solved'],
      },
      {
        id: 'int-6',
        question: 'How do you prioritize tasks when multiple urgent deadlines hit at the same time?',
        easyQuestion: 'How do you manage many urgent tasks?',
        hardQuestion: 'Explain your triage framework when competing stakeholders demand immediate delivery.',
        hintBn: 'ইমপ্যাক্ট ও ডেডলাইন দেখে প্রায়োরিটি সাজানো এবং আগেভাগে কমিউনিকেট করার কথা বলুন।',
        starterPhrase: 'When multiple deadlines clash, I first list them by impact and urgency, then...',
        sampleNaturalAnswer: 'I rank tasks by business impact and deadline, tackle the highest-impact deliverable first, and communicate early if any secondary item needs an extra day.',
        targetKeywords: ['priority', 'impact', 'deadline', 'first', 'communicate'],
      },
      {
        id: 'int-7',
        question: 'What are your salary expectations for this position?',
        easyQuestion: 'What salary are you expecting?',
        hardQuestion: 'Share your compensation expectations and how you evaluate the overall package.',
        hintBn: 'একটা রেঞ্জ বলুন এবং মার্কেট ও নিজের ভ্যালুর সাথে যুক্ত করুন।',
        starterPhrase: 'Based on my experience and the market rate for this role, I am looking for a range of...',
        sampleNaturalAnswer: 'Based on my experience and the scope of this role, I am targeting a range between $800 and $1,000 per month, though I am open to discussing the full package.',
        targetKeywords: ['range', 'experience', 'open', 'role', 'based'],
      },
      {
        id: 'int-8',
        question: 'We have a few minutes left — do you have any questions for me?',
        easyQuestion: 'Do you have any questions for us?',
        hardQuestion: 'Ask a thoughtful question that shows strategic curiosity about the team or success metrics.',
        hintBn: 'কখনোই "No questions" বলবেন না! জিজ্ঞাসা করুন: প্রথম ৯০ দিনে সফলতা কীভাবে মাপা হবে?',
        starterPhrase: 'Yes! What would success look like in the first 90 days for the person in this role?',
        sampleNaturalAnswer: 'Yes! In the first 90 days, what would make you look back and say this hire was a huge success?',
        targetKeywords: ['90 days', 'success', 'team', 'role', 'first'],
      },
    ],
  },
  {
    id: 'small-talk',
    titleEn: 'Small Talk & Networking',
    titleBn: 'স্মল টক ও নেটওয়ার্কিং',
    roleEn: 'Conference / Online Peer',
    roleBn: 'আন্তর্জাতিক কলিগ / নেটওয়ার্ক পার্টনার',
    descriptionBn: 'কলের শুরুতে আইস-ব্রেকিং, FORD মেথড (Family, Occupation, Recreation, Dreams) দিয়ে স্বাভাবিকভাবে কথা এগোনো।',
    badge: 'Social',
    questions: [
      {
        id: 'small-1',
        question: 'Hey, nice to meet you! How has your week been going so far?',
        easyQuestion: 'Hi! How is your week going?',
        hardQuestion: 'Great connecting with you! What has been the highlight of your week so far?',
        hintBn: 'খালি "Fine" না বলে ছোট ১টা ডিটেইল যোগ করুন + পাল্টা প্রশ্ন করুন (How about yours?)।',
        starterPhrase: 'It has been pretty good, thanks! I have been busy with..., how about yours?',
        sampleNaturalAnswer: 'It has been pretty productive, thanks! I wrapped up a big project yesterday, so today feels lighter. How is your week going?',
        targetKeywords: ['good', 'busy', 'thanks', 'how about', 'week'],
      },
      {
        id: 'small-2',
        question: 'Where are you joining the call from today, and what is the weather like there?',
        easyQuestion: 'Where are you from and how is the weather?',
        hardQuestion: 'Where are you based right now, and what do you enjoy most about living there?',
        hintBn: 'আপনার শহরের নাম ও আবহাওয়া নিয়ে ছোট একটা স্বাভাবিক উত্তর দিন।',
        starterPhrase: 'I am joining from Dhaka, Bangladesh. Today the weather is actually...',
        sampleNaturalAnswer: 'I am joining from Dhaka, Bangladesh. It is a bit warm today, though we had a nice breeze earlier in the morning.',
        targetKeywords: ['from', 'bangladesh', 'weather', 'warm', 'today'],
      },
      {
        id: 'small-3',
        question: 'So what kind of work keeps you busiest these days?',
        easyQuestion: 'What work do you do?',
        hardQuestion: 'What kind of projects are taking up most of your creative energy lately?',
        hintBn: 'আপনি কী কাজ করেন তা সহজ ভাষায় বলুন (জটিল জার্গন ছাড়াই)।',
        starterPhrase: 'Mostly I help businesses grow online through...',
        sampleNaturalAnswer: 'Mostly I help small businesses get more customers through search and better website messaging, which keeps every week interesting.',
        targetKeywords: ['help', 'work', 'businesses', 'projects', 'lately'],
      },
      {
        id: 'small-4',
        question: 'Outside of work, what do you usually enjoy doing for fun?',
        easyQuestion: 'What do you do for fun?',
        hardQuestion: 'When you step away from your desk, what activities recharge you the most?',
        hintBn: 'FORD এর R (Recreation): ক্রিকেট, সিনেমা, ভ্রমণ বা বই পড়া নিয়ে বলুন।',
        starterPhrase: 'Outside of work, I love watching cricket and trying out new...',
        sampleNaturalAnswer: 'Outside of work, I really enjoy watching cricket with friends, exploring new tea spots, and learning about technology.',
        targetKeywords: ['enjoy', 'love', 'friends', 'outside', 'fun'],
      },
      {
        id: 'small-5',
        question: 'Have you watched any good movies or read anything interesting recently?',
        easyQuestion: 'Seen any good movies lately?',
        hardQuestion: 'What book, podcast, or film stuck with you recently and why?',
        hintBn: '১টা মুভি, সিরিজ বা ভিডিওর নাম বলে কেন ভালো লেগেছে ১ লাইনে বলুন।',
        starterPhrase: 'Actually yes! I recently watched..., and I loved how...',
        sampleNaturalAnswer: 'Actually yes, I watched a great documentary on startups last weekend—it reminded me how small teams can build amazing things.',
        targetKeywords: ['watched', 'read', 'recently', 'interesting', 'liked'],
      },
      {
        id: 'small-6',
        question: 'Do you have any exciting plans coming up this month?',
        easyQuestion: 'Any fun plans this month?',
        hardQuestion: 'Anything you are genuinely looking forward to in the next few weeks?',
        hintBn: 'FORD এর D (Dreams/Plans): কোনো ভ্রমণ, পারিবারিক অনুষ্ঠান বা নতুন প্রজেক্টের কথা বলুন।',
        starterPhrase: 'I am hoping to visit my hometown next weekend to spend time with...',
        sampleNaturalAnswer: 'I am planning a short family trip next weekend, and I am also excited about launching a new learning project.',
        targetKeywords: ['planning', 'next', 'excited', 'family', 'trip'],
      },
      {
        id: 'small-7',
        question: 'By the way, how did you get started in your field in the first place?',
        easyQuestion: 'How did you start your career?',
        hardQuestion: 'What sparked your initial interest in your current career path?',
        hintBn: 'ছোট ২-৩ বাক্যে আপনার শুরুর গল্প বলুন।',
        starterPhrase: 'It actually started by accident when I helped a friend with...',
        sampleNaturalAnswer: 'It started out of curiosity when I helped a friend fix his small shop website, and seeing the results got me hooked.',
        targetKeywords: ['started', 'curiosity', 'helped', 'first', 'when'],
      },
      {
        id: 'small-8',
        question: 'It was really great chatting with you! How should we stay in touch?',
        easyQuestion: 'How can we keep in touch?',
        hardQuestion: 'Let us definitely stay connected—what is your preferred channel for keeping in touch?',
        hintBn: 'LinkedIn বা ইমেইলের কথা বলুন এবং কথা বলে ভালো লেগেছে তা জানান।',
        starterPhrase: 'Likewise! Let us connect on LinkedIn—I will send you an invite right after...',
        sampleNaturalAnswer: 'Likewise, it was great talking with you! Feel free to connect with me on LinkedIn or drop me an email anytime.',
        targetKeywords: ['connect', 'linkedin', 'email', 'great', 'chatting'],
      },
    ],
  },
  {
    id: 'problem-clarification',
    titleEn: 'Problem & Clarification',
    titleBn: 'কথা না বুঝলে ও সমস্যা সমাধান',
    roleEn: 'Fast-Speaking Client / Support Partner',
    roleBn: 'দ্রুত কথা বলা ক্লায়েন্ট',
    descriptionBn: 'কথা না বুঝলে ভদ্রভাবে থামানো, রিপিট করতে বলা, লিখিত কনফার্মেশন চাওয়া এবং ভুল বোঝাবুঝি ঠিক করা।',
    badge: 'Rescue',
    questions: [
      {
        id: 'prob-1',
        question: 'Wait—we need the Q3 analytics attribution migrated before the stakeholder sync tomorrow at 8!',
        easyQuestion: 'We need the report changed before tomorrow morning!',
        hardQuestion: 'Hold on, the cross-channel attribution schema needs migrating prior to our 8 a.m. executive readout.',
        hintBn: 'ভয় পাবেন না! "Sorry, could you slow down a little?" বা "Do you mean the analytics report?" বলুন।',
        starterPhrase: 'Just to make sure I caught that correctly—could you please repeat the main part a bit slower?',
        sampleNaturalAnswer: 'Sorry, could you slow down just a little? Do you mean we need the Q3 traffic report updated before tomorrow’s 8 a.m. meeting?',
        targetKeywords: ['sorry', 'slower', 'mean', 'repeat', 'confirm'],
      },
      {
        id: 'prob-2',
        question: 'Actually, I think you misunderstood what I asked for in the email yesterday.',
        easyQuestion: 'I think there is a small misunderstanding about my email.',
        hardQuestion: 'It appears our expectations diverged regarding the scope outlined in yesterday’s thread.',
        hintBn: 'তর্ক না করে শান্তভাবে নিজের বোঝাটা রিপিট করুন এবং সঠিকটা জেনে নিন।',
        starterPhrase: 'Thank you for letting me know. Let me double-check so we are on the same page...',
        sampleNaturalAnswer: 'Thank you for pointing that out. Let me make sure we are on the same page—did you want the changes on all pages or just the homepage?',
        targetKeywords: ['thank you', 'same page', 'make sure', 'did you', 'clarify'],
      },
      {
        id: 'prob-3',
        question: 'Your audio is breaking up a bit on my side—I missed the last sentence.',
        easyQuestion: 'Your voice cut out. Can you say that again?',
        hardQuestion: 'We have some packet loss on your audio feed and I missed your final recommendation.',
        hintBn: 'নেটওয়ার্ক সমস্যার জন্য দুঃখ প্রকাশ করে শেষ কথাটা স্পষ্টভাবে রিপিট করুন।',
        starterPhrase: 'Sorry about my connection! What I just said was...',
        sampleNaturalAnswer: 'Sorry about the connection! Let me repeat that clearly: I recommend starting with the homepage fix first and then updating the blog posts.',
        targetKeywords: ['sorry', 'connection', 'repeat', 'clearly', 'said'],
      },
      {
        id: 'prob-4',
        question: 'What does "canonical tag" mean? Please explain without tech jargon.',
        easyQuestion: 'Can you explain that technical word simply?',
        hardQuestion: 'Translate "canonical tag" into plain business language for our leadership team.',
        hintBn: '"In simple words..." ব্যবহার করে একদম সহজ উদাহরণ দিন।',
        starterPhrase: 'In simple words, it is like telling Google which version of a page is the...',
        sampleNaturalAnswer: 'In simple words, it is just a small label that tells Google which page is the original version so your site does not compete with itself.',
        targetKeywords: ['simple', 'words', 'tells', 'google', 'original'],
      },
      {
        id: 'prob-5',
        question: 'We found an error on the live page you updated an hour ago. Can you look into it?',
        easyQuestion: 'There is a mistake on the live page. Can you check?',
        hardQuestion: 'A regression appeared in production following your deployment—what is your immediate mitigation plan?',
        hintBn: 'দ্রুত স্বীকার করে বলুন যে আপনি এখনই দেখছেন এবং ১৫ মিনিটে আপডেট দিচ্ছেন।',
        starterPhrase: 'Thanks for catching that right away. I am checking it now and will update you in...',
        sampleNaturalAnswer: 'Thanks for catching that right away! I am looking into it right now and will message you back within 15 minutes once it is fixed.',
        targetKeywords: ['thanks', 'checking', 'right now', 'minutes', 'fixed'],
      },
      {
        id: 'prob-6',
        question: 'Wait, I thought the design changes were included in the original price?',
        easyQuestion: 'Isn’t the design work included in the price?',
        hardQuestion: 'Clarify why UI redesigns are billed separately from the agreed SEO scope.',
        hintBn: 'Sandwich মেথড ব্যবহার করুন: প্রথমে সম্মতি/প্রশংসা, তারপর পরিষ্কার সীমা, শেষে সমাধান।',
        starterPhrase: 'I totally see why you might think that. Our current package covers..., and for design we can...',
        sampleNaturalAnswer: 'I totally understand why you asked. Our current agreement covers SEO and copy updates, while full design changes are separate—though I can offer a discounted add-on if you need it.',
        targetKeywords: ['understand', 'covers', 'separate', 'agree', 'offer'],
      },
      {
        id: 'prob-7',
        question: 'I have to jump to another call in two minutes. Could you summarize everything in writing?',
        easyQuestion: 'Can you send all of this in an email?',
        hardQuestion: 'I have a hard stop—send a concise written summary with owners and deadlines.',
        hintBn: 'অবশ্যই বলুন এবং কখন মেইল পাঠাবেন তার নির্দিষ্ট সময় জানিয়ে দিন।',
        starterPhrase: 'Of course! I will send a short bullet-point summary to your email within...',
        sampleNaturalAnswer: 'Of course, go ahead! I will send a clear bullet-point recap with next steps to your email within 20 minutes.',
        targetKeywords: ['send', 'summary', 'email', 'minutes', 'bullet'],
      },
      {
        id: 'prob-8',
        question: 'Sorry, I still did not quite catch your main recommendation. One final sentence?',
        easyQuestion: 'In one sentence, what should we do?',
        hardQuestion: 'Distill your entire recommendation into one decisive takeaway.',
        hintBn: 'সবচেয়ে জরুরি কাজটা এক লাইনে পরিষ্কার বলুন।',
        starterPhrase: 'In one sentence: fix your mobile speed and main service page first, and...',
        sampleNaturalAnswer: 'In one sentence: let us fix your top three service pages this week because that will bring leads the fastest.',
        targetKeywords: ['one sentence', 'fix', 'first', 'because', 'leads'],
      },
    ],
  },
];

export const PHRASE_BANKS: PhraseBankCategory[] = [
  {
    id: 'client-phrases',
    titleEn: 'Client & Freelancing Phrases',
    titleBn: 'ক্লায়েন্ট কল ও ফ্রিল্যান্সিং ফ্রেজ',
    phrases: [
      {
        en: 'Thanks for taking the time to speak with me today.',
        bn: 'আজ আমার সাথে কথা বলার জন্য সময় দেওয়ায় ধন্যবাদ।',
        whenToUse: 'কলের শুরুতে',
      },
      {
        en: 'Just to make sure we are on the same page...',
        bn: 'আমরা দুজনেই ঠিক একই বিষয় বুঝছি কিনা তা নিশ্চিত করতে...',
        whenToUse: 'ক্লায়েন্টের চাহিদা কনফার্ম করতে',
      },
      {
        en: 'Let me break that down into three simple steps.',
        bn: 'আমি বিষয়টিকে সহজ ৩টি ধাপে ভাগ করে বলছি।',
        whenToUse: 'সমাধান বা প্ল্যান বোঝাতে',
      },
      {
        en: 'What is your top priority for the next 30 days?',
        bn: 'আগামী ৩০ দিনে আপনার সবচেয়ে জরুরি লক্ষ্য কী?',
        whenToUse: 'ক্লায়েন্টের আসল সমস্যা জানতে',
      },
      {
        en: 'I will send you a short recap email right after this call.',
        bn: 'এই কলের পরপরই আমি আপনাকে একটি সংক্ষিপ্ত সামারি ইমেইল পাঠাব।',
        whenToUse: 'কল শেষ করার আগে',
      },
    ],
  },
  {
    id: 'rescue-phrases',
    titleEn: 'When You Do Not Understand (Na Bujhle)',
    titleBn: 'কথা না বুঝলে বা আটকে গেলে',
    phrases: [
      {
        en: 'Sorry, could you say that one more time a bit slower?',
        bn: 'দুঃখিত, কথাটা কি আরেকটু আস্তে আবার বলবেন?',
        whenToUse: 'ক্লায়েন্ট দ্রুত কথা বললে',
      },
      {
        en: 'Your voice cut out for a second—could you repeat the last part?',
        bn: 'এক সেকেন্ডের জন্য আপনার কথা কেটে গিয়েছিল—শেষ অংশটা আবার বলবেন?',
        whenToUse: 'নেটওয়ার্ক সমস্যা হলে',
      },
      {
        en: 'Just to confirm, do you mean...?',
        bn: 'নিশ্চিত হওয়ার জন্য বলছি, আপনি কি ... বোঝাচ্ছেন?',
        whenToUse: 'নিজের বোঝা যাচাই করতে',
      },
      {
        en: 'That is a great question—let me think for a second.',
        bn: 'খুব ভালো প্রশ্ন—আমাকে এক সেকেন্ড ভাবতে দিন।',
        whenToUse: 'উত্তর গুছানোর সময় নিতে',
      },
      {
        en: 'Could you drop that word in the chat box?',
        bn: 'শব্দটা কি চ্যাট বক্সে একটু লিখে দেবেন?',
        whenToUse: 'নতুন বা কঠিন শব্দ না বুঝলে',
      },
    ],
  },
  {
    id: 'meeting-phrases',
    titleEn: 'Meetings & Polite Disagreement',
    titleBn: 'মিটিং ও ভদ্রভাবে মতামত/দ্বিমত',
    phrases: [
      {
        en: 'So far this week, I have completed...',
        bn: 'এই সপ্তাহে এ পর্যন্ত আমি ... শেষ করেছি।',
        whenToUse: 'স্ট্যাটাস আপডেট দিতে',
      },
      {
        en: 'I see your point, however, from a practical angle...',
        bn: 'আমি আপনার যুক্তিটা বুঝেছি, তবে বাস্তব দিক থেকে...',
        whenToUse: 'ভদ্রভাবে দ্বিমত করতে',
      },
      {
        en: 'If I may jump in for a quick second...',
        bn: 'আমি কি এক সেকেন্ডের জন্য একটি কথা যোগ করতে পারি?',
        whenToUse: 'মিটিংয়ে কথা বলতে',
      },
      {
        en: 'Who owns the next step on this item?',
        bn: 'এই কাজের পরবর্তী ধাপের দায়িত্বে কে থাকছেন?',
        whenToUse: 'অ্যাকশন আইটেম পরিষ্কার করতে',
      },
    ],
  },
  {
    id: 'daily-phrases',
    titleEn: 'Daily Life & Small Talk',
    titleBn: 'দৈনন্দিন জীবন ও স্মল টক',
    phrases: [
      {
        en: 'It has been a pretty busy week, how about yours?',
        bn: 'সপ্তাহটা বেশ ব্যস্ত কাটল, আপনার কেমন যাচ্ছে?',
        whenToUse: 'স্বাভাবিক কুশল বিনিময়ে',
      },
      {
        en: 'I am really looking forward to...',
        bn: 'আমি ... এর জন্য সত্যিই অপেক্ষা করছি / আগ্রহী।',
        whenToUse: 'ভবিষ্যৎ প্ল্যান নিয়ে উৎসাহ দেখাতে',
      },
      {
        en: 'To be honest, I prefer...',
        bn: 'সত্যি বলতে, আমি ... বেশি পছন্দ করি।',
        whenToUse: 'নিজের পছন্দ জানাতে',
      },
      {
        en: 'It was lovely catching up with you!',
        bn: 'আপনার সাথে কথা বলে খুব ভালো লাগল!',
        whenToUse: 'আড্ডা বা কল শেষে',
      },
    ],
  },
];

export const GOLDEN_FORMULAS: GoldenFormula[] = [
  {
    id: 'gf-1',
    name: 'FORD Method (Small Talk)',
    pattern: 'Family • Occupation • Recreation • Dreams',
    example: 'How is your family? What keeps you busy at work? Any fun plans this weekend?',
    meaningBn: 'যেকোনো অপরিচিত মানুষের সাথে সহজে কথা শুরু করার ৪টি নিরাপদ টপিক।',
  },
  {
    id: 'gf-2',
    name: 'PREP Method (Clear Opinion)',
    pattern: 'Point → Reason → Example → Point',
    example: 'I prefer remote work (Point) because it saves commute time (Reason). For example, I save 2 hours daily (Example). So remote work boosts my output (Point).',
    meaningBn: 'ইন্টারভিউ বা মিটিংয়ে এলোমেলো না বলে গুছিয়ে উত্তর দেওয়ার ফর্মুলা।',
  },
  {
    id: 'gf-3',
    name: 'Sandwich Feedback / Disagreement',
    pattern: 'Acknowledge / Praise → Constructive Point → Positive Close',
    example: 'Great effort on the draft! If we shorten the headline, clients will read it faster. Overall, the layout looks super clean.',
    meaningBn: 'কাউকে কষ্ট না দিয়ে ভদ্রভাবে ভুল ধরিয়ে দেওয়া বা দ্বিমত করার নিয়ম।',
  },
  {
    id: 'gf-4',
    name: 'STAR Method (Interview Stories)',
    pattern: 'Situation → Task → Action → Result',
    example: 'Traffic dropped 20% (S), I had to recover leads (T), so I rebuilt 5 service pages (A), which grew calls by 35% (R).',
    meaningBn: 'ইন্টারভিউতে "Tell me about a time..." প্রশ্নের পারফেক্ট উত্তর কাঠামো।',
  },
  {
    id: 'gf-5',
    name: 'Past → Present → Future (Intro)',
    pattern: 'What you do now → What you did before → Why you are here',
    example: 'Currently I manage SEO campaigns. Previously I worked in content writing. Now I want to help your team scale organic leads.',
    meaningBn: '"Tell me about yourself" প্রশ্নের ৬০ সেকেন্ডের স্মার্ট উত্তর।',
  },
];

const MISTAKE_RULES: Array<{
  pattern: RegExp;
  replacement: string;
  label: string;
  explanationBn: string;
}> = [
  {
    pattern: /\bi am agree\b/gi,
    replacement: 'I agree',
    label: '"I am agree" → "I agree"',
    explanationBn: 'agree নিজেই একটি verb, তাই এর আগে am/is/are বসে না।',
  },
  {
    pattern: /\bi am disagree\b/gi,
    replacement: 'I disagree',
    label: '"I am disagree" → "I disagree"',
    explanationBn: 'disagree এর আগে am/is/are লাগে না।',
  },
  {
    pattern: /\bdiscuss about\b/gi,
    replacement: 'discuss',
    label: '"discuss about" → "discuss"',
    explanationBn: 'discuss শব্দের পর about বসে না (সরাসরি object বসে)।',
  },
  {
    pattern: /\breturn back\b/gi,
    replacement: 'return',
    label: '"return back" → "return"',
    explanationBn: 'return মানেই ফিরে আসা, তাই সাথে back বাহুল্য।',
  },
  {
    pattern: /\bmore better\b/gi,
    replacement: 'much better',
    label: '"more better" → "much better"',
    explanationBn: 'double comparative (more + better) ভুল; "much better" বলুন।',
  },
  {
    pattern: /\ba seo\b/gi,
    replacement: 'an SEO',
    label: '"a SEO" → "an SEO"',
    explanationBn: 'SEO উচ্চারণ "এস-ই-ও" (vowel sound দিয়ে শুরু), তাই "an SEO" হবে।',
  },
  {
    pattern: /\bdid\s+not\s+went\b/gi,
    replacement: 'did not go',
    label: '"did not went" → "did not go"',
    explanationBn: 'did/didn’t এর পর সবসময় verb-এর base form (go) বসে।',
  },
  {
    pattern: /\bmy self\b/gi,
    replacement: 'myself',
    label: '"my self" → "myself" (prefer "I am...")',
    explanationBn: 'পরিচয় দিতে "Myself..." না বলে "I am..." বা "My name is..." ব্যবহার করা বেশি স্বাভাবিক।',
  },
  {
    pattern: /\bcope up with\b/gi,
    replacement: 'cope with',
    label: '"cope up with" → "cope with"',
    explanationBn: 'সঠিক ফ্রেজ হলো "cope with" (up বসে না)।',
  },
  {
    pattern: /\binform to\b/gi,
    replacement: 'inform',
    label: '"inform to" → "inform"',
    explanationBn: 'inform এর পর সরাসরি ব্যক্তি বসে, "to" লাগে না।',
  },
];

export function evaluateChatResponse(
  question: ChatQuestion,
  rawInput: string
): ChatEvaluation {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return {
      corrected: 'Please write or speak a short answer first.',
      betterWay: question.sampleNaturalAnswer,
      whyEn: 'Even 1–2 simple sentences help build speaking confidence.',
      whyBn: 'অন্তত ১–২টি ছোট ইংরেজি বাক্য লিখুন বা মাইকে বলুন, অথবা "Bujhi nai" চাপুন।',
      scores: { grammar: 0, fluency: 0, vocabulary: 0 },
      detectedMistakes: ['Empty response'],
      nextStepTipBn: `Starter দিয়ে শুরু করতে পারেন: "${question.starterPhrase}"`,
    };
  }

  let corrected = trimmed;
  const detectedMistakes: string[] = [];
  const explanationsBn: string[] = [];

  // Fix standalone lowercase 'i'
  if (/(^|\s)i(\s|$|')/.test(corrected)) {
    corrected = corrected.replace(/(^|\s)i(?=\s|$|')/g, '$1I');
    detectedMistakes.push('Lowercase "i" → "I"');
    explanationsBn.push('ইংরেজিতে আমি বোঝাতে "I" সবসময় Capital letter হয়।');
  }

  for (const rule of MISTAKE_RULES) {
    if (rule.pattern.test(corrected)) {
      corrected = corrected.replace(rule.pattern, rule.replacement);
      detectedMistakes.push(rule.label);
      explanationsBn.push(rule.explanationBn);
    }
  }

  // Capitalize first letter & add ending punctuation if missing
  corrected = corrected.charAt(0).toUpperCase() + corrected.slice(1);
  if (!/[.!?]$/.test(corrected)) {
    corrected += '.';
  }

  const words = trimmed.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const lower = trimmed.toLowerCase();
  const keywordHits = question.targetKeywords.filter((kw) =>
    lower.includes(kw.toLowerCase())
  ).length;

  const grammarBase = Math.max(4, 9 - detectedMistakes.length * 1.5);
  const fluencyBase = wordCount >= 18 ? 8.5 : wordCount >= 10 ? 7.5 : wordCount >= 5 ? 6 : 4.5;
  const vocabBase = Math.min(9.5, 5.5 + keywordHits * 1.2 + (wordCount >= 12 ? 1 : 0));

  const scores = {
    grammar: Math.round(Math.min(10, grammarBase)),
    fluency: Math.round(Math.min(10, fluencyBase)),
    vocabulary: Math.round(Math.min(10, vocabBase)),
  };

  const whyEn =
    detectedMistakes.length > 0
      ? `Fixed common phrasing (${detectedMistakes.join(', ')}) and compared against natural business/daily English.`
      : wordCount < 8
      ? 'Grammatically fine, though a little short. Adding one reason or example makes you sound much more fluent.'
      : 'Clear structure and natural flow! Adding specific examples or connectors (because, however, for example) elevates it further.';

  const whyBn =
    explanationsBn.length > 0
      ? explanationsBn.join(' ')
      : wordCount < 8
      ? 'বাক্যটি ঠিক আছে, তবে একটু ছোট। সাথে ১টি কারণ ("because...") বা উদাহরণ যোগ করলে আরও সাবলীল শোনাবে।'
      : 'দারুণ হয়েছে! বাক্য গঠন পরিষ্কার। "Better way" অংশটি জোরে পড়ে প্র্যাকটিস করলে আরও ন্যাচারাল টোন আসবে।';

  return {
    corrected,
    betterWay: question.sampleNaturalAnswer,
    whyEn,
    whyBn,
    scores,
    detectedMistakes,
    nextStepTipBn:
      detectedMistakes.length > 0
        ? 'ভুলগুলো নোট করে "Better way" বাক্যটি ২ বার জোরে বলুন।'
        : 'ভালো হয়েছে! এখন পরের প্রশ্নে যেতে পারেন।',
  };
}
