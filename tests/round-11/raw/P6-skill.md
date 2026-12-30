# Kairos: what readers will notice

I read the README, overview, model and self-hosting docs, and finic.ai. I did not run it.

## Most important
- The key part isn't open. The decision model, Grayson, is Finic's own and runs through its API.
- Self-hosting needs a `GRAYSON_API_KEY` and internet access to Finic. The post never says so.
- Readers will call it an open client for a paid model. Say it before they do.
- Can I use another model, a local one, or none at all?
- Self-hosted still means customer events go to Finic. What is sent, stored or used for training?
- If Finic is down or I pass its limit, `decide` returns a 502. Do payments stop or go through?
- "System One" decision models: what is that? The term is unexplained, and the post doesn't name Grayson.
- No results in the post: no accuracy, false positives, speed or cost.

## Does it catch fraud?
- "Is this a throwaway email" doesn't need AI. Domain lists already do it.
- Give an example only a language-type model could catch.
- Compare with plain rules, XGBoost alone, and a normal LLM on public fraud data.
- The README's ROC-AUC 0.949 and 0.930 appear in an example chat. Are they real?
- With rare fraud, ROC-AUC flatters. Show precision and recall at a real threshold.
- finic.ai's "13% fewer mistakes" comes from one unnamed company. Can anyone check it?
- Which kinds does it handle: stolen cards, account takeover, fake accounts, mules, refund abuse, friendly fraud?
- Sift and Sardine sell shared data across many customers. An empty Kairos has none.
- Device fingerprinting, IP reputation, email age and phone checks: included, or must I buy them?
- "Links are one hop", say your docs. Fraud rings often go further.

## Fraudsters adapt to this too
- The code and docs are public. Does that help attackers more than defenders?
- Names, addresses and notes go to the model. Can someone write "this order is safe" there?
- Attackers can test small changes until one passes. Do you detect probing?
- Chargebacks arrive weeks or months late. How can an agent retrain faster than labels arrive?
- Blocked orders never get a label. How do you avoid learning only from what you approved?

## Letting an agent tune it
- Can Claude Code publish a model that blocks real customers, with no human approval?
- The README's example says "publish it if it wins". Risk teams will hate that default.
- Where are approval, staged rollout, rollback and an emergency stop?
- Your docs say there is no shadow mode. Fraud teams consider that basic.
- They also say there is "no threshold tuning". That clashes with "always tuning on your data".
- Try enough variants and one wins by luck. Is the final test set reused?
- Can the coding agent read personal data through MCP, and send it to its own provider?
- Who is responsible when an agent's change costs money?

## Reliability
- Your docs: the same 100 requests sent twice, 25 changed, by up to 0.06.
- So a customer near the limit may be approved once and blocked next time. Explain that.
- Typical time is "a few hundred milliseconds". What is p99, and is it fast enough for card approval?
- How many decisions per second can one server handle?
- What happens when Grayson gets a new version? Scores and thresholds may shift.
- Default limits, 0.9 to block and 0.5 to review, are called placeholders. Warn new users.

## People and law
- A blocked person needs a reason and a way to appeal. Is there one?
- Names, addresses and countries can stand in for ethnicity. Did you test for bias?
- GDPR limits fully automatic decisions; credit has its own rules. Which uses are unsuitable?
- "Every decision says why" shows question scores, not proof that the answers were right.
- Where is data stored, for how long, and can one person's data be deleted?
- Is there an audit trail that a bank or regulator would accept?
- finic.ai shows SOC 2 and ISO 27001. Do they cover hosted Kairos?

## Rivals
- Marble is a self-hostable real-time fraud and AML decision engine. It is missing from your comparison.
- Tazama is open source for transaction monitoring, under Linux Foundation Charities.
- Stripe Radar is already there for many small shops. Why add this?
- Also expected: Jube, Unit21, Alloy, Feedzai, Castle, Fingerprint (from memory).
- "Alternative to Sift, Sardine" sets high expectations. List which features you lack.
- Why not ask any LLM the same questions and feed the answers to XGBoost myself?

## Who is it for?
- Small firms have no fraud team or labels. Large ones won't trust a new platform with payments.
- "Requires a large data science/ML team" is overstated. Many teams run on rules and analysts.
- Who already uses it on real transactions, and at what volume?
- Integrations: Stripe, Adyen, Shopify, Segment, Snowflake, Kafka? Shopify currently means contacting you.

## Price and future
- What does hosted Kairos cost, and each Grayson call? finic.ai says $0.11 per 1,000 decisions.
- Is that the self-hosting price, and can it change?
- What stays free if Finic changes direction or is bought?

## Presentation
- The hosted link opens a console app. Newcomers need a demo with sample fraud data.
- No screenshot or video in the post. One decision with its reasons would explain it.
- "In additional to" is a typo in the first point.
- The two numbered points are long. Lead with one fraud case, from event to decision.

An AI made this list, so show your work to a real person too. For the check sheet, ask for **full**.
