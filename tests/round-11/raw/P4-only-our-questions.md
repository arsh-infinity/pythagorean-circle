How does it compare with TablePlus, which is native, fast and not Electron?
TablePlus isn't bloated; lumping it with Electron apps is unfair.
"Datagrid" should be DataGrip, and it runs on the JVM, not Electron.
DBeaver is Java and Eclipse too, so "Electron" isn't the problem there.
Only DBeaver is benchmarked; add TablePlus, DataGrip, Beekeeper, Postico and HeidiSQL.
Beating DBeaver on memory is an easy target.
Why not psql, pgcli, or a terminal client like lazysql or harlequin?
Emacs, Vim dadbod or a VS Code extension already covers me.
Another database client every week; what makes this one last?
DataGrip is now free for non-commercial use (from memory), so why switch?
DataGrip's autocomplete and refactoring is what keeps me paying.
How good is completion with CTEs, subqueries, aliases and several schemas?
Loading a million rows is not something anyone sensible does.
Why pull all rows in memory instead of streaming or a cursor?
4.9 GB for one result still seems huge; page to disk.
56 seconds for a million rows sounds slow; where does the time go?
Benchmark Postgres ran as an amd64 image under emulation on Apple silicon.
So part of those times measures Docker emulation, not the clients.
The benchmark harness isn't in the repository, so nobody can repeat it.
The post says a 4 GB table; the benchmark file says 3 GB on disk.
Launch of 1.1 seconds is good, but not "instant" as README says.
133 MB idle is still a lot for a native app.
What is the idle CPU of 2.9% spent on?
Test on an old Windows laptop, since that was your motivation.
How does it perform with thousands of tables in the schema?
What about wide JSON, big text or blob columns?
Not signed or notarized: I won't give it production passwords yet.
Clearing the macOS quarantine flag automatically is a bad habit to teach.
Installing with curl piped to sh, for a database tool, worries me.
Where are passwords stored: system keychain or a plain file?
Importing saved passwords from DBeaver is convenient and slightly scary.
How is read-only enforced: by the database session or by parsing SQL?
Can a function with side effects run in read-only mode?
Read-only and full access modes are a great idea; make read-only default.
Make production connections red, with typed confirmation before a DELETE.
Warn me about UPDATE or DELETE without a WHERE clause.
Can I run in a transaction, then commit or roll back manually?
Can I cancel a long query, and does the server really stop?
What happens to my tabs when the connection drops or laptop sleeps?
Auto-reconnect and keep-alive is already an open request; I need it.
Are unsaved queries restored after a crash or restart?
Query history with search is essential.
Can saved queries live in a folder that I commit to git?
Share connections with teammates, without the passwords, through a file.
Can it read passwords from 1Password, Vault or a .env file?
SSH tunnels, jump hosts and AWS IAM login are must-haves for work.
List supported databases in the post; it never says which ones.
The README lists many engines; how well tested is each one?
Please support Cassandra, DynamoDB, CockroachDB, Neo4j and Elasticsearch natively.
Is BigQuery only through ODBC? That is a pain to install.
SQL Server users need stored procedures, execution plans and Windows login.
MySQL's DELIMITER for stored procedures is still an open request.
PostGIS made DBeaver crash for you; does the map view handle large geometry?
Can I edit cells, then review the SQL before it's applied?
Column filters and sorting like Excel, without writing SQL, please.
Export to CSV, JSON, Excel, Parquet and Markdown, including huge results.
Backup, restore and copying a table between databases would replace pgAdmin.
Schema diff and migration generation would be a killer feature.
ER diagrams are the only reason I still open DBeaver.
Visual explain plans matter more to me than fast scrolling.
Can I follow a foreign key by clicking the value?
Vim mode in the editor, please.
Charts from query results would be handy for quick checks.
Glass themes hurt readability; is there a plain, high contrast theme?
Glass is a fad, and it costs GPU and battery.
UI looks a lot like Zed; does it feel native on Windows?
Does GPUI support screen readers? Accessibility is usually missing.
How are Chinese, Japanese and Arabic text and input methods handled?
Does it run on Linux with Wayland, NVIDIA and fractional scaling?
Any ARM Windows or Intel Mac build? README says Apple silicon only.
GPUI is controlled by Zed, which isn't updating crates.io; isn't that risky?
What happens if Zed breaks GPUI or stops caring about outsiders?
Why GPUI rather than egui, Iced, Slint, Tauri or Qt?
Is the retained mode in GPUI-kit stable enough to recommend as default?
More detail on packed rows, please; how are types and nulls stored?
"Agents are very good at writing it": how much was AI-written?
I want human review where credentials and DELETE statements are handled.
Version 0.3.6 after a few months, with this many features, worries me.
"90% of workflow" and "very stable" need evidence beyond a few friends.
Too many features already; don't become the bloat you left.
Is it GPL or MIT? The README says it switched.
"No feature behind a paywall ever": then how is it funded?
Will this become a paid product or company later?
Agent access through MCP is useful, but keep it off by default.
Can I disable every AI feature completely?
Does agent access send my rows to a model provider?
No telemetry is good; state it in the post.
Add a portable build for locked-down work computers.
A SQLite file viewer that opens instantly would win me over.
The name DBDelve is easy to confuse with Delve, the Go debugger.
"Delve" also sounds like a ChatGPT word.
Looks great; the keyboard palette and projects are what I wanted.
