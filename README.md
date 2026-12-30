# The Pythagorean Circle

![Sergeant, check this. It asks what real people would ask: who is it for, does it already exist, what does it not cover, why not use the free one.](images/hero.svg)

**Helps you find what real people would notice in your work, and the AI missed.**

## Why I made this

I wrote a maths paper called [The Infinity-Finity Paradox](https://zenodo.org/records/25600770). The idea was mine. An AI checked it for contradictions, wrote out the proofs and wrote the text from my decisions.

Then I posted it on Hacker News. [A reader there](https://news.ycombinator.com/item?id=51059427) noticed something the AI and I had both missed. My paper says how **big** a number can be, but it never says how **many** numbers there are.

The AI was good at presenting my idea. But it did not challenge my work the way a real person did.

So my question became: **how do I know what the AI got wrong?**

This repo helps you look for those missed things before you show your work to the world. Say one word to Claude, and it reads your work the way nine different people would.

## Install it

**In Claude Code**, run these two lines in a terminal:

```text
claude plugin marketplace add arsh-infinity/pythagorean-circle
claude plugin install pythagorean-circle@pythagorean-circle
```

Or paste this into Claude Code and let it do the work: "Install the plugin from https://github.com/arsh-infinity/pythagorean-circle"

**On the Claude website or app**, download [pythagorean-circle.zip](pythagorean-circle.zip) and upload it as a skill. Anthropic's [help page](https://support.claude.com/en/articles/12512180-use-skills-in-claude) shows where the button is.

## Use it: just say "Sergeant"

Open a **new** chat, add your work and say:

| Say this | What you get |
|---|---|
| **Sergeant, check this** | What real people would notice. Claude reads your work as nine different people. |
| **Sergeant army** | Nine separate helpers and one that joins their lists. It uses several times as much of your Claude allowance. |
| **Sergeant quick** | The three biggest problems and three questions |
| **Sergeant full** | A filled-in check sheet: what is proved, who did what, and what nobody has checked |
| **Sergeant found** | Save a gap that a real person noticed, and turn it into a new question |

Before it starts, the skill works out what you really need from your request. It may ask up to three short questions, and you can skip them.

It is for any work made with AI: maths, code, essays, research, plans and more.

**You don't use Claude?** Paste the prompt from [READER-QUESTIONS.md](READER-QUESTIONS.md) into any AI, or fill in the [check sheet](CHECK-SHEET.md) yourself.

## Does it work?

I took posts that real people had already commented on. A gap counts only if two or more people noticed it. Then Claude checked the same posts without seeing the comments. Both sides got the same good prompt, word for word, and one side also got the skill.

<p>
<img src="images/score.svg" width="49%" alt="Newest test: 45% of the gaps found without the skill, 69% with it in army mode">
<img src="images/tests.svg" width="49%" alt="Opus army mode 45% to 69%. Opus normal mode 21% to 42%. Sonnet normal mode 18% to 33%.">
</p>
<p>
<img src="images/readers.svg" width="49%" alt="Nine readers check your work: fan, insider, doubter, worrier, checker, looker, rival hunter, big idea reader and ordinary commenter">
<img src="images/missed.svg" width="49%" alt="12 of the 40 gaps were found by neither side">
</p>

<details>
<summary>The same numbers as a table</summary>

| Claude | Mode | Without the skill | With the skill |
|---|---|---|---|
| Opus 5.6 | army (8 posts, 40 gaps) | 45% | **69%** |
| Opus 5.6 | normal (7 other posts, 56 gaps) | 21% | **42%** |
| Sonnet 5.6 | normal (the same 7 posts) | 18% | **33%** |

</details>

These are small tests, and each side ran once. The first row used different posts, so compare the two numbers in a row, not the rows with each other. The prompt, the rules, the answers and the limits are in [tests/](tests/RESULTS.md).

**It can't find everything.** In the newest test, 12 of the 40 gaps were found by neither side. So show your work to a real person too.

## One rule

**"The AI said it's right" does not count as a check.**

## Who did what

The question, the name and every final decision are mine. Claude helped to write the files and run the tests.

## Licence

**Free to use, change and share. If you want to sell the skill, or a paid service that is mostly the skill, ask me first and pay me at least 10% of every sale.** If you sell it for $100, I get at least $10.

Using it for yourself, at work, or to check your own app or book is always free. See [SELLING.md](SELLING.md).

The licence is [MIT with the Commons Clause](LICENSE). Keep the licence text with any copy you share.
