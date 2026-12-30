How is this different from OpenHands, the best-known open source Devin alternative?
How does it compare with Open-Inspect, the open source take on Ramp's Inspect?
Why not use Claude Code on the web, or Claude in Slack?
Codex cloud, Cursor background agents and Copilot's agent already do this.
Cyrus is also self-hostable and works with Linear, Slack and GitHub.
Can't I rent a VM and run Claude Code in tmux?
What does this add beyond a Slack bot around Claude Code?
Speed isn't my bottleneck; reviewing the agent's code is.
Saving 30 seconds is irrelevant when a real task takes 20 minutes.
The benchmark is only bumping zod in four repos, a trivial task.
Test bug fixes and features in a large monorepo, not dependency bumps.
You wrote the benchmark yourself and won it; get independent results.
Five runs per product is too few to claim much.
Your table shows OpenComputer completed 5 of 6; what failed?
Replicas completed 4 of 9; how were failed runs counted?
Some agents needed an extra nudge; was that time included?
Was your VM already warm while others had cold starts?
Were all products using the same model and reasoning effort?
The speed measures time only; what about correctness and code quality?
Post says "first commit", the blog says "first push"; which is it?
Publish time split: startup, clone, model inference, tests and push.
"As fast as local" partly depends on being near the inference provider.
One VM per team means one compromised session could reach everything.
Git worktrees are not security isolation; they only separate files.
The post says worktrees, the README says rootless Podman; explain both.
Containers share a kernel; why not Firecracker or gVisor for each session?
What stops prompt injection in an issue from stealing team secrets?
Where are GitHub tokens and API keys kept, and can agents read them?
Can one teammate's session see another's files, environment or credentials?
Is network egress restricted per session, with an allowlist?
Harness and sandbox on one machine is the trade-off others deliberately avoid.
If the agent breaks the VM, does it kill the harness too?
What happens when one session eats all CPU, memory or disk?
Noisy neighbours: ten sessions running test suites on 4 vCPUs?
How many concurrent sessions does a 4 vCPU VM really handle?
How do sessions avoid clashing on ports, databases and Docker containers?
Two sessions need different Node versions or migrations; what happens?
Worktrees share a repo's git objects, but node_modules still fills the disk.
Can sessions run Docker Compose inside rootless Podman?
"Scalable horizontally" how: who schedules sessions across several VMs?
When the VM reboots mid-turn, what work is lost?
Backing up after every turn: does that include uncommitted and ignored files?
Could secrets in session files end up in the backup repo?
How big does that backup repo grow after months of sessions?
Are running processes and databases restored, or only files?
Where does the 640 session-hours figure come from? Show the calculation.
Does that count idle nights, storage, egress and maintenance time?
Most small teams never reach 640 session-hours a month.
E2B can pause sandboxes; was that included in the comparison?
Compare costs with Modal, Daytona, Fly Sprites and Hetzner too.
Model tokens cost far more than compute, so VM savings barely matter.
README says the rest runs on Cloudflare Workers and Durable Objects.
So is it really fully self-hosted in my own AWS account?
Can it run without Cloudflare, on plain Kubernetes or on-premises?
What data passes through your servers when I self-host?
Hetzner, bare metal or a home server support, please.
Is there a Terraform module or a one-command install?
Which features are only in the hosted version, not Apache 2.0?
Hosted pricing is $20 the first month, then $200; say that upfront.
"Free" is actually a three-day trial with 600 work minutes.
Is $200 per team or per user?
Can I legally use my Claude Max subscription through a third-party cloud?
What if Anthropic blocks subscriptions in outside harnesses again?
Which agents work: Claude Code, Codex, OpenCode, and what about Gemini or Pi?
Can I use local or open models through OpenRouter, Ollama or Bedrock?
Can I choose a different model per task or session?
I need Microsoft Teams, Discord and Linear, not only Slack.
Does it support GitLab, Bitbucket and self-hosted Gitea?
Can I start it from a GitHub issue, Jira ticket or CI failure?
Can I open the session in VS Code, SSH or a terminal?
Can I move a local session to the cloud and back?
Does it have a browser to test the UI and send screenshots?
Preview environments for each PR would be the feature I'd pay for.
Does it remember team conventions between sessions, and respect AGENTS.md?
Show spending limits per user, plus an audit log of actions.
Need SSO, roles and permissions before a company can use this.
Who is responsible when it opens a bad PR from Slack?
More agents create more PRs than humans can review.
Is "Devin alternative" still a useful comparison? Few people I know use Devin.
Devin's selling point is autonomy; this is a host for existing harnesses.
The name "OpenComputer" is confusing: OpenComputers is a Minecraft mod (from memory).
It also sounds like computer use, OpenClaw, or an OpenAI product.
The repo is under Digger; what happened to Digger, the Terraform tool?
Is this a pivot, and will you pivot again next year?
How will you survive when Anthropic and OpenAI ship this themselves?
Demo is only on X; please put it on YouTube or the site.
README has an unfinished TODO comment about self-hosting docs.
Around 200 open issues and pull requests; how stable is it?
How much of this codebase was written by agents?
Persistent warm machine is the right idea; cold sandboxes are painful.
Keeping caches and dependencies warm is probably the real speed win.
How do upgrades work without killing running sessions?
