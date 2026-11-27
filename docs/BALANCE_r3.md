# Balance lab report
19000 matches (5000 AI vs AI, 14000 spam-bot), 448 s of simulation.

## Win rates, AI 0.6 vs AI 0.6 (row = P1 character)
| P1 \ P2 | khayati | bureaucrat | professor | maoist | debord | overall |
|---|---|---|---|---|---|---|
| khayati | 50% | 50% | 75% | 58% | 65% | 59% |
| bureaucrat | 43% | 43% | 67% | 54% | 55% | 55% |
| professor | 26% | 33% | 48% | 31% | 45% | 36% |
| maoist | 53% | 51% | 68% | 48% | 62% | 55% |
| debord | 38% | 37% | 62% | 43% | 52% | 45% |

Match length 105 s on average; 0% of rounds end on time; 0 matches with no winner.

## Single-move spam bot vs AI 0.6 (win rate; a move above ~35% is a problem)
| move | khayati | bureaucrat | professor | maoist | debord |
|---|---|---|---|---|---|
| uppercut | 100% | 100% | 100% | 100% | 100% |
| hp | 100% | 100% | 100% | 100% | 100% |
| throw | 0% | 1% | 0% | 1% | 2% |
| hk | 100% | 99% | 100% | 99% | 99% |
| s1 | 0% | 0% | 0% | 0% | 0% |
| cp | 86% | 69% | 95% | 85% | 100% |
| s3 | 42% | 2% | 26% | 0% | 0% |
| lp | 0% | 0% | 0% | 0% | 0% |
| sweep | 100% | 100% | 100% | 100% | 100% |
| lk | 100% | 100% | 100% | 100% | 100% |
| jumpin | 0% | 0% | 0% | 0% | 0% |
| roundhouse | 0% | 2% | 1% | 4% | 8% |
| s2 | 0% | 33% | 87% | 0% | 0% |
| ck | 100% | 100% | 100% | 100% | 100% |

## Moves in AI vs AI play
hit% = hits / starts; blk% = blocked / starts; dmg/use = damage per start; share = this move's share of the character's damage.

### khayati
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| uppercut | 17630 | 39% | 6% | 35% | 5.9 | 18% | 1122 | 343 |
| sweep | 15588 | 64% | 1% | 28% | 5.1 | 14% | 722 | 14 |
| s2 | 11880 | 55% | 14% | 22% | 6.7 | 14% | 1509 | 617 |
| hk | 9773 | 52% | 13% | 12% | 5.2 | 9% | 807 | 210 |
| throw | 3822 | 100% | 0% | 0% | 13.0 | 9% | 0 | 0 |
| s3 | 8546 | 57% | 17% | 10% | 5.7 | 9% | 967 | 220 |
| jk | 7266 | 51% | 16% | 21% | 5.1 | 7% | 636 | 180 |
| hp | 20770 | 22% | 1% | 63% | 1.6 | 6% | 198 | 21 |
| ck | 11681 | 65% | 4% | 19% | 2.6 | 5% | 1260 | 28 |
| proj | 0 | - | - | - | 26819.0 | 5% | 708 | 427 |
| lp | 22959 | 26% | 5% | 46% | 1.0 | 4% | 930 | 718 |
| lk | 1718 | 23% | 0% | 56% | 1.6 | 0% | 93 | 78 |
| jp | 185 | 37% | 22% | 41% | 2.9 | 0% | 1 | 1 |
| s1 | 8605 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### bureaucrat
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| s2 | 16102 | 55% | 14% | 18% | 6.0 | 18% | 1977 | 684 |
| uppercut | 16414 | 38% | 6% | 35% | 5.6 | 17% | 982 | 361 |
| sweep | 16013 | 64% | 1% | 28% | 5.1 | 15% | 732 | 15 |
| hk | 9636 | 53% | 13% | 12% | 5.3 | 9% | 785 | 155 |
| throw | 3443 | 100% | 0% | 0% | 13.0 | 8% | 0 | 0 |
| jk | 6842 | 51% | 16% | 20% | 5.1 | 6% | 586 | 175 |
| hp | 20168 | 21% | 1% | 63% | 1.5 | 6% | 189 | 10 |
| ck | 11581 | 64% | 4% | 19% | 2.6 | 5% | 1243 | 23 |
| s3 | 4497 | 47% | 29% | 9% | 6.5 | 5% | 337 | 45 |
| proj | 0 | - | - | - | 28819.0 | 5% | 635 | 373 |
| lp | 23689 | 26% | 5% | 47% | 1.0 | 4% | 887 | 724 |
| lk | 1821 | 23% | 0% | 53% | 1.6 | 1% | 97 | 91 |
| jp | 170 | 31% | 32% | 35% | 2.5 | 0% | 2 | 0 |
| s1 | 8678 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### professor
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 19136 | 64% | 0% | 27% | 5.1 | 19% | 1007 | 22 |
| uppercut | 13357 | 38% | 5% | 32% | 5.7 | 15% | 776 | 316 |
| proj | 0 | - | - | - | 71388.0 | 14% | 2255 | 1132 |
| hk | 10362 | 53% | 13% | 13% | 5.3 | 11% | 800 | 170 |
| jk | 9443 | 52% | 17% | 19% | 5.2 | 9% | 786 | 198 |
| throw | 3263 | 100% | 0% | 0% | 13.0 | 8% | 0 | 0 |
| s2 | 9187 | 41% | 7% | 28% | 4.1 | 7% | 760 | 221 |
| ck | 12469 | 62% | 4% | 20% | 2.5 | 6% | 1331 | 27 |
| hp | 11701 | 30% | 1% | 52% | 2.1 | 5% | 120 | 24 |
| lp | 24726 | 25% | 4% | 48% | 1.0 | 5% | 959 | 768 |
| lk | 2495 | 20% | 0% | 57% | 1.4 | 1% | 118 | 105 |
| jp | 605 | 38% | 26% | 27% | 3.0 | 0% | 10 | 2 |
| s3 | 40 | 70% | 8% | 5% | 6.9 | 0% | 4 | 0 |
| s1 | 26036 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### maoist
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| s3 | 18800 | 58% | 14% | 19% | 6.3 | 21% | 2396 | 732 |
| uppercut | 19483 | 36% | 6% | 35% | 5.4 | 19% | 1129 | 459 |
| sweep | 16911 | 65% | 0% | 27% | 5.2 | 16% | 760 | 21 |
| hk | 10011 | 52% | 12% | 13% | 5.2 | 9% | 789 | 188 |
| throw | 3198 | 100% | 0% | 0% | 13.0 | 7% | 0 | 0 |
| jk | 7289 | 49% | 16% | 21% | 4.9 | 6% | 571 | 175 |
| hp | 19642 | 23% | 1% | 61% | 1.6 | 6% | 193 | 18 |
| ck | 11948 | 63% | 4% | 20% | 2.5 | 5% | 1311 | 35 |
| proj | 0 | - | - | - | 28350.0 | 5% | 735 | 438 |
| lp | 24548 | 25% | 5% | 46% | 1.0 | 4% | 990 | 761 |
| lk | 1884 | 21% | 0% | 60% | 1.5 | 0% | 91 | 76 |
| jp | 169 | 29% | 26% | 45% | 2.3 | 0% | 2 | 0 |
| s1 | 8879 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |
| s2 | 1 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |

### debord
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 18337 | 65% | 1% | 27% | 5.2 | 18% | 863 | 14 |
| uppercut | 20019 | 28% | 4% | 40% | 4.4 | 16% | 928 | 418 |
| proj | 0 | - | - | - | 60619.0 | 11% | 1405 | 738 |
| hk | 10526 | 52% | 13% | 14% | 5.2 | 10% | 883 | 208 |
| s2 | 9558 | 40% | 30% | 21% | 5.3 | 9% | 848 | 694 |
| throw | 3474 | 100% | 0% | 0% | 14.0 | 9% | 0 | 0 |
| jk | 8262 | 51% | 16% | 20% | 5.1 | 8% | 706 | 207 |
| ck | 12513 | 63% | 4% | 21% | 2.5 | 6% | 1328 | 39 |
| hp | 14529 | 27% | 1% | 56% | 1.9 | 5% | 148 | 26 |
| lp | 25005 | 24% | 5% | 48% | 1.0 | 4% | 955 | 708 |
| s3 | 4260 | 22% | 35% | 6% | 2.8 | 2% | 332 | 28 |
| lk | 2020 | 24% | 1% | 55% | 1.7 | 1% | 84 | 85 |
| jp | 176 | 36% | 22% | 41% | 2.9 | 0% | 2 | 0 |
| s1 | 15522 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

## Frame data (advantage assumes the hit lands on the first active frame)
| char | move | startup | active | recovery | dmg | reach px | on block | on hit | knock |
|---|---|---|---|---|---|---|---|---|---|
| khayati | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| khayati | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| khayati | lk | 6 | 4 | 12 | 7 | 58 | -5 | 0 |  |
| khayati | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| khayati | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| khayati | cp | 4 | 2 | 7 | 3 | 44 | 0 | 4 |  |
| khayati | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
| khayati | uppercut | 7 | 4 | 26 | 15 | 42 | -13 | KD | launch |
| khayati | sweep | 8 | 4 | 22 | 8 | 68 | -13 | KD | trip |
| khayati | jp | 4 | 30 | 0 | 8 | 44 | air | air |  |
| khayati | jk | 5 | 30 | 0 | 10 | 56 | air | air |  |
| khayati | s1 | 12 | 1 | 20 | 9 | proj | -6 | -2 |  |
| khayati | s2 | 8 | 14 | 18 | 12 | 50 | -16 | KD | blowback |
| khayati | s3 | 6 | 14 | 14 | 10 | 54 | -11 | KD | blowback |
| bureaucrat | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| bureaucrat | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| bureaucrat | lk | 6 | 4 | 12 | 7 | 58 | -5 | 0 |  |
| bureaucrat | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| bureaucrat | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| bureaucrat | cp | 4 | 2 | 7 | 3 | 44 | 0 | 4 |  |
| bureaucrat | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
| bureaucrat | uppercut | 7 | 4 | 26 | 15 | 42 | -13 | KD | launch |
| bureaucrat | sweep | 8 | 4 | 22 | 8 | 68 | -13 | KD | trip |
| bureaucrat | jp | 4 | 30 | 0 | 8 | 44 | air | air |  |
| bureaucrat | jk | 5 | 30 | 0 | 10 | 56 | air | air |  |
| bureaucrat | s1 | 14 | 1 | 22 | 10 | proj | -8 | -4 |  |
| bureaucrat | s2 | 9 | 10 | 16 | 11 | 54 | -10 | KD | blowback |
| bureaucrat | s3 | 10 | 10 | 26 | 14 | 54 | -20 | KD | trip |
| professor | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| professor | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| professor | lk | 6 | 4 | 12 | 7 | 58 | -5 | 0 |  |
| professor | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| professor | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| professor | cp | 4 | 2 | 7 | 3 | 44 | 0 | 4 |  |
| professor | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
| professor | uppercut | 7 | 4 | 26 | 15 | 42 | -13 | KD | launch |
| professor | sweep | 8 | 4 | 22 | 8 | 68 | -13 | KD | trip |
| professor | jp | 4 | 30 | 0 | 8 | 44 | air | air |  |
| professor | jk | 5 | 30 | 0 | 10 | 56 | air | air |  |
| professor | s1 | 11 | 1 | 20 | 8 | proj | -6 | -2 |  |
| professor | s2 | 8 | 10 | 18 | 10 | 62 | -12 | KD | launch |
| professor | s3 | 8 | 8 | 30 | 10 | 44 | -22 | KD | launch |
| maoist | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| maoist | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| maoist | lk | 6 | 4 | 12 | 7 | 58 | -5 | 0 |  |
| maoist | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| maoist | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| maoist | cp | 4 | 2 | 7 | 3 | 44 | 0 | 4 |  |
| maoist | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
| maoist | uppercut | 7 | 4 | 26 | 15 | 42 | -13 | KD | launch |
| maoist | sweep | 8 | 4 | 22 | 8 | 68 | -13 | KD | trip |
| maoist | jp | 4 | 30 | 0 | 8 | 44 | air | air |  |
| maoist | jk | 5 | 30 | 0 | 10 | 56 | air | air |  |
| maoist | s1 | 12 | 1 | 20 | 9 | proj | -6 | -2 |  |
| maoist | s2 | 10 | 1 | 22 | 10 | proj | -8 | -4 |  |
| maoist | s3 | 6 | 20 | 12 | 11 | 50 | -16 | KD | blowback |
| debord | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| debord | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| debord | lk | 6 | 4 | 12 | 7 | 58 | -5 | 0 |  |
| debord | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| debord | roundhouse | 11 | 4 | 20 | 14 | 64 | -10 | KD | blowback |
| debord | cp | 4 | 2 | 7 | 3 | 44 | 0 | 4 |  |
| debord | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
| debord | uppercut | 7 | 4 | 26 | 16 | 42 | -13 | KD | launch |
| debord | sweep | 8 | 4 | 22 | 8 | 68 | -13 | KD | trip |
| debord | jp | 4 | 30 | 0 | 8 | 44 | air | air |  |
| debord | jk | 5 | 30 | 0 | 10 | 56 | air | air |  |
| debord | s1 | 10 | 1 | 18 | 10 | proj | -4 | 0 |  |
| debord | s2 | 8 | 14 | 20 | 13 | 52 | -18 | KD | blowback |
| debord | s3 | 12 | 6 | 26 | 13 | 48 | -16 | KD | launch |

## Combo lengths (max combo per match)
1: 13969, 2: 3384, 3: 1294, 4: 352, 5: 1

## Anomalies
None.
