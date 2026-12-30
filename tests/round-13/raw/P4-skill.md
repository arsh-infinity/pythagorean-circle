# DBDelve: what readers will catch

## Fix before sharing

1. **The benchmark is stale.** It tests 0.3.6 from 11 October; v0.10.0 is out. Re-run it.
2. **A key fact is omitted.** Your `BENCHMARKS.md` says both apps show first rows in about 0.1 s "at every size". Your table times the last screen change. "Action to the rows rendered" will mislead.
3. **The rivals sentence is wrong or muddled.** TablePlus is native, not Electron (from memory). DataGrip runs on the JVM (from memory) and is free for non-commercial use.
4. **Security is the first objection.** The app holds database passwords, is not Apple-signed, and your Homebrew cask clears macOS's quarantine flag. The post says only "not signed".
5. **The post undersells and hides basics:** supported databases, operating systems, licence, and agent access are all absent.

## Wrong or weak

- Beekeeper is Electron but has an open-source edition (from memory).
- "Bloated and memory hogs": you measured only DBeaver.
- One machine, one table, one query shape, one competitor.
- The harness isn't in the repository, so nobody can reproduce this.
- DBeaver normally fetches 200 rows; you disabled limits for both.
- You raised its heap to 16 GB. That changes its memory behaviour.
- "Had to be raised manually" sounds like a flaw; defaults avoid that case.
- Postgres ran emulated, affecting large timings. The post doesn't say.
- Post says 100 columns; the benchmark table has 107.
- "4GB table" here, "3 GB on disk" in the benchmark: explain both.
- 4.9 GB for about 4 GB of data: why hold everything instead of streaming?
- "Very stable for its age" and "90% of their workflow" have no evidence.
- "Daily driving" by "some folks": how many, on which databases?
- "Plus some more" features: name the ones others lack.
- The GPUI paragraph is long and distracts from the database client.
- "Retained mode which is experimental" is unclear and irrelevant to users.

## Missing or unclear

- Which databases are native, plugin-based or ODBC? Equal quality?
- macOS, Linux, Windows: which are tested daily?
- Where are passwords and query history stored, and encrypted how?
- What exactly does read-only enforce: database session or just the app?
- How does it detect destructive SQL? CTEs, functions, `UPDATE` without `WHERE`?
- What is "Full Access" beyond read-write?
- Transactions, commit/rollback and cancelling a running query?
- SSL, SSH tunnels and IAM login are important; the post skips them.
- Importing from DBeaver reads saved passwords. Say that clearly.
- What agents see through MCP: schema only, or row data sent to providers?
- README says agent access is macOS and Linux only.
- What does update checking send? Are updates signature-verified?
- GPL-3.0, previously MIT: why, and will there be a paid tier?

## Criticism and questions to expect

- "Another Rust database client." Why this one over the others?
- Compare DbGate, TablePlus, Sequel Ace and Beekeeper too (from memory).
- I never load a million rows. What about everyday editing and completion?
- Is completion schema-aware with CTEs, subqueries and multiple schemas?
- Can I trust a month-old daily driver against production?
- Thirteen native databases this young: which are actually solid?
- How much was written by agents, and who reviews the security-sensitive parts?
- Glass themes: can I turn transparency off for readability?
- Does it work with screen readers? Is GPUI accessible?
- What happens to GPUI if Zed changes or stops supporting outsiders?
- Why `curl | sh` for something that stores credentials?
- Will it survive one maintainer losing interest?

## Requests to expect

- Signed and notarized Mac builds before anything else.
- ER diagrams, explain plans, import/export: already there? Say so.
- Vim keybindings.
- A screenshot near the top of the post.
- Benchmarks against a native competitor, with scripts.
- Schema editing, data export formats and saved query sharing.

## Order of work

Fix the competitor sentence, re-run benchmarks on 0.10.0 with first-row times, and state the security situation plainly. Then list databases and platforms.

An AI made this list, so show your work to a real person too. For the check sheet, ask for **full**.
