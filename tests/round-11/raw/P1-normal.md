# P1: ML News

I read the live site, the example paper's abstract, its explainer deck, the Vending-Bench 2 page, the sources page and llms.txt.

## Most important problems

**1. Your showcase explainer misstates the paper.**
- The deck says the method beats Gemma Scope and Llama Scope "in 581 / 600 checks using 0.003% of the tokens".
- The abstract reports two separate results. The 581/600 figure is against 20 public checkpoints. The 0.003% figure belongs to a different test: a 120/120 sweep over four Gemma depths from 8,192 articles.
- The deck merges them into one stronger claim that the paper's abstract does not make.
- It also drops the abstract's caveat of a "clean geometric division" between what word-anchored coordinates capture and what SAE features capture. The reader is told instead that "You don't need to train a giant dictionary to read an LLM".

This is the example you chose, and you say you are still learning ML. Expect the question: "If the hand-picked one is wrong, who checks the rest?" Fix the deck, or lead with one you have verified line by line.

**2. There is no visible quality control for AI-written explanations.** The site lists about 65 explainers. Beginners are the audience least able to spot a mistake. The post does not say:
- which model writes them;
- whether it reads the full PDF or only the abstract (every number in this deck appears in the abstract);
- whether anyone reviews them, or how to report an error.

Put an "AI-generated, not reviewed" label, the model name and a "report an error" link on every deck. Link each number to its place in the paper.

**3. The deck does not deliver "very simple".** It has five slides but still uses "sparse signed word coordinates", "full-code swaps" and "78.7%–82.3% of flips at >99.6% precision" without explanation. That is the abstract compressed, not taught. Try one worked example, a glossary, and one slide on "why this might be wrong". Test it on a non-expert.

**4. It looks like a community site, but there is no community.** Every one of the 30 front-page items I saw had exactly 1 point. Vote arrows, submit and login suggest human ranking, but in practice the order looks chronological and agent-chosen. "Hacker News for ML" sets an expectation you do not meet, since people go there for votes and comments. Call it an "agent-curated ML digest", or explain how ranking works.

## Leaderboard and data problems

- **Open/closed labels look wrong.** The Vending-Bench 2 page marks Qwen3.6 Plus as "Open". Search results, including Epoch AI's listing, describe it as closed-weights and API-only. Qwen3.6 Max Preview is also marked "Open"; check that too. These errors could corrupt your "#1 open weights" claims.
- **The eval explanation is thin.** "How is Vending-Bench 2 graded?" is answered with "standardized harness prompts and scored against automated verification suites". That is generic filler. The score is a dollar balance from a simulation, and the page should say so.
- **Provenance is weak.** I found no source name or link in that page's text, no run date and no variance. llms.txt credits Epoch AI for evals; say so beside every table.
- **OpenRouter traffic is not the market.** It covers one router's customers and excludes direct API and enterprise use. llms.txt calls it "token market share". Rename it.
- **Traffic changes crowd the news.** Several front-page items are "Model X +51.5% WoW on OpenRouter". These are auto-generated statistics, tagged inconsistently as "Release" or "Eval". Move them to the dashboard.

## Missing or unclear in the post

- **Selection criteria.** arXiv gets a flood of ML papers daily. Why these? The sources page lists 27 publications. Say whether agents discover new sources or only poll that list, because "content discovery" implies the former.
- **Your relationship to SmallDocs.** Every explainer lives on smalldocs.org and carries promotion for it. If it is your product, disclose it. Otherwise readers may see the news site as a funnel.
- **Motive and money.** The footer has "Advertise". State the plan and what it costs to run.
- **The explainer link in the post is truncated** ("simple-visual-e..."). Check that it works when posted.
- **The dashboard links use query strings** (`?eval=`, `?mltab=`). With JavaScript off, both returned the ordinary front page. You have clean pages at `/eval/vending-bench-2` and `/traffic`; link those.

## Design and focus

The site spans papers, opinions, podcasts, evals, pricing, traffic, releases, model comparison, labs and chat. The footer lists dozens of destinations. A newcomer cannot tell what to do daily. Choose one promise, such as "five papers a day you can understand", and demote the rest.

## Questions to expect

1. Why not use alphaXiv, Hugging Face Papers, or an RSS reader plus my own chatbot? (Alternatives from memory.)
2. What is your measured error rate on, say, 20 explainers checked by someone with expertise?
3. Is this more AI-generated content about AI, spread across several near-identical sites?
4. Do authors get a correction or opt-out route?
5. What did you learn from building it? That may be your most interesting story, and the post barely tells it.

## Before posting

Correct the example deck, audit the open/closed labels, add AI labels and sources, disclose SmallDocs, and replace the "Hacker News for" tagline.
