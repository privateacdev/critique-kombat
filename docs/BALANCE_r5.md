# Balance lab report
19000 matches (5000 AI vs AI, 14000 spam-bot), 612 s of simulation.

## Win rates, AI 0.6 vs AI 0.6 (row = P1 character)
| P1 \ P2 | khayati | bureaucrat | professor | maoist | debord | overall |
|---|---|---|---|---|---|---|
| khayati | 57% | 47% | 54% | 36% | 47% | 45% |
| bureaucrat | 59% | 56% | 70% | 48% | 54% | 53% |
| professor | 39% | 31% | 51% | 29% | 38% | 37% |
| maoist | 76% | 61% | 79% | 52% | 62% | 62% |
| debord | 61% | 59% | 68% | 42% | 54% | 53% |

Match length 143 s on average; 0% of rounds end on time; 0 matches with no winner.

## Single-move spam bot vs AI 0.6 (win rate; a move above ~35% is a problem)
| move | khayati | bureaucrat | professor | maoist | debord |
|---|---|---|---|---|---|
| uppercut | 100% | 100% | 100% | 100% | 100% |
| hp | 1% | 0% | 1% | 0% | 1% |
| throw | 28% | 34% | 29% | 29% | 50% |
| hk | 49% | 57% | 51% | 58% | 63% |
| s1 | 0% | 0% | 0% | 0% | 0% |
| cp | 100% | 91% | 100% | 100% | 100% |
| s3 | 4% | 0% | 74% | 0% | 0% |
| lp | 0% | 0% | 0% | 0% | 0% |
| sweep | 100% | 100% | 100% | 100% | 100% |
| lk | 100% | 100% | 100% | 100% | 100% |
| jumpin | 0% | 0% | 0% | 0% | 0% |
| roundhouse | 0% | 0% | 0% | 0% | 0% |
| s2 | 0% | 0% | 0% | 0% | 0% |
| ck | 100% | 100% | 100% | 100% | 100% |

## Moves in AI vs AI play
hit% = hits / starts; blk% = blocked / starts; dmg/use = damage per start; share = this move's share of the character's damage.

### khayati
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| throw | 5818 | 100% | 0% | 0% | 13.0 | 14% | 0 | 0 |
| uppercut | 18812 | 26% | 10% | 50% | 3.9 | 13% | 531 | 261 |
| s2 | 12826 | 45% | 32% | 15% | 5.4 | 13% | 1512 | 558 |
| sweep | 14182 | 56% | 1% | 33% | 4.5 | 12% | 619 | 14 |
| hk | 20107 | 30% | 28% | 31% | 3.0 | 11% | 496 | 118 |
| ck | 15798 | 70% | 3% | 20% | 2.8 | 8% | 834 | 30 |
| s3 | 10612 | 40% | 45% | 5% | 4.0 | 8% | 730 | 200 |
| jk | 8369 | 39% | 40% | 12% | 3.9 | 6% | 483 | 157 |
| lp | 33281 | 21% | 20% | 45% | 0.8 | 5% | 889 | 456 |
| proj | 0 | - | - | - | 26685.0 | 5% | 658 | 401 |
| lk | 4407 | 48% | 1% | 33% | 3.4 | 3% | 36 | 58 |
| hp | 13000 | 14% | 6% | 69% | 1.0 | 2% | 68 | 37 |
| jp | 45 | 42% | 40% | 18% | 3.4 | 0% | 1 | 0 |
| s1 | 10125 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### bureaucrat
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| s2 | 18197 | 43% | 35% | 12% | 4.8 | 16% | 1882 | 618 |
| throw | 5408 | 100% | 0% | 0% | 13.0 | 13% | 0 | 0 |
| uppercut | 17947 | 26% | 9% | 52% | 3.9 | 13% | 484 | 207 |
| sweep | 14238 | 56% | 1% | 33% | 4.5 | 12% | 632 | 17 |
| hk | 20098 | 30% | 28% | 31% | 3.0 | 11% | 558 | 125 |
| ck | 15770 | 70% | 4% | 20% | 2.8 | 8% | 858 | 31 |
| s3 | 5161 | 55% | 32% | 5% | 7.6 | 7% | 273 | 52 |
| jk | 8323 | 40% | 39% | 13% | 4.0 | 6% | 478 | 149 |
| lp | 33300 | 21% | 19% | 46% | 0.8 | 5% | 891 | 524 |
| proj | 0 | - | - | - | 27590.0 | 5% | 534 | 370 |
| lk | 4417 | 46% | 1% | 36% | 3.2 | 3% | 31 | 49 |
| hp | 13189 | 14% | 6% | 68% | 1.0 | 2% | 78 | 38 |
| jp | 45 | 31% | 38% | 31% | 2.5 | 0% | 0 | 0 |
| s1 | 10052 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### professor
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 18043 | 55% | 1% | 34% | 4.4 | 15% | 864 | 14 |
| uppercut | 25088 | 21% | 5% | 60% | 3.1 | 15% | 540 | 330 |
| proj | 0 | - | - | - | 76005.0 | 14% | 2194 | 1215 |
| hk | 23422 | 31% | 26% | 32% | 3.1 | 14% | 627 | 146 |
| throw | 5197 | 100% | 0% | 0% | 13.0 | 13% | 0 | 0 |
| ck | 18213 | 68% | 4% | 22% | 2.7 | 9% | 989 | 30 |
| jk | 10883 | 42% | 38% | 11% | 4.2 | 9% | 665 | 219 |
| lp | 36138 | 18% | 16% | 52% | 0.7 | 5% | 937 | 618 |
| lk | 5185 | 40% | 1% | 39% | 2.8 | 3% | 51 | 88 |
| hp | 7350 | 23% | 8% | 54% | 1.6 | 2% | 58 | 41 |
| s2 | 3523 | 16% | 15% | 26% | 1.6 | 1% | 131 | 20 |
| jp | 470 | 42% | 33% | 19% | 3.4 | 0% | 26 | 2 |
| s3 | 45 | 60% | 20% | 13% | 5.9 | 0% | 2 | 2 |
| s1 | 30898 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### maoist
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| s3 | 22562 | 45% | 37% | 11% | 5.0 | 20% | 2219 | 688 |
| uppercut | 22871 | 22% | 7% | 57% | 3.3 | 14% | 520 | 320 |
| sweep | 15229 | 56% | 1% | 33% | 4.5 | 12% | 683 | 22 |
| hk | 24400 | 27% | 25% | 36% | 2.7 | 12% | 602 | 136 |
| throw | 4868 | 100% | 0% | 0% | 13.0 | 11% | 0 | 0 |
| ck | 17755 | 71% | 3% | 19% | 2.8 | 9% | 1015 | 31 |
| jk | 8687 | 39% | 40% | 12% | 3.9 | 6% | 478 | 162 |
| proj | 0 | - | - | - | 28156.0 | 5% | 715 | 390 |
| lp | 36535 | 19% | 18% | 48% | 0.8 | 5% | 951 | 580 |
| lk | 5331 | 53% | 1% | 32% | 3.7 | 4% | 28 | 54 |
| hp | 12712 | 15% | 6% | 66% | 1.0 | 2% | 78 | 26 |
| jp | 52 | 29% | 33% | 38% | 2.3 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |
| s1 | 10723 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| s2 | 12 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |

### debord
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| uppercut | 25284 | 19% | 5% | 61% | 3.1 | 14% | 508 | 279 |
| sweep | 16788 | 56% | 1% | 33% | 4.5 | 13% | 813 | 23 |
| throw | 5227 | 100% | 0% | 0% | 14.0 | 13% | 0 | 0 |
| hk | 22571 | 30% | 27% | 32% | 3.0 | 12% | 650 | 162 |
| proj | 0 | - | - | - | 60174.0 | 11% | 1417 | 688 |
| s2 | 10833 | 38% | 40% | 14% | 4.9 | 9% | 1020 | 812 |
| ck | 17788 | 69% | 4% | 21% | 2.7 | 9% | 1022 | 24 |
| jk | 10028 | 40% | 38% | 12% | 4.0 | 7% | 597 | 201 |
| lp | 35515 | 18% | 17% | 49% | 0.7 | 5% | 925 | 645 |
| lk | 4836 | 44% | 1% | 37% | 3.1 | 3% | 35 | 61 |
| hp | 9194 | 19% | 8% | 59% | 1.3 | 2% | 80 | 29 |
| s3 | 4328 | 17% | 53% | 6% | 2.2 | 2% | 212 | 15 |
| jp | 49 | 31% | 37% | 33% | 2.4 | 0% | 0 | 0 |
| s1 | 18576 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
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
1: 15769, 2: 1959, 3: 1105, 4: 165, 5: 2

## Anomalies
None.
