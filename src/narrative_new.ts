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
    combo: ['MOVE ALONG', 'PAPERS', 'GASSED', 'IN THE VAN', 'ORDER RESTORED'],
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
    combo: ['SPOTTED', 'TESTED', 'LICENSED', 'ON T-SHIRTS', 'ANNIVERSARY'],
    specials: ['Poster Reprint', 'Hard Sell', 'Product Launch'],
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
    ['ISOU', 'That explains why he sent them all to the countryside.'],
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
