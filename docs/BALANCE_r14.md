# Balance lab report
20000 matches (5000 AI vs AI, 15000 spam-bot), 640 s of simulation.

## Win rates, AI 0.6 vs AI 0.6 (row = P1 character)
| P1 \ P2 | khayati | bureaucrat | professor | maoist | debord | overall |
|---|---|---|---|---|---|---|
| khayati | 47% | 48% | 50% | 38% | 49% | 44% |
| bureaucrat | 60% | 53% | 63% | 50% | 54% | 51% |
| professor | 55% | 54% | 48% | 36% | 53% | 47% |
| maoist | 62% | 59% | 61% | 57% | 53% | 56% |
| debord | 69% | 54% | 52% | 46% | 53% | 51% |

Match length 135 s on average; 0% of rounds end on time; 0 matches with no winner.

## Single-move spam bot vs AI 0.6 (win rate; a move above ~35% is a problem)
| move | khayati | bureaucrat | professor | maoist | debord |
|---|---|---|---|---|---|
| uppercut | 24% | 22% | 23% | 24% | 43% |
| lp | 0% | 0% | 0% | 0% | 0% |
| sweep | 41% | 41% | 45% | 39% | 47% |
| hp | 0% | 0% | 1% | 0% | 0% |
| throw | 0% | 0% | 0% | 0% | 0% |
| lk | 0% | 1% | 0% | 0% | 0% |
| njk | 1% | 0% | 0% | 0% | 1% |
| hk | 37% | 45% | 44% | 40% | 48% |
| jumpin | 0% | 0% | 0% | 0% | 0% |
| roundhouse | 0% | 0% | 0% | 0% | 0% |
| s1 | 0% | 0% | 0% | 0% | 0% |
| cp | 0% | 0% | 0% | 0% | 0% |
| s2 | 0% | 0% | 0% | 0% | 0% |
| ck | 0% | 0% | 0% | 0% | 0% |
| s3 | 1% | 0% | 0% | 0% | 0% |

## Moves in AI vs AI play
hit% = hits / starts; blk% = blocked / starts; dmg/use = damage per start; share = this move's share of the character's damage.

### khayati
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 23089 | 71% | 1% | 24% | 5.7 | 24% | 405 | 9 |
| uppercut | 21702 | 35% | 7% | 22% | 5.2 | 21% | 139 | 4184 |
| s2 | 12094 | 43% | 29% | 22% | 5.1 | 11% | 1312 | 592 |
| throw | 4342 | 100% | 0% | 0% | 13.0 | 10% | 0 | 0 |
| hk | 10512 | 49% | 34% | 8% | 4.9 | 9% | 547 | 138 |
| s3 | 8653 | 38% | 39% | 11% | 3.8 | 6% | 646 | 118 |
| lp | 24071 | 25% | 18% | 47% | 1.0 | 5% | 812 | 381 |
| proj | 0 | - | - | - | 23237.0 | 4% | 654 | 368 |
| lk | 4384 | 51% | 13% | 21% | 3.6 | 3% | 46 | 0 |
| ck | 14567 | 19% | 14% | 34% | 0.8 | 2% | 313 | 18 |
| jk | 8531 | 12% | 5% | 31% | 1.2 | 2% | 287 | 158 |
| hp | 12708 | 10% | 4% | 76% | 0.7 | 2% | 12 | 0 |
| cp | 1804 | 10% | 7% | 59% | 0.3 | 0% | 16 | 2 |
| jp | 24 | 54% | 0% | 46% | 4.3 | 0% | 8 | 0 |
| s1 | 9221 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### bureaucrat
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 23455 | 71% | 1% | 24% | 5.7 | 24% | 433 | 7 |
| uppercut | 21243 | 35% | 7% | 22% | 5.2 | 20% | 141 | 4143 |
| s2 | 17024 | 41% | 29% | 19% | 4.5 | 14% | 1643 | 620 |
| hk | 10784 | 50% | 34% | 7% | 4.9 | 10% | 538 | 151 |
| throw | 3893 | 100% | 0% | 0% | 13.0 | 9% | 0 | 0 |
| s3 | 4267 | 49% | 34% | 8% | 6.9 | 5% | 237 | 40 |
| lp | 24076 | 26% | 18% | 47% | 1.0 | 4% | 815 | 404 |
| proj | 0 | - | - | - | 24290.0 | 4% | 631 | 300 |
| lk | 4429 | 48% | 14% | 21% | 3.4 | 3% | 34 | 2 |
| ck | 14970 | 19% | 13% | 35% | 0.8 | 2% | 338 | 24 |
| hp | 13707 | 11% | 4% | 76% | 0.7 | 2% | 18 | 0 |
| jk | 8165 | 11% | 5% | 31% | 1.1 | 2% | 289 | 166 |
| cp | 1869 | 11% | 6% | 59% | 0.3 | 0% | 14 | 0 |
| jp | 26 | 54% | 0% | 46% | 4.3 | 0% | 10 | 0 |
| s1 | 9011 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### professor
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 28223 | 70% | 2% | 25% | 5.6 | 29% | 539 | 12 |
| uppercut | 27854 | 33% | 4% | 24% | 5.0 | 26% | 143 | 5523 |
| proj | 0 | - | - | - | 76917.0 | 14% | 2024 | 1001 |
| hk | 12036 | 50% | 33% | 8% | 5.0 | 11% | 626 | 163 |
| throw | 3006 | 100% | 0% | 0% | 13.0 | 7% | 0 | 0 |
| lp | 24728 | 21% | 14% | 55% | 0.8 | 4% | 834 | 521 |
| lk | 4828 | 47% | 15% | 21% | 3.3 | 3% | 46 | 0 |
| jk | 10559 | 12% | 5% | 30% | 1.2 | 2% | 388 | 217 |
| ck | 16200 | 17% | 12% | 37% | 0.7 | 2% | 318 | 24 |
| hp | 8195 | 15% | 5% | 69% | 1.1 | 2% | 7 | 0 |
| s2 | 2435 | 11% | 8% | 32% | 1.3 | 1% | 72 | 6 |
| cp | 1991 | 8% | 5% | 61% | 0.3 | 0% | 15 | 0 |
| jp | 64 | 63% | 3% | 34% | 5.0 | 0% | 16 | 0 |
| s1 | 27714 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

### maoist
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 25847 | 72% | 1% | 23% | 5.8 | 27% | 511 | 8 |
| uppercut | 24789 | 31% | 6% | 23% | 4.7 | 21% | 179 | 4394 |
| s3 | 19373 | 54% | 20% | 18% | 4.9 | 17% | 2055 | 652 |
| hk | 11595 | 49% | 34% | 7% | 4.9 | 10% | 575 | 142 |
| throw | 3553 | 100% | 0% | 0% | 13.0 | 8% | 0 | 0 |
| proj | 0 | - | - | - | 24315.0 | 4% | 691 | 355 |
| lp | 24849 | 24% | 16% | 50% | 1.0 | 4% | 804 | 435 |
| lk | 4485 | 49% | 13% | 21% | 3.4 | 3% | 50 | 1 |
| ck | 15859 | 19% | 13% | 35% | 0.7 | 2% | 370 | 15 |
| hp | 14845 | 11% | 5% | 75% | 0.8 | 2% | 21 | 0 |
| jk | 8775 | 12% | 5% | 31% | 1.2 | 2% | 296 | 181 |
| cp | 1953 | 14% | 5% | 58% | 0.4 | 0% | 26 | 1 |
| jp | 19 | 68% | 0% | 32% | 5.5 | 0% | 10 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |
| s1 | 9534 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |

### debord
| move | starts | hit% | blk% | whiff% | dmg/use | share | counter hits | air hits |
|---|---|---|---|---|---|---|---|---|
| sweep | 26076 | 71% | 2% | 24% | 5.7 | 27% | 476 | 10 |
| uppercut | 27304 | 30% | 4% | 25% | 4.9 | 24% | 159 | 4879 |
| hk | 11526 | 50% | 33% | 7% | 5.0 | 10% | 568 | 173 |
| throw | 3503 | 100% | 0% | 0% | 14.0 | 9% | 0 | 0 |
| proj | 0 | - | - | - | 45538.0 | 8% | 1214 | 624 |
| s2 | 9691 | 35% | 38% | 20% | 4.5 | 8% | 855 | 758 |
| lp | 24184 | 22% | 15% | 53% | 0.9 | 4% | 764 | 432 |
| lk | 4682 | 48% | 13% | 21% | 3.4 | 3% | 49 | 2 |
| jk | 9703 | 11% | 5% | 31% | 1.1 | 2% | 338 | 199 |
| ck | 15755 | 17% | 12% | 37% | 0.7 | 2% | 316 | 15 |
| hp | 9469 | 13% | 4% | 72% | 0.9 | 2% | 8 | 0 |
| s3 | 2655 | 15% | 50% | 8% | 1.9 | 1% | 118 | 6 |
| cp | 1943 | 10% | 5% | 63% | 0.3 | 0% | 25 | 1 |
| jp | 30 | 43% | 3% | 50% | 3.5 | 0% | 10 | 0 |
| s1 | 16099 | 0% | 0% | 0% | 0.0 | 0% | 0 | 0 |
| tech | 0 | - | - | - | 0.0 | 0% | 0 | 0 |

## Frame data (advantage assumes the hit lands on the first active frame)
| char | move | startup | active | recovery | dmg | reach px | on block | on hit | knock |
|---|---|---|---|---|---|---|---|---|---|
| khayati | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| khayati | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| khayati | lk | 6 | 3 | 15 | 7 | 50 | -8 | -2 |  |
| khayati | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| khayati | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| khayati | cp | 4 | 2 | 10 | 3 | 44 | -5 | 0 |  |
| khayati | ck | 5 | 3 | 13 | 4 | 48 | -7 | -2 |  |
| khayati | uppercut | 8 | 3 | 28 | 15 | 34 | -14 | KD | launch |
| khayati | sweep | 9 | 3 | 24 | 8 | 68 | -14 | KD | trip |
| khayati | jp | 4 | 14 | 0 | 8 | 36 | air | air |  |
| khayati | jk | 5 | 14 | 0 | 10 | 44 | air | air |  |
| khayati | s1 | 12 | 1 | 20 | 9 | proj | -6 | -2 |  |
| khayati | s2 | 8 | 14 | 18 | 12 | 50 | -16 | KD | blowback |
| khayati | s3 | 6 | 14 | 14 | 10 | 54 | -11 | KD | blowback |
| bureaucrat | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| bureaucrat | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| bureaucrat | lk | 6 | 3 | 15 | 7 | 50 | -8 | -2 |  |
| bureaucrat | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| bureaucrat | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| bureaucrat | cp | 4 | 2 | 10 | 3 | 44 | -5 | 0 |  |
| bureaucrat | ck | 5 | 3 | 13 | 4 | 48 | -7 | -2 |  |
| bureaucrat | uppercut | 8 | 3 | 28 | 15 | 34 | -14 | KD | launch |
| bureaucrat | sweep | 9 | 3 | 24 | 8 | 68 | -14 | KD | trip |
| bureaucrat | jp | 4 | 14 | 0 | 8 | 36 | air | air |  |
| bureaucrat | jk | 5 | 14 | 0 | 10 | 44 | air | air |  |
| bureaucrat | s1 | 14 | 1 | 22 | 10 | proj | -8 | -4 |  |
| bureaucrat | s2 | 9 | 10 | 16 | 11 | 54 | -10 | KD | blowback |
| bureaucrat | s3 | 10 | 10 | 26 | 14 | 54 | -20 | KD | trip |
| professor | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| professor | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| professor | lk | 6 | 3 | 15 | 7 | 50 | -8 | -2 |  |
| professor | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| professor | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| professor | cp | 4 | 2 | 10 | 3 | 44 | -5 | 0 |  |
| professor | ck | 5 | 3 | 13 | 4 | 48 | -7 | -2 |  |
| professor | uppercut | 8 | 3 | 28 | 15 | 34 | -14 | KD | launch |
| professor | sweep | 9 | 3 | 24 | 8 | 68 | -14 | KD | trip |
| professor | jp | 4 | 14 | 0 | 8 | 36 | air | air |  |
| professor | jk | 5 | 14 | 0 | 10 | 44 | air | air |  |
| professor | s1 | 11 | 1 | 20 | 10 | proj | -6 | -2 |  |
| professor | s2 | 8 | 6 | 22 | 12 | 50 | -12 | KD | launch |
| professor | s3 | 8 | 8 | 30 | 10 | 44 | -22 | KD | launch |
| maoist | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| maoist | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| maoist | lk | 6 | 3 | 15 | 7 | 50 | -8 | -2 |  |
| maoist | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| maoist | roundhouse | 11 | 4 | 20 | 13 | 64 | -10 | KD | blowback |
| maoist | cp | 4 | 2 | 10 | 3 | 44 | -5 | 0 |  |
| maoist | ck | 5 | 3 | 13 | 4 | 48 | -7 | -2 |  |
| maoist | uppercut | 8 | 3 | 28 | 15 | 34 | -14 | KD | launch |
| maoist | sweep | 9 | 3 | 24 | 8 | 68 | -14 | KD | trip |
| maoist | jp | 4 | 14 | 0 | 8 | 36 | air | air |  |
| maoist | jk | 5 | 14 | 0 | 10 | 44 | air | air |  |
| maoist | s1 | 12 | 1 | 20 | 9 | proj | -6 | -2 |  |
| maoist | s2 | 10 | 1 | 22 | 10 | proj | -8 | -4 |  |
| maoist | s3 | 6 | 20 | 16 | 9 | 50 | -20 | KD | blowback |
| debord | lp | 4 | 3 | 7 | 4 | 48 | 0 | 4 |  |
| debord | hp | 6 | 3 | 11 | 7 | 54 | -2 | 3 |  |
| debord | lk | 6 | 3 | 15 | 7 | 50 | -8 | -2 |  |
| debord | hk | 8 | 4 | 15 | 10 | 62 | -6 | -1 |  |
| debord | roundhouse | 11 | 4 | 20 | 14 | 64 | -10 | KD | blowback |
| debord | cp | 4 | 2 | 10 | 3 | 44 | -5 | 0 |  |
| debord | ck | 5 | 3 | 13 | 4 | 48 | -7 | -2 |  |
| debord | uppercut | 8 | 3 | 28 | 16 | 34 | -14 | KD | launch |
| debord | sweep | 9 | 3 | 24 | 8 | 68 | -14 | KD | trip |
| debord | jp | 4 | 14 | 0 | 8 | 36 | air | air |  |
| debord | jk | 5 | 14 | 0 | 10 | 44 | air | air |  |
| debord | s1 | 10 | 1 | 18 | 10 | proj | -4 | 0 |  |
| debord | s2 | 8 | 14 | 20 | 13 | 52 | -18 | KD | blowback |
| debord | s3 | 12 | 6 | 26 | 13 | 48 | -16 | KD | launch |

## Combo lengths (max combo per match)
1: 17276, 2: 1745, 3: 828, 4: 151

## Anomalies
None.
