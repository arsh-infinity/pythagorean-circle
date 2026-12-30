# P3: Kanly

I read the README, the content instructions, parts of the source and seven kanji records from the public API. I opened the start screen but did not complete a learning session.

## Most important

1. **The post doesn't say the teaching content was written by a language model.** Your README does: keywords, stories, example words and part trees are "written by a language model per kanji" and checked against JMdict by a script. The post says you "created one (standing on the shoulders of giants of other projects)". The in-app About page, as I read its source, doesn't mention it either. This will be the main discussion if someone else finds it. Say it in the post and in the app, and name the model.

2. **The automated check cannot cover what is most likely to be wrong.** JMdict can confirm that a word, reading and gloss exist. It cannot confirm that a story is historically true, that a keyword is well chosen, or that a part's role is right. Say how many cards a fluent reader has reviewed. If the answer is "a few", say so and add a "report this card" button.

3. **"Understanding their parts" mixes three different things.** Parts can carry meaning, carry sound, or just be shapes left over from simplification. Your README knows this and cites Outlier Linguistics on folk etymology. The title doesn't. Examples from your data:
   - 東 is shown as 木 + 日, with the story "The sun rising behind a tree", labelled a mnemonic. That is a well-known popular story rather than the accepted origin (from memory).
   - 漢 is split into 氵, 艹, 口 and 夫, but its story mentions only the river. Three of the four parts are left unexplained.
   - 語 is told as "Words about I: telling one's story", labelled a mnemonic, although 吾 is marked as phonetic in your own data. The more useful lesson, that 吾 gives the sound ゴ, is missing from the story.

   Cards do mark stories that aren't origins, with a small "mnemonic" tag. Explain that tag to beginners, and make sound parts just as visible.

4. **There is no evidence that it teaches.** "Helpful for my girlfriend" is a nice detail, not a result. You have an adaptive model that predicts recall; show whether its predictions match real answers, even for two or three users.

## Unclear

- **Who is it for?** The post starts with travel basics, then says it suits someone who speaks Japanese well. The app covers all 2,136 jōyō kanji. A traveller needs perhaps a hundred signs and menu words. Say directly: "for people who can read kana and want to read kanji".
- **What a session looks like.** Describe one: a new kanji is a quiz first, meaning and then reading, then its card. Quizzing before teaching is unusual and will feel like failing to beginners. Explain why you chose it.
- **"Adaptive way to adjust to your knowledge"** hides the interesting part. The README explains separate estimates for meanings and readings, which is useful for people who know Chinese. That belongs in the post.
- **How it differs.** Readers will compare it with WaniKani, Anki, Heisig's *Remembering the Kanji*, KanjiDamage and jpdb. One sentence on each of the closest two would help.

## Learning design questions

- Four-option quizzes reward recognition and guessing: a quarter are right by chance. Does the placement model correct for that?
- There are no fixed review dates; reviews compete with new cards. How does a learner know they are finished for today? Many people rely on that.
- Is there any writing practice? Stroke order is shown, but looking isn't recalling.
- Can users see or change a wrong keyword? They can add their own mnemonic, which is good; mention it.
- Is vocabulary taught in sentences anywhere, or only as single words? The reader feature partly answers this and isn't mentioned in the post.

## Practical risks

- **Progress lives only in the browser.** Clearing site data or changing phones loses it, and some browsers remove site storage after a period of inactivity (from memory). For a course of 2,136 characters that takes months, a manual download is weak protection. Remind users to export, and consider optional sync through a file.
- **Licensing.** The README lists sources under CC BY-SA, GPLv2, Apache and others, with derived data under CC BY-SA. Be ready to explain how the GPLv2 decomposition data and CC BY-SA content fit together, and make sure credits are visible in the app itself.
- **"In the spirit of Hanly".** The post says you "adapted the idea". State whether you contacted its author, and that no Hanly content was copied, if that is true.

## The post itself

- The kana app, the e-ink display and the travel story compete with the main point. Move the first two to the end.
- "Beware, some mnemonics are idiosyncratic, or refer to my native Polish" is about a different project but reads as a warning about this one.
- "Polished it to my visual preferences" tells readers nothing. One card screenshot, such as 照 = 昭 + 灬, would explain the product immediately.
- Correct "surprise, it is helpful for my girlfriend" to something specific: what did she learn or fix that she couldn't elsewhere?

## Questions to expect

- Which model wrote the cards, and what error rate did you find?
- Can I import from WaniKani or Anki, or export to Anki?
- Why frequency order instead of simple-to-complex order?
- Will there be versions for names, or kanji beyond the jōyō list?
- Does it work fully offline once installed?
