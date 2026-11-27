# Balance lab report
19000 matches (5000 AI vs AI, 14000 spam-bot), 674 s of simulation.

## Win rates, AI 0.6 vs AI 0.6 (row = P1 character)
| P1 \ P2 | khayati | bureaucrat | professor | maoist | debord | overall |
|---|---|---|---|---|---|---|
| khayati | 58% | 48% | 66% | 30% | 44% | 45% |
| bureaucrat | 54% | 54% | 72% | 36% | 53% | 50% |
| professor | 46% | 37% | 54% | 18% | 38% | 35% |
| maoist | 79% | 72% | 87% | 58% | 68% | 69% |
| debord | 59% | 57% | 65% | 33% | 57% | 51% |

Match length 135 s on average; 0% of rounds end on time; 0 matches with no winner.

## Single-move spam bot vs AI 0.6 (win rate; a move above ~35% is a problem)
| move | khayati | bureaucrat | professor | maoist | debord |
|---|---|---|---|---|---|
| uppercut | 80% | 75% | 83% | 82% | 88% |
| hp | 0% | 0% | 0% | 0% | 0% |
| throw | 0% | 1% | 0% | 0% | 0% |
| hk | 46% | 47% | 48% | 41% | 55% |
| s1 | 0% | 0% | 0% | 0% | 0% |
| cp | 100% | 100% | 100% | 100% | 100% |
| s3 | 3% | 0% | 81% | 0% | 0% |
| lp | 0% | 0% | 0% | 0% | 0% |
| sweep | 89% | 91% | 91% | 87% | 94% |
| lk | 43% | 43% | 42% | 47% | 58% |
| jumpin | 0% | 0% | 0% | 0% | 0% |
| roundhouse | 0% | 0% | 0% | 0% | 0% |
| s2 | 0% | 0% | 0% | 0% | 0% |
| ck | 100% | 100% | 100% | 100% | 100% |

## Moves in AI vs AI play
hit% = hits / starts; blk% = blocked / starts; dmg/use = damage per start; share = this move's share of the character's damage.

### khayati
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 19474 | 68% | 2% | 24% | 5.4 | 19% | 578 | 9 |
| throw | 6992 | 100% | 0% | 0% | 13.0 | 16% | 0 | 0 |
| s2 | 11892 | 47% | 29% | 17% | 5.6 | 12% | 1455 | 597 |
| hk | 11301 | 47% | 35% | 6% | 4.7 | 10% | 633 | 117 |
| uppercut | 18487 | 18% | 14% | 27% | 2.7 | 9% | 183 | 277 |
| s3 | 9172 | 41% | 39% | 6% | 4.1 | 7% | 853 | 103 |
| jk | 8553 | 42% | 33% | 15% | 4.2 | 6% | 557 | 175 |
| ck | 17121 | 44% | 26% | 16% | 1.8 | 5% | 789 | 25 |
| lp | 27717 | 27% | 18% | 40% | 1.1 | 5% | 977 | 515 |
| proj | 0 | - | - | - | 26289.0 | 5% | 708 | 368 |
| lk | 4041 | 58% | 5% | 21% | 4.1 | 3% | 38 | 0 |
| hp | 12427 | 11% | 5% | 75% | 0.7 | 2% | 10 | 0 |
| cp | 1709 | 14% | 7% | 51% | 0.4 | 0% | 26 | 0 |
| jp | 20 | 15% | 5% | 80% | 1.2 | 0% | 0 | 0 |
| s1 | 9567 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### bureaucrat
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 19816 | 67% | 2% | 25% | 5.4 | 19% | 596 | 15 |
| throw | 6713 | 100% | 0% | 0% | 13.0 | 15% | 0 | 0 |
| s2 | 17278 | 45% | 30% | 13% | 4.9 | 15% | 1968 | 614 |
| hk | 11635 | 47% | 34% | 6% | 4.7 | 10% | 643 | 163 |
| uppercut | 18267 | 18% | 13% | 27% | 2.7 | 9% | 188 | 251 |
| jk | 8537 | 42% | 33% | 15% | 4.2 | 6% | 558 | 185 |
| ck | 17385 | 45% | 26% | 16% | 1.8 | 6% | 863 | 45 |
| lp | 27731 | 27% | 18% | 41% | 1.1 | 5% | 907 | 532 |
| s3 | 4380 | 49% | 35% | 6% | 6.8 | 5% | 284 | 47 |
| proj | 0 | - | - | - | 27790.0 | 5% | 617 | 344 |
| lk | 4028 | 58% | 6% | 21% | 4.0 | 3% | 37 | 3 |
| hp | 12982 | 10% | 4% | 77% | 0.7 | 2% | 25 | 0 |
| cp | 1743 | 14% | 9% | 51% | 0.4 | 0% | 28 | 1 |
| jp | 21 | 14% | 24% | 62% | 1.1 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |
| s1 | 9464 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |

### professor
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 24051 | 67% | 2% | 24% | 5.4 | 24% | 720 | 19 |
| throw | 6060 | 100% | 0% | 0% | 13.0 | 15% | 0 | 0 |
| proj | 0 | - | - | - | 69744.0 | 13% | 2233 | 1101 |
| hk | 12668 | 48% | 32% | 7% | 4.8 | 12% | 744 | 176 |
| uppercut | 23732 | 15% | 9% | 28% | 2.3 | 10% | 202 | 366 |
| jk | 10502 | 43% | 33% | 15% | 4.3 | 8% | 656 | 199 |
| ck | 19004 | 44% | 26% | 17% | 1.8 | 6% | 842 | 39 |
| lp | 27766 | 25% | 16% | 45% | 1.0 | 5% | 975 | 655 |
| lk | 4481 | 56% | 5% | 23% | 3.9 | 3% | 45 | 3 |
| hp | 6899 | 17% | 5% | 68% | 1.2 | 2% | 13 | 0 |
| s2 | 2779 | 12% | 9% | 31% | 1.2 | 1% | 66 | 7 |
| cp | 1937 | 12% | 6% | 53% | 0.4 | 0% | 24 | 1 |
| jp | 127 | 49% | 31% | 19% | 3.9 | 0% | 8 | 0 |
| s1 | 27519 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### maoist
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 23218 | 71% | 2% | 21% | 5.7 | 23% | 617 | 14 |
| s3 | 19637 | 47% | 32% | 14% | 5.1 | 17% | 2186 | 613 |
| throw | 5664 | 100% | 0% | 0% | 13.0 | 13% | 0 | 0 |
| hk | 11983 | 48% | 34% | 6% | 4.8 | 10% | 656 | 130 |
| uppercut | 21531 | 15% | 10% | 26% | 2.3 | 9% | 222 | 342 |
| jk | 8803 | 41% | 33% | 15% | 4.1 | 6% | 521 | 174 |
| ck | 18662 | 47% | 26% | 15% | 1.9 | 6% | 867 | 33 |
| lp | 27353 | 26% | 17% | 42% | 1.1 | 5% | 899 | 545 |
| proj | 0 | - | - | - | 28071.0 | 5% | 743 | 404 |
| lk | 5112 | 65% | 5% | 18% | 4.6 | 4% | 43 | 0 |
| hp | 13421 | 11% | 4% | 75% | 0.8 | 2% | 31 | 0 |
| cp | 2048 | 22% | 7% | 47% | 0.6 | 0% | 19 | 2 |
| jp | 15 | 13% | 20% | 67% | 1.1 | 0% | 0 | 0 |
| s1 | 9664 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### debord
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 22549 | 67% | 2% | 25% | 5.4 | 21% | 641 | 17 |
| throw | 6586 | 100% | 0% | 0% | 14.0 | 16% | 0 | 0 |
| hk | 12376 | 48% | 33% | 7% | 4.8 | 10% | 676 | 172 |
| proj | 0 | - | - | - | 57110.0 | 10% | 1322 | 667 |
| uppercut | 23794 | 15% | 8% | 28% | 2.3 | 10% | 194 | 325 |
| s2 | 9331 | 38% | 39% | 15% | 4.9 | 8% | 903 | 773 |
| jk | 10111 | 42% | 33% | 15% | 4.2 | 7% | 641 | 211 |
| ck | 18753 | 45% | 26% | 16% | 1.8 | 6% | 927 | 54 |
| lp | 28232 | 26% | 16% | 43% | 1.0 | 5% | 943 | 619 |
| lk | 4367 | 57% | 6% | 23% | 4.0 | 3% | 49 | 0 |
| hp | 8435 | 15% | 5% | 71% | 1.0 | 2% | 18 | 0 |
| s3 | 3135 | 17% | 48% | 6% | 2.2 | 1% | 182 | 17 |
| cp | 1861 | 11% | 7% | 54% | 0.3 | 0% | 23 | 0 |
| jp | 35 | 9% | 14% | 74% | 0.7 | 0% | 0 | 0 |
| s1 | 17304 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

## Frame data (advantage assumes the hit lands on the first active frame)
| char | move | startup | active | recovery | dmg | reach px | on block | on hit | knock |
|---|---|---|---|---|---|---|---|---|---|
| khayati | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| khayati | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| khayati | lk | 6 | 3 | 15 | 7 | 50 | -8 | -2 |  |
| khayati | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| khayati | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| khayati | cp | 4 | 2 | 10 | 3 | 44 | -4 | 0 |  |
| khayati | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
| khayati | uppercut | 8 | 3 | 28 | 15 | 34 | -14 | KD | launch |
| khayati | sweep | 9 | 3 | 24 | 8 | 68 | -14 | KD | trip |
| khayati | jp | 4 | 30 | 0 | 8 | 44 | air | air |  |
| khayati | jk | 5 | 30 | 0 | 10 | 56 | air | air |  |
| khayati | s1 | 12 | 1 | 20 | 9 | proj | -6 | -2 |  |
| khayati | s2 | 8 | 14 | 18 | 12 | 50 | -16 | KD | blowback |
| khayati | s3 | 6 | 14 | 14 | 10 | 54 | -11 | KD | blowback |
| bureaucrat | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| bureaucrat | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| bureaucrat | lk | 6 | 3 | 15 | 7 | 50 | -8 | -2 |  |
| bureaucrat | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| bureaucrat | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| bureaucrat | cp | 4 | 2 | 10 | 3 | 44 | -4 | 0 |  |
| bureaucrat | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
| bureaucrat | uppercut | 8 | 3 | 28 | 15 | 34 | -14 | KD | launch |
| bureaucrat | sweep | 9 | 3 | 24 | 8 | 68 | -14 | KD | trip |
| bureaucrat | jp | 4 | 30 | 0 | 8 | 44 | air | air |  |
| bureaucrat | jk | 5 | 30 | 0 | 10 | 56 | air | air |  |
| bureaucrat | s1 | 14 | 1 | 22 | 10 | proj | -8 | -4 |  |
| bureaucrat | s2 | 9 | 10 | 16 | 11 | 54 | -10 | KD | blowback |
| bureaucrat | s3 | 10 | 10 | 26 | 14 | 54 | -20 | KD | trip |
| professor | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| professor | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| professor | lk | 6 | 3 | 15 | 7 | 50 | -8 | -2 |  |
| professor | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| professor | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| professor | cp | 4 | 2 | 10 | 3 | 44 | -4 | 0 |  |
| professor | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
| professor | uppercut | 8 | 3 | 28 | 15 | 34 | -14 | KD | launch |
| professor | sweep | 9 | 3 | 24 | 8 | 68 | -14 | KD | trip |
| professor | jp | 4 | 30 | 0 | 8 | 44 | air | air |  |
| professor | jk | 5 | 30 | 0 | 10 | 56 | air | air |  |
| professor | s1 | 11 | 1 | 20 | 8 | proj | -6 | -2 |  |
| professor | s2 | 8 | 6 | 22 | 10 | 50 | -12 | KD | launch |
| professor | s3 | 8 | 8 | 30 | 10 | 44 | -22 | KD | launch |
| maoist | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| maoist | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| maoist | lk | 6 | 3 | 15 | 7 | 50 | -8 | -2 |  |
| maoist | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| maoist | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| maoist | cp | 4 | 2 | 10 | 3 | 44 | -4 | 0 |  |
| maoist | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
| maoist | uppercut | 8 | 3 | 28 | 15 | 34 | -14 | KD | launch |
| maoist | sweep | 9 | 3 | 24 | 8 | 68 | -14 | KD | trip |
| maoist | jp | 4 | 30 | 0 | 8 | 44 | air | air |  |
| maoist | jk | 5 | 30 | 0 | 10 | 56 | air | air |  |
| maoist | s1 | 12 | 1 | 20 | 9 | proj | -6 | -2 |  |
| maoist | s2 | 10 | 1 | 22 | 10 | proj | -8 | -4 |  |
| maoist | s3 | 6 | 20 | 12 | 11 | 50 | -16 | KD | blowback |
| debord | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| debord | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| debord | lk | 6 | 3 | 15 | 7 | 50 | -8 | -2 |  |
| debord | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| debord | roundhouse | 11 | 4 | 20 | 14 | 64 | -10 | KD | blowback |
| debord | cp | 4 | 2 | 10 | 3 | 44 | -4 | 0 |  |
| debord | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
| debord | uppercut | 8 | 3 | 28 | 16 | 34 | -14 | KD | launch |
| debord | sweep | 9 | 3 | 24 | 8 | 68 | -14 | KD | trip |
| debord | jp | 4 | 30 | 0 | 8 | 44 | air | air |  |
| debord | jk | 5 | 30 | 0 | 10 | 56 | air | air |  |
| debord | s1 | 10 | 1 | 18 | 10 | proj | -4 | 0 |  |
| debord | s2 | 8 | 14 | 20 | 13 | 52 | -18 | KD | blowback |
| debord | s3 | 12 | 6 | 26 | 13 | 48 | -16 | KD | launch |

## Combo lengths (max combo per match)
1: 16627, 2: 1173, 3: 1058, 4: 139, 5: 3

## Anomalies
None.
