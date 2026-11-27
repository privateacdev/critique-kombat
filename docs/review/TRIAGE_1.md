# Outside review 1: triage

Files in this folder: `outsider_brief_1.md` (what the reader got), `standard_1.md` (the 18 requirements), `outsider_review_1.md` (the raw review, unedited), `outsider_check_1.txt` (the quote check).

**Leak check:** clean (24 paths). One line passed by `[ok]`: the run command names the project folder.
**Findings check:** `FINDINGS CHECK: 14 problem(s), 10 quote(s) not found`. All 10 "not found" quotes were confirmed word for word in the code by grep. The check's "paragraph start" rule is built for prose, not code. The other flagged problem is the reader's note "(grep of CHARACTER_DATA names…)" after the assets.ts path, which the parser read as part of the path. The file was read. No new reader was run.
**Ran the work:** yes. `npm test` passed, the reader ran the simulators, and it wrote its own spam players (scripts listed at the end of the review).

**Reader's summary:** "A browser fighting game that applies Mortal Kombat 3 conventions to the Situationist International and its enemies… Each pairing gets a short satirical pre-fight dialogue, each character a lose screen and a finisher "critique," and the ladder ends with Debord saying the winner is now only a high score."

## Strengths (keep)
- Double KO, KO'd-stays-down and finish-window rules, covered by tests.
- The input reader and frame data: "behave like arcade input… all follow MK conventions."
- Specific, accurate SI lines: "Words work, on behalf of the dominant organization of life…", "There is no such thing as situationism…", Thesis 191 and 207, the Chaplin tract, "The expulsions. We kept them in good repair.", "Sanguinetti. For now."
- Pixel-only drawing: "No gradients, blurs, rounded rects or fillText in the game code"; projectile sizes match their hitboxes.
- The pre-fight panel meets req 9; the unlocks work; every pairing has scenes; Toasty, projectiles and the logo meet their requirements; the difficulty tuning claims check out.

## Fix (clear failures of the standard)
1. Reviewer: "Walking in and pressing away+HK over and over beats the CPU 100% of the time for every one of the nine characters at STUDENT and MILITANT… One button repeated clears the ladder at the two lower settings" (req 6).
2. Reviewer: "Jab spam (walk in, tap LP) wins 100% of fights at both lower settings… for Khayati, Professor, Debord and Recuperator" (req 6).
3. Reviewer: "Plain jump-in HK loops win 50-92%… fireball spam wins 45-46% of first fights" (req 6).
4. Reviewer: projspam.ts uses the wrong levels; balance.ts runs spam bots "against CPU level 0.6, above the hardest level in the game", so "the lab reports req 6 as met when it fails." (The tests must use the real DIFFICULTY levels.)
5. Reviewer: "'block' is missing from the throwable states… a player who keeps block down cannot be thrown" (req 1).
6. Reviewer: "D,U specials… only fire if the button goes down on the very frame up is first pressed", and "The CPU never uses one special of three characters" (req 7, 8).
7. Reviewer: "Buttons tapped during hitstop are merged into a single frame… so the string drops" (req 8). Also, directions entered during hitstop are lost.
8. Reviewer: the pause move list gives wrong keys: "'D + W'" for the uppercut, "'A, CLOSE'" for the throw, and "'F,F + W, CLOSE'" for the finisher, so "A player following this list presses block and can never perform a finisher." The finisher input is on no screen (req 8).
9. Reviewer: "Both branches are 'BLOCK', so a crouch-blocking fighter is drawn standing" (req 4).
10. Reviewer: "After a throw the victim… stays turned away through airHit, knockdown and getup" (req 4). The "thrown" state also has no exit of its own (latent).
11. Reviewer: "Finisher props of 200-334 px are forced to 40x40, which distorts" them (req 12).
12. Reviewer: "Debord's mugshot has the hand-drawn glasses, wine glass and pipe; his large portrait is the unedited silhouette" (req 14).
13. Reviewer: the getup gives 2 actionable invulnerable frames; comments are attached to the wrong constants in sim.ts; there is a no-op hit flash in render.ts (housekeeping).

## Jo's call
- Reviewer: "Eight of nine characters share one ending with only the speaker label swapped… only Debord has his own" (req 11). Session: needs eight new short endings (a writing helper).
- Reviewer: the move names for the Recuperator ("generic marketing jargon"), the Professor ("present-day academia jokes, not the 1960s sociology the SI attacked"), the CRS ("Generic police names"), the Bureaucrat and some of Khayati's are generic (req 10). Session: agree; this is a writing job.
- Reviewer: "Confusing! Attack!" closes both Maoist/Debord scenes, and "as a joke it is flat." Also the lose-screen lines "This is extremely interesting. May I ask how hitting me made you feel?", "Which countryside? I have a house in the Luberon.", "Could it wait for my sabbatical?", "Begin with yours. I have seen your father's apartment." (unsure).
- History (reviewer unsure): "'UNEF DISSOLVED'" (the AFGES, the local section, moved to dissolve itself, not UNEF); the "Avida Dollars" anagram is dated about 1939-42, not 1934; "We had that one in 1952" has no clear referent; Khayati's "I attended your first… the tomatoes" may claim too much.
- Reviewer: "'EXCLUDE HIM!'… a CRS or Bureaucrat player is told to perform an SI exclusion." Session: could vary by character.
- Reviewer: "The 1344x461 wordmark is decimated about 23x… 'SOCIETY OF THE' line at 2-3 px tall… Needs art authored at display size." Session: needs a small pixel wordmark (a Gemini prompt or hand-drawn).
- Reviewer: "A new player starts on 2/3 MILITANT… STUDENT and MILITANT open with nearly the same first fight."
- Reviewer: "No move has a meterCost, yet the HUD draws a blue meter… it does nothing." Session: remove it, or give it a use (MK3 has a run meter; specials could cost meter).
- Reviewer: "Space is both menu confirm and block… skips the lose scene" (unsure).
- Reviewer: "Full arena backgrounds are drawn fixed while the camera scrolls" (unsure). Session: could switch the left, centre and right shots, or pan a stitched image.
- Reviewer: "Neutral-jump attacks cannot hit on the way up… In MK the rising neutral-jump punch is a standard anti-air." Session: the session added this rule to stop neutral-jump spam; the AI comment is stale either way.
- Reviewer: "Jump apex is about 72 px… a cross-up passes through the opponent's torso" (unsure).
- Reviewer: hitboxes "are then stretched… In places an attack hits where no limb is drawn" (unsure). Session: deliberate, so every character can hit a standing body and pass over a crouch.
- Reviewer: the wrecked cabinet is drawn rotated off the pixel grid; the canvas scale is not an integer (unsure).
- Bureaucrat's large portrait is unedited. Session: it's unclear what you changed on his mugshot.

## Drop
None. No written ruling settles any finding.

## Routes still needed
- Quote and date accuracy in the new scenes: a citation check (cite-audit or quotecheck); suggest `/effort high`.
- Visuals the reader couldn't see (facing, arenas, props on sprites, logo legibility): Jo's playtest.

## Could not verify
The reader's line: "anything only visible on screen…, audio, real keyboard timing and gamepad, index.html and CSS fonts, how real people of each skill level fare, historical points I flagged unsure." Both the writer and the reader are Claude, so they share a model's blind spots.
