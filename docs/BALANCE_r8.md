# Balance lab report
19000 matches (5000 AI vs AI, 14000 spam-bot), 622 s of simulation.

## Win rates, AI 0.6 vs AI 0.6 (row = P1 character)
| P1 \ P2 | khayati | bureaucrat | professor | maoist | debord | overall |
|---|---|---|---|---|---|---|
| khayati | 60% | 45% | 66% | 33% | 50% | 46% |
| bureaucrat | 54% | 50% | 69% | 35% | 53% | 51% |
| professor | 43% | 30% | 50% | 25% | 40% | 36% |
| maoist | 73% | 66% | 80% | 56% | 65% | 65% |
| debord | 61% | 57% | 66% | 40% | 56% | 52% |

Match length 130 s on average; 0% of rounds end on time; 0 matches with no winner.

## Single-move spam bot vs AI 0.6 (win rate; a move above ~35% is a problem)
| move | khayati | bureaucrat | professor | maoist | debord |
|---|---|---|---|---|---|
| uppercut | 92% | 96% | 96% | 94% | 99% |
| hp | 0% | 0% | 0% | 0% | 0% |
| throw | 0% | 1% | 0% | 0% | 0% |
| hk | 46% | 47% | 48% | 41% | 55% |
| s1 | 0% | 0% | 0% | 0% | 0% |
| cp | 100% | 100% | 100% | 100% | 100% |
| s3 | 3% | 0% | 73% | 0% | 0% |
| lp | 0% | 0% | 0% | 0% | 0% |
| sweep | 97% | 97% | 97% | 98% | 98% |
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
| sweep | 17886 | 66% | 1% | 26% | 5.3 | 17% | 549 | 8 |
| throw | 6663 | 100% | 0% | 0% | 13.0 | 16% | 0 | 0 |
| s2 | 11923 | 46% | 29% | 18% | 5.5 | 12% | 1397 | 588 |
| uppercut | 18645 | 23% | 8% | 30% | 3.4 | 11% | 393 | 270 |
| hk | 10862 | 48% | 35% | 7% | 4.8 | 9% | 597 | 145 |
| ck | 17647 | 62% | 6% | 19% | 2.5 | 8% | 1369 | 33 |
| jk | 8479 | 42% | 33% | 15% | 4.2 | 6% | 535 | 188 |
| s3 | 8626 | 41% | 38% | 6% | 4.1 | 6% | 810 | 98 |
| lp | 26152 | 27% | 18% | 41% | 1.1 | 5% | 877 | 482 |
| proj | 0 | - | - | - | 25218.0 | 5% | 654 | 369 |
| lk | 4440 | 42% | 8% | 28% | 3.0 | 2% | 79 | 1 |
| hp | 11625 | 11% | 4% | 75% | 0.8 | 2% | 22 | 1 |
| cp | 2369 | 13% | 6% | 65% | 0.4 | 0% | 60 | 3 |
| jp | 20 | 35% | 15% | 50% | 2.8 | 0% | 0 | 0 |
| s1 | 9379 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### bureaucrat
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 17631 | 66% | 1% | 26% | 5.3 | 17% | 565 | 11 |
| throw | 6301 | 100% | 0% | 0% | 13.0 | 15% | 0 | 0 |
| s2 | 16629 | 44% | 30% | 14% | 4.9 | 15% | 1945 | 587 |
| uppercut | 18169 | 22% | 7% | 30% | 3.3 | 11% | 385 | 198 |
| hk | 10925 | 48% | 34% | 6% | 4.8 | 9% | 579 | 132 |
| ck | 18207 | 62% | 7% | 19% | 2.5 | 8% | 1394 | 25 |
| jk | 8405 | 42% | 33% | 15% | 4.2 | 6% | 505 | 161 |
| lp | 26348 | 27% | 18% | 41% | 1.1 | 5% | 903 | 560 |
| s3 | 3948 | 48% | 34% | 7% | 6.8 | 5% | 236 | 40 |
| proj | 0 | - | - | - | 26710.0 | 5% | 576 | 326 |
| lk | 4621 | 41% | 10% | 27% | 2.9 | 2% | 64 | 4 |
| hp | 12166 | 11% | 4% | 76% | 0.7 | 2% | 22 | 0 |
| cp | 2622 | 12% | 8% | 64% | 0.4 | 0% | 60 | 1 |
| jp | 24 | 29% | 13% | 58% | 2.3 | 0% | 0 | 0 |
| s1 | 9056 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### professor
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 21883 | 66% | 1% | 26% | 5.3 | 22% | 735 | 12 |
| throw | 5875 | 100% | 0% | 0% | 13.0 | 14% | 0 | 0 |
| proj | 0 | - | - | - | 69208.0 | 13% | 2125 | 1096 |
| uppercut | 23975 | 18% | 5% | 33% | 2.7 | 12% | 403 | 364 |
| hk | 12503 | 48% | 33% | 7% | 4.8 | 11% | 686 | 197 |
| ck | 20480 | 61% | 6% | 20% | 2.4 | 9% | 1630 | 36 |
| jk | 10577 | 42% | 33% | 15% | 4.2 | 8% | 663 | 211 |
| lp | 26836 | 24% | 15% | 46% | 1.0 | 5% | 970 | 646 |
| lk | 5250 | 40% | 8% | 30% | 2.8 | 3% | 68 | 3 |
| hp | 6226 | 17% | 5% | 68% | 1.2 | 1% | 10 | 0 |
| s2 | 2525 | 12% | 10% | 31% | 1.2 | 1% | 72 | 10 |
| cp | 2818 | 11% | 6% | 68% | 0.3 | 0% | 54 | 0 |
| jp | 121 | 56% | 21% | 21% | 4.5 | 0% | 3 | 0 |
| s1 | 27228 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### maoist
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 20935 | 69% | 1% | 24% | 5.5 | 20% | 589 | 8 |
| s3 | 18973 | 47% | 32% | 14% | 5.2 | 17% | 2154 | 590 |
| throw | 5330 | 100% | 0% | 0% | 13.0 | 12% | 0 | 0 |
| uppercut | 21483 | 20% | 6% | 29% | 3.0 | 11% | 392 | 337 |
| hk | 11267 | 48% | 34% | 6% | 4.8 | 10% | 619 | 123 |
| ck | 19467 | 63% | 7% | 18% | 2.5 | 9% | 1462 | 25 |
| jk | 8562 | 42% | 33% | 15% | 4.2 | 6% | 515 | 167 |
| proj | 0 | - | - | - | 26685.0 | 5% | 724 | 358 |
| lp | 25912 | 25% | 17% | 43% | 1.0 | 5% | 871 | 529 |
| lk | 5345 | 48% | 8% | 24% | 3.4 | 3% | 91 | 1 |
| hp | 12680 | 11% | 5% | 75% | 0.8 | 2% | 23 | 0 |
| cp | 2904 | 20% | 6% | 59% | 0.6 | 0% | 58 | 0 |
| jp | 20 | 15% | 20% | 65% | 1.2 | 0% | 0 | 0 |
| s1 | 9670 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### debord
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 20973 | 66% | 1% | 26% | 5.3 | 19% | 728 | 15 |
| throw | 6257 | 100% | 0% | 0% | 14.0 | 15% | 0 | 0 |
| uppercut | 24041 | 18% | 5% | 33% | 2.8 | 12% | 373 | 291 |
| hk | 11933 | 48% | 33% | 7% | 4.8 | 10% | 606 | 156 |
| proj | 0 | - | - | - | 54269.0 | 10% | 1265 | 601 |
| ck | 19913 | 61% | 6% | 20% | 2.5 | 9% | 1585 | 32 |
| s2 | 9385 | 37% | 39% | 16% | 4.9 | 8% | 889 | 783 |
| jk | 9813 | 41% | 33% | 16% | 4.1 | 7% | 598 | 203 |
| lp | 26994 | 25% | 16% | 44% | 1.0 | 5% | 915 | 608 |
| lk | 4935 | 40% | 8% | 30% | 2.8 | 2% | 69 | 6 |
| hp | 7949 | 15% | 5% | 71% | 1.0 | 1% | 23 | 0 |
| s3 | 2982 | 16% | 50% | 6% | 2.0 | 1% | 175 | 17 |
| cp | 2682 | 11% | 7% | 68% | 0.3 | 0% | 58 | 1 |
| jp | 27 | 26% | 11% | 63% | 2.1 | 0% | 0 | 0 |
| s1 | 16769 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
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
1: 16528, 2: 1222, 3: 1014, 4: 233, 5: 3

## Anomalies
None.
