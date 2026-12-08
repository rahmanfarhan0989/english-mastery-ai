import type { QuizQuestion } from '../types/domain';

export interface TenseMasterRow {
  tense: string;
  formula: string;
  whenToUseBn: string;
  example: string;
  exampleBn: string;
}

export interface BanglaErrorClinicItem {
  id: string;
  category: string;
  wrong: string;
  right: string;
  whyBn: string;
}

export const TWELVE_TENSES_MASTER: TenseMasterRow[] = [
  {
    tense: 'Present Simple',
    formula: 'S + V1 (he/she/it + s/es)',
    whenToUseBn: 'নিয়মিত কাজ, অভ্যাস, চিরন্তন সত্য।',
    example: 'She teaches English every morning.',
    exampleBn: 'তিনি প্রতিদিন সকালে ইংরেজি শেখান।',
  },
  {
    tense: 'Present Continuous',
    formula: 'S + am/is/are + V-ing',
    whenToUseBn: 'এই মুহূর্তে যা চলছে বা সাম্প্রতিক অস্থায়ী কাজ।',
    example: 'They are preparing for the client call.',
    exampleBn: 'তারা ক্লায়েন্ট কলের জন্য প্রস্তুতি নিচ্ছে।',
  },
  {
    tense: 'Present Perfect',
    formula: 'S + have/has + V3',
    whenToUseBn: 'কাজ শেষ হয়েছে কিন্তু ফল এখনো আছে, বা অভিজ্ঞতা।',
    example: 'I have sent the proposal already.',
    exampleBn: 'আমি ইতিমধ্যেই প্রোপোজালটি পাঠিয়ে দিয়েছি।',
  },
  {
    tense: 'Present Perfect Continuous',
    formula: 'S + have/has been + V-ing + since/for',
    whenToUseBn: 'অতীতে শুরু হয়ে এখনো চলছে এমন কাজ।',
    example: 'He has been working here since 2022.',
    exampleBn: 'তিনি ২০২২ সাল থেকে এখানে কাজ করছেন।',
  },
  {
    tense: 'Past Simple',
    formula: 'S + V2 (Negative: did not + V1)',
    whenToUseBn: 'অতীতে নির্দিষ্ট সময়ে শেষ হওয়া কাজ।',
    example: 'We launched the website last week.',
    exampleBn: 'আমরা গত সপ্তাহে ওয়েবসাইটটি লঞ্চ করেছি।',
  },
  {
    tense: 'Past Continuous',
    formula: 'S + was/were + V-ing',
    whenToUseBn: 'অতীতে কোনো সময়ে কাজটি চলছিল।',
    example: 'I was writing an email when you called.',
    exampleBn: 'তুমি যখন কল করেছিলে তখন আমি ইমেইল লিখছিলাম।',
  },
  {
    tense: 'Past Perfect',
    formula: 'S + had + V3',
    whenToUseBn: 'অতীতের দুটি কাজের মধ্যে যেটি আগে ঘটেছিল।',
    example: 'The meeting had started before I joined.',
    exampleBn: 'আমি যুক্ত হওয়ার আগেই মিটিং শুরু হয়ে গিয়েছিল।',
  },
  {
    tense: 'Past Perfect Continuous',
    formula: 'S + had been + V-ing',
    whenToUseBn: 'অতীতে কোনো ঘটনার আগ পর্যন্ত কাজটি চলছিল।',
    example: 'She had been practicing for two hours.',
    exampleBn: 'সে দুই ঘণ্টা ধরে প্র্যাকটিস করছিল।',
  },
  {
    tense: 'Future Simple (will)',
    formula: 'S + will + V1',
    whenToUseBn: 'তাৎক্ষণিক সিদ্ধান্ত, প্রতিশ্রুতি বা ভবিষ্যৎ অনুমান।',
    example: 'I will share the updated file tonight.',
    exampleBn: 'আমি আজ রাতে আপডেট করা ফাইলটি শেয়ার করব।',
  },
  {
    tense: 'Future Continuous',
    formula: 'S + will be + V-ing',
    whenToUseBn: 'ভবিষ্যতে কোনো নির্দিষ্ট সময়ে কাজটি চলতে থাকবে।',
    example: 'This time tomorrow, we will be flying to Sylhet.',
    exampleBn: 'আগামীকাল এই সময়ে আমরা সিলেটের পথে থাকব।',
  },
  {
    tense: 'Future Perfect',
    formula: 'S + will have + V3',
    whenToUseBn: 'ভবিষ্যতের কোনো নির্দিষ্ট সময়ের আগেই কাজ শেষ হয়ে যাবে।',
    example: 'By Friday, I will have finished all five pages.',
    exampleBn: 'শুক্রবারের মধ্যেই আমি পাঁচটি পেজ শেষ করে ফেলব।',
  },
  {
    tense: 'Future Perfect Continuous',
    formula: 'S + will have been + V-ing',
    whenToUseBn: 'ভবিষ্যতের কোনো সময় পর্যন্ত কাজটি কতদিন ধরে চলবে।',
    example: 'By December, I will have been learning English for a year.',
    exampleBn: 'ডিসেম্বর নাগাদ আমার এক বছর ধরে ইংরেজি শেখা হবে।',
  },
];

export const BANGLA_ERROR_CLINIC: BanglaErrorClinicItem[] = [
  {
    id: 'err-1',
    category: 'Verb Trap',
    wrong: 'I am agree with you.',
    right: 'I agree with you.',
    whyBn: 'agree নিজেই একটি verb; বাংলায় "আমি একমত" শুনে অনেকেই ভুল করে am বসান।',
  },
  {
    id: 'err-2',
    category: 'Extra Preposition',
    wrong: 'Let us discuss about the project.',
    right: 'Let us discuss the project.',
    whyBn: 'discuss-এর পর about বসে না (তবে talk about হয়)।',
  },
  {
    id: 'err-3',
    category: 'Redundancy',
    wrong: 'Please return back my book.',
    right: 'Please return my book.',
    whyBn: 'return মানেই ফেরত দেওয়া, তাই আলাদা back লাগে না।',
  },
  {
    id: 'err-4',
    category: 'Did + V1 Rule',
    wrong: 'He did not went to office.',
    right: 'He did not go to the office.',
    whyBn: 'did বা didn’t বসলে মূল verb সবসময় V1 (base form) হয়।',
  },
  {
    id: 'err-5',
    category: 'Article Sound',
    wrong: 'I am a SEO expert.',
    right: 'I am an SEO expert.',
    whyBn: 'SEO-এর শুরুতে vowel sound ("এস") আছে, তাই "an" বসবে।',
  },
  {
    id: 'err-6',
    category: 'Double Comparative',
    wrong: 'This design is more better.',
    right: 'This design is much better.',
    whyBn: 'better নিজেই comparative, তাই এর আগে more বসে না।',
  },
  {
    id: 'err-7',
    category: 'Uncountable Noun',
    wrong: 'Thank you for the informations.',
    right: 'Thank you for the information.',
    whyBn: 'information, advice, furniture—এগুলো uncountable, তাই -s যুক্ত হয় না।',
  },
  {
    id: 'err-8',
    category: 'Phrasal Trap',
    wrong: 'I cannot cope up with this pressure.',
    right: 'I cannot cope with this pressure.',
    whyBn: 'সঠিক ব্যবহার হলো "cope with" (up নয়)।',
  },
  {
    id: 'err-9',
    category: 'Since vs For',
    wrong: 'I am living here from 2021.',
    right: 'I have been living here since 2021.',
    whyBn: 'অতীত থেকে এখন পর্যন্ত চলা কাজের ক্ষেত্রে from নয়, since/for + Present Perfect Continuous হয়।',
  },
  {
    id: 'err-10',
    category: 'Polite Intro',
    wrong: 'Myself Rafiq from Dhaka.',
    right: 'I am Rafiq from Dhaka.',
    whyBn: 'নিজের পরিচয় দিতে "Myself..." বলা অশুদ্ধ; "I am..." বা "My name is..." বলুন।',
  },
  {
    id: 'err-11',
    category: 'Preposition',
    wrong: 'He is good in English.',
    right: 'He is good at English.',
    whyBn: 'কোনো বিষয়ে দক্ষ বোঝাতে good-এর পর "at" বসে, "in" নয়।',
  },
  {
    id: 'err-12',
    category: 'Conditional',
    wrong: 'If it will rain, I will stay home.',
    right: 'If it rains, I will stay home.',
    whyBn: 'First Conditional-এ If-clause-এ will বসে না, Present Simple বসে।',
  },
];

export const GRAMMAR_50_TEST: QuizQuestion[] = [
  { id: 'g50-1', lessonId: 'grammar-50', type: 'mcq', prompt: 'My brother ___ in a software firm.', options: ['work', 'works', 'working'], answer: 'works', explanationBn: '3rd person singular (My brother) এর সাথে verb+s বসে।', explanationEn: 'Third-person singular takes -s.' },
  { id: 'g50-2', lessonId: 'grammar-50', type: 'mcq', prompt: 'She ___ not drink coffee at night.', options: ['do', 'does', 'is'], answer: 'does', explanationBn: 'She-এর সাথে negative-এ does not বসে।', explanationEn: 'Use does not with she.' },
  { id: 'g50-3', lessonId: 'grammar-50', type: 'mcq', prompt: 'Listen! Someone ___ at the door.', options: ['knocks', 'is knocking', 'knocked'], answer: 'is knocking', explanationBn: 'এই মুহূর্তে চলছে বোঝাতে Present Continuous হয়।', explanationEn: 'Action happening right now.' },
  { id: 'g50-4', lessonId: 'grammar-50', type: 'mcq', prompt: 'We ___ to Cox’s Bazar last winter.', options: ['go', 'went', 'gone'], answer: 'went', explanationBn: 'last winter নির্দিষ্ট অতীত, তাই Past Simple (went)।', explanationEn: 'Past Simple for completed past time.' },
  { id: 'g50-5', lessonId: 'grammar-50', type: 'mcq', prompt: 'Did you ___ the client yesterday?', options: ['called', 'call', 'calling'], answer: 'call', explanationBn: 'Did থাকলে মূল verb base form (call) হয়।', explanationEn: 'Base verb after did.' },
  { id: 'g50-6', lessonId: 'grammar-50', type: 'mcq', prompt: 'I have lived in Dhaka ___ 2019.', options: ['for', 'since', 'from'], answer: 'since', explanationBn: 'নির্দিষ্ট শুরুর সাল বোঝাতে since বসে।', explanationEn: 'Use since with a starting point.' },
  { id: 'g50-7', lessonId: 'grammar-50', type: 'mcq', prompt: 'She has been waiting ___ two hours.', options: ['since', 'for', 'during'], answer: 'for', explanationBn: 'সময়ের দৈর্ঘ্য (duration) বোঝাতে for বসে।', explanationEn: 'Use for with duration.' },
  { id: 'g50-8', lessonId: 'grammar-50', type: 'mcq', prompt: 'He is ___ honest freelancer.', options: ['a', 'an', 'the'], answer: 'an', explanationBn: 'honest-এ h উচ্চারিত হয় না, vowel sound দিয়ে শুরু।', explanationEn: 'Silent h -> an honest.' },
  { id: 'g50-9', lessonId: 'grammar-50', type: 'mcq', prompt: 'I work as ___ SEO consultant.', options: ['a', 'an', 'no article'], answer: 'an', explanationBn: 'SEO উচ্চারণ "এস-ই-ও", তাই an SEO।', explanationEn: 'SEO begins with a vowel sound.' },
  { id: 'g50-10', lessonId: 'grammar-50', type: 'mcq', prompt: 'Choose the correct sentence:', options: ['I am agree with you.', 'I agree with you.', 'I agreeing with you.'], answer: 'I agree with you.', explanationBn: 'agree-এর আগে am বসে না।', explanationEn: 'Agree is a verb, not an adjective.' },
  { id: 'g50-11', lessonId: 'grammar-50', type: 'mcq', prompt: 'Let us ___ the budget today.', options: ['discuss about', 'discuss', 'discussing about'], answer: 'discuss', explanationBn: 'discuss-এর পর about লাগে না।', explanationEn: 'No "about" after discuss.' },
  { id: 'g50-12', lessonId: 'grammar-50', type: 'mcq', prompt: 'She is very good ___ solving math problems.', options: ['in', 'at', 'on'], answer: 'at', explanationBn: 'দক্ষতা বোঝাতে good at বসে।', explanationEn: 'Use good at for skills.' },
  { id: 'g50-13', lessonId: 'grammar-50', type: 'mcq', prompt: 'If it rains tomorrow, we ___ stay indoors.', options: ['will', 'would', 'stayed'], answer: 'will', explanationBn: 'First conditional: If + present, will + V1।', explanationEn: 'First conditional future result.' },
  { id: 'g50-14', lessonId: 'grammar-50', type: 'mcq', prompt: 'If I had more time, I ___ learn Spanish.', options: ['will', 'would', 'am'], answer: 'would', explanationBn: 'Second conditional: If + V2, would + V1।', explanationEn: 'Second conditional imaginary result.' },
  { id: 'g50-15', lessonId: 'grammar-50', type: 'mcq', prompt: 'The report ___ by the manager yesterday.', options: ['was approved', 'approved', 'is approving'], answer: 'was approved', explanationBn: 'Past passive: was/were + V3।', explanationEn: 'Past simple passive voice.' },
  { id: 'g50-16', lessonId: 'grammar-50', type: 'mcq', prompt: 'Neither Rahim nor his friends ___ coming.', options: ['is', 'are', 'was'], answer: 'are', explanationBn: 'neither...nor-এ verb কাছের subject (friends) অনুযায়ী হয়।', explanationEn: 'Verb agrees with nearer subject "friends".' },
  { id: 'g50-17', lessonId: 'grammar-50', type: 'mcq', prompt: 'Each of the students ___ a laptop.', options: ['have', 'has', 'are having'], answer: 'has', explanationBn: 'Each singular, তাই has বসবে।', explanationEn: 'Each takes a singular verb.' },
  { id: 'g50-18', lessonId: 'grammar-50', type: 'mcq', prompt: 'Can you give me some ___ about IELTS?', options: ['informations', 'information', 'an information'], answer: 'information', explanationBn: 'information uncountable noun।', explanationEn: 'Information has no plural form.' },
  { id: 'g50-19', lessonId: 'grammar-50', type: 'mcq', prompt: 'I look forward to ___ from you soon.', options: ['hear', 'hearing', 'heard'], answer: 'hearing', explanationBn: 'look forward to-এর পর V-ing (gerund) বসে।', explanationEn: 'Gerund after "look forward to".' },
  { id: 'g50-20', lessonId: 'grammar-50', type: 'mcq', prompt: 'By the time we arrived, the train ___.', options: ['left', 'had left', 'has left'], answer: 'had left', explanationBn: 'অতীতের আগে ঘটে যাওয়া কাজে Past Perfect।', explanationEn: 'Earlier past action takes Past Perfect.' },
  { id: 'g50-21', lessonId: 'grammar-50', type: 'mcq', prompt: 'You ___ wear a helmet while riding a bike.', options: ['must', 'must to', 'ought'], answer: 'must', explanationBn: 'Modal verb must-এর পর to ছাড়া V1 বসে।', explanationEn: 'Bare infinitive after must.' },
  { id: 'g50-22', lessonId: 'grammar-50', type: 'mcq', prompt: 'This phone is ___ than the old one.', options: ['more better', 'much better', 'best'], answer: 'much better', explanationBn: 'double comparative (more better) ভুল।', explanationEn: 'Use much better, never more better.' },
  { id: 'g50-23', lessonId: 'grammar-50', type: 'mcq', prompt: 'The meeting was called ___ due to heavy rain.', options: ['off', 'out', 'up'], answer: 'off', explanationBn: 'call off মানে বাতিল করা (cancel)।', explanationEn: 'Call off means cancel.' },
  { id: 'g50-24', lessonId: 'grammar-50', type: 'mcq', prompt: 'Please ___ the form before submitting.', options: ['fill in', 'fill on', 'fill at'], answer: 'fill in', explanationBn: 'ফর্ম পূরণ করা অর্থে fill in / fill out বসে।', explanationEn: 'Fill in a form.' },
  { id: 'g50-25', lessonId: 'grammar-50', type: 'mcq', prompt: 'The woman ___ called you is our client.', options: ['which', 'who', 'whom'], answer: 'who', explanationBn: 'ব্যক্তি subject বোঝাতে relative pronoun "who" বসে।', explanationEn: 'Use who for a person subject.' },
  { id: 'g50-26', lessonId: 'grammar-50', type: 'mcq', prompt: 'She said that she ___ busy the next day.', options: ['is', 'was', 'will be'], answer: 'was', explanationBn: 'Reported speech-এ past reporting verb থাকলে tense এক ধাপ পেছায়।', explanationEn: 'Backshift in reported speech.' },
  { id: 'g50-27', lessonId: 'grammar-50', type: 'mcq', prompt: 'I usually wake up ___ 6:30 a.m.', options: ['in', 'on', 'at'], answer: 'at', explanationBn: 'নির্দিষ্ট ঘড়ির সময়ের আগে "at" বসে।', explanationEn: 'Use at for clock time.' },
  { id: 'g50-28', lessonId: 'grammar-50', type: 'mcq', prompt: 'Our workshop is ___ Friday morning.', options: ['in', 'on', 'at'], answer: 'on', explanationBn: 'বার বা তারিখের আগে "on" বসে।', explanationEn: 'Use on for days.' },
  { id: 'g50-29', lessonId: 'grammar-50', type: 'mcq', prompt: 'Although it was raining, ___ we went out.', options: ['but', 'no word needed', 'so'], answer: 'no word needed', explanationBn: 'Although থাকলে একই বাক্যে "but" বসে না।', explanationEn: 'Never pair although with but.' },
  { id: 'g50-30', lessonId: 'grammar-50', type: 'mcq', prompt: 'He avoided ___ late to the interview.', options: ['arrive', 'to arrive', 'arriving'], answer: 'arriving', explanationBn: 'avoid-এর পর V-ing (gerund) বসে।', explanationEn: 'Avoid takes a gerund.' },
  { id: 'g50-31', lessonId: 'grammar-50', type: 'mcq', prompt: 'We need to ___ a decision by 5 p.m.', options: ['do', 'make', 'take'], answer: 'make', explanationBn: 'Collocation: make a decision (do নয়)।', explanationEn: 'Correct collocation: make a decision.' },
  { id: 'g50-32', lessonId: 'grammar-50', type: 'mcq', prompt: 'Please do not ___ mistakes in the invoice.', options: ['do', 'make', 'create'], answer: 'make', explanationBn: 'Collocation: make a mistake।', explanationEn: 'Correct collocation: make a mistake.' },
  { id: 'g50-33', lessonId: 'grammar-50', type: 'mcq', prompt: 'There is ___ traffic on Mirpur Road today.', options: ['many', 'a lot of', 'few'], answer: 'a lot of', explanationBn: 'traffic uncountable, তাই many/few নয়, a lot of বা much।', explanationEn: 'Traffic is uncountable.' },
  { id: 'g50-34', lessonId: 'grammar-50', type: 'mcq', prompt: 'I am used to ___ early now.', options: ['wake up', 'waking up', 'woke up'], answer: 'waking up', explanationBn: 'be used to + V-ing মানে অভ্যস্ত হওয়া।', explanationEn: 'Be used to + gerund.' },
  { id: 'g50-35', lessonId: 'grammar-50', type: 'mcq', prompt: 'When I was a child, I ___ play cricket daily.', options: ['use to', 'used to', 'am used to'], answer: 'used to', explanationBn: 'অতীতের অভ্যাস বোঝাতে "used to + V1" বসে।', explanationEn: 'Used to + base verb for past habits.' },
  { id: 'g50-36', lessonId: 'grammar-50', type: 'mcq', prompt: 'Could you tell me where ___?', options: ['is the station', 'the station is', 'does the station'], answer: 'the station is', explanationBn: 'Indirect question-এ Subject-এর পর Verb বসে।', explanationEn: 'Statement word order in indirect questions.' },
  { id: 'g50-37', lessonId: 'grammar-50', type: 'mcq', prompt: 'She speaks English very ___.', options: ['fluent', 'fluently', 'fluency'], answer: 'fluently', explanationBn: 'verb-কে বর্ণনা করতে adverb (fluently) বসে।', explanationEn: 'Adverb modifies the verb speaks.' },
  { id: 'g50-38', lessonId: 'grammar-50', type: 'mcq', prompt: 'Let me ___ you with those bags.', options: ['help', 'to help', 'helping'], answer: 'help', explanationBn: 'Let + object + V1 (to ছাড়া)।', explanationEn: 'Bare infinitive after let.' },
  { id: 'g50-39', lessonId: 'grammar-50', type: 'mcq', prompt: 'Not only the teacher ___ the students enjoyed the trip.', options: ['and', 'but also', 'or'], answer: 'but also', explanationBn: 'Not only ... but also জোড়া হিসেবে বসে।', explanationEn: 'Correlative pair: not only ... but also.' },
  { id: 'g50-40', lessonId: 'grammar-50', type: 'mcq', prompt: 'I have ___ finished my homework.', options: ['yet', 'already', 'ever'], answer: 'already', explanationBn: 'ইতিমধ্যেই বোঝাতে positive বাক্যে already বসে।', explanationEn: 'Already for positive completion.' },
  { id: 'g50-41', lessonId: 'grammar-50', type: 'mcq', prompt: 'Have you replied to the email ___?', options: ['already', 'yet', 'ago'], answer: 'yet', explanationBn: 'প্রশ্নবোধক বা না-বোধক বাক্যের শেষে yet বসে।', explanationEn: 'Yet at the end of questions.' },
  { id: 'g50-42', lessonId: 'grammar-50', type: 'mcq', prompt: 'The manager made us ___ the report again.', options: ['write', 'to write', 'writing'], answer: 'write', explanationBn: 'make + someone + V1 (to ছাড়া)।', explanationEn: 'Causative make takes bare infinitive.' },
  { id: 'g50-43', lessonId: 'grammar-50', type: 'mcq', prompt: 'I prefer tea ___ coffee.', options: ['than', 'to', 'over than'], answer: 'to', explanationBn: 'prefer A to B সঠিক প্রিপোজিশন।', explanationEn: 'Prefer X to Y.' },
  { id: 'g50-44', lessonId: 'grammar-50', type: 'mcq', prompt: 'By next June, we ___ our goal.', options: ['will achieve', 'will have achieved', 'achieved'], answer: 'will have achieved', explanationBn: 'ভবিষ্যতের নির্দিষ্ট সময়ের আগে শেষ বোঝাতে Future Perfect।', explanationEn: 'By + future time -> Future Perfect.' },
  { id: 'g50-45', lessonId: 'grammar-50', type: 'mcq', prompt: 'He is one of the smartest ___ in our team.', options: ['developer', 'developers', 'developing'], answer: 'developers', explanationBn: 'one of the + plural noun (developers) হয়।', explanationEn: 'One of the + plural noun.' },
  { id: 'g50-46', lessonId: 'grammar-50', type: 'mcq', prompt: 'Unless you ___, you will miss the bus.', options: ['hurry', 'do not hurry', 'will hurry'], answer: 'hurry', explanationBn: 'Unless নিজেই negative ("যদি না"), তাই এর পর আর not বসে না।', explanationEn: 'Unless already means if not.' },
  { id: 'g50-47', lessonId: 'grammar-50', type: 'mcq', prompt: 'The news ___ very encouraging today.', options: ['are', 'is', 'were'], answer: 'is', explanationBn: 'news দেখতে plural হলেও singular noun।', explanationEn: 'News takes a singular verb.' },
  { id: 'g50-48', lessonId: 'grammar-50', type: 'mcq', prompt: 'Please turn ___ the lights before leaving.', options: ['off', 'of', 'in'], answer: 'off', explanationBn: 'বন্ধ করা অর্থে turn off বসে।', explanationEn: 'Turn off = switch off.' },
  { id: 'g50-49', lessonId: 'grammar-50', type: 'mcq', prompt: 'We congratulated her ___ her promotion.', options: ['for', 'on', 'about'], answer: 'on', explanationBn: 'congratulate someone on something।', explanationEn: 'Congratulate on.' },
  { id: 'g50-50', lessonId: 'grammar-50', type: 'mcq', prompt: 'Had I known earlier, I ___ helped you.', options: ['would have', 'will have', 'would'], answer: 'would have', explanationBn: 'Third conditional: Had + S + V3, S + would have + V3।', explanationEn: 'Third conditional past unreal result.' },
];
