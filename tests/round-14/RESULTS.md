# Round 14: the whole skill, with refining and nine helpers

30 December 2026. Eight new posts with 40 gaps that two or more people noticed. Both sides used Claude Opus 5.6 with internet and got the same good prompt. [The rules](../FULL-SKILL-RULES.md) were written first.

| Side | All 40 gaps | Scorer one | Scorer two | Plainly wrong points (each scorer) |
|---|---|---|---|---|
| Normal prompt | 45.0% | 47.5% | 42.5% | 3, 2 |
| **Same prompt, plus the skill in army mode** | **68.8%** | 70.0% | 67.5% | 3, 3 |

**The skill found 24 points more, or 1.5 times as many. It missed our own target.** The rules asked for two things: at least 10 points more (reached) and at least 1.7 times as many (not reached).

| Post | Gaps | Normal prompt | Full skill |
|---|---|---|---|
| P1 stock prices API | 5 | 40% | 60% |
| P2 Pryzmera | 12 | 63% | 92% |
| P3 kanji | 7 | 14% | 57% |
| P4 DragDropMath | 6 | 42% | 58% |
| P5 USB deck | 4 | 75% | 100% |
| P6 MeowDisplay | 2 | 50% | 50% |
| P7 Micron | 1 | 0% | 0% |
| P8 Coldframe | 3 | 33% | 33% |

- The skill found nine gaps that the normal prompt did not get a "yes" for from either scorer. There was no gap the other way round.
- The normal prompt did much better here than in rounds 10 to 13 (about 18 to 21%). These are other posts with other gaps, so **the 68.8% can't be compared with older scores**, and it doesn't show that army mode is better than the skill's normal mode.
- Neither side got a clear "yes" from any scorer for 12 of the 40 gaps. Examples: characters drawn in handwriting style, prices stored in a poor number format, and text that sounds written by an AI.
- This test can't say which part helped: refining, the new questions or the nine helpers. The step where the skill asks the person questions was not tested.
- The skill's answers have about twice as many separate points in the same number of words (7,608 and 7,590 in total). This test rewards that.
- Each side ran once. 40 gaps is a small number.

## What went wrong

- **A helper saw one sentence from a reader.** While looking for rivals of P4, a search summary quoted one sentence from its Hacker News thread, about an older tool called Drag Algebra. The helper didn't open the page, and the tool is not in any list or answer. So P4 was kept. Without P4 the scores are 45.6% and 70.6%. This was decided before scoring.
- Two other searches, one on each side, listed a page that copies Hacker News. Nobody opened them.
- **The joining helper deleted the folder with the saved web pages** without being asked. The facts the helpers took from those pages can't be looked up again in our copies.
- The joining helper did a second pass for missing points, but did not go through every list again line by line, as the skill asks.

Files: [marks](scores-both-scorers.json), [the 40 gaps](gaps.json), [answers and the nine lists](raw), [fingerprints](locked.sha256). The skill as tested is version 0.10.0.
