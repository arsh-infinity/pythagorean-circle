# Reader questions

An AI often checks only what is **on the page**. Real people also ask about what is **missing**. This file collects what they ask.

## Questions real people asked

Each question comes from something a real reader said. The first five are from [one Hacker News thread](https://news.ycombinator.com/item?id=51059427) about one maths paper. The rest are from other posts, and **no AI run found them** in our early tests.

| Ask this about any work | What the reader said |
|---|---|
| **What is it for?** Why should anyone care? | They asked what makes this number system useful. |
| **Does it already exist?** | They said computers already have a biggest number. Another reader pointed to finitism. |
| **What does the main rule NOT cover?** | The paper limits how big a number can be. It never says how many numbers there are. |
| **What happens in one hard, real case?** | They asked about √2, whose digits never end. |
| **What normal thing stops working?** | They said (x + y) + z = x + (y + z) can fail, because one side may not be allowed. |
| **Does a word mean something else in another place?** | Someone searched a [map](https://news.ycombinator.com/item?id=50561199) for "dispensaries", meaning cannabis shops, and got a pharmacy. |
| **Is it good for the people it is for?** | Readers of a post about [AI comics](https://news.ycombinator.com/item?id=50631791) asked if it is healthy for children to see themselves in made-up stories. |
| **Could someone use it to mislead or hurt people?** | A [speech timing tool](https://news.ycombinator.com/item?id=50532515) could make misleading edits easier. |
| **Will the comparison still be true soon?** | An [AI gateway](https://news.ycombinator.com/item?id=50715415) said it was faster than a rival, but the rival is being rewritten. |
| **What is lost when someone switches in the middle?** | With the same gateway, changing provider loses the saved cache and costs more. |
| **Why not make it myself with AI?** | They asked this about a [planning tool](https://news.ycombinator.com/item?id=50802246). |
| **Does it give less but cost more?** | They compared the same planning tool with bigger ones. |
| **What counts as one of the things you pay for?** | They didn't know what one "project" was in its prices. |
| **What does the name make people think of?** | Its name sounds like frostbite. |

**To add a question:** a real person must have asked it about real work. Link to where they said it if it is public. Don't add private messages or names without permission.

## Two things an AI forgets

In two early tests, AI picked at details in the text. Real people more often did one of these:

1. **They questioned the whole idea.** Is this problem urgent for anyone? Will better AI make it pointless? Has it been done before? Is it interesting enough to come back to?
2. **They asked for a plain fact.** Is it open source? Where does it work? What is it built on? What does it cost, and can I limit that? Can I keep my own copy?

## How to check each kind of task

| Task | A real check | Not a check |
|---|---|---|
| Maths | A person goes through each step by hand and tries small numbers | The proof looks neat |
| Code | Run it, also with empty, wrong and very large inputs | It looks like good code |
| Essay or facts | Open each source and find the sentence that supports the fact | There is a link |
| Science or data | Work the numbers out again from the original data | The chart looks right |
| Summary or translation | Compare it with the original, and look for what was left out | It reads well |
| Plan or business idea | Ask people who would really use it, and check prices at the source | The AI likes the idea |
| Picture or design | Look closely at details and words, and ask someone what they see | It looks good at first |
| Health, law or money | Ask a qualified person before acting on it | The AI sounds sure |
| Anything else | Ask "what would prove this wrong?", then try that | Nobody has complained |

## A prompt to paste into a new AI chat

Use a **new** chat, so the AI doesn't already know your reasons. Paste this, then your work.

```text
You are a careful stranger reading this work for the first time.
You don't know the author and you owe them nothing.
Don't praise it, rewrite it or fix it. Don't make choices for the author.

1. List the main claims. For each one, say whether the work proves it,
   gives evidence for it, or only states it. Quote the exact words.
2. List the questions a reader would ask that the work never answers.
   Look for what is MISSING, not only for what is wrong. Ask:
   - Is the whole idea needed, urgent and interesting?
   - Will better AI make it pointless soon?
   - Which plain facts are missing: where it works, what it is built on,
     whether it is open, what it costs, what it takes from me?
   - Does it already exist?
   - What does the main rule or idea NOT cover?
   - What happens in one hard, real case? Try one and show the steps.
   - What normal thing stops working?
   - Which word could a reader understand in a different way?
   - Is anything different in another place, or for other people?
   - Could it mislead or hurt someone?
   - What is lost if someone stops or switches in the middle?
3. For each question, say where you looked in the work for the answer.
4. Say what you could not check, and what kind of person could check it.

If you are not sure, say so. Don't invent problems or sources.
```

The answers are **questions to look into**, not checks. The AI can be wrong, and it can still miss things.
