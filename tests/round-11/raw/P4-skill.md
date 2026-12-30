# DBDelve: what readers will notice

I read the README, BENCHMARKS.md and open issue titles. I did not run it.

## Most important
- The benchmark hides a key fact. BENCHMARKS.md says both apps show first rows after about 0.1 s.
- That is true "at every size". So the "1.96 s" for DBeaver is until the whole result settles.
- "From the action to the rows rendered" will be read differently. Fix that line.
- You compared only with DBeaver, the easy target. Test TablePlus, DataGrip, Beekeeper Studio and psql.
- Nobody needs a million rows and 100 columns in a grid. Why not stream or fetch pages?
- 4.9 GB of memory is still huge. A virtual scroller could keep only nearby rows.
- The app isn't signed or notarized, and it holds production database passwords.
- The Homebrew cask removes macOS's quarantine flag. Security-minded readers will object.
- How are passwords stored: Keychain, encrypted file or plain text? The post must say.

## The numbers
- Post: "100-column table" and "4GB table". BENCHMARKS.md: 107 columns, 3 GB on disk, 4 GB result.
- Postgres ran as an amd64 image under emulation, so both apps partly waited for it.
- DBeaver had its row limit off and a 16 GB heap. By default it fetches 200 rows.
- You admit the large case isn't normal. Then why is it two of five rows?
- The test harness isn't in the repo, so nobody can repeat the results.
- One Mac, one local table. Test Windows, Linux and a slow remote connection.
- 133 MB idle is good against Java. How does it compare with TablePlus?

## Unfair or wrong about rivals
- DataGrip is Java, not Electron. The sentence can be read as calling all three Electron.
- Beekeeper Studio has an open-source community edition.
- TablePlus is native and fast, with a limited free version (from memory).
- DataGrip is free for non-commercial use (from memory, look it up).
- Not named: DbGate, HeidiSQL, pgAdmin, Sequel Ace, Postico, Harlequin, pgcli.
- Other Rust and GPUI clients exist: Quarry, RSQL, Dbento, Tupli. How is yours different?
- "DBeaver just crashed on me" is an old story from an old machine. Is it still true?

## Missing from the post
- Which databases work! The README lists over a dozen, and the post names only Postgres.
- Which systems it runs on. macOS, Linux and Windows are supported, but the post doesn't say.
- No screenshot in the post, though it sells a pleasant feel.
- The repo link is at the very bottom. Move it to the top.
- The licence: GPL-3.0 now, MIT before. Why did it change?
- SSH tunnels, query plans, ER diagrams and map view are stronger than "glass themes".
- PostGIS started your story, and you have a map view. Mention it!
- Agents can connect through MCP. That deserves a mention and a safety explanation.

## Safety with real data
- Is read-only enforced by the database, or only by checking the SQL text?
- Can a function call or a CTE write data in Readonly mode?
- What separates "read-write" from "Full Access"?
- Are edits run in a transaction? Can I undo?
- Does cancelling a query really stop it on the server?
- What happens if the connection drops mid-edit? Auto-reconnect is still an open request.
- Do query history, logs or result caches save private data on disk?
- What can an agent see, and does the data go to a cloud model?

## Daily use questions
- Autocomplete quality is why people pay for DataGrip. How close is it with CTEs, aliases and subqueries?
- Schema changes, table designer, index editing, users and permissions?
- Stored procedures and debugging? MySQL DELIMITER support is an open request.
- Backup and restore? Also an open request.
- How does it handle 5,000 tables or many schemas?
- Vim mode, multiple cursors, SQL formatting, snippets?
- Export to CSV, JSON, Excel, Parquet or INSERT statements?
- Shared team connections and queries in git, without passwords?
- Screen readers, font scaling, right-to-left text and high contrast?
- Intel Macs? The README lists Apple Silicon only.

## Built on GPUI
- Zed controls GPUI and doesn't update the crate officially. What if it breaks or changes direction?
- You call that easy, then say "you just have to dig deep". That sounds like a warning.
- Linux graphics, Wayland, remote desktop and virtual machines are likely weak spots.
- An open issue says Ctrl-K chords never complete on Wayland. That hurts a keyboard-first claim.

## The future
- "No feature is ever going behind a paywall." How will you fund years of driver work?
- One main author: who fixes it when you are busy?
- "Agents are very good at writing it": how much is AI-written, and who reviews it?
- "Very stable for its age" rests on you and "some other folks". How many, on which databases?
- "The zed way of adding features" is unclear. Where is the roadmap?
- "90% of their workflow" has no source. Which 10% is missing?

## Wording
- The opening paragraphs are long run-on sentences. Cut the GPUI thanks to one line.
- "Bloat" is an insult, not evidence. Let the numbers speak.
- "Everything else came bundled in with Rust" undersells your work and invites "so what did you do?"
- The name: is it "D-B-Delve"? "Delve" is also a famous AI-writing word.

An AI made this list, so show your work to a real person too. For the check sheet, ask for **full**.
