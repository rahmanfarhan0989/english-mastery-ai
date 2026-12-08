import type { QuizQuestion } from '../types/domain';

export interface CareerModule {
  id: string;
  title: string;
  tag: string;
  summaryBn: string;
  keyPoints: Array<{
    heading: string;
    detailBn: string;
    exampleEn: string;
  }>;
}

export const CAREER_MARKETING_MODULES: CareerModule[] = [
  {
    id: 'five-layer-brain',
    title: '5-Layer Marketing Brain',
    tag: 'Strategy',
    summaryBn: 'মার্কেটিং শুধু পোস্ট করা নয়—এটি কাস্টমারের সমস্যা বুঝে বিশ্বাস তৈরি করার ৫টি ধাপ।',
    keyPoints: [
      {
        heading: '1. Market & Pain',
        detailBn: 'কাস্টমারের আসল ভয় ও সমস্যা চিহ্নিত করুন (Time, Money, Trust, Complexity, Effort)।',
        exampleEn: 'Clients do not buy SEO; they buy predictable phone calls and booked jobs.',
      },
      {
        heading: '2. Offer Formula',
        detailBn: 'Dream Outcome + High Certainty ÷ Time Delay & Effort = Irresistible Offer।',
        exampleEn: 'Get 15 qualified local leads in 30 days—with zero tech setup from your team.',
      },
      {
        heading: '3. 4-Step Funnel',
        detailBn: 'Seen (নজরে আসা) → Trusted (বিশ্বাস অর্জন) → Called (কল/বুকিং) → Kept (রিটেনশন)।',
        exampleEn: 'Great Google Reviews + Clear Website + Fast Follow-up = Booked Client.',
      },
    ],
  },
  {
    id: 'copywriting-frameworks',
    title: 'Copywriting (PAS, AIDA, BAB)',
    tag: 'Messaging',
    summaryBn: 'ইমেইল, ল্যান্ডিং পেজ বা LinkedIn পোস্টে ইংরেজি কপি লেখার ৩টি পরীক্ষিত সূত্র।',
    keyPoints: [
      {
        heading: 'PAS: Problem → Agitate → Solution',
        detailBn: 'সমস্যাটা দেখান, কেন এটা ক্ষতি করছে তা মনে করিয়ে দিন, তারপর সহজ সমাধান দিন।',
        exampleEn: 'Losing calls to competitors on Google? Every missed click costs $200+. Let us fix your Google Business Profile in 7 days.',
      },
      {
        heading: 'BAB: Before → After → Bridge',
        detailBn: 'এখনকার কষ্ট, ভবিষ্যতের সুন্দর ফল, এবং আপনার সার্ভিস সেই সেতু।',
        exampleEn: 'Before: empty calendar. After: 20 weekly bookings. Bridge: our Local SEO sprint.',
      },
      {
        heading: 'Local SEO / GBP 5-Point Audit',
        detailBn: 'ক্লায়েন্টকে ফ্রিতে মূল্যবান ভ্যালু দিতে এই ৫টি জিনিস চেক করে পাঠান।',
        exampleEn: 'Primary category, NAP consistency, fresh photos, weekly posts, and review replies.',
      },
    ],
  },
  {
    id: 'sales-objections',
    title: 'Sales Call & Objection Handling',
    tag: 'Closing',
    summaryBn: 'ক্লায়েন্ট দাম বেশি বললে বা "পরে জানাব" বললে কীভাবে আত্মবিশ্বাসের সাথে সামলাবেন।',
    keyPoints: [
      {
        heading: 'LAER Loop (Listen → Acknowledge → Explore → Respond)',
        detailBn: 'অবজেকশন শুনলেই ডিফেন্সিভ হবেন না; আগে স্বীকার করে আসল কারণ জিজ্ঞাসা করুন।',
        exampleEn: 'I hear you—budget matters. Is the concern the monthly amount, or wanting proof before committing?',
      },
      {
        heading: 'Price vs Value Reframe',
        detailBn: 'খরচ নয়, ১টা নতুন ক্লায়েন্ট থেকে তার কত লাভ হবে তা দেখান।',
        exampleEn: 'If one new roofing job brings $3,000, this $500 audit pays for itself six times over.',
      },
    ],
  },
  {
    id: 'leadership-sbi',
    title: 'Leadership & Feedback (SBI+N)',
    tag: 'Management',
    summaryBn: 'টিমের সাথে কাজ করার সময় স্পষ্ট ফিডব্যাক ও ডেলিগেশনের সহজ কাঠামো।',
    keyPoints: [
      {
        heading: 'SBI+N: Situation → Behavior → Impact → Next',
        detailBn: 'ব্যক্তিগত আক্রমণ নয়, নির্দিষ্ট ঘটনা, আচরণ, প্রভাব ও পরবর্তী করণীয় বলুন।',
        exampleEn: 'In yesterday’s standup (S), the slides missed the KPI chart (B), so the client looked confused (I). Next time, let us review slides 2 hours prior (N).',
      },
      {
        heading: 'Clean Delegation',
        detailBn: 'কাজের ফলাফল (Done looks like), ডেডলাইন ও চেক-ইন টাইম স্পষ্ট করুন।',
        exampleEn: 'Own the audit draft by Thursday 3 p.m.; send me a 3-bullet summary if anything blocks you.',
      },
    ],
  },
];

export const CAREER_SKILLS_QUIZ: QuizQuestion[] = [
  {
    id: 'cs-1',
    lessonId: 'career-skills-1',
    type: 'mcq',
    prompt: 'In the Offer Formula, what increases perceived value the fastest?',
    options: [
      'Using more technical jargon',
      'Raising dream outcome while lowering time delay and effort',
      'Sending a 20-page PDF contract first',
    ],
    answer: 'Raising dream outcome while lowering time delay and effort',
    explanationBn: 'কাস্টমার দ্রুত ফলাফল এবং কম ঝামেলা চায় — এতেই অফারের মূল্য বাড়ে।',
    explanationEn: 'Higher outcome + lower delay/effort maximizes offer value.',
  },
  {
    id: 'cs-2',
    lessonId: 'career-skills-1',
    type: 'mcq',
    prompt: 'What does PAS stand for in copywriting?',
    options: [
      'Price, Audience, Scale',
      'Problem, Agitate, Solution',
      'Plan, Action, Summary',
    ],
    answer: 'Problem, Agitate, Solution',
    explanationBn: 'PAS = Problem → Agitate → Solution।',
    explanationEn: 'Problem, Agitate, Solution.',
  },
  {
    id: 'cs-3',
    lessonId: 'career-skills-1',
    type: 'mcq',
    prompt: 'What is the right order of the 4-Step Customer Funnel?',
    options: [
      'Called → Seen → Kept → Trusted',
      'Seen → Trusted → Called → Kept',
      'Trusted → Kept → Seen → Called',
    ],
    answer: 'Seen → Trusted → Called → Kept',
    explanationBn: 'প্রথমে নজরে আসা (Seen), তারপর বিশ্বাস (Trusted), কল/বুকিং (Called), এবং ধরে রাখা (Kept)।',
    explanationEn: 'Seen → Trusted → Called → Kept.',
  },
  {
    id: 'cs-4',
    lessonId: 'career-skills-1',
    type: 'mcq',
    prompt: 'When a client says "Your price is too high", what is the best first step?',
    options: [
      'Immediately cut your price by 50%',
      'Acknowledge and explore whether it is budget or ROI uncertainty',
      'End the call politely',
    ],
    answer: 'Acknowledge and explore whether it is budget or ROI uncertainty',
    explanationBn: 'LAER নিয়ম অনুযায়ী আগে শুনুন ও আসল কারণ বুঝুন, তারপর ভ্যালু বা ছোট স্টার্টার অপশন দেখান।',
    explanationEn: 'Use LAER: listen and explore the root concern first.',
  },
  {
    id: 'cs-5',
    lessonId: 'career-skills-1',
    type: 'mcq',
    prompt: 'In SBI+N feedback, what does "B" stand for?',
    options: ['Budget', 'Behavior (observable action)', 'Blame'],
    answer: 'Behavior (observable action)',
    explanationBn: 'Situation → Behavior → Impact → Next।',
    explanationEn: 'Behavior focuses on observable facts, not personality.',
  },
  {
    id: 'cs-6',
    lessonId: 'career-skills-1',
    type: 'mcq',
    prompt: 'Which Local SEO signal helps a Google Business Profile build immediate trust?',
    options: [
      'Consistent NAP, real photos, and thoughtful review replies',
      'Keyword-stuffing the business name with fake cities',
      'Ignoring 3-star reviews',
    ],
    answer: 'Consistent NAP, real photos, and thoughtful review replies',
    explanationBn: 'সঠিক নাম-ঠিকানা-ফোন (NAP), আসল ছবি এবং রিভিউ রিপ্লাই বিশ্বাস ও র‍্যাঙ্কিং দুটোই বাড়ায়।',
    explanationEn: 'Consistent NAP, real photos, and review replies build trust safely.',
  },
];
