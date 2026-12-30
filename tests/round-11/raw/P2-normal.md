# P2: OpenComputer

I read the README, architecture, self-hosting, permissions, limits and model docs, the benchmark post, and the speedbench repo. I did not run it.

## Most important problems

**1. "Run in your own cloud account (AWS, GCP, Azure)" leaves out required third parties.** The self-hosting page also requires:
- a Cloudflare account with a domain (Workers, D1, KV, R2, Durable Objects);
- a WorkOS account for sign-in;
- a Slack app, a GitHub App and an Anthropic key.

So the control plane runs on Cloudflare, not in your AWS account. The one-VM alternative emulates Cloudflare with Miniflare, and your docs call it "not built for a team that depends on it". People choosing self-hosting for data control will feel misled. State the dependencies in the post.

**2. The isolation claim is confusing and sounds unsafe.** The post says sessions are "isolated in git worktrees". Worktrees separate files, not processes, secrets or networks. The docs describe something better: a rootless Podman container per session. Say that instead, then be open about the rest:
- Sessions default to `bypassPermissions`, so nothing asks for approval.
- Containers have outbound internet and share a kernel. Your docs say an escape "reaches every session on the computer".
- In one-machine mode and older launch modes, sessions run outside containers and can read each other's secrets.

A prompt injection in an issue or dependency could therefore exfiltrate that session's secrets. Expect this to be the main security thread.

**3. The benchmark does not support "faster than SOTA coding agents".**
- It is one trivial task: bump zod in four small repos, five runs each.
- "First push" measures start-up more than coding. The end-to-end figure is 56s against 85–185s, and Capy's 85s is much closer than the headline suggests.
- Your own completion rate was 5/6. Replicas managed 4/9 and Hoplite 4/6. The post omits this. Medians over successful runs hide failures.
- Some agents needed an extra "nudge" because of closed PRs from earlier rounds. That contaminates the timings.
- Your docs show default speed is `fast` (Claude's fast mode or a priority tier) and default effort is `medium`. The benchmark post doesn't list models, effort or speed tier per product. Your lead may come partly from paying for faster inference, not from the architecture.
- Two spare runners are kept warm. Were competitors warm?
- The speedbench repo has scripts but no raw results that I could find.

Publish raw data, models, settings, cost per run and failures. Add tasks lasting 10–30 minutes with quality scores. On long tasks, a 30-second start-up gain hardly matters.

**4. The cost claim is not like-for-like.** I checked E2B's page: 4 vCPUs cost $0.000056/s, about $129 for 640 hours before RAM. So the arithmetic is plausible if each sandbox has 4 vCPUs. But:
- One 4 vCPU VM shares those cores across all sessions. Your limits page caps all runners together at (CPUs − 2), so just **2 cores** in total.
- 640 hours of 4-core sandboxes is far more compute than that.
- Sandboxes can pause when idle; an always-on VM bills all night.
- It leaves out Cloudflare, WorkOS, storage and operations labour.

Show the formula, VM price, assumed concurrency and utilisation. Then "at scale… more cost-efficient" can be judged.

## Contradictions to fix

- **Codex.** The README says sessions can run Claude Code, Codex or OpenCode. The docs say the public build "runs every session on Claude Code" and a Codex session "fails to start". An open-source claim cannot rest on code that isn't released yet. List what is hosted-only.
- **Pricing.** The post says "try via cloud for free". The README says a 3-day trial with 600 minutes. The benchmark post says $20 for the first month, then $200. Put the real terms in the post.
- **README self-hosting.** It says "The whole stack runs on a single VM", then "the rest of the stack runs on Cloudflare".
- **"Alternative to Devin".** The post says nothing about what Devin does that you don't.

## Architecture questions

- One VM per team is a single point of failure and a noisy-neighbour risk. What happens when three people run full test suites on 4 vCPUs? The limits page shows no per-runner CPU limit.
- Backup happens "after every turn". What is lost if the VM dies mid-turn? Are uncommitted files, databases and running processes restored, or only the transcript and git state?
- "If two copies of a session conflict, git resolves it." Git detects conflicts; it does not resolve them.
- Could secrets or customer data land in the backup repo? How are they purged?
- "Horizontal scaling" needs detail: who places sessions, and how do they move?

## Presentation

- The post never shows the user flow. Slack is the main interface and isn't mentioned.
- The demo is only on X. Host a video that needs no login.
- Unlabelled jargon ("harness", "durable VM") crowds out the simple pitch.
- The repo has about 200 open issues and PRs. Say what is stable.

## Questions to expect

1. Why not Claude Code on a VPS with tmux, or the vendors' own cloud agents?
2. Can I use GitLab, Teams, Bedrock or a local model?
3. Can I restrict outbound traffic and force approvals organisation-wide?
4. Is using a personal Claude or ChatGPT subscription for a team bot allowed by those vendors?
5. Which features will stay out of the Apache-licensed code?
