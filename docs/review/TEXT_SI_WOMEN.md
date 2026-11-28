# Text for Michèle Bernstein and Jacqueline de Jong (Fable writer, Nov 27, 2026)

For src/narrative_si.ts. Ids are `bernstein` and `dejong`; speaker labels are `BERNSTEIN` and `DE JONG`. The blocks use the `scene()` and `loseScene()` tuple format of src/narrative_new.ts and can be pasted as they stand. Every dialogue line is at most 113 characters, the longest length already in the game, and each finisher paragraph is within the longest existing one (164). Confidence marks are the writer's: Sure, Fairly sure, or Check. The fact table and the "Check before release" list are at the end.

Three notes for the engineer:

- The existing finish calls say HIM (EXCLUDE HIM!, DISSOLVE HIM!). With two women on the roster, a call made against Bernstein or de Jong needs HER. The two new calls below have no pronoun.
- New glyphs the pixel font may lack: è (Michèle), ö and Ö (Göteborg, GÖTEBORG), à (à clef).
- `dejong_vs_recuperator` and the de Jong finisher both end on TILT. If that is one too many, the scene's last line can become "No."

## 1. Roster text and finishers

```ts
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
```

Finish calls (FINISH_CALLS):

```ts
bernstein: 'NO LENIENCY!',
dejong: 'SHOOT AGAIN!',
```

### Specials

| who | slot | name | what it is |
|---|---|---|---|
| Bernstein | projectile | Toy Soldier | One of the toy soldiers pressed into the plaster of her "Victories" (Odense, 1963). Sprite, about 20 x 22: a toy infantryman in profile, rifle with bayonet pointing forward, whitened with plaster except for a red cap or red trousers, on a small green oval base. It flies upright, base first. |
| Bernstein | rushing strike | All the King's Horses | Her first novel (Buchet/Chastel, 1960). A straight charge. |
| Bernstein | anti-air / launcher | La Nuit | Her second novel (1961), the same story told in the manner of the nouveau roman. |
| de Jong | projectile | Steel Ball | The ball from the unfinished pinball issue of The Situationist Times. Sprite, about 14 x 14: a silver ball with a white highlight at upper left and a dark lower edge, with two short motion lines behind it. |
| de Jong | rushing strike | Defend SPUR | Her defence of the German section at the Central Council in Paris, February 10 to 11, 1962. |
| de Jong | anti-air / launcher | Knot Issue | The Situationist Times no. 3, on knots and interlace. |

### Normal moves (moves.ts `baseNormals`)

```ts
// bernstein
{ lp: 'Potlatch', hp: 'In Praise of Gallizio', lk: 'Sagan Pastiche', hk: 'Dangerous Liaisons',
  roundhouse: 'Sunset Boulevard', cp: 'Horse Horoscope', ck: 'Nouveau Roman',
  uppercut: 'Victory of the Commune', sweep: 'Cosio, 5 to 1', jp: 'TLS, Sept. 3, 1964',
  jk: 'Bonnot Gang Wins', throw: 'No Useless Leniency' }

// dejong
{ lp: 'Handwritten Page', hp: 'Issue One, May 1962', lk: 'Rooms 36 and 37', hk: 'Göteborg, 1961',
  roundhouse: 'Rings and Chains', cp: 'Linocut, May 1968', ck: 'Drakabygget',
  uppercut: 'Accidental Painting', sweep: 'Emergency Brake', jp: 'Cosmonauts, 1966',
  jk: 'Into the Labyrinth', throw: 'Do Not Lean Out' }
```

What each name refers to is in the fact table (rows M1 to M24).

## 2. Lose scenes (NEW_LOSE_SCENARIOS format)

```ts
bernstein: loseScene('bernstein', 'THE SAME STORY', [
  ['BERNSTEIN', 'I shall tell it again next year, in another style. It worked for the novel.'],
  ['NARRATOR', "ALL THE KING'S HORSES, 1960. LA NUIT, 1961. ONE STORY, TOLD TWICE. THE REMATCH WILL BE THE SAME STORY TOO."],
]),
dejong: loseScene('dejong', 'OUT AGAIN', [
  ['DE JONG', 'Out again. The last time, it took me three months to start a magazine.'],
  ['NARRATOR', 'THE SPLIT WAS ANNOUNCED ON MARCH 15, 1962. THE SITUATIONIST TIMES NO. 1 APPEARED THAT MAY.'],
]),
```

## 3. Endings (ENDINGS format, spoken after beating Debord)

```ts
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
```

## 4. Pre-fight scenes, Bernstein as player

```ts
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
```

## 5. Pre-fight scenes, de Jong as player

```ts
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
  ['DE JONG', 'Tilt.'],
]),
dejong_vs_bernstein: scene('dejong_vs_bernstein', 'ODENSE, 1963', [
  ['DE JONG', 'In 1962 the SI put out most of its painters. In 1963 you showed pictures in a gallery in Odense.'],
  ['BERNSTEIN', 'Plaster, with toy soldiers. The Bonnot Gang wins. The Commune wins.'],
  ['DE JONG', 'Battle pictures on a gallery wall. I was expelled with less paint on me.'],
  ['BERNSTEIN', 'Nobody mistook them for painting. I made sure of that.'],
]),
```

## 6. Pre-fight scenes, the other nine as player

```ts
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
```

Count: 10 scenes with Bernstein as player, 10 with de Jong as player, 9 against Bernstein, 9 against de Jong. The two scenes between the women are `bernstein_vs_dejong` (section 4) and `dejong_vs_bernstein` (section 5).

## 7. Facts, confidence, and sources

Sources, by short name:

- **SIO chronology**: Situationist International Online, year pages (sionline.researche-editions.cddc.vt.edu/chronology/1957.html, 1960, 1961, 1962, 1963, 1964, 1967).
- **Knabb**: Ken Knabb, Situationist International Anthology, texts at bopsecrets.org (SI/1.leniency.htm, SI/7.conf5.htm, SI/newforms.htm).
- **Everall 2013**: Gavin Everall, "The Game," interview with Bernstein, Frieze, 2013 (copy at theanarchistlibrary.org).
- **Lefebvre 1983**: "Lefebvre on the Situationists," interview by Kristin Ross, 1983, October 79 (1997) (copy at notbored.org/lefebvre-interview.html).
- **Kelsey**: All the King's Horses, trans. John Kelsey, Semiotext(e), 2008; the excerpt on semiotexte.com/all-the-kings-horses.
- **Shepley**: Bernstein, "In Praise of Pinot Gallizio" (1958), trans. John Shepley (sionline.researche-editions.cddc.vt.edu/si/inpraise.html).
- **Leaflet**: de Jong, Nash, and Elde, "Danger! Do not lean out!", Paris, Feb. 13, 1962, reprinted in The Situationist Times no. 1 (scansitu.antipool.org/6205.html; bibliographic entry at situationnisteblog.com, Dec. 14, 2020).
- **Sherlock 2017**: Amy Sherlock, "The Life and Times of Jacqueline de Jong," Frieze, March 2017 (copy at houldsworth.co.uk/press/113).
- **Labyrinth**: "Die Welt als Labyrinth," Internationale Situationniste 4 (1960), trans. Paul Hammond (sionline.researche-editions.cddc.vt.edu/si/diewelt.html).
- **Libcom ST**: libcom.org/article/situationist-times, and Wikipedia, "The Situationist Times."
- **Monoskop ST**: monoskop.org/Situationist_Times, as reported in search results (the page itself refused the fetch).

| # | fact as used | where used | confidence | source |
|---|---|---|---|---|
| 1 | SI founded at Cosio d'Arroscia, July 27 to 28, 1957; eight present (Bernstein, Debord, Gallizio, Jorn, Olmo, Simondo, Verrone, Rumney); the vote on July 28 was "5 to 1, with 2 abstentions" | combo, sweep, Bureaucrat scene, Bernstein ending | Sure | SIO chronology 1957, quoting Potlatch 29 |
| 2 | Four of the eight founders were out by spring 1958 (Olmo, Simondo, and Verrone in January 1958, Rumney soon after) | bernstein_vs_bureaucrat | Fairly sure (from memory of IS 1; months not rechecked) | IS 1, June 1958 |
| 3 | "No Useless Leniency" by Bernstein, Internationale Situationniste 1, June 1958 | throw, finish call, three scenes | Sure | Knabb |
| 4 | The article allows that a few excluded people might come back | bernstein_vs_maoist | Check (taken from a summary of Knabb's text, wording not seen) | Knabb |
| 5 | All the King's Horses, Buchet/Chastel, published August 30, 1960; La Nuit, September 29, 1961 | many | Sure | SIO chronology 1960, 1961 |
| 6 | Both novels tell one story; the first in the style of Sagan, the second a joke on Robbe-Grillet's nouveau roman; plot from Les Liaisons dangereuses (Laclos, 1782); Gilles and Geneviève stand for Debord and Bernstein | archetype, combo, moves, many scenes | Sure for Sagan, Robbe-Grillet, same story, roman à clef; Fairly sure for Laclos (the publisher and critics say it; in Everall 2013 she names the film Les Visiteurs du soir) | Everall 2013; Kelsey; Wikipedia, "Michèle Bernstein" |
| 7 | Written to raise money for the SI; her words: "For money and fun" | Khayati, Maoist, Recuperator scenes; meter | Sure | Everall 2013 |
| 8 | The dialogue: "What do you do, exactly? I have no idea." / "I reify," he answered. / "It's a serious job," I added. / ... "Serious work, with big books and a big table cluttered with papers." / "No," said Gilles. "I walk. Mostly I walk." | finisher, bernstein_vs_professor, crs_vs_bernstein | Sure (publisher's excerpt; check against the printed book for punctuation) | Kelsey |
| 9 | The couple's lovers are a girl (Carole) and then a young man (Bertrand); a holiday in the south | breton_vs_bernstein, recuperator_vs_bernstein | Fairly sure (Carole and the south confirmed; Bertrand from memory) | Kelsey; The Believer review |
| 10 | La Nuit follows Gilles and Carole on a night walk through Paris | crs_vs_bernstein | Fairly sure (from memory; not confirmed online today) | Allia edition, 2013 |
| 11 | Sagan was eighteen when Bonjour Tristesse appeared (1954); she drove sports cars | bernstein_vs_isou | Sure | general reference |
| 12 | Horoscopes for racehorses: "She determined the date of birth of the horses and did their horoscopes in order to predict the outcome of the race" (Lefebvre); "I was making horoscopes, and other things, for a racing newspaper" (Bernstein) | cp move, professor_vs_bernstein | Fairly sure (Lefebvre and Bernstein both say it; Wikipedia reports she also called it a joke) | Lefebvre 1983; Everall 2013 |
| 13 | "In Praise of Pinot Gallizio," 1958: "Gallizio produces painting by the meter"; "the canvas is cut before the eyes of the satisfied customer"; "Its cost price beats all competition. Its sale price too: Gallizio is honest." | hp move, bernstein_vs_recuperator | Sure | Shepley |
| 14 | Gallizio's industrial painting sold well | bernstein_vs_recuperator ("He sold out") | Fairly sure | Centre Pompidou collection note on Gallizio |
| 15 | "Sunset Boulevard," Bernstein, Internationale Situationniste 7, April 1962 (on Robbe-Grillet and Marienbad) | roundhouse | Sure | Monoskop bibliography; libcom |
| 16 | "The Situationist International," Bernstein, Times Literary Supplement, September 3, 1964 | jp move | Fairly sure (SIO gives Sept. 3; Wikipedia gives Sept. 2) | SIO chronology 1964 |
| 17 | "Destruction of RSG-6," Galerie EXI, Odense, June 22 to July 7, 1963, with Bernstein's "Victories" | projectile, two scenes | Sure | SIO chronology 1963; Knabb (newforms) |
| 18 | The Victories are modelled plaster with toy soldiers, cars, and tanks | projectile, bureaucrat_vs_bernstein | Fairly sure (one French secondary source, seen only in a search summary) | "La critique situationniste ou la praxis du dépassement de l'art," library.nothingness.org |
| 19 | Titles: Victory of the Bonnot Gang; Victory of the Spanish Republicans | jk move, dejong_vs_bernstein | Sure | same; SIO chronology 1967 |
| 20 | Titles: Victory of the Paris Commune; Victory of the Workers' Councils of Budapest | uppercut, dejong_vs_bernstein, bureaucrat_vs_bernstein | Check (from memory of the RSG-6 catalogue; not confirmed online today) | RSG-6 catalogue, 1963 |
| 21 | Debord on the series: "the reversal here rectifies past history, changes it for the better" | bureaucrat_vs_bernstein ("corrects history") | Sure | Knabb (newforms) |
| 22 | The PCF approved the Soviet intervention in Budapest, 1956 | bureaucrat_vs_bernstein | Sure | already in the game (TEXT_REWRITE_2) |
| 23 | Tract "Attention! Trois provocateurs," January 22, 1967, on the exclusion of the Garnautins after Strasbourg, co-signed by Bernstein | khayati_vs_bernstein | Sure for Bernstein; Check that Khayati also signed | SIO chronology 1967 |
| 24 | Bernstein resigned in June 1967 ("No, I was not expelled. I quit."); Khayati resigned in 1969 | several | Sure | SIO chronology 1967; Everall 2013 |
| 25 | Declaration on the SPUR trial, June 25, 1962, signed by Bernstein, Martin, Trocchi, and Vaneigem | bernstein_vs_dejong | Fairly sure (one source) | SIO chronology 1962 |
| 26 | Libération critic, 1982 to 1996; no third novel | Bernstein ending | Sure for Libération ("14 years, until 1996"); Fairly sure for no third novel | Everall 2013; Wikipedia |
| 27 | The Lettrist International broke with Isou in 1952; Bernstein came to the group after that | isou_vs_bernstein | Sure | already in the game; Wikipedia |
| 28 | Isou's Les Journaux des Dieux, 1950, with its essay on the novel | isou_vs_bernstein | Fairly sure (from memory) | general reference |
| 29 | Breton's Manifesto (1924) reports Valéry's refusal to write "The marquise went out at five"; L'Amour fou, 1937 | bernstein_vs_breton, breton_vs_bernstein | Sure | Manifesto of Surrealism |
| 30 | No French king since 1848; the Garde républicaine keeps the cavalry; the CRS do not ride | bernstein_vs_crs | Sure | general reference |
| 31 | Judge Llabador's order against the Strasbourg student union, December 1966 | bernstein_vs_khayati | Sure | already in the game |
| 32 | De Jong worked at the Stedelijk Museum, 1958 to 1961; joined the SI in 1960 | dejong_vs_professor | Sure | Sherlock 2017; Wikipedia |
| 33 | Alberts and Oudejans excluded in March 1960 for agreeing to build a church at Volendam; Constant resigned June 1, 1960 | dejong_vs_bureaucrat | Sure | SIO chronology 1960 |
| 34 | Debord to de Jong, 1960: "Tout la Hollande est à vous"; she was briefly the whole Dutch section | combo, dejong_vs_debord, dejong_vs_bureaucrat | Fairly sure (her own account; the letter itself not seen) | Sherlock 2017; Libcom ST |
| 35 | Stedelijk labyrinth, planned for rooms 36 and 37 with "artificial rain and fog, and wind"; Sandberg asked for the fire brigade's approval and outside funding; the SI refused on March 7, 1960 | lk move, dejong_vs_professor | Sure | Labyrinth |
| 36 | An English-language journal called The Situationist Times was announced by the SI in November 1960 for 1961 and never printed by it | dejong_vs_khayati | Sure | SIO chronology 1960 |
| 37 | Göteborg conference, August 28 to 30, 1961; de Jong attended; Kotányi's rule that members' works be called "antisituationist" was adopted with Nash the only objector | hk move, combo, debord_vs_dejong | Sure | Knabb (conf5) |
| 38 | Central Council, Paris, February 10 to 11, 1962: SPUR excluded by an ultimatum printed beforehand | several | Sure | Leaflet; SIO chronology 1962 |
| 39 | Leaflet "Danger! Do not lean out!", February 13, 1962, signed de Jong, Nash, Elde; its last line: "It is not only pointless but ridiculous indeed to pull the emergency brake when the train has already stopped." | throw, sweep, dejong_vs_debord | Sure for title, signers, and the line; Check: the SI's own February tract on SPUR is also catalogued as "Nicht hinauslehnen," so two tracts may share the title | Leaflet; SIO chronology 1962; Beinecke catalogue |
| 40 | De Jong's own words: "I was in solidarity with Gruppe SPUR. It was very simple." | professor_vs_dejong | Sure | Sherlock 2017 |
| 41 | Her exit: the split was announced March 15, 1962 (SIO); Libcom says she was expelled in February; "By March I was out" covers both | lose scene, several | Fairly sure (sources differ on February or March) | SIO chronology 1962; Libcom ST |
| 42 | The Situationist Times: six issues, May 1962 to December 1967; first two co-edited with Noël Arnaud; texts in French, German, and English | several | Sure | Libcom ST; Monoskop ST |
| 43 | Issue themes: no. 3 knots and interlace, no. 4 labyrinths, no. 5 rings and chains; no. 6 has 33 lithographs | specials, moves, three scenes | Sure | Wikipedia; Sherlock 2017 |
| 44 | Issue 1 has handwritten pages (her "Critic on the Political Practice of Détournement") | lp move, dejong_vs_isou | Fairly sure (Stedelijk note seen in a search summary) | Stedelijk, "Critic on the Political Practice of Détournement" |
| 45 | Issue 3's interlace draws on Viking and Celtic ornament | isou_vs_dejong | Fairly sure (from memory of the issue and Jorn's Nordic archive) | The Situationist Times 3 |
| 46 | Why it stopped: "Money. Bankruptcy. The usual." and "no money, no funny" | two Recuperator scenes | Sure | Sherlock 2017 |
| 47 | Issue 7, "The Pinball Issue," unfinished about 1973; her words: "the pinball machine is extremely topological" | projectile, finisher, ending, scene | Sure | Monoskop ST; Sherlock 2017 |
| 48 | Exhibition "Same Player Shoots Again!", Torpedo, Oslo, May 11 to September 2, 2018; later Malmö and Silkeborg | finish call, de Jong ending | Sure | Monoskop ST |
| 49 | Second Situationist International, declared at Drakabygget, Sweden, 1962; de Jong among the signers; the declaration printed in The Situationist Times 2 | ck move, bureaucrat_vs_dejong | Fairly sure (Wikipedia only; she later kept her distance from Nash's group) | Wikipedia, "Second Situationist International" |
| 50 | The Second International was founded in 1889 | bureaucrat_vs_dejong | Sure | general reference |
| 51 | Munich: all six issues of Spur seized, November 1961; on May 4, 1962, Kunzelmann, Prem, Sturm, and Zimmer got "five and a half month" suspended sentences | crs_vs_dejong | Sure | SIO chronology 1961, 1962 |
| 52 | The charges were blasphemy and obscenity | crs_vs_dejong | Fairly sure (from memory) | histories of Gruppe SPUR |
| 53 | May 1968: she cut posters on a lino press in a studio rented from Antonio Berni in the 11th arrondissement and took them to the Beaux-Arts | cp move, maoist_vs_dejong, dejong_vs_crs | Sure | Sherlock 2017 |
| 54 | The Atelier Populaire at the Beaux-Arts chose its posters by vote of a general assembly | maoist_vs_dejong | Sure | Atelier Populaire's own statements |
| 55 | Breton expelled Max Ernst in 1954 after the Venice Biennale prize | dejong_vs_breton | Sure | general reference |
| 56 | Noël Arnaud co-founded Le Surréalisme Révolutionnaire (1947), a tendency Breton rejected | breton_vs_dejong | Sure | Sherlock 2017 |
| 57 | Painting series: Accidental Paintings (1964); a cosmonaut series (1966) | uppercut, jp | Sure for the years; Check the exact titles ("Private Life of Cosmonauts" at the Stedelijk, "Secret Life of the Cosmonauts" in Frieze) | Sherlock 2017 |
| 58 | Yale's Beinecke Library bought her archive in 2011 | recuperator_vs_dejong | Sure | Wikipedia, "Jacqueline de Jong" |
| 59 | Internationale Situationniste had twelve issues, 1958 to 1969 | de Jong ending | Sure | general reference |
| 60 | Khayati, "Captive Words," Internationale Situationniste 10, 1966 | dejong_vs_khayati | Sure | already in the game |

Move names, by row: M1 Potlatch (Lettrist International bulletin, 1954 to 1957, Bernstein among its editors; Fairly sure); M2 In Praise of Gallizio (13); M3 Sagan Pastiche (6); M4 Dangerous Liaisons (6); M5 Sunset Boulevard (15); M6 Horse Horoscope (12); M7 Nouveau Roman (6); M8 Victory of the Commune (20, Check); M9 Cosio, 5 to 1 (1); M10 TLS, Sept. 3, 1964 (16); M11 Bonnot Gang Wins (19); M12 No Useless Leniency (3); M13 Handwritten Page (44); M14 Issue One, May 1962 (42); M15 Rooms 36 and 37 (35); M16 Göteborg, 1961 (37); M17 Rings and Chains (43); M18 Linocut, May 1968 (53); M19 Drakabygget (49); M20 Accidental Painting (57); M21 Emergency Brake (39); M22 Cosmonauts, 1966 (57); M23 Into the Labyrinth (43); M24 Do Not Lean Out (39).

Invented for the jokes, with no historical claim: the CRS man's "list from the Sorbonne," the ink on de Jong's hands, the Recuperator's bids, the Professor's survey boxes, and the opinions each character voices about the facts.

## 8. Check before release

1. Row 20: the titles "Victory of the Paris Commune" and "Victory of the Workers' Councils of Budapest." The Bureaucrat scene depends on the Budapest title. If it fails, swap in "Victory of the Spanish Republicans" (confirmed) and change his reply to "The Party's position on Spain was correct at every stage."
2. Row 4: that "No Useless Leniency" allows for a few returns. Read Knabb's text. If it does not, the last line of `bernstein_vs_maoist` can be "The article is two columns long. Guy only ever needed the title."
3. Row 23: whether Khayati signed "Attention! Trois provocateurs." If not, change his first line to "January 1967. You signed the tract against three of my Strasbourg comrades."
4. Row 39: whether the SI's own tract and the de Jong, Nash, and Elde leaflet share the title "Nicht hinauslehnen." The leaflet's English title and its emergency brake sentence are confirmed either way.
5. Row 16: the TLS date, September 3 (SIO) or September 2 (Wikipedia), for the move name.
6. Row 12: the horoscopes. Two witnesses, one of them Bernstein, but she is also reported to have called it a joke. The scene has the Professor say "I am told," which matches the record.
7. Row 10: that La Nuit is built on a night walk through Paris by Gilles and Carole.
8. Row 9: Bertrand as Geneviève's lover, for "and then a boy."
9. Row 2: the months of the first four exclusions, for "by the next spring."
10. Row 41: February or March 1962 for de Jong's exit. The lose screen uses the March 15 announcement.
11. Row 49: how far de Jong stood behind the Second Situationist International after signing.
12. Rows 44 and 45: the handwritten pages of issue 1 and the Viking and Celtic sources of issue 3, against the Monoskop scans.
13. Row 52: the charges against SPUR.
14. Row 57: the exact titles of the 1964 and 1966 painting series.
15. Row 8: punctuation of the "I reify" dialogue against the Semiotext(e) book.

## 9. Say it

Respellings follow the American broadcast key in the walks glossary. None was checked on Forvo today, so each one marked " ?" needs that check.

- Michèle Bernstein (mee-SHEL bairn-STEN ?; French)
- Jacqueline de Jong (zhahk-LEEN duh YONG ?; Dutch, the j is a y)
- Cosio d'Arroscia (KOH-zyoh dah-ROH-shah ?; Italian)
- Buchet/Chastel (boo-SHAY shah-TEL)
- Gallizio (gah-LEET-syoh)
- Göteborg (yur-tuh-BOR-yuh ?; Swedish, 4 beats) or the English form Gothenburg (GAH-thun-burg)
- Kotányi (KOH-tahn-yee ?; Hungarian, stress on the first beat)
- Drakabygget (DRAH-kah-bue-get ?; Swedish, the y is a rounded ee)
- Odense (OH-thun-suh ?; Danish, the d is a soft th)
- Stedelijk (STAY-duh-luk)
- Laclos (lah-KLOH), Merteuil (mair-TUH-yuh ?; French)
- Llabador (yah-bah-DOR ?; French)
