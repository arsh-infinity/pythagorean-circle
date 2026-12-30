# Waymark: review (checked 30 December 2026)

**1. Your site promises "No double charges"; your FAQ says otherwise.** The FAQ says a call that completed just before its node crashed, before progress was saved, runs again. It also says lost or timed-out attempts may already have charged someone, and tells users to use idempotency keys. That's normal at-least-once behaviour around crashes, but the headline is false as written. Remove it, and put the guarantee in the post: what runs at most once, what can run twice.

**2. "Flag errors locally instead of in production" overstates the compiler.** Open issues, tracked under #772, describe:
- `list.append` not propagating through aliases, silently (#770);
- `Decimal` becoming a string, so `+` concatenates with no error (#599);
- NaN and infinity becoming `None` (#597);
- `isinstance` on a caught exception compiling and then failing on first run (#790);
- legal Python rejected, such as reading a loop-assigned variable after the loop (#600).

Silent wrong results are worse than replay determinism rules. Someone will post the `Decimal` case against your payment example. Fix these or list them in the post.

**3. You omit that it isn't ready for production.** The README says not to use it in production; the FAQ calls it early alpha. Releases can break compatibility, and upgrades require stopping everything, with no rolling update and no rollback by restarting old containers. Say this yourself. It's far worse when a commenter does.

**4. Recovery correctness needs an answer.** Open issue #926 describes a case where an old and a new driver for the same workflow can overwrite each other's saved state, leaving it waiting forever. For a durability engine, this is the core promise. Say whether it can happen today and how you test crashes. Chaos testing is also still an open item.

**5. "1500 workflows/second" is uninterpretable.** How many actions per workflow? No-op or real? What Postgres, hardware and node count? Latency? I found benchmark instructions in the repo but no published run behind the number. Also state your own limits from the docs: not for sub-100 ms dispatch or tens of thousands of concurrent actions.

**6. The competitor framing is loose.** You name DBOS, then say most current solutions need a heavy broker. DBOS is a library on Postgres (from memory), as close to your pitch as it gets. Expect "why not DBOS, Hatchet, Inngest, Restate or Temporal?" (from memory). Answer with a small table: replay or compiled, infrastructure, language restrictions, guarantees, maturity.

**7. Explain the trade-off with code.** "A language subset" is the whole design, and the post only lists what works. Show one thing that fails to compile and the fix. State that string formatting, clocks and random calls must go into actions. "Normal code" will be read as "any Python".

**8. Versioning is the first question a Temporal user will ask.** Your FAQ says in-flight runs keep their compiled workflow, but actions use whatever code the worker has. Put that in the post, including what happens when an action's signature changes, and how old compiled programs survive a VM or bytecode upgrade.

**9. Surprising defaults.** An action runs once, with no retries and no timeout, unless you ask. People expect a durable engine to retry. Say so and justify it.

**10. Unclear points**
- How does an API endpoint get a result back? "Frontend actions kick off a job" raises polling and latency questions, especially next to the latency limit.
- "Use it as the runner loop for agents": how is streaming, human approval or a large message history handled? The list aliasing bug matters here.
- What does Postgres storage growth look like, and how is history cleaned up?
- What does the Rust core do if Python workers run your actions? "Saturate all cores" is vague.

**11. The post itself** spends its opening on personal history. Lead with what it is, a ten-line example, the guarantee, and the alpha status. Asking which language to support next is premature while Python has these gaps; ask people to submit workflows that compile wrongly or won't compile.

I did not run Waymark or reproduce the issues; these come from your docs and tracker as of today.
