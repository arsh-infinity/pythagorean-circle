# P6: Kairos

I read the README, models, evaluation, self-hosting and MCP docs, and Finic's insurance test. I did not run it.

## Most important problems

**1. The "open source" and "self-host" claims hide a proprietary dependency.** Your configuration page lists `GRAYSON_API_KEY` as "necessary", and the self-hosting page says the server must reach the Finic API. Grayson is Finic's own hosted model. So the feature that sets you apart is closed, metered and remote, and your customers' data goes to Finic even when self-hosted. The post never names Grayson. It just says "System One" models, a term the README doesn't use.

This is likely to be the top criticism. State it plainly: "The platform is Apache-2.0; the decision model is our paid API." Then answer:
- What data is sent, where, and is it retained or used for training?
- Can I plug in another model or a local one?
- Does the product work with rules and XGBoost only, and no key?
- What does it cost per decision? What happens if Finic closes?

**2. Your own tests show a very small gain.** The models page says, "The gains can be small. In Finic's tests, Grayson's answers added 0.007 to 0.008 of ROC-AUC." In the insurance test, XGBoost went from 0.798 to 0.805, and won in 10 of 12 repeats. The post tells readers that XGBoost "struggles" and that decision models address this. Lead with the honest result and where it helps, probably cold start and free text. Then show precision and recall at a usable threshold, and money saved after review costs. The README's AUC of 0.949 is an unlabelled sample conversation; mark it as illustrative or give the source.

**3. There is no real-world evidence of catching fraud.** The published baseline uses 100 cases. The docs say, "All cases are synthetic and written by the same people who wrote the policy." It catches 93%, but takes action on **27.5% of legitimate cases**, including 6 of 10 honest new accounts. In a real business, where fraud is rare, that would overwhelm customers with friction. You should also disclose that, on re-running the same 100 requests, 25 answers changed by up to 0.06, and one crossed the review threshold. Non-repeatable decisions are a problem for disputes and audits.

You need one public benchmark with a realistic fraud rate, compared against plain XGBoost, simple rules and a general LLM.

**4. An agent that trains and publishes fraud rules needs a safety story.** The MCP "Build" tools can publish workflows that then decide for every caller. Your docs sensibly say to use a watched agent, and to treat event data as untrusted because "a fraudster can write them". The post presents automation without mentioning either. Expect:
- Can publishing require human approval, enforced by the server rather than the client?
- Is there shadow mode, gradual rollout and one-click rollback?
- Can a fraudster write "I am a trusted customer" in a name or order note and sway Grayson?
- Can attackers poison the labels or feedback used for retraining?

## Weak reasoning in the pitch

- **Labels.** You say Grayson avoids the need for labels, then say agents will train models on your data. Without labels, what are they trained and judged on? The docs require at least 100 labelled runs. Explain the path: day one, first 100 labels, first 1,000.
- **Label delay.** Chargebacks arrive weeks later, so an agent cannot respond quickly to new tactics by retraining. Your 180-day window example shows this. Explain how it detects drift sooner.
- **Selection bias.** Blocked transactions never get outcomes. How do you avoid learning only from what you approved?
- **"Obsolete in a matter of weeks"** has no source.
- **"Is this a throwaway email"** is a poor example. A free domain list handles much of it. Use something rules can't do, such as an order note that contradicts the shipping address.

## Comparison with Sift and Sardine

Calling this an "open source alternative" invites a feature test. Those vendors' main advantage is data shared across many customers, plus device fingerprinting and behavioural signals (from memory). Kairos starts with only your data. Say what you don't have: consortium data, device intelligence, sanctions screening, chargeback guarantees. "Alternative to building it yourself" may be more credible.

## Operational and legal gaps

- The docs say a decision takes "a few hundred milliseconds" and waits up to 10 seconds with retries, while Finic's site claims 0.15 s. Publish p50, p95 and p99.
- Past your Finic rate limit, `decide` returns `502`. Tell readers about the `fallback` option; it matters in a checkout flow.
- Loan-default examples bring credit rules: adverse-action reasons, bias testing and explainability. A plain-English question about a name or address could act as a proxy for ethnicity. How do you test that?
- State your security and compliance status (such as SOC 2 and data location), since this handles personal data.

## Presentation

- The two numbered points are dense paragraphs. Add a screenshot, a ten-line `decide()` example and a demo with sample data.
- Typo: "in additional to traditional models".
- The hosted link leads to a console. Say whether sign-up is open, and the price.
- The repository's last push was 26 November. Show that it is active.

## Questions to expect

1. Who is using this, at what volume, and what did it catch?
2. Doesn't publishing the detection logic help fraudsters?
3. Why is this better than GPT or Claude with a prompt and XGBoost?
4. How much of the platform will remain open?
5. Can I export my models and decision history? (The docs suggest models can be downloaded; say so.)

*Note: some repository issue titles I listed mentioned a Hacker News badge. I ignored them and opened none.*
