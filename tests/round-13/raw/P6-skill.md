# Kairos: what readers will catch

## Fix before sharing

1. **The key model isn't open source.** Self-hosting requires a `GRAYSON_API_KEY`; the server calls Finic's hosted model. "Open source alternative... You can self-host" will be called misleading.
2. **Data leaves "self-hosted" systems.** Say which fields go to Finic, retention, training use, region and subprocessors.
3. **Picking the best variant still needs labels.** Docs require at least 100 labelled runs, with both outcomes in each part. The post doesn't say.
4. **Big gaps are only in your docs:** no shadow mode, no threshold tuning, and scores aren't repeatable.
5. **An agent can publish rules that block real customers.** Your MCP docs say a person should watch it. The post implies autonomy.

## Wrong or weak

- Docs: 25 of 100 repeated requests changed, by up to 0.06.
- Near a threshold, the same order can be approved once, reviewed next.
- Default 0.5 and 0.9 thresholds are called "placeholders".
- "Open source alternative to Sift, Sardine": where is feature parity?
- Sift's cross-customer network addresses cold start (from memory). You don't.
- Device links are only "one hop"; fraud rings often need more.
- Decisions read only the latest 2,000 events per subject.
- Self-hosting lists no sign-in rate limit, password reset or email verification.
- "Throwaway email" is a weak example: domain lists solve it cheaply.
- "Fraudsters" defeat rules "in a matter of weeks": evidence?
- "Typically this takes a large data science/ML team": overstated for small firms.
- Letting agents retrain doesn't solve delayed chargeback labels.
- "System One" is unexplained; README calls the model Grayson. Pick one.
- Typo: "in additional to".

## Missing or unclear

- **No accuracy evidence in the post.** Precision, recall, false positives, on what data?
- How does Grayson compare with a cheap general LLM or rules?
- Latency at p50 and p99, inside login or checkout?
- What happens when Finic's API is down: approve, review or block?
- Without a `fallback`, `decide` throws on failure. Say so.
- Price? finic.ai quotes $0.11 per 1,000 decisions; the post says nothing.
- Are probabilities calibrated on *my* population?
- Can attackers prompt-inject the model through names, addresses or notes?
- Can hostile event text steer the agent editing rules?
- Approval, diff, rollback and audit for published changes?
- How do you stop agents overfitting through repeated experiments?
- Rejected transactions never get labels. How is that bias handled?
- How do you detect drift and alert someone?
- Bias by name, country or address: how tested?
- Are reasons actual causes, or just answered questions?
- GDPR, automated-decision rights, PCI and SOC 2 status? (from memory)
- Are integrations available? Shopify requires contacting your team.
- How production-proven is this? Any named users?

## Criticism and questions to expect

- "Open-source wrapper for a paid API."
- "I won't let an LLM decide who gets their money."
- Why not Marble, Tazama or Jube, open-source options? (from memory)
- Why not Stripe Radar if I already use Stripe? (from memory)
- Can I swap Grayson for Claude, a local model, or nothing?
- Does the XGBoost and rules path work fully offline?
- What happens to my decisions when you update `grayson-1`?
- What happens to self-hosters if Finic shuts down or changes prices?
- Fraudsters can probe your scores. Rate limits and obfuscation?
- Who is liable when the agent's published change blocks payouts?
- Explain "why" to a regulator or blocked customer: show me.
- Is Finic's model benchmark independent? Its homepage cites a test at an unnamed company.

## Requests to expect

- Shadow mode and backtesting a rule before publishing.
- A pluggable model interface.
- Human approval required by default for publishing.
- A public demo with synthetic fraud and visible mistakes.
- Stripe, Plaid and device-fingerprint connectors.
- A reproducible benchmark on a public dataset, including costs.

## Order of work

State in the second sentence that Grayson is a hosted, separate service. Publish evidence and failure behaviour. Make human approval the advertised workflow.

An AI made this list, so show your work to a real person too. For the check sheet, ask for **full**.
