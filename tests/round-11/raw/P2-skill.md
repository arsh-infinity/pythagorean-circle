# OpenComputer: what readers will notice

I read the README, the benchmark post, and the architecture and self-hosting docs.

## Most important
- "Can run in your own cloud account (AWS, GCP, Azure)" leaves out Cloudflare.
- Your docs require Cloudflare Workers, D1, KV, R2 and Durable Objects, with a domain there.
- They also require WorkOS, a Slack app, a GitHub App and an Anthropic API key.
- Self-hosting readers will feel misled. Put the full list in the post.
- The speed claim rests on one task: bumping zod in four small repos.
- That measures startup and plumbing, not coding. Real tasks are mostly model time.
- "First commit lands in 24s": who needs that if the review takes an hour?
- Nothing says whether the code is any good. Where are quality or success results?
- "Faster than current SOTA coding agents" is far too broad for one dependency bump.

## The benchmark
- Runs completed: you 5/6, Capy 5/5, Replicas 4/9, Hoplite 4/6, Devin 5/5.
- So your own agent failed one run. The post doesn't say it, or why.
- Medians of about five runs hide the spread. Publish every run.
- Were model, reasoning effort and harness the same for each product? If not, you compared models.
- Was your VM already warm with repos and dependencies cached, while rivals started cold?
- Some agents "needed an additional nudge". How was that time counted?
- You tested yourselves. Can someone else reproduce it from the speedbench repo?
- Test a real bug, a large monorepo, a slow test suite and a cold start.
- Missing from the test: Cursor cloud agents, Codex cloud, Claude Code on the web, Copilot agent, OpenHands.

## Isolation and security
- The post says "Sessions are isolated in git worktrees". Worktrees separate files; they are not a security boundary.
- Your docs describe rootless Podman per session, which is much stronger. The post undersells it.
- The docs say sessions start in bypassPermissions, so the agent runs commands without asking.
- Containers share a kernel. What if one session escapes on the team's only VM?
- Which secrets can a session read? Can a prompt injection in an issue leak them?
- Outbound network is open to a session. Can I allow only certain hosts?
- Session files go to a git repo after every turn. Do they include secrets or customer data?
- Who can read that repo, how long is it kept, and can I delete from it?
- Can one teammate see or steer another's session? Is there an audit log?

## One VM per team
- Ten sessions run builds together on 4 vCPUs. What happens to the 24 seconds?
- Noisy neighbour: one runaway test eats memory. Are there limits per session?
- How do two sessions share ports, databases, Docker and caches?
- A single VM is a single point of failure. How long does resuming elsewhere take?
- If the VM dies mid-turn, is that turn lost? Backup happens only after it.
- "If two copies of a session conflict, git resolves it" (docs). Git often can't.
- Do running processes and installed packages move too, or only files?

## The cost claim
- "Past ~640 session-hours a month" has no working: which VM price, region, E2B size and idle time?
- 640 hours is less than one session running all month (about 730 hours).
- So it compares one shared VM with separate sandboxes, which give each session its own CPU.
- It leaves out Cloudflare, WorkOS, storage, network, model tokens and an engineer's time.
- E2B is a sandbox supplier, not a coding agent. Compare with Devin's bill too.
- Sandboxes can pause when idle. Does the sum allow for that?
- "Try via cloud for free": the README says a 3-day trial with 600 work minutes.
- The benchmark post says $20 for the first month, then $200. State the current price.

## Rivals and difference
- OpenHands is the open-source name most readers know. The post never mentions it.
- UseAgent also calls itself "the open-source Devin alternative" and runs Claude Code, Codex or OpenCode.
- Why not Claude Code in tmux on a cheap VM, or in GitHub Actions?
- You wrap Claude Code, Codex or OpenCode. What is yours beyond Slack and hosting?
- If Anthropic or OpenAI improves its own cloud agent, what is left?
- Do provider terms allow a personal subscription inside a shared team agent?

## What users will ask
- GitLab, Bitbucket, Jira, Linear, Microsoft Teams, Discord?
- Local models, Bedrock, Vertex or my own endpoint?
- Can it run without Slack, without Cloudflare, or on my own server or Kubernetes?
- Docker Compose, databases, browsers, GPUs, mobile builds and Windows projects?
- Spending limits per user, session and month?
- Can I take over a session locally, then hand it back?
- Is anything held back for the "Enterprise Edition" in your docs menu?
- A Terraform module would beat a long manual guide.

## Presentation
- The name is easily confused with OpenAI, "computer use", OpenCode and OpenClaw.
- "Alternative to Devin" defines you by a rival. Say what you do first.
- The README claims "3.3x faster than Devin"; that is 56s against 185s on this one task.
- The demo sits on X, which many people can't or won't open. Host it yourself.
- diggerhq was known for Digger, the Terraform tool (from memory). Is that still maintained, and will this be?
- Who uses it daily besides your own team?

An AI made this list, so show your work to a real person too. For the check sheet, ask for **full**.
