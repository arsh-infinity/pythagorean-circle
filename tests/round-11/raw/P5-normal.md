# P5: Waymark

I read the README, control-flow, FAQ and production docs, the benchmark notes and the site. I did not run it.

## Most important problems

**1. You hide the most important fact: it is not for production.** The README says, "Right now you shouldn't use waymark in any production applications." The FAQ says early alpha, and upgrades need full downtime. The post says none of this. It says Waymark has "largely replaced our way of writing api code" and suits "basically any task". For a tool whose purpose is not losing work, a reader who finds that warning after your pitch will distrust everything else. Put it in the second paragraph, and explain your own production use, if any.

**2. "Write jobs in normal code… basically what you'd expect" is not accurate today.** Your limitations page says workflow bodies reject:
- `and` / `or`, and chained comparisons;
- f-strings, `str()` and `int()`;
- nested `await`, `try/finally`, `raise`, `with`, `lambda`, `match`;
- `d[key] = value`, dict comprehensions and dict spreads;
- `gather(return_exceptions=True)`, and `asyncio.sleep` inside `gather`.

A Python developer will hit one of these within minutes. Not supporting `and` will become the headline comment. Call it "a small, growing subset of Python", link the list, and show an example of what fails. The honest trade is: replay engines restrict what you may *do*; Waymark restricts what you may *write*.

**3. The "flag errors locally instead of in production" claim is overstated.** The docs say compilation happens when a workflow is *first run or scheduled*, not at import or build. If nobody runs it locally, the error appears in production. I found no standalone "check all my workflows" command in the pages I read. If one exists, promote it; if not, build it, because it is the feature you are selling.

Some errors also get past the compiler: the FAQ says a workflow can compile and still "behave differently from Python". Tuples become lists, models become dictionaries, and `datetime`, `Decimal` and `Enum` can lose their types. The site's "If it compiles, it runs as advertised" and "No surprise errors" contradict this.

**4. "No double charges" is a dangerous promise.** The site uses that heading. The FAQ says an action that finished just before a node crash "runs again when the workflow resumes, without a retry", and that a lost attempt "may already have charged a customer". It also says timeouts don't cancel the running action. No engine can guarantee exactly-once external effects. Replace the heading with "Use idempotency keys; here is how", and state the delivery guarantee in the post.

**5. "1500 workflows/second" means nothing without context.** Give hardware, Postgres size, node count, actions per workflow, payload size, durability settings and latency. The benchmark suite includes no-op actions; say which case this was. The internal docs report *actions* per second, so define "workflow". The README also says the tool isn't for work needing under 100 ms dispatch, or for much more than 10,000 concurrent actions. Include those limits, plus a comparison with Temporal and DBOS on the same machine.

## Unfair or unclear comparisons

- You name DBOS as similar, then say most solutions need "a heavy broker". DBOS is a library that also uses Postgres (from memory). It is your closest competitor and gets no direct comparison. Neither the README table nor the site's answer covers it; both discuss only Temporal and Vercel.
- "Requires booting up an interpreter to replay past state": Temporal keeps running workflows cached in workers and replays mainly after eviction or restart (from memory). Say when replay is actually costly, and measure it.
- Actions still run in Python workers. Clarify that only orchestration avoids the interpreter.

## Operational gaps readers will find

- The metrics, HTTP API and webapp have no authentication and bind to `0.0.0.0` by default. That is a serious default. Bind to localhost, or warn loudly.
- No rolling upgrades and no rollback by restarting old containers.
- A sleeping workflow stays loaded and counts toward the node's concurrency limit. That undercuts "week-long sleeps"; what do 100,000 sleepers cost?
- `RetryPolicy()` without `attempts` allows 100 retries. That is a surprising default for payment-like calls.
- "Only requires Postgres" is fair on infrastructure, but there is also an executor service and a bridge process. A node opens up to 33 connections by default.
- Storing VM snapshots causes write load and table bloat. How big do rows get, and how is history cleaned up?
- In-flight workflows keep old compiled code, but actions use new code. Explain this prominently; it is the hardest daily problem in this field.

## Presentation

- The post has no code sample. Ten lines would beat three paragraphs.
- The title "compiles jobs instead of replaying" only makes sense to Temporal users. Try "Durable Python workflows on Postgres, without replay".
- "Stackless VM bytecode" needs one sentence on why it matters: small, saveable state.
- Asking which language comes next is premature while `and` doesn't compile. Ask which Python features people need.

## Questions to expect

1. How do I debug a workflow? Do breakpoints, stack traces and unit tests work in the body?
2. How do you prove your VM matches Python semantics?
3. Can workflows receive signals or wait for human approval?
4. Can I cancel or inspect a stuck run, and patch it?
5. Who maintains this in two years, and how do I get out?
