# Round 13: the skill on Claude Sonnet 5.6

30 December 2026. The same seven posts and 56 gaps as [round 11](../round-11/RESULTS.md), with internet. [The rules](../SONNET-RULES.md) were written first. Both sides were new runs on Claude Sonnet 5.6, and their records show that model.

| Side | All 56 gaps | Six smaller posts (13 gaps) | Subvocal (43 gaps) | Plainly wrong points (each scorer) |
|---|---|---|---|---|
| Normal prompt | 17.9% | 7.7% | 20.9% | 1, 1 |
| **Same prompt, plus "use the pythagorean-circle skill"** | **33.0%** | **42.3%** | **30.2%** | 0, 1 |

- **It works on Sonnet 5.6 too: 15 points more** (1.8 times). The rules asked for at least 10.
- The skill was version [0.9.0](skill-tested), in its normal mode, with one Claude.
- In [round 11](../round-11/RESULTS.md) the skill found 42.0% on Claude Opus 5.6. Other scorers marked that round, so the two can be compared only roughly.
- The skill leads to many short points and a normal prompt to fewer, longer ones. This test rewards short points. Both sides wrote about the same number of words (4,957 and 4,831).
- 43 of the 56 gaps come from one post, and each side ran once.
- **One rule was broken without effect.** The normal side downloaded the company's own launch text for Subvocal from ycombinator.com, which was off limits. It had no readers' comments, so the post was not dropped.
- Lines that would show which side used the skill were removed before scoring. The two scorers agreed on 99% of the marks.

Files: [marks](scores-both-scorers.json), [answers](raw), [the skill as tested](skill-tested), [fingerprints](locked.sha256).
