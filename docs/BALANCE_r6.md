# Balance lab report
19000 matches (5000 AI vs AI, 14000 spam-bot), 545 s of simulation.

## Win rates, AI 0.6 vs AI 0.6 (row = P1 character)
| P1 \ P2 | khayati | bureaucrat | professor | maoist | debord | overall |
|---|---|---|---|---|---|---|
| khayati | 53% | 50% | 72% | 37% | 50% | 48% |
| bureaucrat | 53% | 52% | 72% | 38% | 58% | 51% |
| professor | 38% | 36% | 46% | 24% | 32% | 33% |
| maoist | 68% | 66% | 81% | 58% | 62% | 63% |
| debord | 68% | 58% | 72% | 46% | 55% | 54% |

Match length 134 s on average; 0% of rounds end on time; 0 matches with no winner.

## Single-move spam bot vs AI 0.6 (win rate; a move above ~35% is a problem)
| move | khayati | bureaucrat | professor | maoist | debord |
|---|---|---|---|---|---|
| uppercut | 100% | 100% | 100% | 100% | 100% |
| hp | 0% | 0% | 0% | 0% | 0% |
| throw | 0% | 1% | 0% | 0% | 0% |
| hk | 46% | 47% | 48% | 41% | 55% |
| s1 | 0% | 0% | 0% | 0% | 0% |
| cp | 100% | 95% | 100% | 100% | 100% |
| s3 | 3% | 0% | 76% | 0% | 0% |
| lp | 0% | 0% | 0% | 0% | 0% |
| sweep | 100% | 100% | 100% | 100% | 100% |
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
| throw | 7405 | 100% | 0% | 0% | 13.0 | 17% | 0 | 0 |
| s2 | 12626 | 47% | 28% | 17% | 5.7 | 13% | 1535 | 633 |
| uppercut | 18248 | 26% | 8% | 54% | 3.8 | 12% | 313 | 326 |
| hk | 19623 | 32% | 24% | 31% | 3.2 | 11% | 652 | 152 |
| sweep | 12819 | 51% | 1% | 38% | 4.1 | 9% | 623 | 10 |
| s3 | 9911 | 45% | 38% | 4% | 4.5 | 8% | 890 | 88 |
| ck | 16052 | 69% | 3% | 21% | 2.8 | 8% | 1000 | 36 |
| jk | 8879 | 43% | 33% | 14% | 4.3 | 7% | 558 | 166 |
| lp | 32388 | 26% | 17% | 43% | 1.0 | 6% | 967 | 593 |
| proj | 0 | - | - | - | 27216.0 | 5% | 713 | 417 |
| lk | 1724 | 98% | 0% | 1% | 6.9 | 2% | 0 | 0 |
| hp | 11498 | 12% | 4% | 73% | 0.9 | 2% | 26 | 0 |
| jp | 26 | 27% | 12% | 62% | 2.2 | 0% | 0 | 0 |
| s1 | 9640 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### bureaucrat
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| s2 | 17989 | 47% | 30% | 12% | 5.1 | 16% | 2055 | 627 |
| throw | 6924 | 100% | 0% | 0% | 13.0 | 16% | 0 | 0 |
| uppercut | 17580 | 25% | 8% | 54% | 3.7 | 12% | 296 | 275 |
| hk | 19941 | 32% | 25% | 31% | 3.2 | 11% | 701 | 149 |
| sweep | 12681 | 51% | 1% | 38% | 4.1 | 9% | 614 | 13 |
| ck | 16243 | 68% | 4% | 21% | 2.7 | 8% | 1013 | 32 |
| jk | 8660 | 43% | 34% | 13% | 4.3 | 7% | 602 | 183 |
| s3 | 5030 | 52% | 33% | 5% | 7.3 | 7% | 286 | 53 |
| lp | 32665 | 25% | 17% | 44% | 1.0 | 6% | 1006 | 569 |
| proj | 0 | - | - | - | 27430.0 | 5% | 610 | 336 |
| lk | 1652 | 98% | 0% | 1% | 6.9 | 2% | 0 | 2 |
| hp | 12087 | 12% | 5% | 74% | 0.9 | 2% | 34 | 0 |
| jp | 16 | 31% | 19% | 50% | 2.5 | 0% | 0 | 0 |
| s1 | 9424 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### professor
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| throw | 6603 | 100% | 0% | 0% | 13.0 | 16% | 0 | 0 |
| proj | 0 | - | - | - | 74896.0 | 14% | 2279 | 1247 |
| hk | 23139 | 32% | 23% | 33% | 3.2 | 14% | 758 | 198 |
| uppercut | 24682 | 20% | 5% | 62% | 2.9 | 14% | 347 | 375 |
| sweep | 15793 | 51% | 1% | 38% | 4.1 | 12% | 839 | 19 |
| jk | 11233 | 44% | 33% | 12% | 4.4 | 9% | 747 | 235 |
| ck | 18386 | 67% | 3% | 22% | 2.7 | 9% | 1158 | 45 |
| lp | 34334 | 22% | 14% | 49% | 0.9 | 6% | 979 | 720 |
| lk | 1713 | 98% | 0% | 1% | 6.9 | 2% | 0 | 1 |
| hp | 5055 | 25% | 6% | 58% | 1.8 | 2% | 15 | 0 |
| s2 | 3063 | 14% | 11% | 31% | 1.4 | 1% | 87 | 6 |
| jp | 159 | 57% | 29% | 13% | 4.6 | 0% | 7 | 0 |
| s1 | 28863 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### maoist
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| s3 | 21348 | 50% | 31% | 11% | 5.5 | 20% | 2373 | 691 |
| throw | 6305 | 100% | 0% | 0% | 13.0 | 14% | 0 | 0 |
| uppercut | 22445 | 21% | 6% | 58% | 3.2 | 13% | 380 | 382 |
| hk | 24292 | 29% | 22% | 37% | 2.9 | 12% | 750 | 167 |
| sweep | 13744 | 52% | 1% | 37% | 4.2 | 10% | 702 | 14 |
| ck | 18401 | 69% | 3% | 20% | 2.8 | 9% | 1144 | 46 |
| jk | 9350 | 42% | 35% | 13% | 4.2 | 7% | 560 | 184 |
| lp | 35396 | 23% | 16% | 46% | 0.9 | 6% | 1076 | 609 |
| proj | 0 | - | - | - | 28266.0 | 5% | 748 | 437 |
| lk | 2170 | 99% | 0% | 1% | 6.9 | 3% | 0 | 1 |
| hp | 11214 | 14% | 5% | 71% | 1.0 | 2% | 17 | 0 |
| jp | 25 | 28% | 8% | 64% | 2.2 | 0% | 0 | 0 |
| s1 | 10111 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |
| s2 | 13 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |

### debord
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| throw | 6881 | 100% | 0% | 0% | 14.0 | 17% | 0 | 0 |
| hk | 22060 | 33% | 23% | 32% | 3.3 | 13% | 754 | 208 |
| uppercut | 24508 | 18% | 5% | 63% | 2.9 | 13% | 357 | 354 |
| sweep | 15014 | 52% | 1% | 37% | 4.1 | 11% | 787 | 15 |
| proj | 0 | - | - | - | 60128.0 | 11% | 1413 | 700 |
| s2 | 10605 | 38% | 39% | 16% | 5.0 | 9% | 1038 | 827 |
| ck | 17971 | 67% | 4% | 22% | 2.7 | 8% | 1171 | 32 |
| jk | 10226 | 44% | 33% | 13% | 4.4 | 8% | 679 | 248 |
| lp | 34144 | 23% | 15% | 48% | 0.9 | 5% | 1000 | 691 |
| lk | 1626 | 99% | 0% | 1% | 6.9 | 2% | 0 | 0 |
| hp | 7227 | 19% | 5% | 65% | 1.3 | 2% | 16 | 0 |
| s3 | 3497 | 19% | 48% | 6% | 2.5 | 2% | 181 | 13 |
| jp | 32 | 16% | 19% | 66% | 1.3 | 0% | 0 | 0 |
| s1 | 17232 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

## Frame data (advantage assumes the hit lands on the first active frame)
| char | move | startup | active | recovery | dmg | reach px | on block | on hit | knock |
|---|---|---|---|---|---|---|---|---|---|
| khayati | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| khayati | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| khayati | lk | 6 | 3 | 15 | 7 | 50 | -8 | -2 |  |
| khayati | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| khayati | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| khayati | cp | 4 | 2 | 8 | 3 | 44 | -2 | 2 |  |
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
| bureaucrat | cp | 4 | 2 | 8 | 3 | 44 | -2 | 2 |  |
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
| professor | cp | 4 | 2 | 8 | 3 | 44 | -2 | 2 |  |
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
| maoist | cp | 4 | 2 | 8 | 3 | 44 | -2 | 2 |  |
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
| debord | cp | 4 | 2 | 8 | 3 | 44 | -2 | 2 |  |
| debord | ck | 5 | 3 | 10 | 4 | 56 | -3 | 1 |  |
| debord | uppercut | 8 | 3 | 28 | 16 | 34 | -14 | KD | launch |
| debord | sweep | 9 | 3 | 24 | 8 | 68 | -14 | KD | trip |
| debord | jp | 4 | 30 | 0 | 8 | 44 | air | air |  |
| debord | jk | 5 | 30 | 0 | 10 | 56 | air | air |  |
| debord | s1 | 10 | 1 | 18 | 10 | proj | -4 | 0 |  |
| debord | s2 | 8 | 14 | 20 | 13 | 52 | -18 | KD | blowback |
| debord | s3 | 12 | 6 | 26 | 13 | 48 | -16 | KD | launch |

## Combo lengths (max combo per match)
1: 16449, 2: 1259, 3: 1057, 4: 232, 5: 3

## Anomalies
None.
