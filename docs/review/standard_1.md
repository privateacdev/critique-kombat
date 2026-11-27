# Standard: requirements for the game (from the author's requests)

The game is a parody fighting game, "Society of the Smacktacle: De-Tournament": Mortal Kombat 3 conventions applied to the Situationist International (SI) and its enemies. Each requirement below can be checked against the code, the tests, or the text.

## Genre and feel
1. The style reference is Mortal Kombat itself: arcade fighting-game conventions (frame data, hitstun and blockstun, a block button, uppercuts that launch, sweeps that trip, throws with a break, juggles, combos, specials by motion input, a finisher window after the deciding round, a bonus stage, a ladder ending in a boss, continue screen).
2. Physics and attacks behave like the original arcade game, not like a generic browser game.
3. Hitboxes match the art: an attack connects where the limb is drawn; projectiles' collision size matches their drawn size.
4. Characters do not visibly glitch: no sprite spinning or facing the wrong way after being hit, no fighter getting back up after a KO, backgrounds fill the screen.

## Difficulty and fairness
5. The game is beatable by a non-expert. The title screen offers a difficulty setting, shown with a number (for example 1/3) so its meaning is clear.
6. Repeating a single move (a projectile, a sweep, a throw, any one attack) must not be a way to beat the CPU or the ladder.
7. All playable characters are roughly even against each other.

## Controls
8. Controls are not "wonky": a sensible keyboard layout, quick taps register, the controls and basic moves are shown to the player.
9. The move list on the pre-fight conversation screen shows the keys in yellow, and the basic moves more prominently than specials and combos.

## Text and satire
10. Text is funny, clever, and specific to the SI and its history; nothing generic or "too Gemini." Historical claims and quotations are accurate.
11. Win and loss sequences address and mock the right party (the player's character versus the CPU's), including finishers, combo titles, announcer calls, lose screens, and endings for every playable character.

## Look
12. No LLM design quirks: no glowing rounded boxes, letter-spaced capitals, or gradients. All text, boxes, and animation have a pixelated arcade quality.
13. The logo is the 1968 truncheon cop with the title; in-game screens use only the wordmark.
14. Portraits carry the author's hand-drawn "MS Paint" props (sunglasses, glasses, caps, etc.), positioned on the right features; the same props appear on large portraits and, where done, on the fighting sprites.

## Content and unlocks
15. Debord (the boss) is hidden as a "?" on the select screen until unlocked; added characters unlock when beaten on the ladder; locked slots cannot be selected.
16. The select screen's cards and boxes fit the portraits.
17. A "Toasty!" easter egg exists, is not too hard to trigger, and is visible when it appears.
18. Each character's projectile fits its identity (for example a Little Red Book for the Maoist).
