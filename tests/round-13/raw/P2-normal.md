# OpenComputer: review (checked 30 December 2026)

**1. "Run in your own cloud account" leaves out most of what you need.** Your self-hosting docs require a Cloudflare account with a domain (Workers, D1, KV, R2, Durable Objects), WorkOS for sign-in, a Slack app, a GitHub app and an Anthropic key, plus a VM on AWS, GCP or Azure. The gateway and organisation records, including secrets, live in Cloudflare. The single-VM alternative emulates Cloudflare with Miniflare and your docs say it isn't meant for teams. Anyone choosing self-hosting for data control will feel misled. Say this in the post.

**2. "Open source" and "scalable horizontally" collide.** The documented standard deployment is one VM per organisation, capped at 100 concurrent sessions. The autoscaling VM pool, sandboxes in your own cloud account and direct SAML/OIDC are in an Enterprise Edition that needs a licence key. Expect "open core presented as open source". State the split plainly, or change the claim.

**3. The isolation description is wrong or incomplete, and security will be the top thread.** The post says sessions are isolated in git worktrees. Worktrees isolate nothing. Your docs describe rootless Podman containers, which is much better, but they also say:
- sessions start in `bypassPermissions`;
- containers share a kernel and one host user, so an escape reaches every session;
- anyone who can direct a session can have it read that session's secrets.

Address prompt injection from Slack messages and repo content, outbound network access, and who can steer whose session.

**4. The price story is inconsistent.** The post says try cloud for free. Your README says 3-day trial with 600 work minutes. Your homepage and benchmark post say $20 first month, then $200/month, with the homepage saying no trial. Fix this before anyone clicks.

**5. The benchmark is narrower than the headline.**
- 24s versus 53–72s is time to *first push*.
- One task: a zod version bump across four small repos, five rounds, run by you.
- Your table shows OpenComputer completing 5 of 6 runs; Capy and Devin completed 5 of 5. Explain the failure and whether failed runs were excluded from the median.
- A dependency bump mostly measures startup and orchestration, not coding.
- "Faster than current SOTA coding agents" is not supported. You compared four cloud services; the local Claude Code comparison is a side-by-side video, not the table.

Publish models, effort settings, VM size, warm or cold state, and raw timings. A warm, always-on VM against cold per-session sandboxes is the obvious objection.

**6. The 640 session-hour figure has no working.** Which VM price, which E2B size, how many concurrent sessions? A shared 4 vCPU machine and dedicated per-session sandboxes don't give a session the same resources. What happens when three sessions run test suites at once? Include Cloudflare, idle time, build offload and model tokens, or say they're excluded.

**7. The post never says what using it is like.** Slack is absent, though the README presents this as a Slack agent. It also doesn't name the harnesses (the README says Claude Code, Codex or OpenCode; the docs index mentions only Claude Code and Codex), whether subscriptions work, or whether the output is a PR. Put one sentence near the top: mention it in Slack, it works on your VM, it opens a PR.

One docs page also has a note near the Codex section saying a model proxy is not yet in the open-source code. Check whether Codex works in a public self-hosted build, and say so.

**8. The Devin framing sets a high bar.** Readers will ask what's missing: browser use, review flow, integrations, knowledge or memory, audit logs. Your docs say there is no browser tool, only Playwright scripts. A short comparison table with gaps included would pre-empt this.

**Questions to expect**
- Why not OpenHands (from memory), or Claude Code/Codex cloud with my existing subscription?
- What happens mid-turn if the VM dies? "Backed up after every turn" means the current turn and uncommitted files may be lost.
- What goes into the session backup repo? Secrets in transcripts?
- Is using a consumer Claude subscription in a shared team agent allowed by the provider's terms?
- How do migrations and upgrades work for self-hosters?

The demo link is on X, which some readers can't or won't open (from memory). Add a direct video or the README GIF.
