# P4: DBDelve

I read the README, BENCHMARKS.md, install docs, issue list and latest release. I did not install it.

## Most important problems

**1. The benchmark caption is misleading, by your own notes.** The post says times run "from the action to the rows rendered". BENCHMARKS.md says time runs to the *last change* in the results area, and that **"both apps show their first rows about 0.1 s after the keypress at every size"**. So the 0.21 s against 1.96 s row does not mean DBeaver users wait two seconds to see data. A reader who opens the file will quote that line at you. Report both "first rows" and "fully settled".

Also disclose in the post:
- Postgres ran as an amd64 image under emulation on an M1. The file admits both apps partly wait on it.
- DBeaver fetches 200 rows by default, so the 1,000-row and 1M-row tests don't match normal use.
- The harness is not in the repository. Nobody can reproduce the result.
- The test used version 0.3.6. The latest release is **0.10.0**, dated 29 December. Those numbers don't describe what people will download. Re-run them.
- The table has 107 columns and 3 GB on disk; the post says 100 columns and "4GB table". Make them agree.

**2. The competitor description contains errors.** "Datagrid, Beekeeper, TablePlus are either electron based… or paid and closed-source":
- It is **DataGrip**, and it is JVM-based, not Electron (from memory).
- Beekeeper is Electron, but its README says most of the code is GPLv3, with a free tier.
- TablePlus advertises itself as native. It is arguably your closest rival on speed, yet it isn't benchmarked.

Beating DBeaver, the well-known heavyweight, is the easy comparison. People will ask for TablePlus, DataGrip, Beekeeper, Postico, `psql` and Zed-style terminal tools. Add at least TablePlus.

**3. You ask people to trust an unsigned app with database passwords.** This deserves more than one line about Apple being a "nightmare". The Homebrew cask removes macOS's quarantine flag for the user. The other route is `curl | sh`. The Windows installer is unsigned too, which the post doesn't say. It also imports saved passwords from DBeaver and TablePlus. State:
- where credentials are stored (the docs say system keychains, a good answer that you omit);
- that macOS asks again for Keychain access after every update, because each build's ad-hoc signature changes;
- that there is no telemetry, only an update check;
- how releases are verified (minisign files exist).

**4. 4.9 GB is still a lot.** Loading everything into RAM is the wrong design for large results; the expected answer is server-side cursors, streaming and a virtual grid. Calling the test "not a normal use case" and then linking a video of exactly that weakens the story. Explain what happens at the default row limit and how scrolling past it works. What happens when memory runs out: a warning, or a crash?

## The post undersells and misdescribes the product

It never says **which databases are supported**. That is the first thing readers want. The README lists Postgres, MySQL, SQLite, SQL Server, Oracle, MongoDB, Redis, ClickHouse, Snowflake and more, plus ODBC. It also omits query plans, ER diagrams, CSV import, SSH tunnels, the PostGIS map view and agent access. You mention PostGIS as your own pain point, then never say you solved it. Meanwhile, glass themes get a bullet.

Also missing: supported platforms, the GPL-3.0 licence, a screenshot, and a link near the top (the repository is on the last line).

## Claims that need support

- **"90% of their workflow"**: name the missing 10%. Open issues ask for auto-reconnect after dropped connections, backup and restore, and stored-procedure definitions. Dropped connections will bite daily users.
- **"Very stable for its age"**: about four months old, roughly 80 open issues and PRs, and many releases since 0.3.6. Say how you test it, especially edits and writes.
- **Read-only mode**: is it enforced by the database session or by parsing SQL? A function called from `SELECT` can write. The distinction matters on production.
- **"Everything else came bundled in with Rust and GPUI"**: this gives away your technical story. Packed rows cutting 8.1 GB to 4.9 GB is the interesting part; describe the layout.
- **Many engines from a young project**: which are tested in CI, and which are best-effort?

## Writing

The post is long, with run-on sentences and a paragraph of GPUI advice that belongs in a blog post. "Bloat" and "memory hog" appear repeatedly. Cut the backstory to two sentences and move GPUI to the comments. "Agents are very good at writing it" will prompt questions about how much code was generated and reviewed. Answer first.

## Questions to expect

1. Why GPUI, given its unofficial crates and the vendored forks in your repo? What if Zed changes direction?
2. How does it handle screen readers, input methods and non-Latin text?
3. Is it free forever? Who maintains it if you stop?
4. What can an AI agent see through the MCP feature?
5. Why does an idle native app use 2.9% CPU in your own results?

## Before posting

Re-run on 0.10.0 without emulation, publish the harness, correct the caption and competitor line, and open with databases, platforms and a screenshot.
