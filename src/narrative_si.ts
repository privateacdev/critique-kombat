// Player-facing text for the SI's first two women: Michèle Bernstein and
// Jacqueline de Jong. Same shapes and keys as narrative_new.ts: roster text
// and finishers in SI_CHARACTERS; pre-fight scenes in SI_SCENARIOS, keyed
// `${player}_vs_${opponent}`, for every pairing with either of them in both
// directions; lose scenes, endings (spoken after beating Debord) and the
// announcer's finish calls keyed by the winner.
//
// Text from docs/review/TEXT_SI_WOMEN.md (Nov 27, 2026), with its fact table
// and the list of claims to check before release.

import type { Scenario } from './narrative';
import type { NewCharacterText } from './narrative_new';

export const SI_CHARACTERS: Record<string, NewCharacterText> = {
  bernstein: {
    name: 'Michèle Bernstein',
    shortName: 'BERNSTEIN',
    archetype: 'One Plot, Two Novels',
    meter: 'Royalties',
    combo: ['COSIO, 5 TO 1', 'NO LENIENCY', 'SAGAN STYLE', 'LACLOS PLOT', 'TOLD TWICE'],
    specials: ['Toy Soldier', "All the King's Horses", 'La Nuit'],
    finisher: {
      critique: 'IN MY NOVEL A GIRL ASKS GILLES WHAT HE DOES. I REIFY, HE SAYS. IT IS A SERIOUS JOB. TONIGHT IT IS MINE. YOU ARE NOW A BIG BOOK ON A BIG TABLE. NOBODY WILL OPEN YOU.',
      final: 'REIFIED',
      moveName: 'A Serious Job',
    },
  },
  dejong: {
    name: 'Jacqueline de Jong',
    shortName: 'DE JONG',
    archetype: 'Kept the Title',
    meter: 'Topology',
    combo: ['SECTION OF ONE', 'GÖTEBORG', 'DEFENDED SPUR', 'EXPELLED', 'ISSUE ONE'],
    specials: ['Steel Ball', 'Defend SPUR', 'Knot Issue'],
    finisher: {
      critique: 'ISSUE SEVEN OF MY MAGAZINE WAS TO BE ON PINBALL. THE PINBALL MACHINE IS EXTREMELY TOPOLOGICAL. I NEVER HAD THE MONEY TO PRINT IT. YOU ARE THE BALL. NO EXTRA BALL.',
      final: 'TILT',
      moveName: 'The Pinball Issue',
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

export const SI_SCENARIOS: Record<string, Scenario> = {
  // BERNSTEIN VS X
  bernstein_vs_khayati: scene('bernstein_vs_khayati', 'TWO WAYS TO PAY A PRINTER', [
    ['BERNSTEIN', 'I kept the SI in funds with two novels. Written for the money, a year or so each.'],
    ['KHAYATI', 'I used a student union. Strasbourg, 1966. One election, and the treasury was ours.'],
    ['BERNSTEIN', 'Quicker. But my reviewers were critics. Yours was a judge.'],
    ['KHAYATI', 'Judge Llabador. He summarized us better than the critics did.'],
  ]),
  bernstein_vs_bureaucrat: scene('bernstein_vs_bureaucrat', 'THE VOTE AT COSIO', [
    ['BUREAUCRAT', 'Madame Bernstein. Your International was founded by eight people in a village in Liguria.'],
    ['BERNSTEIN', 'July 28, 1957. The vote was five to one, with two abstentions.'],
    ['BUREAUCRAT', 'Not unanimous? Then it was not a founding. The Party would have voted until it was.'],
    ['BERNSTEIN', 'We had another method. By the next spring, four of the eight were out.'],
  ]),
  bernstein_vs_professor: scene('bernstein_vs_professor', 'WHAT GILLES DOES', [
    ['PROFESSOR', 'Madame Bernstein, in your novel a girl asks the hero what he does. I have the same question.'],
    ['BERNSTEIN', '"I reify," he answers. I add that it is a serious job.'],
    ['PROFESSOR', 'I see. Serious work, with big books and a big table cluttered with papers?'],
    ['BERNSTEIN', 'You have just read the girl\'s line, Professor. His is: "No. I walk. Mostly I walk."'],
  ]),
  bernstein_vs_maoist: scene('bernstein_vs_maoist', 'NO WAY BACK', [
    ['MAOIST', 'A comrade who makes his self-criticism may return to the cell!'],
    ['BERNSTEIN', 'Ours could not. Issue one, 1958: No Useless Leniency. I wrote it.'],
    ['MAOIST', 'No way back at all? Even the Chairman rehabilitates!'],
    ['BERNSTEIN', 'The article allows for a few returns. Guy never read that far.'],
  ]),
  bernstein_vs_debord: scene('bernstein_vs_debord', 'GILLES', [
    ['DEBORD', 'Michèle. Your resignation was recorded in 1967. I did not have to write a word.'],
    ['BERNSTEIN', 'I wrote you, instead. Gilles in 1960, in the style of Sagan. Gilles in 1961, in Robbe-Grillet\'s.'],
    ['DEBORD', 'The same man both times.'],
    ['BERNSTEIN', 'The same in any style. It is your best quality as a character.'],
  ]),
  bernstein_vs_crs: scene('bernstein_vs_crs', "THE KING'S HORSES", [
    ['CRS', 'Papers. And the book.'],
    ['BERNSTEIN', "All the King's Horses. My novel. Buchet/Chastel, 1960."],
    ['CRS', 'There has been no king since 1848. The horses are the Garde républicaine\'s. We came by bus.'],
    ['BERNSTEIN', "All the Republic's Buses. It would never have sold."],
  ]),
  bernstein_vs_breton: scene('bernstein_vs_breton', 'THE MARQUISE', [
    ['BRETON', 'In 1924 I buried the novel. Valéry swore he would never write "The marquise went out at five."'],
    ['BERNSTEIN', 'I wrote two. My marquise is Merteuil, borrowed from Laclos. She goes out when she likes.'],
    ['BRETON', 'A novel, with a plot. I have expelled people for a sonnet.'],
    ['BERNSTEIN', 'You are too late. Laclos did it in 1782, and nobody has expelled him yet.'],
  ]),
  bernstein_vs_isou: scene('bernstein_vs_isou', 'SECOND-HAND', [
    ['ISOU', 'Your first novel copies Sagan. Your second copies Robbe-Grillet. Even your plagiarism is second-hand.'],
    ['BERNSTEIN', 'Détournement. One plot, written twice, in the two styles that were selling.'],
    ['ISOU', 'Sagan was eighteen. You robbed a youth! You robbed the uprising of youth!'],
    ['BERNSTEIN', 'She had a publisher and a sports car. It was the one uprising of youth that sold.'],
  ]),
  bernstein_vs_recuperator: scene('bernstein_vs_recuperator', 'BY THE METER', [
    ['BERNSTEIN', 'In 1958 I praised Gallizio. Painting by the meter, cut before the eyes of the satisfied customer.'],
    ['RECUPERATOR', 'I read it. "Its cost price beats all competition." That is copy. Who was your agency?'],
    ['BERNSTEIN', 'It was written to finish off the picture trade.'],
    ['RECUPERATOR', 'It was the best brochure the picture trade ever had. He sold out.'],
  ]),
  bernstein_vs_dejong: scene('bernstein_vs_dejong', 'JUNE 1962', [
    ['DE JONG', 'February 1962. I spoke for the Germans at the meeting in Paris. By March I was out.'],
    ['BERNSTEIN', 'In June I signed our declaration against their trial in Munich.'],
    ['DE JONG', 'Four months after you expelled them.'],
    ['BERNSTEIN', 'We defended them against the court. Against us there was no appeal.'],
  ]),
  // DE JONG VS X
  dejong_vs_khayati: scene('dejong_vs_khayati', 'CAPTIVE WORD', [
    ['KHAYATI', 'Captive Words, 1966. I showed how power captures the words of its critics.'],
    ['DE JONG', 'I captured one in 1962. Situationist, on a masthead, in English.'],
    ['KHAYATI', 'The SI announced that title in 1960 and never printed an issue.'],
    ['DE JONG', 'So I printed six. You may file that under liberation.'],
  ]),
  dejong_vs_bureaucrat: scene('dejong_vs_bureaucrat', 'SECTION OF ONE', [
    ['BUREAUCRAT', 'The Dutch section of your International. How many members after 1960?'],
    ['DE JONG', 'One. Two architects were expelled for building a church, and Constant resigned.'],
    ['BUREAUCRAT', 'A section of one cannot elect a secretary.'],
    ['DE JONG', 'It cannot split, either. You should try it.'],
  ]),
  dejong_vs_professor: scene('dejong_vs_professor', 'ROOMS 36 AND 37', [
    ['PROFESSOR', 'I am surveying leisure. What does the public do in a museum?'],
    ['DE JONG', 'I worked at the Stedelijk in 1960. The SI planned a labyrinth for two rooms. Rain, fog, and wind.'],
    ['PROFESSOR', 'And the public response?'],
    ['DE JONG', 'None. The director wanted the fire brigade to approve it first. The SI withdrew.'],
    ['PROFESSOR', 'Then I shall code the fire brigade as "art critics".'],
  ]),
  dejong_vs_maoist: scene('dejong_vs_maoist', 'ONE INTO TWO', [
    ['MAOIST', 'One divides into two! It is the law of every organization!'],
    ['DE JONG', 'The SI managed it in 1962. Paris on one side. On the other, nearly everyone who could paint.'],
    ['MAOIST', 'And which side had the correct line?'],
    ['DE JONG', 'Paris kept the line. We kept the colors.'],
  ]),
  dejong_vs_debord: scene('dejong_vs_debord', 'HOLLAND IS YOURS', [
    ['DEBORD', 'Jacqueline. In 1960 I wrote to you that all Holland was yours.'],
    ['DE JONG', 'In 1962 you took it back, with an ultimatum printed before the meeting opened.'],
    ['DEBORD', 'Printing first saves a debate.'],
    ['DE JONG', 'I printed an answer. Danger! Do not lean out! You are leaning out, Guy.'],
  ]),
  dejong_vs_crs: scene('dejong_vs_crs', 'NOT ON THE LIST', [
    ['CRS', 'Papers. Dutch. Profession?'],
    ['DE JONG', 'Painter. And editor of The Situationist Times.'],
    ['CRS', 'Situationist. I have the list from the Sorbonne. You are not on it.'],
    ['DE JONG', 'Expelled in 1962. It is the first time that has been any use to me.'],
    ['CRS', 'Then explain the printing ink on your hands.'],
  ]),
  dejong_vs_breton: scene('dejong_vs_breton', 'VENICE, 1954', [
    ['BRETON', 'I expelled Max Ernst in 1954. He had accepted the Grand Prize at Venice.'],
    ['DE JONG', 'Debord expelled me for less. I said the Germans deserved a debate.'],
    ['BRETON', 'Then he is stricter than I was. For whom do you paint now?'],
    ['DE JONG', 'For nobody who gives out prizes. Or expulsions.'],
  ]),
  dejong_vs_isou: scene('dejong_vs_isou', 'BY HAND', [
    ['ISOU', 'Your first issue has pages written out by hand, with drawings between the lines. Hypergraphics. Mine.'],
    ['DE JONG', 'That is hurry. I was expelled in the winter and in print by May.'],
    ['ISOU', 'Then you plagiarized me in a hurry.'],
    ['DE JONG', 'It is the only way I would have found the time.'],
  ]),
  dejong_vs_recuperator: scene('dejong_vs_recuperator', 'NO MONEY, NO FUNNY', [
    ['DE JONG', 'Issue seven was to be on pinball. I had the photographs and no money.'],
    ['RECUPERATOR', 'A magazine about machines that swallow coins, and you could not finance it?'],
    ['DE JONG', 'No money, no funny.'],
    ['RECUPERATOR', 'I will pay for it. One condition: our advertisement on the flippers.'],
    ['DE JONG', 'No.'],
  ]),
  dejong_vs_bernstein: scene('dejong_vs_bernstein', 'ODENSE, 1963', [
    ['DE JONG', 'In 1962 the SI put out most of its painters. In 1963 you showed pictures in a gallery in Odense.'],
    ['BERNSTEIN', 'Plaster, with toy soldiers. The Bonnot Gang wins. The Commune wins.'],
    ['DE JONG', 'Battle pictures on a gallery wall. I was expelled with less paint on me.'],
    ['BERNSTEIN', 'Nobody mistook them for painting. I made sure of that.'],
  ]),
  // VS BERNSTEIN
  khayati_vs_bernstein: scene('khayati_vs_bernstein', 'THREE PROVOCATEURS', [
    ['KHAYATI', 'January 1967. We signed the same tract. Three provocateurs, put out after Strasbourg.'],
    ['BERNSTEIN', 'No Useless Leniency. I had written the rule nine years before.'],
    ['KHAYATI', 'And by June you had resigned.'],
    ['BERNSTEIN', 'One does not wait to become the subject of a tract. You had learned that by 1969.'],
  ]),
  bureaucrat_vs_bernstein: scene('bureaucrat_vs_bernstein', 'THE VICTORIES', [
    ['BUREAUCRAT', "Madame Bernstein. Your picture of 1963: Victory of the Workers' Councils of Budapest."],
    ['BERNSTEIN', 'Plaster and toy soldiers. The series corrects history where it went wrong.'],
    ['BUREAUCRAT', 'History did not go wrong in Budapest. The Party approved the outcome at the time.'],
    ['BERNSTEIN', 'That is why mine needed toy tanks. The real ones were on your side.'],
  ]),
  professor_vs_bernstein: scene('professor_vs_bernstein', 'THE RACING PAGE', [
    ['PROFESSOR', 'Madame Bernstein, I am told you cast horoscopes for racehorses. What is the method?'],
    ['BERNSTEIN', 'The date of birth of the horse. Then you predict the race.'],
    ['PROFESSOR', 'And is it reliable?'],
    ['BERNSTEIN', 'As reliable as a survey. And the horse is never asked to fill in a form.'],
  ]),
  maoist_vs_bernstein: scene('maoist_vs_bernstein', 'FOR MONEY AND FUN', [
    ['MAOIST', 'Your novel has no workers, no peasants, and no soldiers. Whom does it serve?'],
    ['BERNSTEIN', 'The treasury. I wrote it for money and fun.'],
    ['MAOIST', 'For fun! That is a confession!'],
    ['BERNSTEIN', 'Write it down, then. It is the only one you will get.'],
  ]),
  debord_vs_bernstein: scene('debord_vs_bernstein', 'THE AUTHOR OF THE RULE', [
    ['DEBORD', 'Michèle. No Useless Leniency, in our first issue. I have applied it ever since.'],
    ['BERNSTEIN', 'I wrote it in 1958 and resigned in 1967. You never got to use it on the author.'],
    ['DEBORD', 'An oversight.'],
    ['BERNSTEIN', 'Correct it, then. I have kept the evening free.'],
  ]),
  crs_vs_bernstein: scene('crs_vs_bernstein', 'THE SURVEILLANCE REPORT', [
    ['CRS', 'La Nuit, 1961. A man and a girl walk about Paris all night, street by street, with no destination.'],
    ['BERNSTEIN', 'It is a pastiche of Robbe-Grillet. Every turning is described and nothing is explained.'],
    ['CRS', 'It is the best surveillance report I have read. Who are the two suspects?'],
    ['BERNSTEIN', 'One is called Gilles. You will not find him at home. He walks.'],
  ]),
  breton_vs_bernstein: scene('breton_vs_bernstein', 'MAD LOVE', [
    ['BRETON', 'Mad love, madame. One being, and only one. I wrote the book in 1937.'],
    ['BERNSTEIN', 'My couple takes up a girl, and then a boy. I had the arrangement from Laclos.'],
    ['BRETON', 'Libertinage. Calculation. There is nothing marvelous in it.'],
    ['BERNSTEIN', 'No. But it has a plot, and Buchet/Chastel paid for that.'],
  ]),
  isou_vs_bernstein: scene('isou_vs_bernstein', 'THE WORD LETTRIST', [
    ['ISOU', 'You joined the Lettrist International. The word Lettrist is mine, and so are you.'],
    ['BERNSTEIN', 'It broke with you in 1952, before I arrived. I never owed you a letter.'],
    ['ISOU', 'Then your novels. The destruction of the novel was my work, in 1950.'],
    ['BERNSTEIN', 'I did not destroy it. I sold it. Twice.'],
  ]),
  recuperator_vs_bernstein: scene('recuperator_vs_bernstein', 'THE SAGAN RECIPE', [
    ['RECUPERATOR', 'A young couple, a girl, a holiday in the south, no morals. The Sagan recipe. It sold wonderfully.'],
    ['BERNSTEIN', 'That is why I used it. Her style, and the plot of Dangerous Liaisons.'],
    ['RECUPERATOR', 'You studied the market. And the proceeds?'],
    ['BERNSTEIN', 'To a journal which says you are finished. You were our largest donor.'],
  ]),

  // VS DE JONG
  khayati_vs_dejong: scene('khayati_vs_dejong', 'RINGS AND CHAINS', [
    ['KHAYATI', 'The Situationist Times. An issue on knots, an issue on labyrinths, an issue on rings.'],
    ['DE JONG', 'Six issues, 1962 to 1967. In three languages, and nobody was expelled from any of them.'],
    ['KHAYATI', 'And where is the issue on the proletariat?'],
    ['DE JONG', 'Number five. Rings and chains. You have nothing to lose but the second half.'],
  ]),
  bureaucrat_vs_dejong: scene('bureaucrat_vs_dejong', 'THE NUMBER IS TAKEN', [
    ['BUREAUCRAT', 'A Second Situationist International, declared in Sweden in 1962. You signed.'],
    ['DE JONG', 'At Drakabygget, with Nash and the Scandinavians. Paris had just put us out.'],
    ['BUREAUCRAT', 'The number is taken. The Second International was the social democrats, in 1889.'],
    ['DE JONG', 'So I stayed with my magazine. There the numbers were mine to give.'],
  ]),
  professor_vs_dejong: scene('professor_vs_dejong', 'REASON FOR DEPARTURE', [
    ['PROFESSOR', 'For my study of the SI. Reason for departure: resigned, or excluded?'],
    ['DE JONG', 'Excluded. I was in solidarity with Gruppe SPUR. It was very simple.'],
    ['PROFESSOR', 'I have no box for "simple". I shall tick "theoretical differences".'],
    ['DE JONG', 'There was no theory in it. They printed the verdict before the meeting.'],
  ]),
  maoist_vs_dejong: scene('maoist_vs_dejong', 'THE LINE', [
    ['MAOIST', 'At the Beaux-Arts the general assembly votes on every poster before it is printed!'],
    ['DE JONG', 'In May I cut mine in linoleum, in a studio in the eleventh. Then I carried them to you.'],
    ['MAOIST', 'Without a vote? Who approved the line?'],
    ['DE JONG', 'It was a linocut. The line was the one part I was sure of.'],
  ]),
  debord_vs_dejong: scene('debord_vs_dejong', 'ANTISITUATIONIST', [
    ['DEBORD', 'Göteborg, August 1961. Kotányi moved that every work of art by one of us be called antisituationist.'],
    ['DE JONG', 'Adopted, with one objection. I was in the room. Then I went home and painted.'],
    ['DEBORD', 'Antisituationist paintings.'],
    ['DE JONG', 'The paintings are still here. Where is the conference?'],
  ]),
  crs_vs_dejong: scene('crs_vs_dejong', 'MUNICH', [
    ['CRS', 'My colleagues in Munich seized the SPUR journal in 1961. Blasphemy and obscenity.'],
    ['DE JONG', 'In May 1962 the court gave four of them five and a half months, suspended.'],
    ['CRS', 'Suspended. The courts are soft.'],
    ['DE JONG', 'The SI was not. It expelled them in February, before the verdict was in.'],
  ]),
  breton_vs_dejong: scene('breton_vs_dejong', 'THE CO-EDITOR', [
    ['BRETON', 'Your co-editor is Noël Arnaud. A Revolutionary Surrealist of 1947. I refused that whole tendency.'],
    ['DE JONG', 'That is why I asked him. He knew how to publish against a pope.'],
    ['BRETON', 'And your issues. Knots, labyrinths, rings. Where is the unconscious?'],
    ['DE JONG', 'In the labyrinth. Number four. It has not come out yet.'],
  ]),
  isou_vs_dejong: scene('isou_vs_dejong', 'PRIORITY, YEAR 950', [
    ['ISOU', 'A magazine of knots and interlace, with pictures where the sentences should be. Hypergraphics. Mine, 1950.'],
    ['DE JONG', 'The interlace is Viking and Celtic. A thousand years old.'],
    ['ISOU', 'Then they plagiarized me a thousand years in advance!'],
    ['DE JONG', 'File your claim with the Vikings. They answer in person.'],
  ]),
  recuperator_vs_dejong: scene('recuperator_vs_dejong', 'CERTIFICATES', [
    ['RECUPERATOR', 'The Situationist Times. Six issues, and then nothing. What happened?'],
    ['DE JONG', 'Money. Bankruptcy. The usual.'],
    ['RECUPERATOR', 'Bankrupt, and expelled by Debord. That is two certificates of authenticity.'],
    ['DE JONG', 'Yale agreed with you. It bought the archive in 2011.'],
  ]),
};

const loseScene = (player: string, title: string, dialogue: [string, string][]): Scenario => ({
  id: `lose_${player}`,
  title,
  backgroundClass: 'bg-black',
  actors: [{ characterId: player, position: 'center', action: 'DEFEAT', direction: 1 }],
  dialogue: dialogue.map(([speaker, text]) => ({ speaker, text })),
});

export const SI_LOSE_SCENARIOS: Record<string, Scenario> = {
  bernstein: loseScene('bernstein', 'THE SAME STORY', [
    ['BERNSTEIN', 'I shall tell it again next year, in another style. It worked for the novel.'],
    ['NARRATOR', "ALL THE KING'S HORSES, 1960. LA NUIT, 1961. ONE STORY, TOLD TWICE. THE REMATCH WILL BE THE SAME STORY TOO."],
  ]),
  dejong: loseScene('dejong', 'OUT AGAIN', [
    ['DE JONG', 'Out again. The last time, it took me three months to start a magazine.'],
    ['NARRATOR', 'THE SPLIT WAS ANNOUNCED ON MARCH 15, 1962. THE SITUATIONIST TIMES NO. 1 APPEARED THAT MAY.'],
  ]),
};

// Spoken after beating Debord, the last boss.
export const SI_ENDINGS: Record<string, Scenario> = {
  bernstein: scene('ending_bernstein', 'THE LAST VOTE', [
    ['DEBORD', 'You win, Michèle. You were there for the first vote. Now you have the last.'],
    ['BERNSTEIN', 'Cosio, 1957. Five to one, with two abstentions. Tonight it is one to nothing.'],
    ['DEBORD', 'And the abstentions?'],
    ['BERNSTEIN', 'None. Everyone who might have abstained has been excluded.'],
    ['NARRATOR', "SHE RESIGNED IN 1967 AND PUBLISHED NO THIRD NOVEL. FROM 1982 TO 1996 SHE REVIEWED OTHER PEOPLE'S FOR LIBÉRATION."],
  ]),
  dejong: scene('ending_dejong', 'ISSUE SEVEN', [
    ['DEBORD', 'Jacqueline. I had you excluded in 1962. It appears not to have worked.'],
    ['DE JONG', 'It worked. I stopped going to your meetings and started a magazine.'],
    ['DEBORD', 'Six issues. Ours had twelve.'],
    ['DE JONG', 'Seven. The seventh is on pinball. It only needed more time than yours got.'],
    ['NARRATOR', 'THE PINBALL ISSUE WAS NEVER FINISHED. IN 2018 IT OPENED IN OSLO AS AN EXHIBITION: SAME PLAYER SHOOTS AGAIN!'],
  ]),
};

// The announcer's call, keyed by the WINNING character's id. Neither has a
// pronoun; content.ts turns HIM into HER in the others' calls when the loser
// is a woman.
export const SI_FINISH_CALLS: Record<string, string> = {
  bernstein: 'NO LENIENCY!',
  dejong: 'SHOOT AGAIN!',
};
