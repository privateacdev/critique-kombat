# TEXT_REWRITE: Society of the Smacktacle: De-Tournament

Inventory of every player-facing string, a verdict on each, and proposed replacements. No code or project file was changed. Line numbers refer to the files as they stood on 2026-11-26.

## Summary: the ten worst patterns

1. **Theory word + move word, no joke.** "Revolutionary Uppercut", "Dialectical Sweep", "Academic Uppercut", "Bureaucratic Sweep", "Maoist Uppercut", "Spectacular Uppercut", "Situationist Sweep": one formula, used for all five characters' uppercut and sweep.
2. **Flat placeholders.** "Throw" five times, "Crouching Kick" three times, "Crouching Punch", "Low Jab", "Flying Kick", "Aerial Strike".
3. **Names taken from Mortal Kombat.** "Bicycle Barrage" and "Flying Dragon" (Liu Kang), "Shadow Kick" (Johnny Cage), the hat toss (Kung Lao), "TOASTY!", the "FATALITY" fallback, and the browser tab title "Critique Kombat".
4. **Mirror-sentence dialogue.** "Your work lacks peer review." / "Your peer review lacks revolution." "Theory without practice is revisionism!" / "Practice without theory is barbarism." Two halves that flip, and nobody is speaking.
5. **Lines that state their theme.** "I do not cite history. I make it." "I am not a footnote. I am a rupture." "The game is the ultimate commodity." "The revolution has been commodified. You are now a brand."
6. **"The spectacle" as an all-purpose word.** SPECTACLE MODE, Spectacle Kick, Sweep the Spectacle, THE SPECTACLE CONSUMES, CONSUMED BY THE SPECTACLE, THE SPECTACLE PREVAILS, "Your paperwork is pure spectacle." None of them needs the book.
7. **Wrong canon.** "Invisible Hand" is Adam Smith. Thesis-antithesis-synthesis is the textbook Hegel that Hegel never wrote. Form 27B/6 is lifted from the film Brazil. "RESISTANCE IS PROCEDURALLY INVALID" is the Borg. The Party Bureaucrat turns into a university budget officer in two scenes and a riot cop in three moves.
8. **An invented sentence passed off as Khayati.** Fatality.tsx:21 gives the pamphlet's real opening and then adds "HE TAKES HIS TRIVIALITIES AS REVOLUTIONARY ACTS", which is not in the pamphlet.
9. **Exclamation marks with nothing under them.** "I will destroy the projector!" "Then I will use my head!" "Prepare to be audited by force!"
10. **Present-day gags in a 1966 to 1972 world.** h-index, AI chatbot, coffee shops, "You are now a brand."

Already good, and kept: "Ungrateful Student", "Little Red Parrot", "SELECT YOUR REPRESENTATION", "No. You are just a high score.", "Guy? ... I thought you were dead.", "Confusing! Attack!", "heavy grappling", LIQUIDATED, Questionnaire, Footnote, Faculty Meeting, Sabbatical, Great Leap (it damages its user), Low Theory.

## The 15 best new lines

1. Style toggle for Debord: `DIFFUSE` / `CONCENTRATED`. For the Maoist: `RED` / `EXPERT`. For the Bureaucrat: `THE LINE` / `THE NEW LINE`.
2. Finish prompt: `EXCLUDE HIM!` Debord's throw: `Exclusion`.
3. Time out: `DEAD TIME`. Game over: `BACK TO WORK`. Draw: `REAL SPLIT`. Ladder cleared: `SI DISSOLVED`.
4. Khayati's meter: `Union Funds`.
5. Bureaucrat combo ladder: `TABLED`, `SECONDED`, `UNANIMOUS`, `LIQUIDATED`, `REHABILITATED`.
6. Professor: "Tomatoes. I see. And would you describe them as symbolic?" Khayati: "No. Ripe."
7. Bureaucrat: "It is based on interviews? That is the first error. Next time, ask us what they think."
8. Maoist: "The East wind prevails over the West wind!" Bureaucrat: "Then shut the window. We are in a meeting."
9. Debord: "You stayed to the end? Only the police stay to the end."
10. Khayati: "Guy? I thought you were dead." Debord: "Since 1994. It has not affected my correspondence."
11. Debord's lose screen, narrator: "IN 2009 THE FRENCH STATE DECLARED HIS ARCHIVE A NATIONAL TREASURE."
12. Khayati's lose screen: "The agency loved the pamphlet. They want the same tone, but for a yoghurt." / "LIVE WITHOUT DEAD TIME. NOW IN STRAWBERRY."
13. Maoist finisher scroll: "ONE DIVIDES INTO TWO. THE CELL HAS NOW DIVIDED YOU INTO TWO. BOTH HALVES ARE REVISIONIST."
14. Professor finisher stamp: `N = 0`.
15. Bonus stage: `PRICE DROP!` on each hit, cabinet label `FULL PRICE` / `ON SALE` / `FREE`, and `NOW IT'S FREE` when it breaks.

## How to read the tables

- Verdicts: **keep**, **weak**, **Gemini**, **MK-borrowed**.
- Proposed text is in `code font`. Where two options are given, A is the first choice.
- Limits applied: name ≤ 20, archetype ≤ 22, move ≤ 18, combo title and announcer call ≤ 14, round-start call ≤ 12, meter ≤ 16, dialogue line ≤ 90. Every proposal below was counted by script.
- Real quotations and slogans are marked [QUOTE: source, confidence]. Everything else in a character's mouth is invented dialogue and is not attributed to the real person outside the game.
- The game's fonts may lack accents. Proposals avoid them except in dialogue lines, which use the default font.

---

## 1. Roster (src/assets.ts)

Names: all five stay.

| file:line | current | verdict | proposed |
|---|---|---|---|
| assets.ts:970 | Mustapha Khayati | keep | |
| assets.ts:1189 | Party Bureaucrat | keep | |
| assets.ts:1409 | Sociology Professor | keep | |
| assets.ts:1629 | Maoist Student | keep | |
| assets.ts:1851 | Guy Debord | keep | |

Archetypes (≤ 22):

| file:line | current | verdict | A | B |
|---|---|---|---|---|
| assets.ts:971 | Ungrateful Student | keep. The union paid for the insult. | | `Spent the Union Funds` |
| assets.ts:1190 | Deadly Bore | weak. Right idea, no detail. | `Ends Strikes` | `Chairs the Meeting` |
| assets.ts:1410 | Thought Police | Gemini. Any villain could have it. | `Participant Observer` | `Expert on the Youth` |
| assets.ts:1630 | Little Red Parrot | keep | | |
| assets.ts:1852 | The Master | weak. The one title he would have refused. | `Never Worked` | `Last Remaining Member` |

Styles (shown as "STYLE: X" on toggle and in the HUD; ≤ 14):

| file:line | current | verdict | A | B |
|---|---|---|---|---|
| assets.ts:973 | POETRY / RIOTS | weak | `WORDS` / `TOMATOES` | `THEORY` / `UNION MONEY` |
| assets.ts:1192 | NEGOTIATION / RECUPERATION | Gemini | `THE LINE` / `THE NEW LINE` | `MOSCOW` / `PARIS` |
| assets.ts:1412 | LECTURE / GRADING | weak | `QUALITATIVE` / `QUANTITATIVE` | `SURVEY` / `SEMINAR` |
| assets.ts:1632 | THEORY / PRAXIS | Gemini | `RED` / `EXPERT` | `SERVE PEOPLE` / `BOMBARD HQ` |
| assets.ts:1854 | SPECTACLE / TRUTH | Gemini | `DIFFUSE` / `CONCENTRATED` | `WHITE SCREEN` / `BLACK SCREEN` |

Notes. "Red and expert" is the Maoist cadre formula. Diffuse and concentrated are the two forms of the spectacle in theses 63 to 65. White and black screens alternate in Howls for Sade. "Tomatoes" refers to the tomatoes thrown at the cybernetician Abraham Moles at his Strasbourg inaugural lecture in autumn 1966.

---

## 2. Moves (src/assets.ts, every `name`; ≤ 18)

The player sees move names only in the specials hint strip (section 9), so the four specials are the headline items and get two options. The rest get one.

### 2.1 Khayati

| file:line | slot | current | verdict | A | B |
|---|---|---|---|---|---|
| assets.ts:986 | THROW | Throw | Gemini (placeholder) | `Dissolve the Union` | |
| assets.ts:1000 | LP | Critique | weak | `Captive Word` | |
| assets.ts:1013 | RP | Antithesis | Gemini | `Modest Proposal` | |
| assets.ts:1026 | LK | Low Theory | keep. Wark's name for what the SI did, and it is a low kick. | | |
| assets.ts:1039 | RK | Radical Subjectivity | Gemini. Vaneigem's term with no joke, and 20 characters. | `Without Dead Time` | |
| assets.ts:1052 | SPECIAL_1 (projectile) | The Pamphlet | weak. Correct and plain. | `10,000 Copies` | `Union Print Run` |
| assets.ts:1066 | SPECIAL_2 (grab) | The Scandal | weak | `Seize the Bureau` | `Opening Ceremony` |
| assets.ts:1080 | SPECIAL_3 (kick flurry) | Bicycle Barrage | MK-borrowed (Liu Kang's Bicycle Kick) | `Durruti Column` | `No Restraints` |
| assets.ts:1093 | SPECIAL_4 (long flying kick) | Flying Dragon | MK-borrowed (Liu Kang's Flying Dragon Kick) | `Airmail to Algiers` | `Flight to Amman` |
| assets.ts:1106 | UPPERCUT | Revolutionary Uppercut | Gemini (formula), 22 characters | `Raise the Dues` | |
| assets.ts:1120 | SWEEP | Dialectical Sweep | Gemini (formula) | `Swept the Ballot` | |
| assets.ts:1134 | CROUCH P | Crouching Punch | Gemini (placeholder) | `Below Contempt` | |
| assets.ts:1147 | CROUCH K | Crouching Kick | Gemini (placeholder) | `Bursar's Ankle` | |
| assets.ts:1160 | JUMP P | Aerial Dialectic | Gemini | `Tomatoes for Moles` | |
| assets.ts:1173 | JUMP K | Flying Kick | Gemini (placeholder) | `Leaflet Drop` | |

Sources. The Strasbourg student union (AFGES) printed 10,000 copies with union money and handed them out at the official opening of term, November 1966. "Captive Words" is Khayati's 1966 preface to a situationist dictionary. "A modest proposal for its remedy" ends the pamphlet's full title. "The Return of the Durruti Column" is André Bertrand's comic that announced the pamphlet. "Without dead time" and "No restraints" come from the pamphlet's last line [QUOTE: "to live without dead time and to enjoy without restraints", On the Poverty of Student Life, 1966, high]. Algiers: Khayati's 1965 "Address to Revolutionaries of Algeria and of All Countries". Amman: he resigned from the SI in 1969 to join the Democratic Front in Jordan.

### 2.2 Party Bureaucrat

The current list gives him a baton, a crackdown, and an arrest. Those belong to a policeman (the sprite is one). The proposals make him a Party man again: meetings, lines, stewards, and the end of the strike.

| file:line | slot | current | verdict | A | B |
|---|---|---|---|---|---|
| assets.ts:1205 | THROW | Throw | Gemini (placeholder) | `Struck From Rolls` | |
| assets.ts:1219 | LP | Procedure | weak | `Point of Order` | |
| assets.ts:1232 | RP | Red Tape | weak, and used twice | `Second the Motion` | |
| assets.ts:1245 | LK | Policy Kick | Gemini (formula) | `Sub-Clause` | |
| assets.ts:1258 | RK | Crackdown Kick | Gemini (formula, wrong job) | `Five-Year Plan` | |
| assets.ts:1271 | SPECIAL_1 (projectile) | Red Tape Shot | Gemini | `Memo to All Cells` | `Unsigned Editorial` |
| assets.ts:1285 | SPECIAL_2 | The Compromise | weak | `Grenelle Accord` | `Popular Front` |
| assets.ts:1299 | SPECIAL_3 (rush) | Baton Rush | weak (wrong job) | `Service d'Ordre` | `Stewards Forward` |
| assets.ts:1312 | SPECIAL_4 (grab) | Arrest Tackle | weak (wrong job) | `End the Strike` | `Lock the Gates` |
| assets.ts:1326 | UPPERCUT | Authoritarian Uppercut | Gemini (formula), 22 characters | `Kicked Upstairs` | |
| assets.ts:1340 | SWEEP | Bureaucratic Sweep | Gemini (formula) | `Autumn Purge` | |
| assets.ts:1354 | CROUCH P | Low Jab | Gemini (placeholder) | `Lower Party Organ` | |
| assets.ts:1367 | CROUCH K | Crouching Kick | Gemini (placeholder) | `Under the Table` | |
| assets.ts:1380 | JUMP P | Aerial Strike | weak | `Line From Above` | |
| assets.ts:1393 | JUMP K | Flying Stomp | Gemini (placeholder) | `Fraternal Aid` | |

Sources. "One must know how to end a strike" [QUOTE: Maurice Thorez, June 1936, high]. The Grenelle agreements of 27 May 1968 were the union and government deal the strikers voted down. The CGT's stewards (service d'ordre) kept the gates of Renault-Billancourt shut against the students in May 1968. "Fraternal aid" was the official phrase for sending tanks to Prague in August 1968.

### 2.3 Sociology Professor

| file:line | slot | current | verdict | A | B |
|---|---|---|---|---|---|
| assets.ts:1425 | THROW | Throw | Gemini (placeholder) | `Office Hours` | |
| assets.ts:1439 | LP (projectile) | Questionnaire | keep | | |
| assets.ts:1453 | RP | Peer Review | weak | `Reviewer Two` | |
| assets.ts:1466 | LK | Syllabus Sweep | Gemini (formula) | `Required Reading` | |
| assets.ts:1479 | RK | Faculty Meeting | keep. Slow, and it hurts. | | |
| assets.ts:1492 | SPECIAL_1 (projectile) | Bell Curve | weak | `Standard Deviation` | `Likert Scale` |
| assets.ts:1506 | SPECIAL_2 (0 damage) | Sabbatical | keep. A move that does nothing to anyone. | `Sabbatical` | `Research Leave` |
| assets.ts:1519 | SPECIAL_3 (projectile) | Citation Storm | Gemini | `Ibid. Ibid. Ibid.` | `Et Al.` |
| assets.ts:1533 | SPECIAL_4 (slow, strong) | Tenure Track | weak | `More of a Comment` | `Keynote Address` |
| assets.ts:1546 | UPPERCUT | Academic Uppercut | Gemini (formula) | `Raised Hand` | |
| assets.ts:1560 | SWEEP | Professorial Sweep | Gemini (formula) | `Sweeping Claim` | |
| assets.ts:1574 | CROUCH P | Footnote | keep | | |
| assets.ts:1587 | CROUCH K | Fieldwork Trip | keep | | |
| assets.ts:1600 | JUMP P | Conference Paper | weak | `Travel Grant` | |
| assets.ts:1613 | JUMP K | Academic Kick | Gemini (formula) | `Bird's-Eye Survey` | |

### 2.4 Maoist Student

| file:line | slot | current | verdict | A | B |
|---|---|---|---|---|---|
| assets.ts:1645 | THROW | Throw | Gemini (placeholder) | `To the Countryside` | |
| assets.ts:1659 | LP | Little Red Jab | weak (formula) | `Quotation` | |
| assets.ts:1672 | RP (hurts user) | Blind Dogma | Gemini | `Backyard Furnace` | |
| assets.ts:1686 | LK | Struggle Session | weak. A good name on the wrong move. | `Running Dog` | |
| assets.ts:1699 | RK (long) | Rectification Kick | Gemini (formula) | `East Wind` | |
| assets.ts:1712 | SPECIAL_1 (projectile) | Red Book Throw | weak | `Little Red Book` | `Peking Review` |
| assets.ts:1726 | SPECIAL_2 (projectile) | Revolutionary Hat Toss | MK-borrowed (Kung Lao's Hat Throw), 22 characters | `Rightist's Cap` | `Dunce Cap` |
| assets.ts:1740 | SPECIAL_3 (hurts user) | Great Leap | keep. It costs him health. | `Great Leap` | `Swim the Yangtze` |
| assets.ts:1754 | SPECIAL_4 (hurts user) | Self Crit | weak. Spell it out. | `Self-Criticism` | `Confess First` |
| assets.ts:1768 | UPPERCUT | Maoist Uppercut | Gemini (formula) | `Launch a Sputnik` | |
| assets.ts:1782 | SWEEP | Revolutionary Sweep | Gemini (formula) | `Sweep All Monsters` | |
| assets.ts:1796 | CROUCH P | Pocket Dialectics | weak | `Pocket Edition` | |
| assets.ts:1809 | CROUCH K | Crouching Kick | Gemini (placeholder) | `Barefoot Doctor` | |
| assets.ts:1822 | JUMP P | Wall Poster | keep | | |
| assets.ts:1835 | JUMP K | Flying Hat Kick | MK-borrowed (hat again) | `One Divides in Two` | |

Sources. Backyard furnaces and "launching a sputnik" (reporting an impossible harvest) are both from the Great Leap Forward. "Sweep Away All Monsters and Demons" is the People's Daily editorial of 1 June 1966. To be "capped" as a rightist was to be labeled one. Mao swam the Yangtze in July 1966, aged 72. "One divides into two" was the correct side of the 1964 philosophy polemic.

### 2.5 Guy Debord

| file:line | slot | current | verdict | A | B |
|---|---|---|---|---|---|
| assets.ts:1867 | THROW | Throw | Gemini (placeholder). The one character whose throw names itself. | `Exclusion` | |
| assets.ts:1881 | LP | Negation Jab | Gemini (formula) | `Thesis 1` | |
| assets.ts:1894 | RP | Detournement | weak. Too good a word for a plain punch; used for the parry call in section 4. | `Sandpaper Cover` | |
| assets.ts:1907 | LK | Image Trip | Gemini | `Chez Moineau` | |
| assets.ts:1920 | RK (long) | Spectacle Kick | Gemini (formula) | `Kriegspiel Cavalry` | |
| assets.ts:1933 | SPECIAL_1 (projectile) | Projected Image | weak | `White Screen` | `Potlatch` |
| assets.ts:1947 | SPECIAL_2 (grab) | Invisible Hand | Gemini. Adam Smith. | `Exclusion by Post` | `No Longer a Member` |
| assets.ts:1961 | SPECIAL_3 (low slide) | Society of Shadows | Gemini | `Naked City Arrow` | `Two-Day Drift` |
| assets.ts:1974 | SPECIAL_4 (slow big grab) | Total Negation | Gemini | `The Real Split` | `Dissolve the SI` |
| assets.ts:1988 | UPPERCUT | Spectacular Uppercut | Gemini (formula), 20 characters | `Howl for Sade` | |
| assets.ts:2002 | SWEEP | Situationist Sweep | Gemini (formula) | `Cut Supply Lines` | |
| assets.ts:2016 | CROUCH P | Underground Hit | Gemini | `Second Bottle` | |
| assets.ts:2029 | CROUCH K | Sweep the Spectacle | Gemini, 19 characters | `Rue de Seine Chalk` | |
| assets.ts:2042 | JUMP P | Aerial Negation | Gemini (formula) | `In Girum Imus` | |
| assets.ts:2055 | JUMP K | Shadow Kick | MK-borrowed (Johnny Cage's Shadow Kick) | `Build the Hacienda` | |

Sources. Mémoires (1959) was bound in sandpaper so it would scratch the books shelved beside it. Chez Moineau was the Lettrists' bar on the rue du Four. In Debord's Game of War an army cut off from its lines of supply cannot fight. Potlatch was the Lettrist bulletin that was only ever given away. The Naked City (1957) joins cut-up pieces of the Paris map with red arrows. The Real Split in the International (1972) dissolved the SI. "Ne travaillez jamais" was chalked on a wall of the rue de Seine in 1953. In girum imus nocte et consumimur igni is the 1978 film. "The hacienda must be built" [QUOTE: Ivan Chtcheglov, Formulary for a New Urbanism, 1953, high].

---

## 3. Combo titles and meters (src/assets.ts, src/App.tsx)

Combo titles appear at 3, 5, 7, 10, and 15 hits (≤ 14). Each proposed ladder tells one short story in order.

| file:line | current | verdict | proposed |
|---|---|---|---|
| assets.ts:983 Khayati | AGITATED, ORGANIZED, OCCUPIED, REVOLTED, TOTAL REV. | Gemini. Generic left verbs; the last one is cut off. | `ELECTED`, `FUNDS SPENT`, `10,000 COPIES`, `SCANDAL`, `UNEF DISSOLVED` |
| assets.ts:1202 Bureaucrat | FILED, AUDITED, APPROVED, STAMPED, LIQUIDATED | weak. Office words until the last, which is the good one. | `TABLED`, `SECONDED`, `UNANIMOUS`, `LIQUIDATED`, `REHABILITATED` |
| assets.ts:1422 Professor | CITED, REVIEWED, PEER REVIEWED, PUBLISHED, TENURED! | weak. Any campus comedy. | `SAMPLED`, `CODED`, `FOOTNOTED`, `ANTHOLOGIZED`, `EMERITUS` |
| assets.ts:1642 Maoist | STRUGGLED, CRITICIZED, SELF-CRITICIZED, PURGED, REV. GUARDED | weak. "SELF-CRITICIZED" is 15 characters and the last one is garbled. | `QUOTED`, `CRITICIZED`, `CAPPED`, `SENT DOWN`, `ONE INTO TWO` |
| assets.ts:1864 Debord | MEDIATED, ILLUSIONED, SPECTACLED, BORED, SILENCED | Gemini. "ILLUSIONED" and "SPECTACLED" are not words anyone uses. | `NOTED`, `DENOUNCED`, `SUMMONED`, `EXCLUDED`, `NEVER REPLIED` |
| App.tsx:44-48 fallback | NICE!, BRUTAL!, SAVAGE!, DEVASTATING!, LEGENDARY! | weak. Seen only if a character has no ladder; "BRUTAL" is close to MK's Brutality. | `NOTED`, `AGITATED`, `SCANDALOUS`, `OCCUPIED`, `ALL POWER` |

Notes. The Strasbourg bureau was elected, spent the funds, and then moved that the national union (UNEF) dissolve itself. A liquidated comrade could be rehabilitated later, usually after death. "Sent down" is the countryside.

Meter names (≤ 16):

| file:line | current | verdict | A | B |
|---|---|---|---|---|
| assets.ts:982 | Class Consciousness | weak, and 19 characters | `Union Funds` | `Scandal` |
| assets.ts:1201 | Recuperation | weak. It is the spectacle that recuperates; he only has members. | `Party Dues` | `Mandate` |
| assets.ts:1421 | Tenure | keep | | `Grant Money` |
| assets.ts:1641 | Dogma | weak. He would not call it that. | `Correct Line` | `Mao Thought` |
| assets.ts:1863 | Negation | keep | | `Wine` |

"Wine" follows Panegyric [QUOTE: "I have written much less than most people who write, but I have drunk much more than most people who drink", Debord, Panegyric vol. 1, 1989, medium for exact wording].

---

## 4. Round calls, announcer, and screen messages (≤ 14; round-start ≤ 12)

### 4.1 Round start (src/narrative.ts:23, with fallbacks at App.tsx:391-392)

| file:line | current | verdict | A | B |
|---|---|---|---|---|
| narrative.ts:23 | THESIS... / ANTITHESIS... / SYNTHESIZE! | Gemini. The schoolbook triad. | `NE` / `TRAVAILLEZ` / `JAMAIS!` | `LIVE...` / `WITHOUT...` / `DEAD TIME!` |
| App.tsx:1920 | ROUND {n} (fallback) | keep | | |
| App.tsx:546 | FIGHT! (banner fallback) | keep | | |

[QUOTE: "Ne travaillez jamais", Debord's wall inscription, rue de Seine, 1953, high.] [QUOTE: "live without dead time", On the Poverty of Student Life, 1966, high.]

### 4.2 Stage banners (App.tsx:77-82, shown under the round call)

| file:line | current | verdict | proposed |
|---|---|---|---|
| App.tsx:78 bureaucrat | Disciplinary Hearing | weak | `Central Committee` |
| App.tsx:79 professor | Tenure Review | weak | `Dept. of Sociology` |
| App.tsx:80 maoist | Sectarian Split | keep | |
| App.tsx:81 debord | The Spectacle | Gemini | `Cinema, No Film` |
| (no entry) khayati | FIGHT! by fallback | weak | add `Strasbourg, 1966` |

### 4.3 Announcer and in-fight messages

| file:line | current | when | verdict | A | B |
|---|---|---|---|---|---|
| App.tsx:1766, 2328 | CRITIQUE HIM! | match won, finisher window | weak. "Finish Him" with one word swapped. | `EXCLUDE HIM!` | `EXPEL HIM!` |
| App.tsx:1766, 1823 | YOU ARE FINISHED! | player lost | weak | `EXCLUDED!` | `YOU ARE NOTED` |
| App.tsx:1180 | FATALITY | finisher fallback | MK-borrowed | `EXCLUSION` | |
| App.tsx:1174 | THE PAMPHLET OF DOOM | Khayati finisher | Gemini | `10,000 COPIES` | `MODEST REMEDY` |
| App.tsx:1175 | RED TAPE ANNIHILATION | Bureaucrat finisher | Gemini | `POINT OF ORDER` | `STRIKE ENDED` |
| App.tsx:1176 | GRADED TO DEATH | Professor finisher | weak | `DESK REJECT` | `SEE ME AFTER` |
| App.tsx:1177 | GREAT LEAP TO OBLIVION | Maoist finisher | Gemini | `SELF-CRITICISM` | `ONE INTO TWO` |
| App.tsx:1178 | THE SPECTACLE CONSUMES | Debord finisher | Gemini | `EXCLUSION` | `LAST LETTER` |
| App.tsx:1234 | GET CLOSER! | finisher out of range | keep | | |
| App.tsx:1034 | CO-OPTED! | parry out of stun | weak. Wrong concept: the player turns the hit. | `DETOURNED!` | `REVERSED!` |
| DamageNumber.tsx:67 | BLOCKED! | blocked hit | keep, or use the concept that fits: a blow absorbed without harm | `BLOCKED!` | `RECUPERATED!` |
| App.tsx:1263 | THE SITUATION HAS BEEN CONSTRUCTED! | power-up starts | weak. 35 characters, and the mode is named after the enemy. | `NO DEAD TIME!` | `SITUATION!` |
| App.tsx:2441 | SPECTACLE MODE | power-up overlay | Gemini. See note below. | `SITUATION` | `CONSTRUCTED` |
| App.tsx:1784 | {NAME} WINS ROUND | round end | keep | | `{NAME} IS CORRECT` (longer than 14 with any name, as the current one is) |
| App.tsx:1801 | MUTUAL DESTRUCTION | draw | weak. Cold War, 18 characters. | `REAL SPLIT` | `BOTH EXCLUDED` |
| App.tsx:1818 | TIME OVER | finisher clock ends | weak | `DEAD TIME` | |
| App.tsx:648 | GAME OVER | loss | weak (stock) | `BACK TO WORK` | `GAME OVER` |
| App.tsx:719 | YOU ARE THE SITUATION | ladder cleared | Gemini | `SI DISSOLVED` | `NEVER WORK` |
| App.tsx:1252 | STYLE: {style} | style toggle | keep | | |
| App.tsx:2343 | TOASTY! | Debord's head pops up on a combo | MK-borrowed | `JAMAIS!` | `PRO-SITU!` |
| App.tsx:2264 | alt "Debord Toasty" | image alt text | MK-borrowed | `Debord, unimpressed` | |

Note on the power-up. A full meter starts "SPECTACLE MODE" for every character, Khayati and Debord included. The spectacle is what they are fighting, and the SI's own word for the thing you build is the constructed situation. Renaming the mode (overlay, ready prompt, controls line) fixes that with no change to how it plays. The hint strings are in section 9.

### 4.4 Bonus stage (the commodity is an arcade cabinet)

| file:line | current | verdict | A | B |
|---|---|---|---|---|
| App.tsx:587 | SMASH THE COMMODITY | keep. 19 characters, but it fits now. | | `POTLATCH ROUND` |
| App.tsx:621 | COMMODITY DAMAGED | weak. A status report. | `PRICE DROP!` | `MARKED DOWN` |
| App.tsx:626, 428 | COMMODITY-FORM DEMYSTIFIED | Gemini. 26 characters of seminar. | `NOW IT'S FREE` | `PRICELESS` |
| App.tsx:2304 | COMMODITY HP: {n} | weak | `PRICE: {n}` | |
| App.tsx:2427 | INTACT / CRACKED / SHATTERED | weak | `FULL PRICE` / `ON SALE` / `FREE` | |

App.tsx:428 compares against the literal string 'COMMODITY-FORM DEMYSTIFIED', so both lines change together.

---

## 5. Cutscenes: intros (src/narrative.ts)

Each scene gets two full versions. A and B are separate scenes, so their line counts can differ from the current one; "(new)" marks an added line. Every line is ≤ 90 characters.

Speaker labels are inconsistent now ("Bureaucrat" and "The Bureaucrat", "Khayati" and "Mustapha Khayati", "Guy Debord"). Suggested: KHAYATI, BUREAUCRAT, PROFESSOR, MAOIST, DEBORD, NARRATOR everywhere.

### 5.1 khayati_vs_bureaucrat (narrative.ts:106)

| file:line | speaker | current | verdict | A | B |
|---|---|---|---|---|---|
| :108 | title | THE PARKING LOT CONFRONTATION | Gemini. There is no parking lot in this story. | `THE FACTORY GATE` | `ANY OTHER BUSINESS` |
| :115 | Bureaucrat | Halt! Your occupation lacks the proper form 27B/6. Revolt denied. | Gemini. The form number is from Brazil. | `The gates are locked for the workers' safety. They are inside, being represented.` | `Comrade, your uprising was not on the agenda. We reach Any Other Business in June.` |
| :116 | Khayati | Your paperwork is a police cordon. I file nothing but communiqués. | weak | `We came to talk to them. Not to the man who answers for them.` | `In June you will be telling them to go back to work.` |
| :117 | Bureaucrat | Then I stamp you "RECUPERATED". Prepare to be audited by force! | Gemini | `Put your solidarity in writing. The Party will pass on a summary.` | `One must know how to end a strike. Yours I can end from here.` |

[QUOTE in B: "One must know how to end a strike", Maurice Thorez, June 1936, high.]

### 5.2 khayati_vs_professor (narrative.ts:120)

| file:line | speaker | current | verdict | A | B |
|---|---|---|---|---|---|
| :122 | title | THE TENURE REVIEW | weak | `THE INAUGURAL LECTURE` | `A MODEST PROPOSAL` |
| :129 | Professor | Your thesis lacks citations. Specifically, citations of... ME. | weak | `I am surveying rebellious youth. Would you say you are very rebellious, or fairly?` | `Your pamphlet is lively. Expand it to 300 pages and I can supervise it.` |
| :130 | Khayati | I do not cite history. I make it. | Gemini | `Put me down as "other". I brought something for your first lecture.` | `It is finished. The student union paid for 10,000 copies. Yours is free.` |
| :131 | Professor | Then you shall fail. The university is a fortress of thought! | Gemini | `Tomatoes. I see. And would you describe them as symbolic?` | `Without a bibliography I cannot count it as a contribution.` |
| :132 | Khayati | Then I will burn it down. | weak | `No. Ripe.` | `Count it as an expense.` |

### 5.3 khayati_vs_maoist (narrative.ts:135)

| file:line | speaker | current | verdict | A | B |
|---|---|---|---|---|---|
| :137 | title | THE SECTARIAN SPLIT | keep | | `LA CHINOISE` |
| :144 | Maoist | Comrade! Why do you not wear the uniform? The Party requires uniformity! | Gemini. The pun explains itself. | `I have left the university to serve the people. I start at the factory on Monday.` | `Have you seen La Chinoise? Godard has come over to the people!` |
| :145 | Khayati | I am not a Marxist. I am a revolutionary. | weak | `Never work. It has been on a wall in the rue de Seine since 1953.` | `We wrote about him on a wall. "The dumbest of the pro-Chinese Swiss."` |
| :146 | Maoist | Deviationist! Revisionist! Paper Tiger! I will critique you physically! | weak. The three insults are right; the last clause is not. | `Hedonist! The Chairman swam the Yangtze at seventy-two!` | `That is an attack on our Swiss comrades!` |
| (new) | Khayati | | | `And you cannot cross the Seine without a line from Peking.` | `On one of them. We have not met the others.` |

[QUOTE in B: "the dumbest of the pro-Chinese Swiss" (le plus con des Suisses pro-chinois), May 1968 graffiti reported in the SI's journal, medium.]

### 5.4 khayati_vs_debord (narrative.ts:149)

| file:line | speaker | current | verdict | A | B |
|---|---|---|---|---|---|
| :151 | title | THE CINEMA | keep | `THE RESIGNATION` | `THE CINEMA` |
| :158 | Guy Debord | Everything that was directly lived has moved away into a representation. | weak. Accurate [QUOTE: Society of the Spectacle, thesis 1, Black & Red translation, high], and the one sentence everybody knows. | `Your resignation was accepted in 1969. You will find the door has not moved.` | `Sit. The film has no images. The last twenty-four minutes have no sound either.` |
| :159 | Khayati | Guy? Is that you? I thought you were dead. | keep | `Guy? I thought you were dead.` | `I have seen it. I liked the ending.` |
| :160 | Guy Debord | I am not dead. I have merely become an image. Defeat yourself to defeat me. | weak. Good until the last sentence. | `Since 1994. It has not affected my correspondence.` | `You stayed to the end? Only the police stay to the end.` |
| :161 | Khayati | I will destroy the projector! | Gemini | `Then put this in writing.` | `I was waiting for someone to turn the lights on. I will do it myself.` |

### 5.5 bureaucrat_vs_khayati (narrative.ts:166)

| file:line | speaker | current | verdict | A | B |
|---|---|---|---|---|---|
| :168 | title | THE DISCIPLINARY HEARING | weak | `THE AUDIT` | `CONTROL COMMISSION` |
| :175 | The Bureaucrat | Mr. Khayati, your behavior in the parking lot was... irregular. | weak | `Comrade Khayati. The union accounts show 10,000 pamphlets and no minutes.` | `Your text insults the students, the professors, and the Party. In that order?` |
| :176 | Khayati | I do not recognize your authority! | Gemini | `The minutes are in the pamphlet. You are in them.` | `In order of importance. You were nearly cut for space.` |
| :177 | The Bureaucrat | Then I must enforce compliance through heavy grappling. | keep "heavy grappling" | `Then I move we proceed to heavy grappling. Seconded. Passed.` | `The Party notes your criticism and will now express fraternal concern. With a chair.` |

### 5.6 bureaucrat_vs_professor (narrative.ts:180)

The current scene is a dean cutting a department. A Party bureaucrat and a sociologist have a better quarrel: who gets to say what the working class thinks.

| file:line | speaker | current | verdict | A | B |
|---|---|---|---|---|---|
| :182 | title | BUDGET CUTS | Gemini (wrong job) | `CULTURAL POLICY` | `THE FELLOW TRAVELLER` |
| :189 | The Bureaucrat | Professor, your department is underperforming. We are cutting your funding. | Gemini | `The Central Committee has read your study of the working class. We have corrections.` | `Professor. The Party valued your name on eleven petitions. We need a twelfth.` |
| :190 | Professor | Preposterous! My citations are in the 99th percentile! | Gemini | `It is based on four hundred interviews with workers.` | `I left the Party in 1958. I wrote a book explaining why.` |
| :191 | The Bureaucrat | Citations do not equal revenue. Prepare for restructuring. | Gemini | `It is based on interviews? That is the first error. Next time, ask us what they think.` | `You did not leave. You were suspended. The file is clear. I wrote the file.` |

B alludes to Henri Lefebvre, suspended from the French Communist Party in 1958. The Professor is a type, so the scene names nobody.

### 5.7 bureaucrat_vs_maoist (narrative.ts:194)

| file:line | speaker | current | verdict | A | B |
|---|---|---|---|---|---|
| :196 | title | PERMIT APPLICATION | weak | `TWO LINES` | `EXPELLED, 1966` |
| :203 | Maoist | I demand an uprising permit! | weak | `Moscow has betrayed the revolution! Only Peking is correct!` | `Revisionist! You expelled us from the Communist Students for reading Peking Review!` |
| :204 | The Bureaucrat | Denied. And here is a denial stamp to the face. | Gemini | `Young man, I was correct about Moscow before you could read.` | `For reading it aloud. During my report.` |
| (new) | Maoist | | | `The East wind prevails over the West wind!` | `The masses will judge you!` |
| (new) | Bureaucrat | | | `Then shut the window. We are in a meeting.` | `They have. I was re-elected unopposed. I counted.` |

[QUOTE in A: "The East wind prevails over the West wind", Mao, Moscow, November 1957, high.] The pro-Chinese students were expelled from the Communist student union in 1966 and founded their own group that December.

### 5.8 bureaucrat_vs_debord (narrative.ts:207)

| file:line | speaker | current | verdict | A | B |
|---|---|---|---|---|---|
| :209 | title | PAPERWORK IN TRIPLICATE | weak | `BY TELEGRAM` | `COMPARE MINUTES` |
| :216 | Guy Debord | Your paperwork is pure spectacle. | Gemini | `We sent your Politburo a telegram in May. "Shake in your shoes, bureaucrats."` | `One face on every wall, and it is never yours. I would resent that.` |
| :217 | The Bureaucrat | It is also mandatory. | keep as a reply, if the line before it improves | `It was received, stamped, and filed under "Youth, Miscellaneous".` | `The Party thanks you for your interest. Membership is by application.` |
| (new) | Debord | | | `It also said what you would be hanged with.` | `I have expelled better men than you from smaller rooms.` |
| (new) | Bureaucrat | | | `That part we forwarded to the capitalists. They filed it too.` | `And we have expelled more. Let us compare minutes.` |

[QUOTE in A: "Shake in your shoes, bureaucrats", telegram from the Sorbonne Occupation Committee to the Politburo of the Soviet Communist Party, 17 May 1968, Knabb translation, high. The same telegram says humanity will not be happy until the last bureaucrat is hung with the guts of the last capitalist, which is what the last two lines refer to.]

### 5.9 professor_vs_khayati (narrative.ts:222)

| file:line | speaker | current | verdict | A | B |
|---|---|---|---|---|---|
| :224 | title | CITATION WAR | weak | `OFFICE HOURS` | `THE ANTHOLOGY` |
| :231 | Professor | Your citations of Debord are outdated. | Gemini | `Mr. Khayati, you have not attended one lecture this year.` | `Good news. Your pamphlet is going into my reader on youth deviance.` |
| :232 | Khayati | I am not a footnote. I am a rupture. | Gemini | `I attended your first. You may remember the tomatoes.` | `It has no copyright. It also has no interest in you.` |
| :233 | Professor | Then you will be revised. | weak | `I recorded them as a non-response.` | `Chapter nine. You come between the Provos and the delinquents.` |
| (new) | Khayati | | | | `We wrote that chapter already. You were in the one before.` |

The pamphlet itself reviews the Provos and the delinquent gangs before it gets to the students, and SI texts were printed free of copyright.

### 5.10 professor_vs_bureaucrat (narrative.ts:236)

| file:line | speaker | current | verdict | A | B |
|---|---|---|---|---|---|
| :238 | title | BUDGET NEGOTIATIONS | Gemini (wrong job) | `QUESTION ONE` | `THE PARTY SCHOOL` |
| :245 | Professor | You cannot cut my program! | Gemini | `Question one. Does the Party represent the workers: always, often, or sometimes?` | `I should like to study the Party as an organization. Purely descriptively.` |
| :246 | The Bureaucrat | I can and I will. | Gemini | `There is no "sometimes" in the Party programme.` | `The Party has been described. By the Party. There is a pamphlet.` |
| :247 | Professor | Then prepare to be peer reviewed. | Gemini | `I shall put you down as "does not know".` | `I had in mind something with a method.` |
| (new) | Bureaucrat | | | | `It has one. We decide, then there is a discussion, then we have decided.` |

### 5.11 professor_vs_maoist (narrative.ts:250)

| file:line | speaker | current | verdict | A | B |
|---|---|---|---|---|---|
| :252 | title | THE CULTURAL REVOLUTION | weak | `THE SEMINAR, OCCUPIED` | `THE FIRST WORKER` |
| :259 | Maoist | Theory without practice is revisionism! | Gemini (mirror sentence) | `No investigation, no right to speak!` | `Professor! Your course on the working class contains no workers!` |
| :260 | Professor | Practice without theory is barbarism. | Gemini (mirror sentence) | `I quite agree. I have a grant for exactly that.` | `It contains statistics on eleven thousand of them.` |
| (new) | Maoist | | | `The investigation is of YOU. Put on the paper hat.` | `I have been a worker since Monday!` |
| (new) | Professor | | | `May I keep it afterwards? For the departmental archive.` | `Splendid. May I interview you? You would be my first.` |

[QUOTE in A: "No investigation, no right to speak", Mao, Oppose Book Worship, 1930, high.]

### 5.12 professor_vs_debord (narrative.ts:263)

| file:line | speaker | current | verdict | A | B |
|---|---|---|---|---|---|
| :265 | title | THE COLLOQUIUM | keep | `THE COLLOQUIUM` | `ON THE COMMUNE` |
| :272 | Professor | Guy, your work lacks peer review. | Gemini (mirror sentence) | `We are convening a colloquium on situationism. Would you give the keynote?` | `Guy! My piece on the Commune as a festival is out. You will recognise some of it.` |
| :273 | Guy Debord | Your peer review lacks revolution. | Gemini (mirror sentence) | `There is no such thing as situationism. The word was devised by people like you.` | `All of it. We wrote it. Our review was called "Into the Trashcan of History".` |
| (new) | Professor | | | `Marvellous. May I use that as the title?` | `Ideas are in the air, surely.` |
| (new) | Debord | | | `No.` | `Ours were in an envelope. Addressed to you.` |

[QUOTE in A, first sentence: "There is no such thing as situationism", Definitions, Internationale Situationniste 1, 1958, high; the second sentence paraphrases the same entry, which says the notion was devised by antisituationists.] B refers to the 1963 tract in which the SI printed its theses on the Commune beside Lefebvre's article.

### 5.13 maoist_vs_khayati (narrative.ts:278)

| file:line | speaker | current | verdict | A | B |
|---|---|---|---|---|---|
| :280 | title | THE RECTIFICATION CAMPAIGN | keep | | `COMBAT LIBERALISM` |
| :287 | Maoist | You must align with the Party line! | Gemini | `Comrade Khayati. The cell has read your pamphlet and prepared a criticism of it.` | `You say live without dead time. The Chairman says serve the people. Choose.` |
| :288 | Khayati | I align with the proletariat. | Gemini | `How long is it?` | `I have seen how you serve them. Cold, and with a quotation.` |
| :289 | Maoist | Then prove it in combat. | Gemini | `Longer than the pamphlet. Sit down. We begin with your class origins.` | `That is liberalism! Combat liberalism!` |
| (new) | Khayati | | | `Begin with yours. I have seen your father's apartment.` | |

"Serve the People" (1944) and "Combat Liberalism" (1937) are titles of Mao's texts, used as he would use them.

### 5.14 maoist_vs_bureaucrat (narrative.ts:292)

| file:line | speaker | current | verdict | A | B |
|---|---|---|---|---|---|
| :294 | title | SMASH THE STATE | weak | `THE PARLIAMENTARY ROAD` | `BOMBARD THE HEADQUARTERS` |
| :301 | Maoist | The state must be smashed! | Gemini | `You have taken the parliamentary road! Khrushchev's road!` | `Bombard the headquarters!` |
| :302 | The Bureaucrat | I am the state. And I am quite solid. | weak | `It has a canteen. What does your road have?` | `This is a branch office. Headquarters closes at five.` |
| :303 | Maoist | Then I will use my head! | Gemini | `The correct line!` | `Then I bombard you as a representative!` |
| (new) | Bureaucrat | | | `We had that one in 1952. You may have it secondhand.` | `After five I represent no one. Ask anybody at Renault.` |

[QUOTE in B: "Bombard the headquarters", Mao's wall poster, August 1966, high.]

### 5.15 maoist_vs_professor (narrative.ts:306)

| file:line | speaker | current | verdict | A | B |
|---|---|---|---|---|---|
| :308 | title | RE-EDUCATION | keep | | `THE CONTRACT` |
| :315 | Maoist | Intellectuals must be sent to the countryside! | weak | `Professor, you will be sent to the countryside to learn from the peasants.` | `Your sociology serves the bourgeoisie!` |
| :316 | Professor | But there are no coffee shops there! | Gemini | `Which countryside? I have a house in the Luberon.` | `It serves the Ministry. I can show you the contract.` |
| :317 | Maoist | Exactly! Only labor! | Gemini | `Then the peasants have been learning from YOU. Self-criticism. Now.` | `You confess!` |
| (new) | Professor | | | `Could it wait for my sabbatical?` | `I cite.` |

### 5.16 maoist_vs_debord (narrative.ts:320)

| file:line | speaker | current | verdict | A | B |
|---|---|---|---|---|---|
| :322 | title | FALSE IDOLS | weak | `NO CHAIRMAN` | `THE SMALL BOOK` |
| :329 | Maoist | You are not Chairman Mao! | weak | `Who is your Chairman? Whose thought do you study?` | `The Red Guards are making a revolution in culture!` |
| :330 | Guy Debord | I am nothing. I am the reflection of your own desire for leadership. | Gemini | `We had no chairman. I expelled everyone who looked likely.` | `Two halves of one bureaucracy, each waving the same small book at the other.` |
| :331 | Maoist | Confusing! Attack! | keep | `Confusing! Attack!` | `You have not read the book!` |
| (new) | Debord | | | | `I read the cover. It was the best-argued part.` |

### 5.17 Debord as player (no scenes exist; App.tsx:344-352 fallback)

Once Debord is unlocked and picked, every fight shows the fallback: "THE CHALLENGE" / "Let's settle this." / "Prove your critique." Both lines are Gemini. Two fixes, either or both.

Fallback text for any pairing without a scene:

| file:line | current | verdict | proposed |
|---|---|---|---|
| App.tsx:344 | THE CHALLENGE | weak | `UNSCHEDULED MEETING` |
| App.tsx:351 | Let's settle this. | Gemini | `This was not on anyone's agenda.` |
| App.tsx:352 | Prove your critique. | Gemini | `Good. Nothing on the agenda ever happens.` |

New scenes for narrative.ts (optional, one version each):

| scene | title | lines |
|---|---|---|
| debord_vs_khayati | `THE LETTER` | DEBORD: `Mustapha. You resigned. I had the letter half written, and you spoiled it.` / KHAYATI: `Send it anyway. You always do.` / DEBORD: `I shall. Consider this the postage.` |
| debord_vs_bureaucrat | `MEMBERSHIP` | BUREAUCRAT: `Comrade Debord. How many members has your International at present?` / DEBORD: `It varies with the post.` / BUREAUCRAT: `Ours would fill a stadium.` / DEBORD: `Then I have a great many letters to write.` |
| debord_vs_professor | `THE INTERVIEW` | PROFESSOR: `Mr. Debord, a few questions for my research on avant-gardes.` / DEBORD: `I do not give interviews.` / PROFESSOR: `Then how shall I know what you think?` / DEBORD: `It was published. You were meant to be insulted by it directly.` |
| debord_vs_maoist | `THE PRO-CHINESE` | MAOIST: `Dare to struggle, dare to win!` / DEBORD: `You have dared neither. You have joined.` / MAOIST: `Confusing! Attack!` |

[QUOTE: "Dare to struggle, dare to win", Maoist slogan, 1960s, high.]

---

## 6. Cutscenes: lose screens (src/narrative.ts:41-102, App.tsx:94-108)

### 6.1 Khayati (the animation is DEFEAT_SELLOUT, so the selling out stays)

| file:line | speaker | current | verdict | A | B |
|---|---|---|---|---|---|
| :44 | title | THE RECUPERATION | keep | | `STUDENT EXPERIENCE` |
| :50 | Mustapha Khayati | I have decided to accept the position at the advertising agency. | weak. Right idea, no detail. | `The agency loved the pamphlet. They want the same tone, but for a yoghurt.` | `The university has offered me a post. Director of Student Experience.` |
| :51 | Narrator | The revolution has been commodified. You are now a brand. | Gemini | `LIVE WITHOUT DEAD TIME. NOW IN STRAWBERRY.` | `THE POVERTY OF STUDENT LIFE IS NOW A MODULE. ATTENDANCE IS TAKEN.` |

### 6.2 Bureaucrat

| file:line | speaker | current | verdict | A | B |
|---|---|---|---|---|---|
| :56 | title | EARLY RETIREMENT | weak | `AIRBRUSHED` | `STRUCK FROM THE MINUTES` |
| :62 | The Bureaucrat | My pension... it's gone! | Gemini | `There must be an error. I was in the photograph this morning.` | `I move that my defeat be struck from the minutes. Seconded? Comrades? Seconded?` |
| :63 | Narrator | Inefficiency has been purged. | Gemini | `THE PHOTOGRAPH NOW SHOWS A POTTED PLANT. THE PLANT HAS BEEN PROMOTED.` | `THE MOTION FAILED FOR WANT OF A SECOND. HE WAS LATER REHABILITATED, BRIEFLY.` |

### 6.3 Professor

| file:line | speaker | current | verdict | A | B |
|---|---|---|---|---|---|
| :68 | title | DENIED TENURE | weak | `THE FINDINGS` | `EMERITUS` |
| :74 | Professor | But my h-index was rising! | Gemini (2020s gag) | `This is extremely interesting. May I ask how hitting me made you feel?` | `I shall write about this. Then about my having written about it.` |
| :75 | Narrator | You have been replaced by an AI chatbot. | Gemini (2020s gag) | `THE STUDY WAS NEVER PUBLISHED. THE SAMPLE HAD LEFT THE BUILDING.` | `HE DID. BOTH VOLUMES ARE ON THE SYLLABUS. NEITHER IS READ.` |

### 6.4 Maoist

| file:line | speaker | current | verdict | A | B |
|---|---|---|---|---|---|
| :80 | title | COUNTER-REVOLUTIONARY | weak | `SELF-CRITICISM` | `ONE DIVIDES INTO TWO` |
| :86 | Maoist | I must engage in self-criticism... | weak | `I lost because of my class origins. Also my footwork. Mainly my origins.` | `The defeat is temporary. The Chairman lost many battles before the Long March.` |
| :87 | Narrator | History has moved on without you. | Gemini | `BY 1977 HE WAS A NEW PHILOSOPHER, ON TELEVISION, EXPLAINING THE GULAG.` | `THE CELL MET AND SPLIT INTO TWO CELLS. EACH EXPELLED HIM.` |

### 6.5 Debord

| file:line | speaker | current | verdict | A | B |
|---|---|---|---|---|---|
| :92 | title | THE SPECTACLE PREVAILS | Gemini | `NATIONAL TREASURE` | `THE TOTE BAG` |
| :98 | Guy Debord | I have become an image of myself. | Gemini | `Do what you like with the body. Only keep my papers out of the national library.` | `I have been beaten by someone I would not have let into the bar.` |
| :99 | Narrator | The spectacle has absorbed its critic. | Gemini | `IN 2009 THE FRENCH STATE DECLARED HIS ARCHIVE A NATIONAL TREASURE.` | `HIS FACE NOW APPEARS ON TOTE BAGS. THE TOTE BAGS ARE SINCERE.` |

A is true: the archive was classed a national treasure in January 2009 and the Bibliothèque nationale bought it.

### 6.6 Generic lose fallback (App.tsx:100-105)

| file:line | speaker | current | verdict | proposed |
|---|---|---|---|---|
| App.tsx:100 | title | THE RECUPERATION | keep | |
| App.tsx:104 | {name} | I have been recuperated. | Gemini | `I would like it noted that I was winning the argument.` |
| App.tsx:105 | Narrator | The critique has become another commodity. | Gemini | `NOTED.` |

---

## 7. Cutscene: ending (src/narrative.ts:25-39)

| file:line | speaker | current | verdict | A | B |
|---|---|---|---|---|---|
| :27 | title | THE FINAL DETOURNEMENT | weak | `THE REAL SPLIT` | `HIGH SCORE` |
| :33 | Guy Debord | You have destroyed the Spectacle... | Gemini | `You have beaten everyone. That makes you the organization.` | `You won. I notice you kept score. So does every boss I refused to work for.` |
| :34 | The Winner | So I am finally free? | keep | `So I am finally free?` | `So I am finally free?` |
| :35 | Guy Debord | No. You are just a high score. | keep. The best line in the game. | `No. You are just a high score.` | `No. You are just a high score.` |
| :36 | Guy Debord | The game is the ultimate commodity. | Gemini. It explains the line before it. | `The SI dissolved itself in 1972 to avoid this. I suggest you do the same.` | `I designed a better game in 1965. Two players, no audience. Nobody bought it.` |
| :37 | Narrator | INSERT COIN TO RESTART CAPITALISM. | weak, usable | `ENTER YOUR INITIALS. THEY WILL BE RECUPERATED.` | `INSERT COIN TO RESTART CAPITALISM.` |

B's fourth line is the Game of War. Debord patented it in 1965 and published it in 1977; "nobody bought it" is the joke's exaggeration (medium on the sales, high on the dates).

---

## 8. Finishers (src/Fatality.tsx:19-48)

`critiqueText` scrolls across the screen; `finalMessage` is the large red stamp at the end. The stamp is set very wide, so proposals stay at 22 characters or fewer. The announcer titles for the finishers are in section 4.3.

### 8.1 Khayati (Fatality.tsx:21-22)

| field | current | verdict | A | B |
|---|---|---|---|---|
| critiqueText | THE STUDENT IS THE MOST UNIVERSALLY DESPISED CREATURE IN FRANCE. HE TAKES HIS TRIVIALITIES AS REVOLUTIONARY ACTS. | Gemini. The first sentence is cut short and the second is invented. | `THE STUDENT IS THE MOST UNIVERSALLY DESPISED CREATURE IN FRANCE, APART FROM THE POLICEMAN AND THE PRIEST.` | `THE COURT FINDS THE AUTHORS CYNICAL, ARROGANT, AND BARELY ADULT. THE AUTHORS THANK THE COURT AND REPRINT THE VERDICT.` |
| finalMessage | IMPOVERISHED BY STUDENT LIFE | Gemini (the pun explains itself) | `A MODEST REMEDY` | `PAID FOR BY THE UNION` |

[QUOTE in A: On the Poverty of Student Life, 1966, opening sentence, Knabb translation, which begins "It is pretty safe to say that"; high for the sentence, medium for word-for-word.] B paraphrases Judge Llabador's December 1966 ruling against the Strasbourg bureau, which the SI reprinted with pleasure. It is a paraphrase and should not go in quotation marks.

### 8.2 Bureaucrat (Fatality.tsx:27-28)

| field | current | verdict | A | B |
|---|---|---|---|---|
| critiqueText | ALL FORMS ARE REQUISITE. ALL PROCEDURES MUST BE FOLLOWED. THE SYSTEM IS ETERNAL. RESISTANCE IS PROCEDURALLY INVALID. | Gemini. The last sentence is Star Trek. | `THE COMRADE'S DEATH WAS NOT ON THE AGENDA. IT IS MOVED TO ANY OTHER BUSINESS. IN FAVOUR? UNANIMOUS. THE COMRADE ABSTAINS.` | `ONE MUST KNOW HOW TO END A STRIKE. THE SAME APPLIES TO YOU. THE MEETING IS CLOSED. THE BAR IS OPEN.` |
| finalMessage | PROCESSED TO DEATH | weak | `UNANIMOUS` | `STRIKE ENDED` |

[QUOTE in B, first sentence: Thorez, 1936, high.]

### 8.3 Professor (Fatality.tsx:33-34)

| field | current | verdict | A | B |
|---|---|---|---|---|
| critiqueText | YOUR METHODOLOGY IS FLAWED. YOUR CITATIONS ARE INSUFFICIENT. YOUR THEORY IS DERIVATIVE. YOUR PRAXIS IS NON-EXISTENT. | Gemini. A list of four parallel complaints. | `QUESTION 1: ON A SCALE OF 1 TO 5, HOW ALIENATED ARE YOU? QUESTION 2: AND NOW? PLEASE ANSWER IN BLOCK CAPITALS.` | `THIS IS LESS A QUESTION THAN A COMMENT. IT HAS FOUR PARTS. PART ONE CONCERNS MY OWN BOOK. SO DO THE OTHERS.` |
| finalMessage | FAILED TO PUBLISH: PERISHED | Gemini (the pun explains itself) | `N = 0` | `RESPONSE RATE: 0%` |

### 8.4 Maoist (Fatality.tsx:39-40)

| field | current | verdict | A | B |
|---|---|---|---|---|
| critiqueText | INDIVIDUALISM MUST BE DESTROYED. THE PARTY LINE IS ABSOLUTE. SELF-CRITICISM IS INSUFFICIENT. THE GREAT LEAP CONTINUES. | Gemini. Four slogans nobody chanted. | `ONE DIVIDES INTO TWO. THE CELL HAS NOW DIVIDED YOU INTO TWO. BOTH HALVES ARE REVISIONIST.` | `A REVOLUTION IS NOT A DINNER PARTY. IT IS A MEETING. THE MEETING IS ABOUT YOU. BEGIN YOUR SELF-CRITICISM.` |
| finalMessage | REEDUCATED PERMANENTLY | weak | `ONE INTO TWO` | `SENT TO THE FACTORY` |

[QUOTE in A, first sentence: "One divides into two", Maoist philosophical slogan, 1964, high.] [QUOTE in B, first sentence: "A revolution is not a dinner party", Mao, Report on the Peasant Movement in Hunan, 1927, high.]

### 8.5 Debord (Fatality.tsx:45-46)

| field | current | verdict | A | B |
|---|---|---|---|---|
| critiqueText | EVERYTHING THAT WAS DIRECTLY LIVED HAS RECEDED INTO A REPRESENTATION. THE SPECTACLE IS NOT A COLLECTION OF IMAGES BUT A SOCIAL RELATION. | weak. Thesis 1 is accurate [QUOTE: Knabb translation, high]; thesis 4 is cut before "between people, mediated by images", which is its point. Both are the quotes on the back cover. | `DEAR COMRADE. THE SITUATIONIST INTERNATIONAL NO LONGER INCLUDES YOU. DO NOT REPLY. YOUR REPLY HAS BEEN PUBLISHED AS EVIDENCE.` | `THE SCREEN STAYS BLACK FOR TWENTY-FOUR MINUTES. THERE IS NO SOUND. YOU MAY ASK FOR YOUR MONEY BACK. THE FILM KEPT IT.` |
| finalMessage | CONSUMED BY THE SPECTACLE | Gemini | `EXCLUDED` | `NO LONGER A MEMBER` |

A is an invented letter in the manner of the SI's exclusion notices, not a quotation. B describes the last reel of Howls for Sade (1952): twenty-four minutes of black screen and silence.

---

## 9. Menus and HUD (src/App.tsx, src/StatBar.tsx, index.html)

| file:line | current | verdict | A | B |
|---|---|---|---|---|
| index.html:7 | Critique Kombat (browser tab) | MK-borrowed (the K) | `Society of the Smacktacle` | |
| App.tsx:2066 | alt: Society of the Smacktacle: Detournament | weak. Spelling differs from the title. | `Society of the Smacktacle: De-Tournament` | |
| App.tsx:2080 | PRESS ENTER TO START | keep | | `PRESS ENTER. NEVER WORK.` |
| App.tsx:2115 | SELECT YOUR REPRESENTATION | keep | | |
| App.tsx:2164 | REIFY (button) | weak. Reification is not what a confirm button does. | `PARTICIPATE` | `BE REPRESENTED` |
| App.tsx:2170 | PRESS ENTER TO REIFY | weak | `PRESS ENTER TO PARTICIPATE` | `PRESS ENTER TO BE REPRESENTED` |
| App.tsx:2044 | CLICK OR PRESS ENTER TO ADVANCE | keep | | |
| App.tsx:2004, 2015 | khayati, bureaucrat, ... (raw ids under the VS portraits) | weak. Lowercase ids, not names. | show `name` | |
| App.tsx:2007 | VS | keep | | |
| App.tsx:2308 | Stage {n} / {m} — {title} | keep; the dash can be a hyphen | `Stage {n} / {m} - {title}` | |
| App.tsx:2308 | Situation (title fallback) | keep | | |
| App.tsx:2331 | TIMER: {n} \| GET CLOSE + PRESS A (PUNCH) | keep | | |
| App.tsx:2335 | ★ IN RANGE - PRESS A! ★ | keep | | |
| App.tsx:2698 | ★ SPECTACLE MODE READY: DOWN + SPACE ★ | Gemini (see 4.3) | `★ SITUATION READY: DOWN + SPACE ★` | |
| App.tsx:2717-2722 | MOVE: ARROW KEYS, PUNCH: A / W, KICK: S / E, BLOCK: Q, THROW: Q + A (CLOSE), RUN: SHIFT | keep | | |
| App.tsx:2725 | PARRY: SPACE (WHILE STUNNED, 50% METER) | keep | | `DETOURN: SPACE (WHILE STUNNED, 50% METER)` |
| App.tsx:2726 | SPECTACLE MODE: DOWN + SPACE (100% METER) | Gemini (see 4.3) | `SITUATION: DOWN + SPACE (100% METER)` | |
| App.tsx:2727 | SWITCH STYLE: V | keep | | |
| StatBar.tsx:54 | STYLE: {style} | keep | | |
| App.tsx:1250 | STYLE A / STYLE B (fallback) | keep | | |

Specials hint strip (App.tsx:1925-1929). Current labels use the old move names, two of them MK's. With the A names from section 2:

```
khayati:    SPECIALS: QCF+A (10,000 Copies) | QCB+S (Seize the Bureau) | DP+A (Durruti Column) | HCF+S (Airmail)
bureaucrat: SPECIALS: QCF+A (Memo) | QCB+S (Grenelle) | DP+A (Service d'Ordre) | HCF+S (End the Strike)
professor:  SPECIALS: QCF+A (Std. Deviation) | QCB+S (Sabbatical) | DP+A (Ibid.) | HCF+S (More of a Comment)
maoist:     SPECIALS: QCF+A (Red Book) | QCB+S (Rightist's Cap) | DP+A (Great Leap) | HCF+S (Self-Criticism)
debord:     SPECIALS: QCF+A (White Screen) | QCB+S (Exclusion by Post) | DP+A (Naked City) | HCF+S (Real Split)
```

---

## 10. Outside the text, noted in passing

- The sprites, portraits, stage names, and the bonus-stage cabinet image are Mortal Kombat assets (asset folders liukang, stryker, shangtsung, kunglao, noobsaibot; cabinet_umk3.png; dragon-emblem.png). That is an art question, not a text one, but it is the same borrowing the text is being cleaned of.
- Internal names such as FINISH_HIM, toasty, and Fatality are ids and were left alone as instructed.

## 11. Quotations used, in one place

| text as used | source | confidence |
|---|---|---|
| Ne travaillez jamais / Never work | Debord, wall inscription, rue de Seine, 1953 | high |
| live without dead time (and enjoy without restraints) | Khayati, On the Poverty of Student Life, 1966, last line | high |
| The student is the most universally despised creature in France, apart from the policeman and the priest | same, opening sentence (Knabb) | high for the sentence, medium word-for-word |
| Everything that was directly lived has moved away / receded into a representation | Debord, Society of the Spectacle, thesis 1 (Black & Red; Knabb) | high |
| There is no such thing as situationism | Definitions, Internationale Situationniste 1, 1958 | high |
| Shake in your shoes, bureaucrats | Sorbonne Occupation Committee telegram to the Soviet Politburo, 17 May 1968 | high |
| the dumbest of the pro-Chinese Swiss | May 1968 graffiti on Godard, reported by the SI | medium |
| The hacienda must be built | Chtcheglov, Formulary for a New Urbanism, 1953 | high |
| One must know how to end a strike | Maurice Thorez, June 1936 | high |
| No investigation, no right to speak | Mao, Oppose Book Worship, 1930 | high |
| The East wind prevails over the West wind | Mao, Moscow, November 1957 | high |
| A revolution is not a dinner party | Mao, Hunan report, 1927 | high |
| Bombard the headquarters | Mao, wall poster, August 1966 | high |
| One divides into two | Maoist slogan, 1964 polemic | high |
| Dare to struggle, dare to win | Maoist slogan, 1960s | high |
| I have drunk much more than most people who drink (source of the "Wine" meter) | Debord, Panegyric, 1989 | medium word-for-word |

Paraphrases that must not be put in quotation marks: the judge's verdict (8.1 B), the exclusion letter (8.5 A), Debord on the two bureaucracies and the small book (5.16 B), and every other line of dialogue.

## 12. Say it

Respellings follow French unless marked; a " ?" means unchecked against a recording.

- Khayati (kah-yah-TEE ?; Arabic name, French stress)
- Debord (duh-BOR)
- Vaneigem (vah-neh-GEM ?; hard g, Belgian French)
- Lefebvre (luh-FEV-ruh; the b is silent)
- Chtcheglov (shcheh-GLOHF ?; Russian name)
- Thorez (toh-REZ)
- Moles (MOHL ?)
- Grenelle (gruh-NEL)
- Billancourt (bee-yahn-KOOR)
- dérive (day-REEV)
- détournement (day-toorn-uh-MAHN; the last n is nasal, barely sounded)
- Ne travaillez jamais (nuh trah-vah-YAY zhah-MEH)
- service d'ordre (sehr-VEESS DOR-druh)
- Chez Moineau (shay mwah-NOH)
- In girum imus (in GHEE-room EE-mooss; Latin)
- Kriegspiel (KREEG-shpeel; German)
- Potlatch (POT-lach)
