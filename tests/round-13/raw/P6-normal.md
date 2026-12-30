# Kairos: review (checked 30 December 2026)

**1. "Open-source" depends on a closed model you sell.** Self-hosting requires a `GRAYSON_API_KEY`, and the server must reach Finic's API. The post never says this or names Grayson, and "self-host with Docker" implies everything stays with the user. It doesn't: decision context (event history, and whatever emails, names and addresses it holds) goes to Finic. This will be the top comment. State it in the first paragraph, with retention, region, training use, pricing, and what happens if the API is down. If there is no way to swap in another model, say so.

**2. The claim about not needing labels has no evidence attached.** Your public insurance test shows XGBoost going from 0.798 to 0.805 ROC-AUC with Grayson's answers, better in 10 of 12 repeats. That is a small gain *on labeled data*, not proof that Grayson alone works without it. Also:
- repeats of cross-validation on the same 1,782 claims aren't independent trials;
- about half the claims are fraud, on 1990s data, unlike production;
- the dollar savings are extrapolated to a 6% fraud rate and assumed claim values;
- your docs require at least 100 labeled runs for experiments.

finic.ai makes much bigger claims from a private Fortune 500 test; expect requests for details. Publish a zero-label evaluation with precision and recall at realistic fraud rates, against simple rules and a general LLM.

**3. Agent tuning doesn't solve adaptive fraud by itself.** New fraud patterns are unlabeled, and chargebacks arrive weeks later (from memory). Who triggers retraining? How is drift detected? Trying many variants and picking a winner risks fitting noise. Your docs say there is no shadow mode and no threshold tuning, and default thresholds are placeholders. For a system where an agent can publish to production, that is a serious gap.

**4. Prompt injection is the obvious attack.** Fraudsters write names, notes and addresses. That text reaches both the decision model and the tuning agent. Your MCP docs acknowledge this and advise human oversight; the post instead presents the agent as doing the ML team's job. Say what requires human approval, what the Build permission can change, and how the decision model is tested against adversarial text.

**5. Production basics will be questioned.** Your own docs say:
- identical requests can score differently (25 of 100 changed, by up to 0.06);
- decisions typically take a few hundred milliseconds;
- only the latest 2,000 events per subject are read directly;
- links between entities go one hop, so larger rings are missed;
- there is no sign-in rate limit, password reset or email verification.

The last one is hard to defend in a fraud product. Fix at least the rate limit before launch. Give p99 latency and throughput.

**6. The competitor comparison is too broad.** Sift and similar vendors offer cross-merchant network signals and device intelligence (from memory). You have neither network data nor, as far as the post shows, a device-fingerprinting story. "Alternative to" should say for whom: probably small teams that want custom questions and control.

**7. Explainability and compliance.** A list of model answers is not a reason for a logistic regression or boosted-tree output. Expect questions about adverse-action explanations, bias (names and addresses are proxies for protected traits), GDPR automated decisions, and audit reproducibility given point 5 (from memory on the legal requirements).

**8. The post is unclear.**
- "System One decision models" is unexplained.
- Show one request and response, and one rule-like question with its probability.
- "Is this a throwaway email" can be done with a domain list; choose an example only your model can do.
- Typo: "in additional to".
- Say who Finic is, why you built this, and whether any real customer runs it.

**Also check:** the public repo's last push was 26 November. Readers will wonder if it's maintained or if development happens elsewhere.

I did not run Kairos or call the model.
