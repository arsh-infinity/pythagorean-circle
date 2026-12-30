# P1
- "Free" still needs an account (email) and an API key; the post doesn't say so. Why no keyless access or bulk download of data the law already makes free?
- The licence is shakier than the post suggests: ESMA has no say over UK venues, and Sparcero's own licence page quotes LSEG terms requiring a licence if the data is used in a service that charges. That clashes with "ads or upsells are fine" for UK data.
- What pays for this, and will it stay free? The pricing page sells other data (from $14.99/month), so the free API looks like a funnel. What if it shuts down or changes terms?
- History only starts around September 2025, and some venues only in November/December 2026. That is too short for the "backtesting" the post offers.
- Prices are not adjusted for splits or dividends (page admits it, post doesn't), so naive backtests and long charts will be wrong.
- 15-minute delay, no real-time prices, no bid/ask. The post title just says "stock prices API"; the delay belongs in the post.
- Lookup is by ISIN + MIC (XETR:DE0007164600). People think in tickers, so you need a second API call to the resolver first.
- Visible credit "Data by Sparcero" is required on every plan except Enterprise. The post says the data can be redistributed freely and never mentions this.
- API key goes in the URL query string in the sample request, so it ends up in logs and browser history. Why not a header?
- How good is the data? How are cancelled/corrected trades, duplicates, off-book trades and missing days handled? The docs admit some days have known missing trades.
- Is the collector/normaliser code open source, or can I download the raw archive? Otherwise I depend on one small company.
- Who runs it? The imprint is an LLC at an Albuquerque address with no person named, which is odd for an EU-regulation data service.
- The link opens a long marketing page (map, demos, repeated venue lists); I want a curl example or a try-it box without signing up at the top.
- Coverage questions: which venues are missing (e.g. Warsaw, Budapest, SIX Switzerland), and are OTC/APA trades included? Without them volume is only partial.

# P2
- The post never says it is paid, closed-source software with a 30-day trial. That should be up front; people expected something free or open.
- Windows 10+ x86_64 only. No Linux, no macOS, and the post doesn't mention it.
- What does it cost? The price is filled in by a checkout script; with scripts blocked the pricing page shows only "-----".
- "Wrote it by hand" / own tessellator, but the terms say it incorporates Artifex technology (the MuPDF company). Which part is MuPDF, and why isn't that said?
- Benchmarks compare only with Adobe Acrobat, the slowest target. Show SumatraPDF, MuPDF, Chrome/PDFium, Foxit, Bluebeam, Okular on the same file.
- "1200-5700x faster rendering" compares FPS of a cached static GPU scene with a CPU redraw. What matters is time to first page and load time, and that is only "2-10x".
- Documentation page just says "Coming Soon", yet it is on sale at version 1.1.0.
- How correct is the rendering? Transparency, blend modes, overprint, soft masks, gradients, small text and thin-line antialiasing are where triangle renderers break.
- View only? No word on annotations, measuring, forms, printing or signatures, which people with CAD drawings need every day.
- VRAM and memory use: what happens with thousands of pages, or on an integrated laptop GPU? The only numbers are from a GTX 1080.
- Security: a closed-source PDF parser from an unknown company. Is it sandboxed? Is the installer signed?
- Licence terms put people off: activations are permanent and can't be released, one year of updates, reinstalling Windows can use up another activation, a machine hash is sent to the server.
- Who is behind it? The site only names "ABYSSFOUNDRIES" in the legal text; no about page or author, and the father's story isn't there.
- The site has no side-by-side video against another viewer and no published benchmark table with method.

# P3
- The stories, keywords and part trees are written by a language model. The README says so; the post doesn't. Learners need to know that before trusting them.
- Many stories are invented mnemonics rather than real etymology, but read as fact. Mark clearly which is history and which is a memory aid.
- Part names don't match the stories: ⺕ is "hand" in the data for 侵 but "a broom" in the story, and 又 is "also" but used as "hand". That is confusing for a parts-based method.
- Why this over WaniKani, Heisig/RTK, KanjiDamage, jpdb or an Anki deck? The site and post only compare with Hanly.
- Learning a kanji alone with an English keyword is a disputed method; many would say learn vocabulary and pick up kanji and readings from words.
- Progress lives only in browser storage. Clearing data or changing phone loses it; there is manual export but no sync. Safari may purge it.
- The site loads PostHog analytics (EU server, pageviews, events, exceptions). "No account, progress is in your browser" sounds more private than that; I saw no mention in the README.
- Splits a component into arbitrary bits: 侵 is shown as four parts (亻⺕冖又), though the right side is one shared phonetic unit (浸, 寝 use it).
- True beginners are lost: you need kana first, and typed readings come up quickly. No kana step or link at the start.
- No Anki export/import, and no way to bring in progress from WaniKani or Anki.
- Audio appears to be only the browser's speech engine, so quality varies by device and may be missing; no recorded readings.
- No writing or stroke practice, only stroke order to look at. Will I be able to write any of it?
- Name and look are very close to Hanly ("Kanly"); is the Hanly author fine with that? It is easy to confuse the two.
- The page is an empty shell without JavaScript with a ~5.5 MB script, slow on mobile; and no picture or GIF of the app in the README.

# P4
- Only correct moves are allowed, so you can drag at random until something sticks. Do learners actually learn, or just find what the interface accepts? Mistakes teach too.
- "Move a term across the =" teaches the magic-jump shortcut. Students should see the same operation done to both sides; the explanation is only in text.
- Graspable Math already does this free in the browser with teacher tools, and DragonBox did it for children. What is different here? Neither is mentioned.
- Touch problems: dragging small symbols under a finger, scroll versus drag, press-and-hold to pick up one letter instead of the term. The author admits mobile is rough, yet tablets are what schools use.
- Hidden gestures: some moves are a drag, some a tap on "+" or "·", some a long press. I wouldn't guess that tapping a number splits it. Needs visible hints on what can be done.
- When a move is refused, it doesn't tell you why. A short "you can't cancel here because..." would teach more.
- Who is it for? Starting from zero needs more explanation; those who know algebra find it slow. State level/age.
- No evidence that it works: any test with students or teachers? "Learn math by feel" is a big claim.
- Is it open source? I found no source link or licence.
- Keyboard and screen-reader access: drag-only maths shuts out some students, and schools must care about this.
- Progress is only in browser storage, so on shared school computers it's lost, and a teacher can't see who did what.
- The sandbox for typing in your own equation should be the first thing visitors meet; the post never mentions it.
- "Learn math" is too broad: it's school algebra only. No geometry, word problems, trig or calculus yet.
- The front page has no short video or GIF of a drag, so with scripts off or in a link preview you see only one static line.

# P5
- This is basically a BadUSB / Rubber Ducky on a phone, and the page advertises bypassing DLP and "restrictive enterprise" policy. Using it at work could get you fired; there should be a clear warning.
- "Nobody blocks a keyboard" is false. USBGuard, endpoint tools with VID/PID allow-lists, and kiosk setups do block or flag new keyboards; secure sites glue or lock ports.
- An open pull request says the keyboard+mouse gadget is never configured by Windows 11 on a OnePlus 6: status looks healthy and every keystroke vanishes. That undercuts "works on every OS, BIOS, GRUB".
- The "Field Demos" in the README are placeholders ("Actual demo soon"). Where is one real video of it typing into a BIOS?
- The README and site read as AI-written: "Superpower", "Keystroke Cannon", "Missions", emoji tables, slogans everywhere. I can't find the plain facts.
- Connecting an "air-gapped" machine to a phone on Wi-Fi with a web server means it's no longer air-gapped. Calling it "air-gap safe" is wrong.
- Anyone on the same Wi-Fi could type into the machine. I found no password or pairing for the web UI in the README. You send master passwords and SSH keys through it.
- Self-signed certificates do not give "zero browser warnings" as the site claims; the user has to install or trust them first.
- Needs a rooted phone, which most people don't have, and a rooted phone is a poor thing to trust with passwords.
- Not new: android-keyboard-gadget, USB Gadget Tool, android-hid-client and NetHunter HID already do this, and none is credited or compared.
- A Raspberry Pi Zero, Pico or ESP32-S3 does the same for a few dollars without rooting. Why a phone?
- Keyboard layouts: HID sends key codes, so on a German or French host the text comes out wrong. What about Unicode?
- The README claims a tested-device table for "any USB host in existence", with no recordings or logs as proof, while the open Windows 11 report contradicts it. Who tested what?
- "~1000 WPM" and "genuine/certified USB-IF HID" are unproven; do keys drop at 5 ms, and what certification is there?

# P6
- It's a fork of OpenDisplay, and that was only added as an edit after posting. The site's front page should say it too.
- How does it differ from Screen Sharing/VNC, Jump Desktop, Duet, Sidecar, Mirage or Sill (also free and open source)? The post names no rival.
- What is the latency and frame rate? No number and no real video, only "pretty reliable on a bus".
- The website shows animated mock-ups instead of the real app. I want a real screen recording on a phone.
- The site is overwhelming: endless sections, menus, moving demos and invented terms (Stage Peek, Smart Touch, Natural Touch, Trays). I can't tell in ten seconds what it is.
- Remote use needs your own VPN/Tailscale; there is no relay. The post's "5G on a moving bus" doesn't mention it.
- It asks for Screen Recording and Accessibility, i.e. full control of my Mac. Has anyone audited the security, and what if the phone is stolen?
- "iPhone Mirroring, but in Reverse" is confusing: is it a second screen, a remote desktop or a window manager?
- Mac only as the host. Windows or Linux support?
- Mac windows on a phone screen are tiny. Does it resize or reflow windows, or do I pinch and zoom all day?
- The cat name and theme make it look like a joke; hard to recommend at work.
- Post, README and site disagree: Android "closed testing" vs on Google Play, and Mac 2.1 vs 2.2.
- A flood of open bot-like PRs and huge feature growth in about three months: is it AI-written, and can one person maintain it? Clipboard sync is reported broken in open issues.
- Battery drain, heat and mobile-data use while streaming aren't mentioned.

# P7
- Why this instead of Zig, Rust, Odin, Modula-2 or Ada? The README only argues against C and Oberon and has no comparison.
- What about memory safety? With `@`, ptroff, casts and manual heap it seems as unsafe as C. Which checks (bounds, nil, use-after-free) exist, and at which level?
- The level numbers are opaque: 0 to 5, default 3. Why not named features? The README's list also skips level 2, though an example uses it.
- "Power of C" while the native code generator is mostly stack-based, unoptimised, and "expect that there are still bugs". Where are benchmark results against C?
- GPL 2 or 3 for the compiler puts people off; is my compiled program affected? The runtime is MPL/LGPL, which is awkward for static linking in embedded work.
- Only a Linux x86_64 binary is offered. Windows, Mac and ARM users must build.
- The build is strange: download three zips, rename folders, compile Lua, use your own BUSY system and LeanQt. An open issue reports that this build fails.
- Upper- and lower-case keywords, optional separators, plus Pascal operators: several ways to write everything harms consistency in a language sold on simplicity.
- Pascal/Oberon syntax (begin/end, :=, repeated procedure name at END) will put off C programmers. What does it gain?
- The name Micron clashes with the memory-chip company and is impossible to search for.
- Is anyone but the author using it? One person, three or more languages (Oberon+, Luon, Micron): will it be maintained?
- No editor support mentioned beyond its own Qt IDE: no LSP, VS Code plugin or package manager.
- Downloads and the textbook are on plain http with no checksum or signature.
- The README lacks a plain hello world, a "why" in two lines, and a table of levels; the post's Readme link is also cut off ("Readme.m....").

# P8
- Publishing it on GitHub lets attackers fingerprint it; the README admits "public code can be fingerprinted". How long does it stay convincing?
- One day live and only scanners: there are no results yet. Come back with data on what real attackers did.
- "Resembled perfectly" is contradicted by the README: the real favicon and start page are left out, some XML replies and MAC prefixes are guesses, and interaction is shallow.
- A fridge controller on a $4 DigitalOcean IP looks fake. Real ones sit on shop or ISP lines; the README itself says cloud IPs look suspicious.
- It claims patched firmware 4.3.1 while the attacks hit old units. Why would an attacker bother with the patched one?
- The correct "code of the day" is logged but doesn't let them in, so you lose the second move for the most interesting exploit.
- Shodan not tagging it as a honeypot after a day proves little.
- Which "events in the past weeks"? The post gives no link or explanation of the supermarket attacks.
- Copying Danfoss/Dixell/Carel names and page look: any trademark or legal trouble?
- Why are these controllers on the public internet with default passwords at all? That is the real problem.
- Everything in one Python file is hard to review and extend; why not a persona/plugin for Conpot or T-Pot?
- What happens to the data: will logs or attacker IPs be shared as a feed, and is there alerting or SIEM export beyond a JSON file?
- The README is a dense wall of details with no screenshot of the fake dashboard, which is what I wanted to see.
- Is it safe to host? Someone breaking out of the decoy, or a provider complaint about an "exposed industrial device", needs a clearer answer.
