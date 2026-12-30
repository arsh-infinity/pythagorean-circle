# ML News: review (checked 30 December 2026)

**1. "Hacker News for ML" promises a community I couldn't see.** Every story I saw on the front page had a score of 1. The list looks like a machine-filled feed with voting controls attached. Either call it what it is (a daily agent-curated ML digest with explainers and eval tracking) or expect "where are the users and the discussion?"

**2. The explainer for your own example gets the headline result wrong.** The SmallDocs page for "Words as Coordinates" says the method beats Gemma Scope and Llama Scope in 581/600 checks using 0.003% of the tokens. The arXiv abstract attaches those to different experiments: 581/600 is the total across three evaluation protocols, while the 0.003% (8,192 articles) belongs to a separate 120/120 sweep across four Gemma depths. Someone who knows SAEs could find this in minutes, and it undermines every other explainer. Fix it before posting and spot-check more.

The same page also:
- presents a single-author preprint's claims as settled ("this paper's twist… beats"), with no "authors report";
- compresses the causal result into a line about "flips" that a newcomer cannot understand;
- drops the abstract's qualification that concentrated cross-word SAE features behave differently from the word-anchored ones;
- never defines several terms in its slides, although its audience is non-experts.

**3. Nothing tells readers how much to trust the explainers.** I saw no statement on that explainer that it was AI-generated or whether anyone checked it against the paper. Add a visible label, the model used, a "report an error" link, and a note on whether the agent read the full PDF or only the abstract.

**4. The selection method is missing.** "Interesting" by what standard? Which sources are watched, how are items ranked when everything has one vote, how many are dropped, and do you review anything by hand? This is the main thing separating it from any other aggregator.

**5. Auto-generated traffic items dilute the feed.** At least four of the first 30 entries are week-over-week OpenRouter token movements (Muse Ember, MiniMax, Tencent, Perplexity). Some are tagged "Release" or "Eval" although the headline is a usage change. You already have a traffic page; keep these there, or make them filterable and correctly labelled.

**6. The eval dashboard needs attribution and a reason to exist.** The site says its scores sync from Epoch AI; the post doesn't. Say so, and say what you add (explainers, examples, history of leader changes). Expect:
- Why not just use Epoch?
- Are scores comparable across labs, harnesses and reasoning settings?
- Saturated benchmarks (Mock AIME shows 100% for both the leader and the best open-weights model): why are they still featured?

**7. OpenRouter "traffic + spend" can be misread.** It covers one router, not the market (direct API and subscription use are absent, from memory). State that on the page, and say whether spend is reported by OpenRouter or estimated by you from list prices.

**8. Participation has friction.** Submitting requires a Google sign-in, shared across your Trader, Venture, ML and F1 news sites. Privacy-minded readers will object to Google-only login and cross-site accounts. Offer another method or at least explain it.

**9. The post undersells the useful part and oversells the framing.** "I'm learning ML and having fun" is honest, but then readers will ask why they should trust your agents to teach them. Lead with one concrete use: what a person gets on a Tuesday morning in two minutes. The trading and venture sites are a distraction here and suggest a content-site template being cloned.

**Questions to have answers ready for**
- How is this different from Hugging Face Daily Papers, alphaXiv or an ML newsletter (from memory)?
- What does it cost per day to run, and which models do the research?
- How do you stop agents from surfacing SEO junk or vendor marketing as "education"?
- Do authors and podcast owners mind the summaries?
- Is SmallDocs yours? The explainers live on that domain, with its editor and export controls around a short summary. If it is yours, disclose it; if not, what happens to the explainers when it goes away?

I did not test the chat page, the submission flow, the eval examples or mobile layout.
