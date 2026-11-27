# Balance lab report
30000 matches (7500 AI vs AI, 22500 spam-bot), 848 s of simulation.

## Win rates, AI 0.6 vs AI 0.6 (row = P1 character)
| P1 \ P2 | khayati | bureaucrat | professor | maoist | debord | overall |
|---|---|---|---|---|---|---|
| khayati | 50% | 55% | 46% | 39% | 51% | 48% |
| bureaucrat | 48% | 50% | 52% | 49% | 51% | 49% |
| professor | 54% | 51% | 51% | 46% | 52% | 50% |
| maoist | 56% | 51% | 55% | 52% | 50% | 53% |
| debord | 52% | 48% | 50% | 50% | 50% | 50% |

Match length 105 s on average; 0% of rounds end on time; 0 matches with no winner.

## Single-move spam bot vs AI 0.6 (win rate; a move above ~35% is a problem)
| move | khayati | bureaucrat | professor | maoist | debord |
|---|---|---|---|---|---|
| uppercut | 12% | 8% | 18% | 9% | 12% |
| lp | 0% | 0% | 16% | 0% | 0% |
| sweep | 22% | 1% | 30% | 27% | 22% |
| hp | 0% | 1% | 1% | 0% | 7% |
| throw | 30% | 0% | 35% | 0% | 26% |
| lk | 5% | 31% | 0% | 0% | 7% |
| njk | 28% | 10% | 0% | 1% | 17% |
| hk | 27% | 5% | 15% | 9% | 15% |
| jumpin | 0% | 0% | 0% | 0% | 0% |
| roundhouse | 0% | 0% | 0% | 0% | 0% |
| s1 | 0% | 0% | 0% | 0% | 0% |
| cp | 0% | 0% | 0% | 0% | 33% |
| s2 | 0% | 10% | 0% | 0% | 0% |
| ck | 10% | 1% | 0% | 0% | 5% |
| s3 | 0% | 0% | 0% | 0% | 0% |

## Moves in AI vs AI play
hit% = hits / starts; blk% = blocked / starts; dmg/use = damage per start; share = this move's share of the character's damage.

### khayati
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| uppercut | 29276 | 40% | 19% | 9% | 6.0 | 22% | 428 | 2213 |
| sweep | 19314 | 78% | 2% | 8% | 6.2 | 15% | 750 | 135 |
| lk | 17200 | 84% | 12% | 2% | 5.8 | 12% | 234 | 35 |
| hk | 12524 | 63% | 23% | 2% | 6.2 | 10% | 494 | 272 |
| s3 | 20597 | 37% | 25% | 23% | 3.7 | 9% | 1435 | 758 |
| lp | 46959 | 40% | 16% | 16% | 1.6 | 9% | 1950 | 501 |
| jk | 10805 | 65% | 5% | 21% | 6.5 | 9% | 5445 | 260 |
| proj | 0 | - | - | - | 43360.0 | 5% | 1666 | 383 |
| ck | 14294 | 69% | 26% | 1% | 2.8 | 5% | 648 | 54 |
| hp | 21648 | 16% | 11% | 41% | 1.0 | 3% | 367 | 558 |
| s2 | 345 | 62% | 15% | 14% | 8.1 | 0% | 44 | 9 |
| throw | 159 | 100% | 0% | 0% | 13.0 | 0% | 0 | 0 |
| cp | 1158 | 18% | 11% | 42% | 0.5 | 0% | 33 | 1 |
| s1 | 11655 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |
| jp | 3 | 0% | 0% | 100% | 0.0 | 0% | 0 | 0 |

### bureaucrat
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| uppercut | 25192 | 41% | 17% | 10% | 6.1 | 19% | 263 | 2027 |
| sweep | 20167 | 80% | 2% | 7% | 6.4 | 16% | 625 | 71 |
| lk | 25515 | 64% | 28% | 1% | 4.4 | 14% | 754 | 492 |
| lp | 35601 | 65% | 24% | 5% | 2.6 | 11% | 2081 | 210 |
| s2 | 22075 | 35% | 27% | 22% | 3.9 | 11% | 1906 | 227 |
| jk | 9894 | 66% | 5% | 20% | 6.6 | 8% | 5106 | 210 |
| hk | 14527 | 40% | 22% | 12% | 3.8 | 7% | 528 | 340 |
| proj | 0 | - | - | - | 46579.0 | 6% | 1712 | 342 |
| ck | 12437 | 66% | 29% | 2% | 2.6 | 4% | 735 | 43 |
| hp | 21178 | 19% | 14% | 43% | 1.3 | 3% | 464 | 468 |
| s3 | 370 | 60% | 22% | 11% | 8.4 | 0% | 46 | 11 |
| throw | 139 | 100% | 0% | 0% | 13.0 | 0% | 0 | 0 |
| cp | 1069 | 18% | 13% | 41% | 0.6 | 0% | 39 | 3 |
| s1 | 10688 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### professor
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| uppercut | 32181 | 35% | 15% | 8% | 5.2 | 21% | 388 | 3057 |
| sweep | 26684 | 79% | 2% | 7% | 6.3 | 21% | 951 | 167 |
| proj | 0 | - | - | - | 151737.0 | 19% | 4974 | 1322 |
| lp | 50210 | 62% | 24% | 6% | 2.5 | 15% | 2861 | 904 |
| ck | 20149 | 74% | 21% | 1% | 3.0 | 7% | 796 | 92 |
| hk | 10685 | 56% | 25% | 3% | 5.6 | 7% | 588 | 293 |
| lk | 9080 | 68% | 15% | 6% | 4.7 | 5% | 37 | 1 |
| hp | 21247 | 23% | 13% | 28% | 1.5 | 4% | 535 | 786 |
| jk | 14311 | 2% | 0% | 37% | 0.2 | 0% | 191 | 321 |
| s2 | 1039 | 16% | 13% | 20% | 2.0 | 0% | 38 | 16 |
| throw | 129 | 100% | 0% | 0% | 13.0 | 0% | 0 | 0 |
| cp | 1298 | 13% | 9% | 44% | 0.4 | 0% | 37 | 1 |
| jp | 5 | 20% | 0% | 60% | 1.6 | 0% | 0 | 0 |
| s1 | 36159 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### maoist
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| uppercut | 27616 | 42% | 17% | 8% | 6.3 | 21% | 354 | 2181 |
| sweep | 24557 | 81% | 2% | 6% | 6.5 | 20% | 782 | 145 |
| lk | 22027 | 62% | 24% | 4% | 4.3 | 12% | 1088 | 347 |
| hk | 16587 | 49% | 25% | 7% | 4.8 | 10% | 552 | 500 |
| jk | 11336 | 66% | 5% | 20% | 6.6 | 9% | 5908 | 240 |
| s3 | 23309 | 33% | 8% | 34% | 3.0 | 8% | 1424 | 690 |
| lp | 34511 | 45% | 15% | 13% | 1.8 | 8% | 1725 | 38 |
| proj | 0 | - | - | - | 45769.0 | 6% | 1671 | 444 |
| ck | 14914 | 68% | 26% | 1% | 2.7 | 5% | 757 | 72 |
| hp | 20335 | 12% | 9% | 45% | 0.8 | 2% | 320 | 462 |
| throw | 144 | 100% | 0% | 0% | 13.0 | 0% | 0 | 0 |
| cp | 1329 | 17% | 9% | 43% | 0.5 | 0% | 29 | 1 |
| s1 | 12453 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |
| s2 | 46 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| jp | 2 | 0% | 0% | 100% | 0.0 | 0% | 0 | 0 |

### debord
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| uppercut | 23610 | 44% | 15% | 8% | 6.7 | 20% | 229 | 2152 |
| sweep | 19285 | 79% | 2% | 7% | 6.3 | 15% | 740 | 141 |
| lp | 45607 | 47% | 18% | 15% | 1.9 | 11% | 2188 | 729 |
| lk | 14798 | 81% | 12% | 3% | 5.6 | 11% | 41 | 27 |
| hk | 13106 | 59% | 24% | 3% | 5.8 | 10% | 607 | 456 |
| jk | 11191 | 66% | 5% | 20% | 6.6 | 9% | 5826 | 245 |
| s2 | 16198 | 24% | 28% | 31% | 3.1 | 6% | 999 | 921 |
| proj | 0 | - | - | - | 49454.0 | 6% | 1469 | 561 |
| hp | 17479 | 29% | 20% | 30% | 2.0 | 4% | 616 | 509 |
| ck | 12598 | 67% | 27% | 1% | 2.7 | 4% | 710 | 64 |
| s3 | 9061 | 20% | 47% | 5% | 2.5 | 3% | 654 | 35 |
| cp | 1101 | 59% | 29% | 5% | 1.8 | 0% | 92 | 1 |
| throw | 120 | 100% | 0% | 0% | 13.0 | 0% | 0 | 0 |
| s1 | 11993 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |
| jp | 2 | 0% | 0% | 100% | 0.0 | 0% | 0 | 0 |

## Frame data (advantage assumes the hit lands on the first active frame)
| char | move | startup | active | recovery | dmg | reach px | on block | on hit | knock |
|---|---|---|---|---|---|---|---|---|---|
| khayati | lp | 4 | 3 | 7 | 4 | 40 | 0 | 4 |  |
| khayati | hp | 6 | 3 | 11 | 7 | 40 | -2 | 3 |  |
| khayati | lk | 6 | 3 | 17 | 7 | 67 | -10 | -4 |  |
| khayati | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| khayati | roundhouse | 11 | 4 | 20 | 13 | 62 | -10 | KD | blowback |
| khayati | cp | 4 | 2 | 10 | 3 | 40 | -5 | 0 |  |
| khayati | ck | 5 | 3 | 17 | 4 | 60 | -11 | -6 |  |
| khayati | uppercut | 8 | 3 | 28 | 15 | 44 | -14 | KD | launch |
| khayati | sweep | 9 | 3 | 30 | 8 | 82 | -22 | KD | trip |
| khayati | jp | 4 | 14 | 0 | 8 | 52 | air | air |  |
| khayati | jk | 5 | 14 | 0 | 10 | 52 | air | air |  |
| khayati | s1 | 12 | 1 | 20 | 9 | proj | -6 | -2 |  |
| khayati | s2 | 8 | 14 | 18 | 13 | 84 | -16 | KD | blowback |
| khayati | s3 | 6 | 14 | 14 | 10 | 65 | -11 | KD | blowback |
| bureaucrat | lp | 4 | 3 | 7 | 4 | 47 | 0 | 4 |  |
| bureaucrat | hp | 6 | 3 | 11 | 7 | 47 | -2 | 3 |  |
| bureaucrat | lk | 6 | 3 | 17 | 7 | 63 | -10 | -4 |  |
| bureaucrat | hk | 8 | 4 | 15 | 10 | 53 | -6 | -1 |  |
| bureaucrat | roundhouse | 11 | 4 | 20 | 13 | 53 | -10 | KD | blowback |
| bureaucrat | cp | 4 | 2 | 10 | 3 | 42 | -5 | 0 |  |
| bureaucrat | ck | 5 | 3 | 17 | 4 | 56 | -11 | -6 |  |
| bureaucrat | uppercut | 8 | 3 | 28 | 15 | 44 | -14 | KD | launch |
| bureaucrat | sweep | 9 | 3 | 30 | 8 | 76 | -22 | KD | trip |
| bureaucrat | jp | 4 | 14 | 0 | 8 | 52 | air | air |  |
| bureaucrat | jk | 5 | 14 | 0 | 10 | 52 | air | air |  |
| bureaucrat | s1 | 14 | 1 | 22 | 10 | proj | -8 | -4 |  |
| bureaucrat | s2 | 9 | 10 | 16 | 11 | 51 | -10 | KD | blowback |
| bureaucrat | s3 | 10 | 10 | 26 | 14 | 91 | -20 | KD | trip |
| professor | lp | 4 | 3 | 7 | 4 | 50 | 0 | 4 |  |
| professor | hp | 6 | 3 | 11 | 7 | 44 | -2 | 3 |  |
| professor | lk | 6 | 3 | 17 | 7 | 50 | -10 | -4 |  |
| professor | hk | 8 | 4 | 15 | 10 | 54 | -6 | -1 |  |
| professor | roundhouse | 11 | 4 | 20 | 13 | 54 | -10 | KD | blowback |
| professor | cp | 4 | 2 | 10 | 3 | 40 | -5 | 0 |  |
| professor | ck | 5 | 3 | 17 | 4 | 60 | -11 | -6 |  |
| professor | uppercut | 8 | 3 | 28 | 15 | 44 | -14 | KD | launch |
| professor | sweep | 9 | 3 | 30 | 8 | 82 | -22 | KD | trip |
| professor | jp | 4 | 14 | 0 | 8 | 52 | air | air |  |
| professor | jk | 5 | 14 | 0 | 10 | 52 | air | air |  |
| professor | s1 | 11 | 1 | 20 | 10 | proj | -6 | -2 |  |
| professor | s2 | 8 | 6 | 22 | 12 | 42 | -12 | KD | launch |
| professor | s3 | 8 | 8 | 30 | 10 | 41 | -22 | KD | launch |
| maoist | lp | 4 | 3 | 7 | 4 | 40 | 0 | 4 |  |
| maoist | hp | 6 | 3 | 11 | 7 | 40 | -2 | 3 |  |
| maoist | lk | 6 | 3 | 17 | 7 | 56 | -10 | -4 |  |
| maoist | hk | 8 | 4 | 15 | 10 | 54 | -6 | -1 |  |
| maoist | roundhouse | 11 | 4 | 20 | 13 | 54 | -10 | KD | blowback |
| maoist | cp | 4 | 2 | 10 | 3 | 40 | -5 | 0 |  |
| maoist | ck | 5 | 3 | 17 | 4 | 57 | -11 | -6 |  |
| maoist | uppercut | 8 | 3 | 28 | 15 | 44 | -14 | KD | launch |
| maoist | sweep | 9 | 3 | 30 | 8 | 82 | -22 | KD | trip |
| maoist | jp | 4 | 14 | 0 | 8 | 47 | air | air |  |
| maoist | jk | 5 | 14 | 0 | 10 | 49 | air | air |  |
| maoist | s1 | 12 | 1 | 20 | 9 | proj | -6 | -2 |  |
| maoist | s2 | 10 | 1 | 22 | 8 | proj | -8 | -4 |  |
| maoist | s3 | 6 | 20 | 16 | 9 | 40 | -20 | KD | blowback |
| debord | lp | 4 | 3 | 7 | 4 | 43 | 0 | 4 |  |
| debord | hp | 6 | 3 | 11 | 7 | 49 | -2 | 3 |  |
| debord | lk | 6 | 3 | 17 | 7 | 70 | -10 | -4 |  |
| debord | hk | 8 | 4 | 15 | 10 | 59 | -6 | -1 |  |
| debord | roundhouse | 11 | 4 | 20 | 13 | 59 | -10 | KD | blowback |
| debord | cp | 4 | 2 | 10 | 3 | 52 | -5 | 0 |  |
| debord | ck | 5 | 3 | 17 | 4 | 58 | -11 | -6 |  |
| debord | uppercut | 8 | 3 | 28 | 15 | 44 | -14 | KD | launch |
| debord | sweep | 9 | 3 | 30 | 8 | 82 | -22 | KD | trip |
| debord | jp | 4 | 14 | 0 | 8 | 45 | air | air |  |
| debord | jk | 5 | 14 | 0 | 10 | 52 | air | air |  |
| debord | s1 | 10 | 1 | 18 | 10 | proj | -4 | 0 |  |
| debord | s2 | 8 | 14 | 20 | 13 | 42 | -18 | KD | blowback |
| debord | s3 | 12 | 6 | 26 | 13 | 73 | -16 | KD | launch |

## Combo lengths (max combo per match)
1: 10546, 2: 8583, 3: 8242, 4: 2507, 5: 72, 6: 50

## Anomalies
None.
