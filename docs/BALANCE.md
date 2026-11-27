# Balance lab report
15000 matches (3750 AI vs AI, 11250 spam-bot), 473 s of simulation.

## Win rates, AI 0.6 vs AI 0.6 (row = P1 character)
| P1 \ P2 | khayati | bureaucrat | professor | maoist | debord | overall |
|---|---|---|---|---|---|---|
| khayati | 51% | 49% | 49% | 42% | 55% | 49% |
| bureaucrat | 54% | 46% | 45% | 51% | 48% | 49% |
| professor | 46% | 55% | 46% | 52% | 51% | 51% |
| maoist | 47% | 53% | 41% | 49% | 43% | 48% |
| debord | 57% | 51% | 61% | 57% | 49% | 53% |

Match length 105 s on average; 0% of rounds end on time; 0 matches with no winner.

## Single-move spam bot vs AI 0.6 (win rate; a move above ~35% is a problem)
| move | khayati | bureaucrat | professor | maoist | debord |
|---|---|---|---|---|---|
| uppercut | 0% | 0% | 2% | 0% | 2% |
| lp | 0% | 0% | 14% | 0% | 0% |
| sweep | 0% | 0% | 0% | 0% | 0% |
| hp | 0% | 0% | 0% | 0% | 1% |
| throw | 17% | 0% | 35% | 0% | 24% |
| lk | 0% | 1% | 0% | 0% | 0% |
| njk | 0% | 0% | 0% | 0% | 0% |
| hk | 0% | 0% | 0% | 0% | 0% |
| jumpin | 0% | 0% | 0% | 0% | 0% |
| roundhouse | 0% | 0% | 0% | 0% | 0% |
| s1 | 0% | 0% | 0% | 0% | 0% |
| cp | 0% | 0% | 0% | 0% | 0% |
| s2 | 0% | 8% | 0% | 0% | 0% |
| ck | 0% | 0% | 0% | 0% | 0% |
| s3 | 1% | 0% | 0% | 0% | 0% |

## Moves in AI vs AI play
hit% = hits / starts; blk% = blocked / starts; dmg/use = damage per start; share = this move's share of the character's damage.

### khayati
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 12679 | 88% | 1% | 4% | 7.1 | 22% | 289 | 63 |
| uppercut | 13338 | 39% | 19% | 7% | 5.8 | 19% | 171 | 962 |
| lk | 14338 | 68% | 26% | 1% | 4.7 | 17% | 1082 | 52 |
| hk | 5866 | 63% | 24% | 1% | 6.2 | 9% | 206 | 112 |
| s3 | 8266 | 40% | 27% | 21% | 4.0 | 8% | 724 | 282 |
| jk | 4361 | 64% | 4% | 22% | 6.4 | 7% | 2214 | 108 |
| lp | 13089 | 53% | 24% | 8% | 2.1 | 7% | 645 | 218 |
| ck | 5806 | 66% | 28% | 1% | 2.6 | 4% | 320 | 23 |
| proj | 0 | - | - | - | 13409.0 | 3% | 422 | 120 |
| hp | 12597 | 13% | 11% | 51% | 0.9 | 3% | 168 | 198 |
| s2 | 201 | 70% | 13% | 13% | 9.1 | 0% | 31 | 12 |
| throw | 74 | 100% | 0% | 0% | 13.0 | 0% | 0 | 0 |
| cp | 284 | 23% | 19% | 18% | 0.7 | 0% | 17 | 2 |
| s1 | 4637 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### bureaucrat
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 13793 | 90% | 1% | 3% | 7.2 | 25% | 231 | 27 |
| uppercut | 11301 | 40% | 17% | 7% | 6.0 | 17% | 126 | 823 |
| lk | 13998 | 63% | 31% | 0% | 4.3 | 15% | 763 | 223 |
| lp | 15282 | 66% | 24% | 5% | 2.6 | 10% | 1182 | 88 |
| s2 | 9591 | 34% | 27% | 23% | 3.7 | 9% | 786 | 100 |
| jk | 4134 | 66% | 5% | 20% | 6.6 | 7% | 2177 | 88 |
| hk | 6893 | 38% | 24% | 9% | 3.7 | 6% | 201 | 130 |
| proj | 0 | - | - | - | 14890.0 | 4% | 429 | 133 |
| ck | 5590 | 60% | 32% | 1% | 2.4 | 3% | 351 | 15 |
| hp | 13007 | 15% | 12% | 54% | 1.0 | 3% | 264 | 206 |
| s3 | 166 | 52% | 26% | 11% | 7.3 | 0% | 22 | 7 |
| throw | 74 | 100% | 0% | 0% | 13.0 | 0% | 0 | 0 |
| cp | 313 | 18% | 18% | 20% | 0.5 | 0% | 14 | 0 |
| s1 | 4294 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |
| jp | 3 | 0% | 0% | 67% | 0.0 | 0% | 0 | 0 |

### professor
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 17772 | 88% | 1% | 3% | 7.1 | 31% | 325 | 88 |
| uppercut | 15810 | 39% | 14% | 4% | 5.8 | 22% | 154 | 1285 |
| lp | 27248 | 61% | 26% | 5% | 2.4 | 16% | 2438 | 341 |
| proj | 0 | - | - | - | 40370.0 | 10% | 1097 | 482 |
| hk | 5112 | 53% | 28% | 2% | 5.3 | 7% | 269 | 105 |
| ck | 8888 | 71% | 23% | 1% | 2.9 | 6% | 361 | 45 |
| hp | 14224 | 17% | 13% | 44% | 1.1 | 4% | 303 | 355 |
| lk | 2876 | 69% | 21% | 2% | 4.8 | 3% | 32 | 0 |
| s2 | 905 | 11% | 12% | 15% | 1.4 | 0% | 25 | 3 |
| jk | 6263 | 2% | 0% | 41% | 0.2 | 0% | 62 | 105 |
| throw | 67 | 100% | 0% | 0% | 13.0 | 0% | 0 | 0 |
| cp | 430 | 16% | 18% | 25% | 0.5 | 0% | 16 | 2 |
| s1 | 14959 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |
| jp | 1 | 0% | 0% | 100% | 0.0 | 0% | 0 | 0 |

### maoist
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 15674 | 91% | 1% | 3% | 7.3 | 28% | 227 | 65 |
| uppercut | 12629 | 40% | 18% | 6% | 6.0 | 19% | 149 | 816 |
| lk | 16819 | 61% | 30% | 1% | 4.3 | 18% | 1481 | 168 |
| hk | 6947 | 46% | 28% | 4% | 4.4 | 8% | 206 | 169 |
| jk | 4135 | 65% | 5% | 21% | 6.5 | 7% | 2132 | 84 |
| s3 | 9118 | 33% | 8% | 35% | 2.9 | 7% | 530 | 294 |
| lp | 7933 | 68% | 24% | 3% | 2.7 | 5% | 476 | 26 |
| ck | 5805 | 64% | 29% | 1% | 2.6 | 4% | 333 | 18 |
| proj | 0 | - | - | - | 13545.0 | 3% | 399 | 167 |
| hp | 12513 | 10% | 8% | 56% | 0.7 | 2% | 121 | 174 |
| throw | 69 | 100% | 0% | 0% | 13.0 | 0% | 0 | 0 |
| cp | 320 | 17% | 16% | 23% | 0.5 | 0% | 11 | 0 |
| jp | 3 | 33% | 0% | 67% | 2.7 | 0% | 1 | 0 |
| s1 | 4527 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |
| s2 | 16 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |

### debord
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 13499 | 89% | 1% | 3% | 7.1 | 24% | 322 | 50 |
| uppercut | 10748 | 43% | 17% | 4% | 6.5 | 17% | 117 | 919 |
| lk | 12052 | 72% | 23% | 0% | 5.0 | 15% | 780 | 36 |
| hk | 6226 | 61% | 25% | 2% | 5.9 | 9% | 245 | 198 |
| lp | 16183 | 52% | 22% | 12% | 2.1 | 8% | 873 | 319 |
| jk | 4528 | 66% | 4% | 21% | 6.6 | 7% | 2362 | 100 |
| s2 | 6831 | 23% | 36% | 28% | 3.0 | 5% | 409 | 388 |
| proj | 0 | - | - | - | 16074.0 | 4% | 477 | 211 |
| hp | 11178 | 20% | 16% | 47% | 1.3 | 4% | 294 | 269 |
| ck | 5355 | 64% | 28% | 1% | 2.6 | 3% | 303 | 29 |
| s3 | 4391 | 17% | 46% | 5% | 2.2 | 2% | 284 | 20 |
| throw | 65 | 100% | 0% | 0% | 13.0 | 0% | 0 | 0 |
| cp | 291 | 31% | 23% | 15% | 0.9 | 0% | 19 | 0 |
| s1 | 4742 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |
| jp | 2 | 0% | 50% | 50% | 0.0 | 0% | 0 | 0 |

## Frame data (advantage assumes the hit lands on the first active frame)
| char | move | startup | active | recovery | dmg | reach px | on block | on hit | knock |
|---|---|---|---|---|---|---|---|---|---|
| khayati | lp | 4 | 3 | 7 | 4 | 40 | 0 | 4 |  |
| khayati | hp | 6 | 3 | 11 | 7 | 40 | -2 | 3 |  |
| khayati | lk | 6 | 3 | 17 | 7 | 67 | -10 | -4 |  |
| khayati | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| khayati | roundhouse | 11 | 4 | 20 | 13 | 62 | -10 | KD | blowback |
| khayati | cp | 4 | 2 | 13 | 3 | 40 | -8 | -3 |  |
| khayati | ck | 5 | 3 | 17 | 4 | 60 | -11 | -6 |  |
| khayati | uppercut | 8 | 3 | 28 | 15 | 44 | -14 | KD | launch |
| khayati | sweep | 9 | 3 | 30 | 8 | 82 | -22 | KD | trip |
| khayati | jp | 4 | 14 | 0 | 8 | 52 | air | air |  |
| khayati | jk | 5 | 14 | 0 | 10 | 52 | air | air |  |
| khayati | s1 | 12 | 1 | 26 | 9 | proj | -12 | -8 |  |
| khayati | s2 | 8 | 14 | 18 | 13 | 84 | -16 | KD | blowback |
| khayati | s3 | 6 | 14 | 14 | 10 | 65 | -11 | KD | blowback |
| bureaucrat | lp | 4 | 3 | 7 | 4 | 47 | 0 | 4 |  |
| bureaucrat | hp | 6 | 3 | 11 | 7 | 47 | -2 | 3 |  |
| bureaucrat | lk | 6 | 3 | 17 | 7 | 63 | -10 | -4 |  |
| bureaucrat | hk | 8 | 4 | 15 | 10 | 53 | -6 | -1 |  |
| bureaucrat | roundhouse | 11 | 4 | 20 | 13 | 53 | -10 | KD | blowback |
| bureaucrat | cp | 4 | 2 | 13 | 3 | 42 | -8 | -3 |  |
| bureaucrat | ck | 5 | 3 | 17 | 4 | 56 | -11 | -6 |  |
| bureaucrat | uppercut | 8 | 3 | 28 | 15 | 44 | -14 | KD | launch |
| bureaucrat | sweep | 9 | 3 | 30 | 8 | 76 | -22 | KD | trip |
| bureaucrat | jp | 4 | 14 | 0 | 8 | 52 | air | air |  |
| bureaucrat | jk | 5 | 14 | 0 | 10 | 52 | air | air |  |
| bureaucrat | s1 | 14 | 1 | 26 | 10 | proj | -12 | -8 |  |
| bureaucrat | s2 | 9 | 10 | 16 | 11 | 51 | -10 | KD | blowback |
| bureaucrat | s3 | 10 | 10 | 26 | 14 | 91 | -20 | KD | trip |
| professor | lp | 4 | 3 | 7 | 4 | 50 | 0 | 4 |  |
| professor | hp | 6 | 3 | 11 | 7 | 44 | -2 | 3 |  |
| professor | lk | 6 | 3 | 17 | 7 | 50 | -10 | -4 |  |
| professor | hk | 8 | 4 | 15 | 10 | 54 | -6 | -1 |  |
| professor | roundhouse | 11 | 4 | 20 | 13 | 54 | -10 | KD | blowback |
| professor | cp | 4 | 2 | 13 | 3 | 40 | -8 | -3 |  |
| professor | ck | 5 | 3 | 17 | 4 | 60 | -11 | -6 |  |
| professor | uppercut | 8 | 3 | 28 | 15 | 44 | -14 | KD | launch |
| professor | sweep | 9 | 3 | 30 | 8 | 82 | -22 | KD | trip |
| professor | jp | 4 | 14 | 0 | 8 | 52 | air | air |  |
| professor | jk | 5 | 14 | 0 | 10 | 52 | air | air |  |
| professor | s1 | 11 | 1 | 26 | 10 | proj | -12 | -8 |  |
| professor | s2 | 8 | 6 | 22 | 12 | 42 | -12 | KD | launch |
| professor | s3 | 8 | 8 | 30 | 10 | 41 | -22 | KD | launch |
| maoist | lp | 4 | 3 | 7 | 4 | 40 | 0 | 4 |  |
| maoist | hp | 6 | 3 | 11 | 7 | 40 | -2 | 3 |  |
| maoist | lk | 6 | 3 | 17 | 7 | 56 | -10 | -4 |  |
| maoist | hk | 8 | 4 | 15 | 10 | 54 | -6 | -1 |  |
| maoist | roundhouse | 11 | 4 | 20 | 13 | 54 | -10 | KD | blowback |
| maoist | cp | 4 | 2 | 13 | 3 | 40 | -8 | -3 |  |
| maoist | ck | 5 | 3 | 17 | 4 | 57 | -11 | -6 |  |
| maoist | uppercut | 8 | 3 | 28 | 15 | 44 | -14 | KD | launch |
| maoist | sweep | 9 | 3 | 30 | 8 | 82 | -22 | KD | trip |
| maoist | jp | 4 | 14 | 0 | 8 | 47 | air | air |  |
| maoist | jk | 5 | 14 | 0 | 10 | 49 | air | air |  |
| maoist | s1 | 12 | 1 | 26 | 9 | proj | -12 | -8 |  |
| maoist | s2 | 10 | 1 | 26 | 8 | proj | -12 | -8 |  |
| maoist | s3 | 6 | 20 | 16 | 9 | 40 | -20 | KD | blowback |
| debord | lp | 4 | 3 | 7 | 4 | 43 | 0 | 4 |  |
| debord | hp | 6 | 3 | 11 | 7 | 49 | -2 | 3 |  |
| debord | lk | 6 | 3 | 17 | 7 | 70 | -10 | -4 |  |
| debord | hk | 8 | 4 | 15 | 10 | 59 | -6 | -1 |  |
| debord | roundhouse | 11 | 4 | 20 | 13 | 59 | -10 | KD | blowback |
| debord | cp | 4 | 2 | 13 | 3 | 46 | -8 | -3 |  |
| debord | ck | 5 | 3 | 17 | 4 | 58 | -11 | -6 |  |
| debord | uppercut | 8 | 3 | 28 | 15 | 44 | -14 | KD | launch |
| debord | sweep | 9 | 3 | 30 | 8 | 82 | -22 | KD | trip |
| debord | jp | 4 | 14 | 0 | 8 | 45 | air | air |  |
| debord | jk | 5 | 14 | 0 | 10 | 52 | air | air |  |
| debord | s1 | 10 | 1 | 26 | 10 | proj | -12 | -8 |  |
| debord | s2 | 8 | 14 | 20 | 13 | 42 | -18 | KD | blowback |
| debord | s3 | 12 | 6 | 26 | 13 | 73 | -16 | KD | launch |

## Combo lengths (max combo per match)
1: 5783, 2: 4367, 3: 3621, 4: 1174, 5: 28, 6: 27

## Anomalies
None.
