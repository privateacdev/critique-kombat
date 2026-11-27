// Player-facing text for the four new CPU opponents: the CRS riot cop,
// André Breton, Isidore Isou, and the Recuperator. Roster text and finishers
// in NEW_CHARACTERS; pre-fight scenes in NEW_SCENARIOS, keyed
// `${player}_vs_${opponent}` for the five playable characters.

import type { Scenario } from './narrative';

export interface NewCharacterText {
  name: string;
  shortName: string;
  archetype: string;
  meter: string;
  combo: string[];
  specials: [string, string, string]; // projectile, rushing strike, anti-air / launcher
  finisher: { critique: string; final: string; moveName: string };
}

export const NEW_CHARACTERS: Record<string, NewCharacterText> = {
  crs: {
    name: 'CRS Riot Cop',
    shortName: 'CRS',
    archetype: 'Poster Boy',
    meter: 'Tear Gas',
    combo: ['RECTOR CALLED', 'GAY-LUSSAC', 'BEAUJON', 'JUNE 12 DECREE', 'ASPHALTED'],
    specials: ['Tear Gas Canister', 'Clear Gay-Lussac', 'Off the Barricade'],
    finisher: {
      critique: 'BENEATH THE PAVING STONES, THE BEACH. WE LOOKED: IT IS SAND, FOR BEDDING THE STONES. THE CITY IS POURING ASPHALT ON TOP. LIE STILL. YOU ARE THE ROADBED.',
      final: 'NOTHING TO SEE',
      moveName: 'Resurfacing',
    },
  },
  breton: {
    name: 'André Breton',
    shortName: 'BRETON',
    archetype: 'Pope of Surrealism',
    meter: 'Objective Chance',
    combo: ['AUTOMATIC', 'DICTATED', 'CONVULSIVE', 'PUT ON TRIAL', 'EXCOMMUNICATED'],
    specials: ['Exquisite Corpse', 'Into the Crowd', 'Second Manifesto'],
    finisher: {
      critique: 'BEAUTY WILL BE CONVULSIVE OR WILL NOT BE AT ALL. YOU ARE CONVULSING. IT IS NOT BEAUTIFUL. YOU ARE EXPELLED.',
      final: 'NOT AT ALL',
      moveName: 'Fixed-Explosive',
    },
  },
  isou: {
    name: 'Isidore Isou',
    shortName: 'ISOU',
    archetype: 'Already Did That',
    meter: 'Priority Claims',
    combo: ['LETTERS', 'HYPERGRAPHIC', 'DISCREPANT', 'PLAGIARIZED', 'MESSIAH'],
    specials: ['Slime and Eternity', 'Uprising of Youth', 'Discrepant Cut'],
    finisher: {
      critique: 'TZARA DESTROYED THE WORD. I REDUCED IT TO LETTERS. NOW I REDUCE YOU. ANYONE WHO CLAIMS TO HAVE DONE THIS FIRST IS PLAGIARIZING ME.',
      final: 'ISOU WAS FIRST',
      moveName: 'Chiseling Phase',
    },
  },
  recuperator: {
    name: 'The Recuperator',
    shortName: 'RECUPERATOR',
    archetype: 'Sells It Back to You',
    meter: 'Recuperation',
    combo: ['PRO-SITU', 'GALLIMARD', 'POMPIDOU 1989', 'TREASURE 2009', 'BNF SHOW 2013'],
    specials: ['Poster Reprint', 'Publicis Pitch', 'Tenth Anniversary'],
    finisher: {
      critique: 'BE REALISTIC, DEMAND THE IMPOSSIBLE. YOU DID, AND WE STOCK IT IN THREE SIZES. YOUR REVOLT IS SOLD BACK TO YOU. ALLOW TEN YEARS FOR DELIVERY.',
      final: 'SOLD OUT',
      moveName: 'Commemoration',
    },
  },
};

const scene = (id: string, title: string, dialogue: [string, string][]): Scenario => ({
  id,
  title,
  backgroundClass: '',
  actors: [],
  dialogue: dialogue.map(([speaker, text]) => ({ speaker, text })),
});

export const NEW_SCENARIOS: Record<string, Scenario> = {
  // VS CRS
  khayati_vs_crs: scene('khayati_vs_crs', 'THE RANKING', [
    ['CRS', 'Student. The most despised creature in France.'],
    ['KHAYATI', 'After the policeman and the priest. I did the ranking myself, in 1966.'],
    ['CRS', 'Then tonight I defend my title.'],
  ]),
  bureaucrat_vs_crs: scene('bureaucrat_vs_crs', 'JURISDICTION', [
    ['CRS', 'May 17. Students are marching on Billancourt. My orders are to stop them at the gate.'],
    ['BUREAUCRAT', 'Too late. Our stewards shut the gates before they arrived.'],
    ['CRS', 'That is police work.'],
    ['BUREAUCRAT', 'Then file a grievance with your union. We will represent you.'],
  ]),
  professor_vs_crs: scene('professor_vs_crs', 'MAY 3, THE COURTYARD', [
    ['PROFESSOR', 'For my study of May 3. In the courtyard of the Sorbonne, who started it?'],
    ['CRS', 'The rector. He sent for us.'],
    ['PROFESSOR', 'I cannot write that down. He chairs my committee.'],
  ]),
  maoist_vs_crs: scene('maoist_vs_crs', 'RUE GAY-LUSSAC', [
    ['MAOIST', 'On May 10 our organization judged the barricades a petty-bourgeois provocation.'],
    ['CRS', 'I was on the rue Gay-Lussac all night. I did not see you.'],
    ['MAOIST', 'Of course not. We were with the workers, in the suburbs.'],
    ['CRS', 'Then you missed the gas. I saved you some.'],
  ]),
  debord_vs_crs: scene('debord_vs_crs', 'DÉRIVE', [
    ['CRS', 'Move along.'],
    ['DEBORD', 'I am. It is a technique of rapid passage through varied ambiances.'],
    ['CRS', 'Then pass rapidly. This ambiance is closed.'],
  ]),

  // VS BRETON
  khayati_vs_breton: scene('khayati_vs_breton', 'CAPTIVE WORDS', [
    ['BRETON', 'Words make love. I wrote that in 1922.'],
    ['KHAYATI', 'Words work, on behalf of the dominant organization of life. I wrote that in 1966.'],
    ['BRETON', 'Then set them free. Let them write themselves, automatically.'],
    ['KHAYATI', 'Words that work automatically. The bosses call that automation.'],
  ]),
  bureaucrat_vs_breton: scene('bureaucrat_vs_breton', 'THE GAS CELL', [
    ['BUREAUCRAT', "Comrade Breton. In 1927 the gas workers' cell asked you for a report on Italy."],
    ['BRETON', 'Statistics only. Steel output, and no ideology. I could not bring myself to do it.'],
    ['BUREAUCRAT', 'You were expelled in 1933. The report is still on the agenda.'],
  ]),
  professor_vs_breton: scene('professor_vs_breton', 'THE RESEARCH BUREAU', [
    ['PROFESSOR', 'Monsieur Breton. Your Bureau of Surrealist Research, 1924. What was the method?'],
    ['BRETON', 'Psychic automatism in its pure state.'],
    ['PROFESSOR', "I shall code that as 'no method'."],
    ['BRETON', 'I have expelled better men for less.'],
  ]),
  maoist_vs_breton: scene('maoist_vs_breton', "YAN'AN OR MEXICO", [
    ['MAOIST', 'Art must serve the workers, peasants, and soldiers. The Chairman said so at Yan\'an in 1942.'],
    ['BRETON', 'In Mexico in 1938, Trotsky and I wrote that art takes orders from no one.'],
    ['MAOIST', 'A Trotskyist! That is worse than a poet!'],
  ]),
  debord_vs_breton: scene('debord_vs_breton', 'THESIS 191', [
    ['BRETON', 'Monsieur Debord. They call you the pope of the SI. The title is taken.'],
    ['DEBORD', 'Thesis 191. Surrealism wanted to realize art without suppressing it.'],
    ['BRETON', 'And the situationists?'],
    ['DEBORD', 'In 1962 we excluded the painters. It saved a great deal of time.'],
  ]),

  // VS ISOU
  khayati_vs_isou: scene('khayati_vs_isou', 'THE YOUTH QUESTION', [
    ['ISOU', 'The uprising of youth! I predicted all of this in 1949. The young are outside the economy.'],
    ['KHAYATI', 'Youth is not a class, Monsieur Isou. It is a market.'],
    ['ISOU', 'Then who will rise?'],
    ['KHAYATI', 'The workers. Some of them are even young.'],
  ]),
  bureaucrat_vs_isou: scene('bureaucrat_vs_isou', 'EXTERNALS', [
    ['BUREAUCRAT', 'Monsieur Isou. The Party represents the working class.'],
    ['ISOU', 'Workers and bosses are both insiders. The young are outside. I call them externals.'],
    ['BUREAUCRAT', 'Externals. Very good. External persons will be escorted from the premises.'],
  ]),
  professor_vs_isou: scene('professor_vs_isou', 'THE FOOTNOTE', [
    ['PROFESSOR', 'I am researching the youth revolt of 1968. Do you have a view?'],
    ['ISOU', 'I published it in 1949. You are nineteen years late.'],
    ['PROFESSOR', 'Fascinating. May I put you in a footnote?'],
    ['ISOU', 'I am the text. Everyone since 1945 is the footnote.'],
  ]),
  maoist_vs_isou: scene('maoist_vs_isou', 'RED GUARDS', [
    ['MAOIST', 'The Red Guards prove it. The Chairman trusts the young!'],
    ['ISOU', 'They prove he read me. Uprising of Youth, 1949. I was seventeen years ahead.'],
    ['MAOIST', 'The Chairman does not read Romanian poets!'],
    ['ISOU', 'I write in French. He has plagiarized me without reading a word. Even I never managed that.'],
  ]),
  debord_vs_isou: scene('debord_vs_isou', 'NO MORE FLAT FEET', [
    ['ISOU', 'You were nineteen when you saw my film at Cannes. Everything you have is Lettrist.'],
    ['DEBORD', 'In 1952 you disowned our Chaplin tract in Combat. Everything after that is mine.'],
    ['ISOU', 'Chaplin is a genius. One genius does not insult another.'],
    ['DEBORD', 'Then relax. Nobody here is insulting a genius.'],
  ]),

  // VS RECUPERATOR
  khayati_vs_recuperator: scene('khayati_vs_recuperator', 'DISTRIBUTION', [
    ['RECUPERATOR', 'Ten thousand copies, handed out free at the opening ceremony. Who did your distribution?'],
    ['KHAYATI', 'The student union. It paid for everything, then moved to dissolve itself.'],
    ['RECUPERATOR', 'A client who pays and then disappears. Can I have their number?'],
  ]),
  bureaucrat_vs_recuperator: scene('bureaucrat_vs_recuperator', 'GRENELLE', [
    ['BUREAUCRAT', 'The Grenelle accords. Thirty-five percent on the minimum wage. Sell that.'],
    ['RECUPERATOR', 'Billancourt booed it on May 27. Your product has an image problem.'],
    ['BUREAUCRAT', 'Workers are not consumers. They are represented.'],
    ['RECUPERATOR', 'Same thing. We at least ask them first.'],
  ]),
  professor_vs_recuperator: scene('professor_vs_recuperator', 'MARKET RESEARCH', [
    ['PROFESSOR', 'My survey shows that the young reject consumer society.'],
    ['RECUPERATOR', 'Marvelous. How many of them?'],
    ['PROFESSOR', 'Eighty-one percent.'],
    ['RECUPERATOR', 'That is the biggest market I have ever seen.'],
  ]),
  maoist_vs_recuperator: scene('maoist_vs_recuperator', 'THE FALL CATALOG', [
    ['RECUPERATOR', 'The jacket, the badge, the little red book. Who does your styling?'],
    ['MAOIST', 'It is the uniform of the masses!'],
    ['RECUPERATOR', 'Then the masses are in our fall catalog.'],
  ]),
  debord_vs_recuperator: scene('debord_vs_recuperator', 'FREE REPRODUCTION', [
    ['RECUPERATOR', 'Your journal says its texts may be reproduced freely, even without credit.'],
    ['DEBORD', 'It was written for revolutionaries.'],
    ['RECUPERATOR', 'It does not say so. Our lawyers checked.'],
    ['DEBORD', 'Then this copy I deliver by hand.'],
  ]),
};

// Pre-fight scenes for the four new characters as players, keyed
// `${player}_vs_${opponent}`. The fight against Debord is the last on the ladder.
export const NEW_PLAYER_SCENARIOS: Record<string, Scenario> = {
  // CRS VS X
  crs_vs_bureaucrat: scene('crs_vs_bureaucrat', 'CRS SS, 1948', [
    ['CRS', 'CRS SS. The students chant it every night. Your miners made it up in 1948.'],
    ['BUREAUCRAT', 'The Party has not authorized the students to use it.'],
    ['CRS', 'Then we have the same grievance. You take the left arm.'],
  ]),
  crs_vs_professor: scene('crs_vs_professor', 'PARTICIPANT OBSERVER', [
    ['PROFESSOR', 'Sociology, Nanterre. I am on the boulevard as a participant observer.'],
    ['CRS', 'Participating with which side?'],
    ['PROFESSOR', 'Neither. I observe from the middle.'],
    ['CRS', 'The middle is where the gas goes.'],
  ]),
  crs_vs_recuperator: scene('crs_vs_recuperator', 'POSTER BOY', [
    ['RECUPERATOR', 'The poster with SS on your shield. Collectors fight over it.'],
    ['CRS', 'It is my face. Where is my share?'],
    ['RECUPERATOR', 'Nobody on a poster gets paid. Ask the workers on the other ones.'],
  ]),
  crs_vs_khayati: scene('crs_vs_khayati', 'IN THE BUS', [
    ['CRS', 'Six hours in the bus, waiting for orders. Someone left your pamphlet on the seat.'],
    ['KHAYATI', 'Then you know where you rank.'],
    ['CRS', 'I never got that far. The title took six hours.'],
  ]),
  crs_vs_maoist: scene('crs_vs_maoist', 'THE JUNE 12 DECREE', [
    ['CRS', 'June 12. The Minister dissolved your organization by decree, on one page with the Trotskyists.'],
    ['MAOIST', 'With the Trotskyists? That is a provocation!'],
    ['CRS', 'He used the 1936 law against the fascist leagues. The Trotskyists are your better company.'],
  ]),
  crs_vs_isou: scene('crs_vs_isou', 'THE ORGANIZER', [
    ['CRS', 'Monsieur Isou. You say you predicted this riot in 1949.'],
    ['ISOU', 'The Uprising of Youth. Every barricade in Paris is my idea.'],
    ['CRS', 'Then you are the organizer. In the van.'],
    ['ISOU', 'I said the idea. The paving stones are plagiarism.'],
  ]),
  crs_vs_breton: scene('crs_vs_breton', 'THE SIMPLEST ACT', [
    ['CRS', 'Second Manifesto. The simplest surrealist act: into the street, revolvers in hand, fire into the crowd.'],
    ['BRETON', 'An image, officer. Nobody was meant to do it.'],
    ['CRS', 'I face the crowd every night with orders not to fire. And they call me the brute.'],
  ]),
  crs_vs_debord: scene('crs_vs_debord', 'RUE DE SEINE', [
    ['CRS', 'Never work. Rue de Seine, 1953. The Ministry has wanted the author ever since.'],
    ['DEBORD', 'Fifteen years on one sentence. You are the only reader who has never missed a day.'],
    ['CRS', 'I am on overtime. Tonight you sign it.'],
  ]),

  // BRETON VS X
  breton_vs_bureaucrat: scene('breton_vs_bureaucrat', 'THE CONGRESS, 1935', [
    ['BRETON', 'Ehrenburg wrote that we surrealists cared only for dreams and pederasty. I slapped him in the street.'],
    ['BUREAUCRAT', 'And the Congress struck you from the speakers. Éluard read your text late on the last night.'],
    ['BRETON', 'Tonight I speak first.'],
  ]),
  breton_vs_professor: scene('breton_vs_professor', 'WHO AM I?', [
    ['PROFESSOR', 'Question one. Who are you? Please tick one box.'],
    ['BRETON', 'Who am I? It is the first line of Nadja. A whole book did not settle it.'],
    ['PROFESSOR', 'I shall tick "other". It is my largest category.'],
  ]),
  breton_vs_recuperator: scene('breton_vs_recuperator', 'AVIDA DOLLARS', [
    ['RECUPERATOR', 'We hired your Dalí for Lanvin chocolate. On television he says he is crazy about it.'],
    ['BRETON', 'He is not mine. I put him on trial in 1934. A few years later I renamed him Avida Dollars.'],
    ['RECUPERATOR', 'We know. That is why he was available.'],
  ]),
  breton_vs_khayati: scene('breton_vs_khayati', 'STRASBOURG, 1966', [
    ['BRETON', 'A student scandal, a court case, the papers in uproar. I could have used you in 1925.'],
    ['KHAYATI', 'You died in September. We started in November. It seemed polite to wait.'],
    ['BRETON', 'Polite. I would have expelled you for that alone.'],
  ]),
  breton_vs_maoist: scene('breton_vs_maoist', 'DICTATION', [
    ['MAOIST', "I recite the Chairman's quotations every morning. I no longer need to think about them."],
    ['BRETON', 'Dictation of thought, free of any control by reason. I defined surrealism that way in 1924.'],
    ['MAOIST', 'Slander! I have never dreamed in my life!'],
  ]),
  breton_vs_isou: scene('breton_vs_isou', 'POPE AND MESSIAH', [
    ['BRETON', 'They call me the pope of surrealism. You announced yourself as the messiah.'],
    ['ISOU', 'Gallimard, 1947. A messiah outranks a pope.'],
    ['BRETON', 'Popes outlast messiahs. It is the whole history of the Church.'],
    ['ISOU', 'I outlived you by forty years.'],
  ]),
  breton_vs_crs: scene('breton_vs_crs', 'THE GOLD OF TIME', [
    ['BRETON', 'Officer, I have come back for May. The walls say power to the imagination.'],
    ['CRS', 'Papers.'],
    ['BRETON', 'Batignolles cemetery, 1966. My stone says I seek the gold of time.'],
    ['CRS', 'Gold. Turn out your pockets.'],
  ]),
  breton_vs_debord: scene('breton_vs_debord', 'BITTER VICTORY', [
    ['BRETON', 'Your first issue, 1958. The bitter victory of surrealism. Tell me what I won.'],
    ['DEBORD', 'The shop windows. Your dreams sell perfume now, and they shock nobody.'],
    ['BRETON', 'So you inherited nothing from me.'],
    ['DEBORD', 'One thing. The expulsions. We kept them in good repair.'],
  ]),

  // ISOU VS X
  isou_vs_bureaucrat: scene('isou_vs_bureaucrat', 'NUCLEAR ECONOMICS', [
    ['ISOU', 'My Treatise on Nuclear Economics, 1949. It corrects Marx on every page.'],
    ['BUREAUCRAT', 'The Party opposes the bomb. We collected the signatures in 1950.'],
    ['ISOU', 'Nuclear as in nucleus. The young are the nucleus, not the workers.'],
    ['BUREAUCRAT', 'Then we oppose the young as well. Sign here.'],
  ]),
  isou_vs_professor: scene('isou_vs_professor', 'DISCREPANT LECTURE', [
    ['ISOU', 'Your slides have nothing to do with what you are saying.'],
    ['PROFESSOR', 'The projectionist mixed up the trays. I went on regardless.'],
    ['ISOU', 'Sound and image apart. Discrepant cinema, 1951. You owe me a royalty.'],
  ]),
  isou_vs_recuperator: scene('isou_vs_recuperator', 'THE DETERGENT BOX', [
    ['RECUPERATOR', 'The new detergent box. Big letters, scrambled, no words. Very modern.'],
    ['ISOU', 'Lettrism! 1945! That is plagiarism!'],
    ['RECUPERATOR', 'Would you prefer that we stopped?'],
    ['ISOU', 'I would prefer my name on the box.'],
  ]),
  isou_vs_khayati: scene('isou_vs_khayati', 'THIRD GENERATION', [
    ['ISOU', 'Debord was my disciple. You were his. That makes you a Lettrist, third generation.'],
    ['KHAYATI', 'Then I keep the family tradition. Each generation walks out on the last.'],
    ['ISOU', 'Ingratitude is also my invention.'],
  ]),
  isou_vs_maoist: scene('isou_vs_maoist', 'A HUNDRED SCHOOLS', [
    ['ISOU', 'Let a hundred schools of thought contend. The Chairman, 1956. Ninety-nine of them copied me.'],
    ['MAOIST', 'In 1957 the Party pulled up the poisonous weeds!'],
    ['ISOU', 'Good. Leave the hundredth.'],
  ]),
  isou_vs_breton: scene('isou_vs_breton', 'DOWN TO THE LETTER', [
    ['ISOU', 'Dada broke the word. Surrealism only shuffled the sentences. I went down to the letter.'],
    ['BRETON', 'And the next young man will go down to the dot, and call you old.'],
    ['ISOU', 'The dot is mine already. Hypergraphics, 1950.'],
  ]),
  isou_vs_crs: scene('isou_vs_crs', 'INTERNALS', [
    ['ISOU', 'Officer, you look twenty. The young are outside the economy. You belong with us.'],
    ['CRS', 'Twenty-four. I have a salary, a pension, and a bed in barracks.'],
    ['ISOU', 'Then you are the old man here. In my Treatise the young are whoever has no place yet, at any age.'],
  ]),
  isou_vs_debord: scene('isou_vs_debord', 'THESIS 207', [
    ['ISOU', 'Thesis 207. Plagiarism is necessary. You printed that to keep everything you took from me.'],
    ['DEBORD', 'I took that sentence from Lautréamont, too, without credit. I was being consistent.'],
    ['ISOU', 'Then you admit you are a thief!'],
    ['DEBORD', 'Progress implies it. You stayed behind in 1952, defending Chaplin.'],
  ]),

  // RECUPERATOR VS X
  recuperator_vs_bureaucrat: scene('recuperator_vs_bureaucrat', 'THE MERGER', [
    ['RECUPERATOR', 'Debord says you are the concentrated spectacle and I am the diffuse. Let us talk merger.'],
    ['BUREAUCRAT', 'The Party never merges. It absorbs, and issues a communiqué.'],
    ['RECUPERATOR', 'Too late. In 1988 he said we had merged already. He called it the integrated spectacle.'],
  ]),
  recuperator_vs_professor: scene('recuperator_vs_professor', 'FIRST TO MARKET', [
    ['RECUPERATOR', 'A book on May? The barricades are still warm. I need six months for a campaign.'],
    ['PROFESSOR', 'Mine is at the printer. I wrote it during the strike. Nobody was teaching.'],
    ['RECUPERATOR', 'You beat me to market. That has never happened.'],
  ]),
  recuperator_vs_khayati: scene('recuperator_vs_khayati', 'THE MARKET STUDY', [
    ['RECUPERATOR', 'Your pamphlet calls the student a model consumer of culture. Accurate, detailed, and free.'],
    ['KHAYATI', 'It was a declaration of war.'],
    ['RECUPERATOR', 'So is every good market study. I had it bound for the board.'],
  ]),
  recuperator_vs_maoist: scene('recuperator_vs_maoist', 'LA CHINOISE', [
    ['RECUPERATOR', 'Godard put your cell in La Chinoise. Red books on every shelf. The look is everywhere.'],
    ['MAOIST', 'La Chinoise is a petty-bourgeois caricature!'],
    ['RECUPERATOR', 'It is still showing. Your cell has split twice since it opened.'],
  ]),
  recuperator_vs_isou: scene('recuperator_vs_isou', 'NEW AND IMPROVED', [
    ['RECUPERATOR', 'New. The best word in advertising. You have claimed it for everything since 1945.'],
    ['ISOU', 'Because I was first. Every time.'],
    ['RECUPERATOR', 'Then you are not an avant-garde, Monsieur Isou. You are a product launch.'],
  ]),
  recuperator_vs_breton: scene('recuperator_vs_breton', 'BRAINSTORMING', [
    ['RECUPERATOR', 'At the agency we brainstorm. Everyone says whatever comes into his head, and nobody may criticize.'],
    ['BRETON', 'Automatic writing. Soupault and I wrote The Magnetic Fields that way in 1919.'],
    ['RECUPERATOR', 'Same method. We bill by the hour.'],
  ]),
  recuperator_vs_crs: scene('recuperator_vs_crs', 'THE PAVING STONES', [
    ['RECUPERATOR', 'The city is asphalting the boulevard Saint-Michel. I have bought all the paving stones.'],
    ['CRS', 'They were evidence. Half of them hit my company.'],
    ['RECUPERATOR', 'Then they are signed. Those go for double.'],
  ]),
  recuperator_vs_debord: scene('recuperator_vs_debord', 'GALLIMARD, 1992', [
    ['RECUPERATOR', 'Gallimard, 1992. After everything, you signed with the biggest house in Paris.'],
    ['DEBORD', 'With a new preface. It says the book was written deliberately to harm spectacular society.'],
    ['RECUPERATOR', 'We loved it. Harm tests beautifully. We are putting it on the back cover.'],
  ]),
};

const loseScene = (player: string, title: string, dialogue: [string, string][]): Scenario => ({
  id: `lose_${player}`,
  title,
  backgroundClass: 'bg-black',
  actors: [{ characterId: player, position: 'center', action: 'DEFEAT', direction: 1 }],
  dialogue: dialogue.map(([speaker, text]) => ({ speaker, text })),
});

// Lose screens for the four new players, keyed by player id.
export const NEW_LOSE_SCENARIOS: Record<string, Scenario> = {
  crs: loseScene('crs', 'BY MORNING', [
    ['CRS', 'Move along. There is nothing to see.'],
    ['NARRATOR', 'THE ATELIER POPULAIRE HAD IT ON A POSTER BY MORNING, WITH SS ON THE SHIELD.'],
  ]),
  breton: loseScene('breton', 'THE LAST MEETING', [
    ['BRETON', 'Call the group to the café. Tonight we put the winner on trial.'],
    ['NARRATOR', 'THE GROUP OUTLIVED HIM BY THREE YEARS. IN 1969 IT ANNOUNCED ITS OWN END IN LE MONDE.'],
  ]),
  isou: loseScene('isou', 'FIRST TO LOSE', [
    ['ISOU', 'I predicted this defeat in 1949. I was the first to lose.'],
    ['NARRATOR', 'HE HAS FILED A PRIORITY CLAIM ON THE WINNER. THE WINNER IS NOW A LETTRIST.'],
  ]),
  recuperator: loseScene('recuperator', 'LIMITED EDITION', [
    ['RECUPERATOR', 'Wonderful. A defeat, with photographs. Give it ten years and it is an anniversary.'],
    ['NARRATOR', 'BY MORNING IT WAS ON A T-SHIRT. HE OWNED THE RIGHTS.'],
  ]),
};

// Endings for every player but Debord (his is in content.ts endingFor), keyed by
// player id. Spoken after beating Debord, the last boss.
export const ENDINGS: Record<string, Scenario> = {
  khayati: scene('ending_khayati', 'DOUBLE MEMBERSHIP', [
    ['DEBORD', 'You have beaten everyone. That makes you the organization.'],
    ['KHAYATI', 'So I am finally free?'],
    ['DEBORD', 'No. You are just a high score. And you have joined an arcade. We forbid double membership.'],
    ['NARRATOR', 'IN 1969 KHAYATI RESIGNED FROM THE SI TO JOIN THE DEMOCRATIC FRONT IN JORDAN. ONE MEMBERSHIP AT A TIME.'],
  ]),
  bureaucrat: scene('ending_bureaucrat', 'RESUMPTION OF WORK', [
    ['DEBORD', 'You have beaten the last of us. Whom will you represent now?'],
    ['BUREAUCRAT', 'The victory. It is too important to leave to the people who won it.'],
    ['DEBORD', 'Millions struck in May without asking you. You negotiated them back to work.'],
    ['BUREAUCRAT', 'Thirty-five percent on the minimum wage. They may thank us in writing.'],
    ['NARRATOR', 'IN THE JUNE 1968 ELECTIONS THE PCF LOST MORE THAN HALF ITS SEATS. THE MINUTES RECORD A VICTORY.'],
  ]),
  professor: scene('ending_professor', 'THE CASE STUDY', [
    ['DEBORD', 'So the sociologist wins. I suppose you will write it up.'],
    ['PROFESSOR', 'It is written. The situationists, a case study. You are chapter four.'],
    ['DEBORD', 'You never had one answer from me. Not one.'],
    ['PROFESSOR', 'Non-response is data, Monsieur Debord. It is my longest chapter.'],
    ['NARRATOR', 'IN 2013 THE BIBLIOTHÈQUE NATIONALE MOUNTED A DEBORD EXHIBITION. THE CATALOGUE HAS FOOTNOTES.'],
  ]),
  maoist: scene('ending_maoist', 'THE NEXT LINE', [
    ['DEBORD', 'You have won. Your line is correct, until the next one.'],
    ['MAOIST', 'I owe the cell a self-criticism. To win alone is individualism.'],
    ['DEBORD', 'In 1967 we wrote that your Cultural Revolution was a quarrel between bureaucrats.'],
    ['MAOIST', 'Slander! Which faction told you?'],
    ['NARRATOR', 'IN 1973 THE GAUCHE PROLÉTARIENNE DISSOLVED ITSELF. THE SI HAD DONE IT THE YEAR BEFORE.'],
  ]),
  crs: scene('ending_crs', 'END OF SHIFT', [
    ['DEBORD', 'You stayed to the end. Only the police stay to the end.'],
    ['CRS', 'I am paid to. Overtime from midnight. Who takes you off my hands?'],
    ['DEBORD', 'Nobody. We dissolved ourselves in 1972. You have arrested an organization that does not exist.'],
    ['CRS', 'Then I file it under order restored.'],
    ['NARRATOR', 'THE CRS WAS FOUNDED IN DECEMBER 1944. IT HAS RESTORED ORDER EVERY YEAR SINCE.'],
  ]),
  breton: scene('ending_breton', 'THE TRIAL OF DEBORD', [
    ['DEBORD', 'You won, Monsieur Breton. Will you put me on trial, or expel me first?'],
    ['BRETON', 'Both. In 1921 we tried Barrès without him. You may stay seated.'],
    ['DEBORD', 'We kept your expulsions and threw out the painters in 1962. Which do you want back?'],
    ['BRETON', 'The expulsions. The paintings are already in the museums.'],
    ['NARRATOR', 'IN 2003 HIS COLLECTION WAS AUCTIONED IN PARIS. THE WALL OF HIS STUDIO WENT TO THE POMPIDOU CENTRE.'],
  ]),
  isou: scene('ending_isou', 'PRIORITY CLAIM', [
    ['DEBORD', 'You won, Isou. I expect you predicted it.'],
    ['ISOU', 'In 1949. I also predicted your International, your films, and this exact victory.'],
    ['DEBORD', 'We left you in 1952, over a Chaplin tract. You have been predicting us ever since.'],
    ['ISOU', 'Then I am first again. The first man you ever left.'],
    ['NARRATOR', 'ISOU OUTLIVED DEBORD BY THIRTEEN YEARS. IN 2019 THE POMPIDOU CENTRE GAVE HIM A RETROSPECTIVE.'],
  ]),
  recuperator: scene('ending_recuperator', 'THE CAMPAIGN', [
    ['DEBORD', 'So the advertising man wins. What will you do with me?'],
    ['RECUPERATOR', 'Your 221 theses, one a day on a calendar. That covers most of a year.'],
    ['DEBORD', 'I wrote that the spectacle is capital accumulated until it becomes an image.'],
    ['RECUPERATOR', 'The best brief I have ever read. Thesis 34 goes on the cover.'],
    ['NARRATOR', 'SINCE 2002 THE CITY OF PARIS HAS LAID A BEACH ON THE SEINE EVERY SUMMER. THE PAVING STONES STAY PUT.'],
  ]),
};

// The announcer's "finish him" call, keyed by the WINNING character's id.
export const FINISH_CALLS: Record<string, string> = {
  debord: 'EXCLUDE HIM!',
  khayati: 'DISSOLVE HIM!',
  bureaucrat: 'LIQUIDATE HIM!',
  professor: 'SURVEY HIM!',
  maoist: 'SEND HIM DOWN!',
  crs: 'IN THE VAN!',
  breton: 'TRY HIM!',
  isou: 'CHISEL HIM!',
  recuperator: 'SELL HIM BACK!',
};
