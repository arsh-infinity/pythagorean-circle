# P4: DragDropMath

I opened the home page and the first lesson, and read the lesson text and rules in the site's code. I did not work through the chapters or test on a phone.

## Most important

1. **Your main learning claim is unproven, and there is a serious argument against it.** You say learners feel what's right "without experiencing (and so learning) wrong moves". Many teachers believe the opposite: students learn by making a mistake, seeing why it fails and correcting it. If wrong moves simply don't happen, a student can jiggle symbols until something sticks, reach the goal and understand nothing. On paper nothing will stop them from writing the wrong line. Present this as a hypothesis from your own experience, and say what would test it.

2. **A blocked move needs an explanation.** Your About text says "a wrong move simply doesn't happen". For a learner, a term that snaps back is ambiguous: is it illegal, did I miss the target, or is the app not able to do it? Even a short optional "why not?" would turn a dead end into a lesson.

3. **You don't mention earlier work, and readers will.** Graspable Math lets users drag algebra notation and has published research behind it; DragonBox teaches algebra by moving objects. One randomised study of more than 3,600 seventh-graders compared a Graspable Math-based game, DragonBox and online problem sets ([study](https://pmc.ncbi.nlm.nih.gov/articles/PMC10125888/)). Name them, say what you do differently, and use that research. Silence will look like you didn't check.

4. **"Moving" symbols can teach the wrong idea.** Dragging a term over the equals sign and watching its sign flip is the shortcut many teachers try to avoid, because students remember "it changes sign when it crosses" and forget that the same operation is applied to both sides. Your lesson text does explain "do the same thing to both sides". The gesture shows something else. Consider an optional view that displays the intermediate step: x + 3 − 3 = 10 − 3.

## Who is it for?

- "Learn math by feel" is too broad: the 13 chapters are algebra, from rearranging terms to quadratic equations. Use "Learn algebra by feel".
- The post speaks about your PhD intuition, while the lessons start at 4 + x. An expert who has built intuition over 20 years and a 12-year-old who hasn't are different users. Your intuition came after years of practice with understanding; the tool gives the motion first. Address that gap directly.
- State an age or school level, and whether it introduces topics or only provides practice.

## What to check

- **Conditions.** The code handles some of these carefully: dividing by a letter requires a stated non-zero condition. Expect mathematicians to try cancelling x/x, squaring both sides, √(x²), logarithms of negative values and inequalities multiplied by a letter. Test these through the custom exercise maker, which accepts expressions you didn't write.
- **Equivalent answers.** If the goal is to match a given form, does the app accept 2 + x where the goal is x + 2? Say so in the instructions.
- **More than one route.** Is a short solution distinguished from a long one? Without that, there's little feedback on strategy, which is the difficult part of algebra.
- **Discoverability.** There are dozens of gestures: drag, drop, tap a sign, tap a middle term, pull a factor out. That is a new notation to learn on top of algebra. A complaint like "I knew the maths but not the gesture" is likely.

## Accessibility

In the page's accessibility tree, the expression in the first lesson appears as an unlabelled image with loose symbols, and I found no reading of it as an equation. A blind student gets nothing usable, and I saw no keyboard alternative to dragging. Schools often have to meet accessibility requirements, so teachers will ask. At minimum, provide a text version of the current expression and a list of allowed moves that can be chosen by keyboard.

## Missing from the post

- **A picture.** The product is movement, and the post has none. Add a 10-second clip of one equation being solved.
- **A direct link to one good exercise,** not just the home page. x + 3 = 10 would show the idea in seconds; the first lesson, swapping 4 + x, undersells it.
- **"Mind's eye" mode.** The site offers exercises where you predict instead of drag. That may be your best answer to criticism 1, since it asks for the result without the guard rails. The post never mentions it.
- **Transfer to paper.** What should a learner do after a chapter to check they can solve it unaided?
- **Source code.** Say whether it is open. A free tool with no accounts leads people to ask how it will be maintained.

## For teachers

- Exercise sets are stored inside the link, and progress stays in the student's browser. So how does a teacher see who finished? If they can't, say it plainly.
- Shared school computers often clear browser data, which would delete progress. You offer saving to a file; mention it in the post.
- Can teachers disable shortcuts, so that a class learning expansion can't combine everything in one tap?

## Mobile

"There may still be some rough edges" on mobile is a problem for a dragging app: many readers will open it on a phone first, and fingers cover small exponents. Either fix the most common issues before posting, or tell phone users what works now.

## Questions to expect

- How is it different from Graspable Math?
- Have any students used it, and did they do better afterwards?
- Which moves are deliberately left out?
- Can I type my own equation?
- Will it be translated? Notation differs between countries.
