export interface DialogueLine {
  speaker: string;
  text: string;
}

export interface ScenarioActor {
  characterId: string;
  position: 'left' | 'right' | 'center';
  action: string;
  direction: 1 | -1;
  isFake?: boolean;
}

export interface Scenario {
  id: string;
  title: string;
  backgroundClass: string;
  dialogue: DialogueLine[];
  actors: ScenarioActor[];
  propName?: string;
}

export const ROUND_START_TEXT = ['NE', 'TRAVAILLEZ', 'JAMAIS!'];

export const ENDING_SCENARIO: Scenario = {
  id: 'ending_sequence',
  title: 'THE REAL SPLIT',
  backgroundClass: 'bg-black',
  actors: [
    { characterId: 'debord', position: 'center', action: 'IDLE', direction: 1 }
  ],
  dialogue: [
    { speaker: 'DEBORD', text: 'You have beaten everyone. That makes you the organization.' },
    { speaker: 'The Winner', text: 'So I am finally free?' },
    { speaker: 'DEBORD', text: 'No. You are just a high score.' },
    { speaker: 'DEBORD', text: 'The SI dissolved itself in 1972 to avoid this. I suggest you do the same.' },
    { speaker: 'NARRATOR', text: 'YOUR INITIALS HAVE BEEN RECUPERATED.' }
  ]
};

export const LOSE_SCENARIOS: Record<string, Scenario> = {
  khayati: {
    id: 'lose_khayati',
    title: 'THE RECUPERATION',
    backgroundClass: 'bg-black',
    actors: [
      { characterId: 'khayati', position: 'center', action: 'DEFEAT_SELLOUT', direction: 1 }
    ],
    dialogue: [
      { speaker: 'KHAYATI', text: 'The agency loved the pamphlet. They want the same tone, but for a yoghurt.' },
      { speaker: 'NARRATOR', text: 'LIVE WITHOUT DEAD TIME. NOW IN STRAWBERRY.' }
    ]
  },
  bureaucrat: {
    id: 'lose_bureaucrat',
    title: 'AIRBRUSHED',
    backgroundClass: 'bg-black',
    actors: [
      { characterId: 'bureaucrat', position: 'center', action: 'DEFEAT', direction: 1 }
    ],
    dialogue: [
      { speaker: 'BUREAUCRAT', text: 'There must be an error. I was in the photograph this morning.' },
      { speaker: 'NARRATOR', text: 'NO ERROR. THE PARTY FOUND HE HAD BEEN A POLICE AGENT ALL ALONG, AS IT FOUND OF ANDRÉ MARTY IN 1952.' }
    ]
  },
  professor: {
    id: 'lose_professor',
    title: 'THE FINDINGS',
    backgroundClass: 'bg-black',
    actors: [
      { characterId: 'professor', position: 'center', action: 'DEFEAT', direction: 1 }
    ],
    dialogue: [
      { speaker: 'PROFESSOR', text: 'Excellent. Student violence, observed at first hand. Now I need a control group.' },
      { speaker: 'NARRATOR', text: 'THE CONTROL GROUP DECLINED. IN MARCH 1968 HIS NANTERRE STUDENTS HAD PUT OUT A LEAFLET: WHY SOCIOLOGISTS?' }
    ]
  },
  maoist: {
    id: 'lose_maoist',
    title: 'SELF-CRITICISM',
    backgroundClass: 'bg-black',
    actors: [
      { characterId: 'maoist', position: 'center', action: 'DEFEAT', direction: 1 }
    ],
    dialogue: [
      { speaker: 'MAOIST', text: 'I lost because of my class origins. Also my footwork. Mainly my origins.' },
      { speaker: 'NARRATOR', text: 'BY 1977 HE WAS A NEW PHILOSOPHER, ON TELEVISION, EXPLAINING THE GULAG.' }
    ]
  },
  debord: {
    id: 'lose_debord',
    title: 'NATIONAL TREASURE',
    backgroundClass: 'bg-black',
    actors: [
      { characterId: 'debord', position: 'center', action: 'DEFEAT', direction: 1 }
    ],
    dialogue: [
      { speaker: 'DEBORD', text: 'Do what you like with the body. Only keep my papers out of the national library.' },
      { speaker: 'NARRATOR', text: 'IN 2009 THE FRENCH STATE DECLARED HIS ARCHIVE A NATIONAL TREASURE.' }
    ]
  }
};

export const SCENARIOS: Record<string, Scenario> = {
  // KHAYATI VS X
  khayati_vs_bureaucrat: {
    id: 'khayati_vs_bureaucrat',
    title: 'THE FACTORY GATE',
    backgroundClass: 'bg-slate-800',
    actors: [
      { characterId: 'khayati', position: 'left', action: 'IDLE', direction: 1 },
      { characterId: 'bureaucrat', position: 'right', action: 'ATTACK_RP', direction: -1 }
    ],
    dialogue: [
      { speaker: 'BUREAUCRAT', text: "The gates are locked for the workers' safety. They are inside, being represented." },
      { speaker: 'KHAYATI', text: 'We came to talk to them. Not to the man who answers for them.' },
      { speaker: 'BUREAUCRAT', text: 'Put your solidarity in writing. The Party will pass on a summary.' }
    ]
  },
  khayati_vs_professor: {
    id: 'khayati_vs_professor',
    title: 'THE INAUGURAL LECTURE',
    backgroundClass: 'bg-stone-900',
    actors: [
      { characterId: 'khayati', position: 'left', action: 'IDLE', direction: 1 },
      { characterId: 'professor', position: 'right', action: 'IDLE', direction: -1 }
    ],
    dialogue: [
      { speaker: 'PROFESSOR', text: 'I am surveying rebellious youth. Would you say you are very rebellious, or fairly?' },
      { speaker: 'KHAYATI', text: 'Put me down as "other". Your students brought something to your first lecture.' },
      { speaker: 'PROFESSOR', text: 'Tomatoes. I see. And would you describe them as symbolic?' },
      { speaker: 'KHAYATI', text: 'No. Ripe.' }
    ]
  },
  khayati_vs_maoist: {
    id: 'khayati_vs_maoist',
    title: 'THE SECTARIAN SPLIT',
    backgroundClass: 'bg-green-900',
    actors: [
      { characterId: 'khayati', position: 'left', action: 'IDLE', direction: 1 },
      { characterId: 'maoist', position: 'right', action: 'ATTACK_RP', direction: -1 }
    ],
    dialogue: [
      { speaker: 'MAOIST', text: 'I have left the university to serve the people. I start at the factory on Monday.' },
      { speaker: 'KHAYATI', text: 'Never work. It has been on a wall in the rue de Seine since 1953.' },
      { speaker: 'MAOIST', text: 'Hedonist! The Chairman swam the Yangtze at seventy-two!' },
      { speaker: 'KHAYATI', text: 'And you cannot cross the Seine without a line from Peking.' }
    ]
  },
  khayati_vs_debord: {
    id: 'khayati_vs_debord',
    title: 'THE RESIGNATION',
    backgroundClass: 'bg-black',
    actors: [
      { characterId: 'khayati', position: 'left', action: 'IDLE', direction: 1 },
      { characterId: 'debord', position: 'center', action: 'IDLE', direction: -1 }
    ],
    dialogue: [
      { speaker: 'DEBORD', text: 'Your resignation was accepted in 1969. You will find the door has not moved.' },
      { speaker: 'KHAYATI', text: 'Guy? I thought you were dead.' },
      { speaker: 'DEBORD', text: 'Since 1994. It has not affected my correspondence.' },
      { speaker: 'KHAYATI', text: 'Then put this in writing.' }
    ]
  },

  // BUREAUCRAT VS X
  bureaucrat_vs_khayati: {
    id: 'bureaucrat_vs_khayati',
    title: 'THE AUDIT',
    backgroundClass: 'bg-slate-800',
    actors: [
      { characterId: 'bureaucrat', position: 'left', action: 'IDLE', direction: 1 },
      { characterId: 'khayati', position: 'right', action: 'IDLE', direction: -1 }
    ],
    dialogue: [
      { speaker: 'BUREAUCRAT', text: 'Comrade Khayati. The union accounts show 10,000 pamphlets and no minutes.' },
      { speaker: 'KHAYATI', text: 'The minutes are in the pamphlet. You are in them.' },
      { speaker: 'BUREAUCRAT', text: 'Budapest sent us no minutes in 1956 either. The Party approved what happened next.' }
    ]
  },
  bureaucrat_vs_professor: {
    id: 'bureaucrat_vs_professor',
    title: 'CULTURAL POLICY',
    backgroundClass: 'bg-stone-800',
    actors: [
      { characterId: 'bureaucrat', position: 'left', action: 'IDLE', direction: 1 },
      { characterId: 'professor', position: 'right', action: 'IDLE', direction: -1 }
    ],
    dialogue: [
      { speaker: 'BUREAUCRAT', text: 'The Central Committee has read your study of the working class. We have corrections.' },
      { speaker: 'PROFESSOR', text: 'It is based on four hundred interviews with workers.' },
      { speaker: 'BUREAUCRAT', text: 'It is based on interviews? That is the first error. Next time, ask us what they think.' }
    ]
  },
  bureaucrat_vs_maoist: {
    id: 'bureaucrat_vs_maoist',
    title: 'TWO LINES',
    backgroundClass: 'bg-slate-700',
    actors: [
      { characterId: 'bureaucrat', position: 'left', action: 'IDLE', direction: 1 },
      { characterId: 'maoist', position: 'right', action: 'ATTACK_RP', direction: -1 }
    ],
    dialogue: [
      { speaker: 'MAOIST', text: 'Moscow has betrayed the revolution! Only Peking is correct!' },
      { speaker: 'BUREAUCRAT', text: 'Young man, I was correct about Moscow before you could read.' },
      { speaker: 'MAOIST', text: 'The East wind prevails over the West wind!' },
      { speaker: 'BUREAUCRAT', text: 'Then shut the window. We are in a meeting.' }
    ]
  },
  bureaucrat_vs_debord: {
    id: 'bureaucrat_vs_debord',
    title: 'BY TELEGRAM',
    backgroundClass: 'bg-black',
    actors: [
      { characterId: 'bureaucrat', position: 'left', action: 'IDLE', direction: 1 },
      { characterId: 'debord', position: 'center', action: 'IDLE', direction: -1 }
    ],
    dialogue: [
      { speaker: 'DEBORD', text: 'On May 17 we wired the Politburo in Moscow. "Shake in your shoes, bureaucrats."' },
      { speaker: 'BUREAUCRAT', text: 'It was received, stamped, and filed under "Youth, Miscellaneous".' },
      { speaker: 'DEBORD', text: 'It also said what you would be hanged with.' },
      { speaker: 'BUREAUCRAT', text: 'That part we forwarded to the capitalists. They filed it too.' }
    ]
  },

  // PROFESSOR VS X
  professor_vs_khayati: {
    id: 'professor_vs_khayati',
    title: 'OFFICE HOURS',
    backgroundClass: 'bg-stone-900',
    actors: [
      { characterId: 'professor', position: 'left', action: 'IDLE', direction: 1 },
      { characterId: 'khayati', position: 'right', action: 'IDLE', direction: -1 }
    ],
    dialogue: [
      { speaker: 'PROFESSOR', text: 'Mr. Khayati, you have not attended one lecture this year.' },
      { speaker: 'KHAYATI', text: 'I am not enrolled. Your students attended your first, with tomatoes.' },
      { speaker: 'PROFESSOR', text: 'I recorded them as a non-response.' }
    ]
  },
  professor_vs_bureaucrat: {
    id: 'professor_vs_bureaucrat',
    title: 'QUESTION ONE',
    backgroundClass: 'bg-slate-800',
    actors: [
      { characterId: 'professor', position: 'left', action: 'IDLE', direction: 1 },
      { characterId: 'bureaucrat', position: 'right', action: 'IDLE', direction: -1 }
    ],
    dialogue: [
      { speaker: 'PROFESSOR', text: 'Question one. Does the Party represent the workers: always, often, or sometimes?' },
      { speaker: 'BUREAUCRAT', text: 'There is no "sometimes" in the Party programme.' },
      { speaker: 'PROFESSOR', text: 'I shall put you down as "does not know".' }
    ]
  },
  professor_vs_maoist: {
    id: 'professor_vs_maoist',
    title: 'THE SEMINAR, OCCUPIED',
    backgroundClass: 'bg-green-900',
    actors: [
      { characterId: 'professor', position: 'left', action: 'IDLE', direction: 1 },
      { characterId: 'maoist', position: 'right', action: 'IDLE', direction: -1 }
    ],
    dialogue: [
      { speaker: 'MAOIST', text: 'No investigation, no right to speak!' },
      { speaker: 'PROFESSOR', text: 'I quite agree. I have a grant for exactly that.' },
      { speaker: 'MAOIST', text: 'The investigation is of YOU. Put on the paper hat.' },
      { speaker: 'PROFESSOR', text: 'May I keep it afterwards? For the departmental archive.' }
    ]
  },
  professor_vs_debord: {
    id: 'professor_vs_debord',
    title: 'THE COLLOQUIUM',
    backgroundClass: 'bg-black',
    actors: [
      { characterId: 'professor', position: 'left', action: 'IDLE', direction: 1 },
      { characterId: 'debord', position: 'center', action: 'IDLE', direction: -1 }
    ],
    dialogue: [
      { speaker: 'PROFESSOR', text: 'We are convening a colloquium on situationism. Would you give the keynote?' },
      { speaker: 'DEBORD', text: 'There is no such thing as situationism. The word was devised by people like you.' },
      { speaker: 'PROFESSOR', text: 'Marvellous. May I use that as the title?' },
      { speaker: 'DEBORD', text: 'No.' }
    ]
  },

  // MAOIST VS X
  maoist_vs_khayati: {
    id: 'maoist_vs_khayati',
    title: 'THE RECTIFICATION CAMPAIGN',
    backgroundClass: 'bg-green-900',
    actors: [
      { characterId: 'maoist', position: 'left', action: 'IDLE', direction: 1 },
      { characterId: 'khayati', position: 'right', action: 'IDLE', direction: -1 }
    ],
    dialogue: [
      { speaker: 'MAOIST', text: 'Comrade Khayati. The cell has read your pamphlet and prepared a criticism of it.' },
      { speaker: 'KHAYATI', text: 'How long is it?' },
      { speaker: 'MAOIST', text: 'Longer than the pamphlet. Sit down. We begin with your class origins.' },
      { speaker: 'KHAYATI', text: 'Begin with yours. Your cell was founded at the École normale supérieure.' }
    ]
  },
  maoist_vs_bureaucrat: {
    id: 'maoist_vs_bureaucrat',
    title: 'THE PARLIAMENTARY ROAD',
    backgroundClass: 'bg-slate-800',
    actors: [
      { characterId: 'maoist', position: 'left', action: 'IDLE', direction: 1 },
      { characterId: 'bureaucrat', position: 'right', action: 'IDLE', direction: -1 }
    ],
    dialogue: [
      { speaker: 'MAOIST', text: "You have taken the parliamentary road! Khrushchev's road!" },
      { speaker: 'BUREAUCRAT', text: 'It has a canteen. What does your road have?' },
      { speaker: 'MAOIST', text: 'The correct line!' },
      { speaker: 'BUREAUCRAT', text: 'We had that one until 1956, when Moscow changed it. You may have it secondhand.' }
    ]
  },
  maoist_vs_professor: {
    id: 'maoist_vs_professor',
    title: 'RE-EDUCATION',
    backgroundClass: 'bg-green-800',
    actors: [
      { characterId: 'maoist', position: 'left', action: 'IDLE', direction: 1 },
      { characterId: 'professor', position: 'right', action: 'IDLE', direction: -1 }
    ],
    dialogue: [
      { speaker: 'MAOIST', text: 'Professor, you will be sent to the countryside to learn from the peasants.' },
      { speaker: 'PROFESSOR', text: 'Mendras says there are none left. The End of the Peasants, 1967.' },
      { speaker: 'MAOIST', text: 'Then you will learn from the last one. Self-criticism. Now.' },
      { speaker: 'PROFESSOR', text: 'As a participant observer. I shall send him a questionnaire first.' }
    ]
  },
  maoist_vs_debord: {
    id: 'maoist_vs_debord',
    title: 'NO CHAIRMAN',
    backgroundClass: 'bg-black',
    actors: [
      { characterId: 'maoist', position: 'left', action: 'IDLE', direction: 1 },
      { characterId: 'debord', position: 'center', action: 'IDLE', direction: -1 }
    ],
    dialogue: [
      { speaker: 'MAOIST', text: 'Who is your Chairman? Whose thought do you study?' },
      { speaker: 'DEBORD', text: 'We had no chairman. I expelled everyone who looked likely.' },
      { speaker: 'MAOIST', text: 'No chairman? That is liberalism! I combat liberalism!' }
    ]
  },

  // DEBORD VS X
  debord_vs_khayati: {
    id: 'debord_vs_khayati',
    title: 'THE LETTER',
    backgroundClass: 'bg-black',
    actors: [
      { characterId: 'debord', position: 'left', action: 'IDLE', direction: 1 },
      { characterId: 'khayati', position: 'right', action: 'IDLE', direction: -1 }
    ],
    dialogue: [
      { speaker: 'DEBORD', text: 'Mustapha. You resigned. I had the letter half written, and you spoiled it.' },
      { speaker: 'KHAYATI', text: 'Send it anyway. You always do.' },
      { speaker: 'DEBORD', text: 'I shall. Consider this the postage.' }
    ]
  },
  debord_vs_bureaucrat: {
    id: 'debord_vs_bureaucrat',
    title: 'MEMBERSHIP',
    backgroundClass: 'bg-slate-800',
    actors: [
      { characterId: 'debord', position: 'left', action: 'IDLE', direction: 1 },
      { characterId: 'bureaucrat', position: 'right', action: 'IDLE', direction: -1 }
    ],
    dialogue: [
      { speaker: 'BUREAUCRAT', text: 'Comrade Debord. How many members has your International at present?' },
      { speaker: 'DEBORD', text: 'It varies with the post.' },
      { speaker: 'BUREAUCRAT', text: 'Ours would fill a stadium.' },
      { speaker: 'DEBORD', text: 'Then I have a great many letters to write.' }
    ]
  },
  debord_vs_professor: {
    id: 'debord_vs_professor',
    title: 'THE INTERVIEW',
    backgroundClass: 'bg-stone-900',
    actors: [
      { characterId: 'debord', position: 'left', action: 'IDLE', direction: 1 },
      { characterId: 'professor', position: 'right', action: 'IDLE', direction: -1 }
    ],
    dialogue: [
      { speaker: 'PROFESSOR', text: 'Mr. Debord, a few questions for my research on avant-gardes.' },
      { speaker: 'DEBORD', text: 'I do not give interviews.' },
      { speaker: 'PROFESSOR', text: 'Then how shall I know what you think?' },
      { speaker: 'DEBORD', text: 'It was published. You were meant to be insulted by it directly.' }
    ]
  },
  debord_vs_maoist: {
    id: 'debord_vs_maoist',
    title: 'THE PRO-CHINESE',
    backgroundClass: 'bg-green-900',
    actors: [
      { characterId: 'debord', position: 'left', action: 'IDLE', direction: 1 },
      { characterId: 'maoist', position: 'right', action: 'IDLE', direction: -1 }
    ],
    dialogue: [
      { speaker: 'MAOIST', text: 'Dare to struggle, dare to win!' },
      { speaker: 'DEBORD', text: 'You have dared neither. You have joined.' },
      { speaker: 'MAOIST', text: 'Joined? I have split from every organization since May!' }
    ]
  }
};
