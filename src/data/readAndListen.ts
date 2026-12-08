export interface DictionaryEntry {
  word: string;
  phonetic: string;
  pos: string;
  definition: string;
  example: string;
}

export interface ReadListenStory {
  id: string;
  level: 'B1' | 'B2' | 'C1';
  title: string;
  category: string;
  sentences: string[];
  glossary: Record<string, DictionaryEntry>;
  question: {
    prompt: string;
    options: string[];
    answer: string;
  };
}

export const READ_LISTEN_STORIES: ReadListenStory[] = [
  {
    id: 'rl-1',
    level: 'B1',
    title: 'How Five-Minute Habits Transform Language Fluency',
    category: 'Learning Science',
    sentences: [
      'Many learners abandon new languages because they wait for a free hour that never arrives.',
      'Research in cognitive science shows that consistent five-minute bursts build stronger neural pathways than exhausting weekend cramming.',
      'When you speak three sentences aloud during a morning tea break, your brain treats English as a practical daily tool rather than a school exam.',
      'Over thirty days, those tiny micro-sessions compound into noticeable confidence during real conversations.',
    ],
    glossary: {
      abandon: {
        word: 'abandon',
        phonetic: '/əˈbæn.dən/',
        pos: 'verb',
        definition: 'To stop doing or supporting something before it is finished.',
        example: 'Do not abandon your study routine when work gets busy.',
      },
      consistent: {
        word: 'consistent',
        phonetic: '/kənˈsɪs.tənt/',
        pos: 'adjective',
        definition: 'Acting or done in the same steady way over time.',
        example: 'Consistent daily practice matters more than long rare sessions.',
      },
      compound: {
        word: 'compound',
        phonetic: '/kəmˈpaʊnd/',
        pos: 'verb',
        definition: 'To grow larger or stronger by adding up over time.',
        example: 'Small vocabulary gains compound quickly over three months.',
      },
    },
    question: {
      prompt: 'According to the passage, why are five-minute daily bursts effective?',
      options: [
        'They replace the need to ever speak aloud',
        'They build stronger neural pathways than rare weekend cramming',
        'They are only useful for university exams',
      ],
      answer: 'They build stronger neural pathways than rare weekend cramming',
    },
  },
  {
    id: 'rl-2',
    level: 'B2',
    title: 'Why Clear Writing Beats Complex Jargon in Global Remote Teams',
    category: 'Workplace Communication',
    sentences: [
      'In distributed international teams, clarity is far more valuable than impressive-sounding vocabulary.',
      'When engineers, designers, and clients collaborate across time zones, ambiguous messages trigger costly delays.',
      'Replacing vague phrases with concrete verbs and explicit deadlines eliminates friction before meetings even start.',
      'The most respected global communicators make complex ideas effortless to read in under thirty seconds.',
    ],
    glossary: {
      ambiguous: {
        word: 'ambiguous',
        phonetic: '/æmˈbɪɡ.ju.əs/',
        pos: 'adjective',
        definition: 'Unclear or open to more than one interpretation.',
        example: 'Avoid ambiguous deadlines like "sometime next week".',
      },
      explicit: {
        word: 'explicit',
        phonetic: '/ɪkˈsplɪs.ɪt/',
        pos: 'adjective',
        definition: 'Stated clearly and in detail, leaving no room for confusion.',
        example: 'Write explicit action items at the end of every client email.',
      },
      friction: {
        word: 'friction',
        phonetic: '/ˈfrɪk.ʃən/',
        pos: 'noun',
        definition: 'Conflict, delay, or difficulty in working smoothly together.',
        example: 'Clear onboarding checklists remove client friction.',
      },
    },
    question: {
      prompt: 'What do the most respected global communicators prioritize?',
      options: [
        'Using rare academic jargon',
        'Making complex ideas effortless to read quickly',
        'Scheduling longer daily meetings',
      ],
      answer: 'Making complex ideas effortless to read quickly',
    },
  },
  {
    id: 'rl-3',
    level: 'C1',
    title: 'Urban Micro-Forests: Cooling Dense Cities in Half a Decade',
    category: 'Environment & IELTS',
    sentences: [
      'Traditional municipal parks require vast tracts of land that congested megacities rarely possess.',
      'By contrast, ultra-dense micro-forests planted on unused roadside plots mature up to ten times faster than conventional monocultures.',
      'Because native saplings compete for sunlight within tightly packed soil, they establish resilient canopies that mitigate extreme urban heat.',
      'City planners increasingly view these pocket ecosystems as pragmatic, low-cost climate infrastructure.',
    ],
    glossary: {
      congested: {
        word: 'congested',
        phonetic: '/kənˈdʒes.tɪd/',
        pos: 'adjective',
        definition: 'Overcrowded with people, buildings, or traffic.',
        example: 'Congested neighborhoods benefit most from shade trees.',
      },
      mitigate: {
        word: 'mitigate',
        phonetic: '/ˈmɪt.ɪ.ɡeɪt/',
        pos: 'verb',
        definition: 'To make something harmful or unpleasant less severe.',
        example: 'Green roofs help mitigate summer energy demand.',
      },
      pragmatic: {
        word: 'pragmatic',
        phonetic: '/præɡˈmæt.ɪk/',
        pos: 'adjective',
        definition: 'Dealing with things sensibly and realistically based on practical results.',
        example: 'Micro-forests offer a pragmatic solution for tight urban budgets.',
      },
    },
    question: {
      prompt: 'Why do micro-forests mature faster than conventional plantings?',
      options: [
        'They use artificial indoor lighting',
        'Closely packed native saplings compete for sunlight',
        'They require twice as much municipal land',
      ],
      answer: 'Closely packed native saplings compete for sunlight',
    },
  },
];
