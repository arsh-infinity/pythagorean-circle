# DBDelve: review (checked 30 December 2026)

**1. The post never says which databases it supports.** This is the first thing anyone wants. You only imply Postgres. The README lists Postgres, MySQL, MariaDB, SQLite, DuckDB, SQL Server, Oracle, MongoDB, Redis, ClickHouse, Snowflake, Databricks and more, plus ODBC. Put that in the second sentence.

**2. Platforms are missing.** Say macOS (Apple Silicon only, per the README), Linux and Windows. Intel Mac users need to know early. The README also says connection import from DBeaver and TablePlus is a macOS feature; your post offers it to everyone.

**3. The competitor paragraph will be picked apart.**
- TablePlus describes itself as native, not Electron.
- DataGrip is Java-based, not Electron, and has free non-commercial use (from memory).
- Beekeeper is Electron but has an open-source edition.
- Open-source native clients exist, such as TablePro, which describes itself that way; "the only thing missing" will be challenged with a list.

Say what you disliked about each, or drop the list.

**4. The benchmarks are old.** You measured 0.3.6 on 11 October; the latest release is 0.10.0 (29 December). Many features have landed since. Rerun them.

Other objections:
- Only DBeaver is compared, the easiest target. Add TablePlus and Beekeeper, since you call them bloated.
- Postgres ran as an amd64 image under emulation, and your own notes say both apps spend time waiting on it at large sizes.
- The measuring harness isn't in the repo, so nobody can reproduce it.
- Your benchmark file says both apps show first rows in about 0.1 s at every size, and DBeaver fetches only 200 rows by default. Both matter for daily use and are missing from the post.
- "4GB table" in the post versus 3 GB on disk in the benchmark file: explain that the 4 GB is the result data.

**5. Security and trust get almost nothing.** A database client holds production credentials.
- Where are passwords stored, especially imported ones?
- "Not signed" understates it: your Homebrew cask and install script remove the quarantine flag. Say so, give checksums, and explain Windows signing.
- State that there's no telemetry and only an optional update check.
- How is read-only enforced on each engine? A mode that relies on parsing SQL will be attacked immediately.

**6. Agent access is omitted.** The README says MCP clients can query connections you share, with writes needing approval. Some readers want this; others will be alarmed to discover it after installing. Mention it, its defaults, and the off switch. Explain what stops a destructive statement from getting through an agent, including on engines without database-level read-only.

**7. Expect doubts about maturity.** The repo dates from August, supports a very long list of engines and features, and sometimes ships two nightlies a day. "Very stable for its age" from friends won't carry it. Readers will ask how much was written by agents, how it's tested against real servers for each engine, and which engines you actually use daily. Mark engines as solid or experimental.

**8. Say what's missing.** "No parity with mature clients" is too vague. Name the gaps someone would hit: open issues and pull requests cover things like backup and restore, reconnect and keep-alive, type-specific cell editors and Hive support. Say which are still missing.

**9. Missing basics**
- Licence: GPL-3.0 (relicensed from MIT).
- Money: you say open source; the README promises no paywall. Say how it's sustained.
- A screenshot or the video near the top, and the repo link too.

**10. Cut the GPUI section.** It takes a large share of the post and "retained mode", "GPUI-kit" and the crates.io complaint are unclear to most readers. Keep the packed-row memory result (8.1 GB to 4.9 GB) and move framework advice to a comment. Also remove "imo", "I am" about glass themes, and tighten the history of your old laptop to two sentences.

I did not install or run the app.

Note: one of my competitor searches returned a Hacker News link in its results, about another product. I did not open it or use it.
