# OpenComputer: what readers will catch

## Fix before sharing

1. **"Free" conflicts with your own pages.** The post says "try via cloud for free". Homepage and pricing: "$20 first month then $200/month · no trial". README: "3-day free trial".
2. **"Scalable horizontally" appears to need the paid Enterprise Edition.** Your docs give standard self-hosting "One VM per organization", up to 100 concurrent sessions. VM pools are EE, with license-keyed images.
3. **"Your own cloud (AWS, GCP, Azure)" omits big dependencies.** Docs also require Cloudflare with your own domain, WorkOS, Slack and GitHub apps, and an Anthropic key.
4. **Code can't stay fully in-house on standard.** Heavy-build sandboxes are "Cloud sandbox providers only"; your-account sandboxes are EE.
5. **The benchmark is far narrower than "faster than current SOTA coding agents".** It's one zod version bump across four repos, five rounds.

## Wrong or weak

- The task measures startup and overhead, not coding ability or harder work.
- OpenComputer completed "5/6" runs. Devin and Capy completed 5/5. What failed?
- Replicas completed 4/9. Are medians over successful runs only?
- Some agents needed a "nudge". Which ones, and was time counted?
- Which models, plans, machine sizes and settings did each agent use?
- Warm persistent VM versus cold or unknown setups: is that fair?
- Post says "First commit lands in 24s"; the benchmark measures "First push".
- README's "4 most popular cloud agents" has no evidence of popularity.
- "Faster" and "cheaper" are joined, but no quality comparison is shown.
- The 640-hour claim omits VM price, RAM, region and utilisation.
- At E2B's listed rates, 4 vCPU plus 8 GiB is about $0.33/hour, roughly $212 for 640 hours (my arithmetic).
- One shared 4 vCPU VM isn't equivalent to 4 vCPUs per session.
- How many simultaneous builds or test suites before that VM chokes?
- Root `SELFHOSTING.md` describes QEMU/KVM workers, Postgres and Redis. The docs describe Workers plus one VM. Which is true?

## Missing or unclear

- **Security.** Sessions start in `bypassPermissions`. Say this plainly, with the threat model.
- Containers share one VM and kernel. What if one session escapes?
- Outbound network is open: what stops prompt injection exfiltrating code or secrets?
- Sessions are backed up "to a repo after every turn". Which repo?
- Do transcripts or secrets end up in that git history? Retention, deletion?
- "If two copies of a session conflict, git resolves it." How, without a person?
- Which harnesses and models work? The post never names Claude Code or Codex.
- Slack is the README's headline use; the post never mentions it.
- What does the hosted $200 include: tokens, CI minutes, concurrency?
- Can my ChatGPT or Claude subscription legally drive a shared team agent?
- What breaks when the VM dies mid-turn?
- Do Docker builds, databases and browser tests work inside rootless Podman?
- GitLab, Bitbucket, Teams, private networks: supported or not?

## Criticism and questions to expect

- "Open core marketed as open source." State the EE split yourself, up front.
- Why this over OpenHands, which is also open and self-hostable?
- Why not Claude Code on the web, @Claude in Slack or Codex cloud? (from memory)
- Why not SSH into my own VM and run Claude Code in tmux?
- What Devin features are missing: planning, review, integrations, knowledge?
- Speed hardly matters for background agents. Does it change merged-PR rate?
- You argue interactivity matters; then show interactive latency, not PR time.
- 24 seconds for a version bump: how long on a large monorepo?
- What happens if labs or Cursor make their cloud agents just as fast?
- Can the self-hosted version send nothing to you? Is there telemetry?
- "OpenComputer" sounds like the OpenComputers Minecraft mod (from memory).
- "OpenComputer" also names your hosted sandboxes. Which is the product?

## Requests to expect

- A feature table: hosted, free self-hosted, Enterprise.
- Raw benchmark logs, failures included, and a harder task set.
- A cost calculator with VM type and token spend shown.
- One-command self-hosting without Cloudflare. A single-VM page exists, but says it's not for teams that depend on it.
- Per-user permissions, spend limits and an audit log.

## Order of work

Make price, trial and EE limits consistent first. Then soften "SOTA" to what the test shows.

An AI made this list, so show your work to a real person too. For the check sheet, ask for **full**.
