# Waymark: what readers will catch

## Fix before sharing

1. **Your README says not to use it in production.** "Right now you shouldn't use waymark in any production applications." The post never says this, and says it "largely replaced" your API code. FAQ says "early alpha".
2. **The site promises "No double charges". Your FAQ disagrees.** A call completed just before a node crash "runs again". Timed-out attempts may also overlap with retries. Remove that promise; explain idempotency.
3. **"If it compiles, it runs as advertised" is contradicted.** FAQ: can compiled workflows behave differently from Python? "Yes."
4. **The Python subset is undersold.** "Basically what you'd expect" hides rejected `finally`, `isinstance` checks and `gather(return_exceptions=True)`.
5. **Upgrades require downtime**, with no simple rollback. Say so.

## Wrong or weak

- "Most current solutions require a heavy broker": DBOS needs only Postgres.
- The post names DBOS but never says how you differ from it.
- "1500 workflows/second": how many actions each, on what hardware and Postgres?
- No latency, failure-recovery or competitor numbers accompany that figure.
- Docs rule out tens of thousands of concurrent actions and sub-100 ms dispatch.
- "Saturate all cores" isn't evidence of good throughput.
- "Batteries included": the webapp has no requeue, cancel or schedule controls.
- It records no arguments, results or exception messages. Debugging will hurt.
- The webapp has no authentication and binds to 0.0.0.0 when enabled.
- "Runtime hacks" sounds dismissive; Temporal users will defend determinism.
- You still restrict code; you replaced determinism rules with language-subset rules.
- "JS coming soon" versus docs' "planned": give status honestly.
- The browser title says "Mountaineer API Reference". Looks like a leftover.
- "I spent an embarrassing amount of time" tells readers nothing useful.

## Missing or unclear

- Defaults: no retry and no timeout. The post should say this.
- `RetryPolicy()` without attempts means 100 retries. Surprising default.
- What happens to in-flight workflows when action signatures change?
- Workflows keep old bytecode, but actions run new code. How test that?
- How are compiler and VM upgrades kept compatible with stored state?
- How are exceptions, classes, Pydantic models and datetimes represented?
- Can I call my own helper from another module? Third-party libraries?
- Signals, human approval, external events, child workflows, cancellation?
- Agents are your headline use: how do dynamic tool loops and streaming work?
- How big can payloads and history be before Postgres suffers?
- How much Postgres write load, bloat and vacuum pressure per step?
- Retention and cleanup of finished runs?
- How do I unit test a workflow locally, with time skipped?
- What licence is it? The repository says MIT; the post doesn't.

## Criticism and questions to expect

- "A custom Python compiler is a huge surface for subtle bugs."
- How do you test VM behaviour against CPython? Fuzzing, differential tests?
- Why not Temporal, DBOS, Hatchet, Restate or Inngest? (Some from memory.)
- Why not Celery plus a state table for simple background jobs?
- Stack traces and breakpoints: can I debug a workflow normally?
- If my code never re-runs, how do I patch a stuck run?
- "Just Postgres" means background jobs compete with my application database.
- Two contributors named: who fixes a production bug next year?
- Will adding JavaScript slow Python correctness work?
- Why should all frontend actions become background jobs?
- "Replaced our API code": what about latency and returning results to users?

## Requests to expect

- A side-by-side table with Temporal and DBOS.
- A crash demo showing exactly what repeats and what doesn't.
- A migration and version-compatibility guarantee.
- Django and SQLAlchemy transaction integration: enqueue atomically with data.
- Built-in idempotency keys.
- OpenTelemetry tracing and metrics.
- TypeScript support.

## Order of work

Put "early alpha" in the post, correct both guarantees, then publish benchmark conditions. Show one crash case honestly: that is more persuasive than "batteries included".

An AI made this list, so show your work to a real person too. For the check sheet, ask for **full**.
