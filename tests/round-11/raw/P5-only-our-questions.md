How does this differ from DBOS, which also needs only Postgres?
How does it compare with Absurd, the small Postgres-only library?
What about Hatchet, Restate, Inngest, Prefect, Airflow and Windmill?
Temporal is proven at large companies; why trust a new engine?
Why not Celery, River, pg-boss, Procrastinate or a plain SKIP LOCKED queue?
Post doesn't mention it, but README says don't use in production.
Yet you say it replaced most of your API code; which is true?
When is 1.0, and what will be stable then?
Compiling a subset of Python means I'm learning a new language that looks like Python.
It looks like Python but behaves differently; that's worse than a DSL.
The uncanny valley: which normal Python will surprise me?
Your docs admit some patterns compile and then behave differently from Python.
That contradicts "if it compiles, it runs as advertised".
In-place list append is lost across aliases; silent bugs like that scare me.
No try/finally or try/else yet; that's basic Python.
Are comprehensions, match, generators, classes, closures and async with supported?
Can I import and call my own helper from another module?
Can I use pydantic models, dataclasses and enums inside a workflow?
Can't call datetime.now(), uuid or random directly; that needs an action.
So the determinism restrictions moved, they didn't disappear.
Replay lets me use the complete language; you gave that up.
What happens to running workflows when I deploy changed code?
Workflow versioning is the hardest problem; the post skips it.
Can I migrate an in-flight workflow to a new version?
If an old workflow calls an action I renamed or deleted, what happens?
Do old compiled programs still run after upgrading Waymark's bytecode?
How long are compiled programs kept in Postgres?
Errors are "proactively" flagged, but docs say compilation happens at first run.
Give me a check command for CI and a mypy or Ruff plugin.
Can my editor underline unsupported syntax while I type?
How do I debug: breakpoints, pdb, and stack traces with my line numbers?
Can I step through a workflow or rerun it from one step?
Can I run a workflow as plain Python in unit tests?
Do actions run at least once? Say so clearly in the post.
How do I make charging a card safe if the node dies midway?
Provide idempotency keys to every action by default.
RetryPolicy() without attempts means 100 retries; that is a dangerous default.
What happens when a worker is lost but its action is still running?
How do leases, heartbeats and fencing work for a paused node?
"1500 workflows/second" on what hardware, Postgres size and number of actions?
Is that empty workflows or real ones? Give actions per second too.
Show latency percentiles, not only throughput.
Compare the same benchmark against DBOS, Temporal and Hatchet.
README says avoid it if you need under 100 ms handling.
So is it right for buttons in a frontend? Users will wait.
"Most frontend actions push to a background job" sounds like over-engineering.
How does the frontend learn the result: polling, SSE or websockets?
Snapshotting VM state each step must write a lot to Postgres.
How do you handle table bloat, vacuum and dead tuples?
How big can the state get, and are large payloads stored elsewhere?
Will this slow my main application database? Should it be separate?
Does it work through PgBouncer, RDS, Aurora, Neon and Supabase?
Which Postgres versions, and does it need LISTEN/NOTIFY or extensions?
Please support SQLite for local development and small apps.
MySQL support would open this to many more companies.
Next language should be TypeScript; most people waiting are there.
I'd vote Go; then Java, C#, Ruby, Elixir and Rust.
Does each language need a new compiler front end and its own quirks?
Can a Python workflow call a TypeScript action?
Sleeping workflows stay loaded on a node; does a million sleepers work?
What about a workflow that sleeps for a month across upgrades?
Can workflows wait for human approval, signals or webhooks?
Can I query, pause, cancel or change a running workflow?
Child workflows, priorities, rate limits and concurrency keys are what I need.
A priority argument is accepted but ignored, according to an open issue.
Agent loops are dynamic; does compiled control flow limit them?
How do you stream LLM tokens from an action to the user?
Agent context is huge; is all of it saved every step?
Can actions run on GPU nodes or chosen machines?
How do workers run Python: processes, threads, or free-threading?
CPU-heavy tasks and the GIL: how many cores does one node use?
Does each worker process load my entire app into memory?
What does running the node look like on Kubernetes or serverless?
Who coordinates several nodes, and what happens in a network split?
Is there tracing with OpenTelemetry, metrics and failure alerts?
Can the webapp show inputs and outputs? That issue is still open.
Is the webapp protected by login, since it shows customer data?
Are workflow inputs encrypted in Postgres? They may contain personal data.
Depends injection like FastAPI is a really nice touch.
Can it reuse my FastAPI dependencies directly, or only similar syntax?
Does it work with Django and synchronous code?
Why a custom VM rather than WebAssembly snapshots or an existing interpreter?
"Stackless" confuses me; is it related to Stackless Python?
A short diagram of AST, IR, bytecode and snapshot would help.
Show the compiled output for one simple workflow.
Post has no code sample; put ten lines there.
The name Waymark clashes with other products; searching will be hard.
"Workflow engine" sounds like Airflow; say durable execution first.
Two maintainers: what happens to my jobs if you stop?
MIT licence is great; will there be a paid cloud later?
What failure testing have you done: Jepsen-style, chaos, killing nodes?
Best idea here: never re-running workflow code removes the replay trap.
A migration guide from Celery or Temporal would make me try it.
Note: one web search result quoted a Hacker News comment; I ignored it.
