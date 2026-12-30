# Waymark: what readers will notice

I read the README, website, FAQ, production guide and the compiler tracking issue. I ran nothing.

## Most important
- The README says "you shouldn't use waymark in any production applications". The post doesn't.
- The FAQ says "early alpha". A durability tool must say this in its first lines.
- Yet the post says it "largely replaced our way of writing api code". Is that production?
- "Write jobs in normal code" is too strong. It is a restricted language that looks like Python.
- Issue #772 lists and/or, try/finally, chained comparisons and dict comprehensions as unsupported.
- String formatting must go into actions too. Show this list in the post.
- The site says "If it compiles, it runs as advertised". The FAQ admits some code compiles and behaves differently.
- In a durable engine, silently different is worse than an error.
- The site also promises "No double charges". The FAQ describes a gap where a finished call runs again.
- Remove that slogan, or teach idempotency keys right beside it.

## Rivals
- "Most of the current solutions require a heavy broker" doesn't fit DBOS, which you name yourself. It uses Postgres.
- Also expected: Hatchet, Restate, Inngest, Absurd, Prefect, Airflow, Celery, Procrastinate, River, pg-boss.
- Compiling a workflow to a state machine isn't new. Expect "Step Functions with Python syntax".
- A table is needed: Waymark, Temporal, DBOS, Restate, Hatchet.
- Is replay really the main pain? Many Temporal users accept it for its maturity.
- How large is the replay cost in practice? Give a before-and-after number.
- Temporal caches running workflows, so it doesn't replay at every step (from memory). Be careful there.

## The 1,500 workflows/second
- On what machine, Postgres size, number of nodes and workflow length?
- Is it empty actions? How many actions per second, and what latency at p50 and p99?
- For how long, with how much table bloat, and with history kept?
- No rival was measured on the same hardware.
- The README says it isn't for tasks needing under 100 ms, or over 10,000 concurrent actions. Put that in the post.

## Changing code
- What happens to workflows already running when I deploy? The FAQ says they keep the old version.
- But actions use the new code. So an old workflow can call a changed action.
- Can I fix a bug in a workflow that sleeps for 30 days?
- Upgrades need downtime: stop every app and node, snapshot, then restart. No rolling updates.
- There is no rollback except restoring the snapshot. That will scare operations people.
- Before 1.0 nothing is guaranteed compatible. What happens to sleeping workflows across versions?

## Living inside my Postgres
- Is it safe to share my main application database, or should it be separate?
- How much write load, WAL and vacuum work does each step add?
- How many connections per node? Does it work with PgBouncer in transaction mode?
- Can I start a workflow in the same transaction as my own data change?
- How large can saved state and action results be? Where do big files go?
- How long is history kept, and how do I clean it?
- Is state encrypted? It may hold customer data.
- What if Postgres fails over in the middle of a step?

## Debugging and tooling
- My Python never runs, so can I set a breakpoint or print inside a workflow?
- When it fails, do I see Python line numbers or bytecode?
- Do mypy, linters and pytest still work, and can tests skip time?
- Can I run it without Postgres in a unit test?
- Metrics, OpenTelemetry, alerts, a dead-letter queue?
- Does the web app need a login? Can I cancel, retry or edit a run there?
- How do I send a signal, or wait for human approval or a webhook?
- Child workflows, priorities, rate limits, concurrency per customer?

## Agents
- "Runner loop controlling agents" is one sentence. Show a real example.
- How do streaming tokens, large contexts and dynamic tool choice fit a compiled workflow?
- If the model picks the next step, how much does compiling help?
- A crash during a model call: is it paid for twice?

## Adoption
- By default there is no retry and no timeout. New users will expect the opposite.
- `RetryPolicy()` without a number allows 100 retries. That is a trap for payments or paid APIs.
- Which Python versions, Windows, ARM and Alpine? Are Rust binaries in the wheel?
- How hard is it to leave? Workflows look portable, but the action and dependency style isn't.
- Two main authors. Who maintains the VM, compiler and SDKs in three years?
- How will you make money, and will features move to a paid cloud?
- Adding TypeScript means a second language subset, with its own silent differences. Finish Python first?

## Bigger doubts
- Most apps need a job queue, not durable execution. When is `SKIP LOCKED` and a table enough?
- "Most frontend actions at this point just push to a simple REST endpoint": users then wait and poll. Why is that better?
- A custom language, VM and compiler are a lot to trust for sending emails.
- Have you tested crashes systematically: killed nodes, network splits, clock jumps?

## Presentation
- The post has no code. Ten lines with a loop, sleep and gather would explain everything.
- "Stackless VM bytecode" comes before the reader knows the benefit.
- The site title still says "Mountaineer API Reference", and "ulta-fast" is a typo.

An AI made this list, so show your work to a real person too. For the check sheet, ask for **full**.
