# P3: Klad

I read the README, licence, website and pricing page, and viewed the sample scene. I did not build it.

## Most important problems

**1. The post is out of date and contradicts your own site.** Check every time-sensitive line:

| Post | What I found |
|---|---|
| "I plan to sell pre-built binaries later" | klad.studio already sells them: €29 personal, €79 per seat yearly for companies |
| Pixel art is "coming up next… this weekend" | The README documents a full pixel-art mode |
| Adobe MAX "this week" | It ran 10–12 November |
| Fable 5.2 "came out on Monday" | Your ML-savvy readers will know it is weeks old |
| Windows works "perfectly fine" per reports | The pricing page calls it "early alpha", with no confirmed GPU support; it may fail to open on laptops with integrated AMD graphics |

The first and last matter most. Not mentioning that a paid version is on sale looks evasive, and the Windows line will produce angry bug reports.

**2. The licence summary is too soft.** "Free for individuals and small companies" omits:
- You may not distribute the app, modified or not. Changes may only be sent back to Indicode, under a CLA.
- The limit is €500,000 in revenue, counted across related companies. Above it, each user needs a yearly seat.

So nobody can maintain a fork if you stop. State the threshold and this restriction in the post. Expect "why should I contribute free work to a product you sell?" Also clarify the Aseprite comparison: say exactly which parts of its model you copy.

**3. The central claim is not proven.** You say agents can paint with "actual brushes" and that this beats image generation. The post includes no image, prompt, time or cost. The sample night scene in the README is attractive, but it is clean outlines, flat shading and gradients. It looks like vector illustration, which is precisely what you say you are improving on. Sceptics will ask what the brush engine adds.

Show:
- one prompt, the unedited first result, stroke count, minutes, tokens and cost;
- how much human steering the showcase pieces needed;
- a painterly piece (oil, smudge) made by an agent;
- the same brief done with SVG and with an image model;
- a failure.

"Depends on the agent" is honest but gives people nothing to calibrate on. Test two or three models, including a cheap one.

**4. "Editable strokes" does not equal easy editing.** If a face has hundreds of strokes, moving one is easy but changing the pose is not. Does the agent name and group parts sensibly? What happens to shading when the line beneath moves? Demonstrate a realistic revision, such as "turn the head slightly", not only recolouring a leaf. This is where artists will decide whether the output is useful or a pile of fragments.

## Unfair or fragile framing

- "Your only options right now" are image models or vectors. That is too absolute. Krita and Blender have Python scripting, Aseprite has Lua and a command line, and people already connect agents to them (from memory). Image models also support masked and instruction-based edits, so it isn't "roll the dice every time". Say what those tools can't do, rather than that they don't exist.
- "Same core idea" as Adobe is a borrowed comparison. Adobe's version edits existing professional files. Can Klad import a PSD with its layers? The README lists PSD export; say plainly whether import works.
- "Every function" is available through the CLI is a testable promise. Someone will find the exception.

## Missing technical detail

You promise a technical discussion but give no hook. Add two or three facts:
- How are strokes re-rendered when an early one changes under later smudges? What is cached?
- How large are files, and how slow is editing, at 1,000, 10,000 and 100,000 strokes?
- How does "infinite undo" affect disk use?
- How does the agent see its work: image exports, stroke JSON, or both? What does each look cost in tokens?
- What happens when a human and agent edit the same layer at once?

Also mention safety. The pitch tells people to point Claude at a repo, build it and load its skills. Security-minded readers will want to know what gets executed, and what the installer changes.

## Friction

The try-it path is a source build, which the README puts at about ten minutes, with Rust and `just`, plus C++ build tools on Windows. Many artists and game developers will stop there. A browser replay of a drawing being painted, or a downloadable sample, would let people judge first. Put the hero GIF or a 60-second video at the top of the post.

The README is also very long, and calls the product "early" while the site shows version 1.0.6. Pick one maturity message. Linux users should be told in the post that tablets give **no** pressure, not that it "needs some work".

## Questions to expect

1. Is this for artists, or for developers who don't want to pay one?
2. Can it match my existing game's style across 50 assets?
3. Is the output "AI art" under Steam or marketplace disclosure rules?
4. Will files open in five years? The README says the format "still moves".
5. How is animation quality judged beyond the sample walk cycles?
6. Who else maintains it? I saw two contributors.

## Before posting

Update the stale lines, disclose the paid version, correct the Windows status, and lead with one unedited example including its cost. Shorten your closing request to a single question.
