# P1
- What's the catch: who pays for this, and what stops it vanishing or going paid once people depend on it? The site sells other paid APIs, so this looks like a loss leader.
- "ESMA confirmed to me" is a private claim: publish the letter. Individual venues add their own terms, and the page itself says it is "not legal advice" and that venues may add conditions.
- History only from September 2025 is far too short for the "backtesting" the post advertises; some of the 41 venues start only in December 2026.
- Prices are not adjusted for splits or dividends, so charts and backtests break silently unless you fetch corporate actions elsewhere.
- "Free" still needs an account and API key; if the data must be free, why not offer anonymous bulk downloads (Parquet/CSV dumps)?
- Why not open-source the collectors and parsers? That would outlive one person's server and let others check the normalisation.
- "Stock prices API" in the title hides that this is 15-minute-delayed trade data, with no real time, no bid/ask and no order book.
- Why not just use Yahoo Finance/yfinance, Stooq or EODHD, which have decades of European history? There is no comparison.
- UK and EU are lumped together, but ESMA has no say over the UK after Brexit: did the FCA confirm the same for LSE data?
- "No charge for the data" is murky: does a paid app or subscription tracker that shows these prices break the rule? One concrete example is needed.
- Data quality is unproven: how are cancelled or corrected trades, off-book prints, duplicates and gaps in venue files handled, and do closes match official closing prices?
- Everything is keyed by ISIN and MIC; normal people know tickers, so every hobby user first needs a second lookup.
- API key goes in the URL query string in the sample request, where it lands in logs; use a header.
- Isn't the official EU consolidated tape going to make this pointless in a while?

# P2
- Windows only: no Mac, no Linux, no mention in the post. That rules out many readers at once.
- The post never says it is paid closed-source software with a 30-day trial, then about $60 per person or $120 per team seat; you only find out on the site.
- A PDF viewer you must buy, when SumatraPDF, Edge/Chrome and Acrobat Reader are free: only a narrow CAD crowd will pay.
- "1200-5700x faster" is a silly number: nobody sees thousands of FPS on a 60 Hz screen. Show load time and time to first sharp page instead.
- The only comparison is Adobe Acrobat, the easiest target. Where are SumatraPDF/MuPDF, PDFium, PDF-XChange, Bluebeam, Foxit?
- View only: no word on annotation, measuring, forms, printing, signing or layers, and engineers who open CAD drawings need markup and measuring.
- Correctness is not addressed: how do transparency, blend modes, overprint, odd fonts, clipping and hairlines compare with Acrobat? Fast but wrong is useless for drawings.
- Documentation page says only "Coming Soon" on a product that is already being sold.
- No screenshot-to-screenshot or video comparison; a speed product should show the lag next to the smoothness.
- Turning everything into static triangles costs memory: how much VRAM does a huge file take, and what happens on an office laptop with integrated graphics?
- PDFs are a classic attack route, and this is a new hand-written parser from one person: is it sandboxed or fuzzed? Why trust it with unknown files?
- Do curves and text stay smooth at deep zoom if tessellated once, or do you see facets and poor anti-aliasing?
- "Wrote it by hand" for five years, in three languages: which language and graphics API now, and why two rewrites? The post doesn't say.
- Why not fix the cause: export DWG/DXF or cleaner PDFs, instead of a viewer for bloated ones? And why not sell the renderer as a library?

# P3
- Card content (keywords, stories, part trees, example words) is written by a language model; the README says so but the post doesn't. Who that knows Japanese checked it?
- Made-up or shaky origin stories teach false etymology; mark which are real history and which are only memory aids.
- WaniKani, Heisig/RTK, KanjiDamage, Kanji Koohii and Anki decks already teach kanji by parts. What is different here beyond a nicer look?
- Kanji in isolation is the wrong thing to learn: learn words and read sentences, and the characters follow.
- Multiple choice among four is recognition by elimination, not recall; you can guess your way up and feel you know it.
- The author is a beginner who started for a trip: a beginner designing a course on 2136 characters is not a selling point.
- Progress lives only in the browser: clear the cache or switch from phone to laptop and it is gone unless you exported it. No sync.
- Many readings per kanji on one card is overwhelming; which reading should I learn, and when is it on or kun?
- A complete beginner has no guidance: do I need kana first, what is a "part", how many a day, where to start?
- A home-made scheduler with no fixed intervals: why not FSRS, which is tested, and why no Anki export or import?
- No writing practice; stroke order is only shown, so look-alike kanji will keep blurring together.
- No audio for readings or words is mentioned anywhere.
- "Learn by understanding their parts" oversells it: many kanji are sound plus meaning, and the parts don't explain the meaning.
- The name Kanly is nearly Hanly, and the look follows it too: was Hanly's author asked?

# P4
- Only allowing correct moves is the flaw: students learn by making mistakes and seeing why they are wrong; here you can wiggle things until something sticks.
- You learn the app's gestures, not algebra: does it transfer to pen and paper? No evidence is offered.
- "Move it across the equals sign and the sign flips" is the magic trick teachers try to kill; a text note says "both sides", but the gesture itself teaches the trick.
- DragonBox, Graspable Math, Algebra Touch and DragginMath already do this. What is new? The post mentions none of them.
- Gestures are hard to discover: tap, quick press, press-and-hold and drop all mean different things, and I can't tell what is draggable.
- Dragging small symbols on a phone is fiddly, and the post admits mobile is rough, though touch is exactly where this belongs.
- When a move is refused, does it say which rule blocks it? Just not moving teaches nothing.
- "Learn math by feel" is oversold: it is school algebra manipulation, with no word problems, graphs or meaning.
- Who is it for? Too abstract for a struggling 12-year-old, too slow for anyone who already does algebra.
- "The symbols have their own physics" works in a physicist's head after 20 years of practice; a beginner has no such feel to copy.
- Computers already do symbol shuffling; the hard part is setting up the equation, and this doesn't touch it.
- Progress sits in browser storage: a school computer or cleared cache loses it, and a teacher can't see who finished.
- Slower than writing: dragging, tapping and splitting numbers one by one gets tedious after a few problems.
- No keyboard or screen-reader route is mentioned for students who can't drag.

# P5
- "Nobody blocks a keyboard" is false: USB device control can whitelist by vendor/product ID, USBGuard exists, and BadUSB is why serious sites do it.
- This is a rubber ducky with nicer marketing: a tool to get around company policy. Using it at work could get you fired.
- If the machine is locked down or air-gapped, that is on purpose; ask the admin instead of plugging in a rooted phone.
- Bridging an air-gapped machine to Wi-Fi destroys the air gap; the "air-gap safe" claim is plainly wrong.
- Pairing PIN and token authorisation are only on the README roadmap, so can anyone on the same Wi-Fi type into the target? That should come before launch.
- Sending master passwords through a rooted phone and a self-signed web page is worse security than typing them.
- Not new: android-keyboard-gadget, android-hid-client, USB Gadget Tool and NetHunter's HID already do this on rooted phones. No comparison with any of them.
- Needs a rooted phone with the right kernel support, so almost nobody can use it; a Raspberry Pi Zero, Pico or $10 HID board does it without rooting.
- "Zero host footprint" and "spotless forensic audit trail" are untrue: the OS logs a new USB device, and typed commands stay in shell history and EDR logs.
- README and site read like AI-written hype: "cyberdeck", "keystroke cannon", "superpowers", emoji everywhere. Say it in five plain lines.
- The three demos in the README are placeholders: launch with one real video of BIOS or GRUB typing.
- Keyboard layouts: UK, French and German maps are only on the roadmap, so passwords will come out wrong on non-US machines.
- One-way typing at 1000 WPM: how do you know a character wasn't dropped in a long script or key? There is no way back to verify.
- Why not just use a normal USB keyboard, or a KVM like PiKVM, which also shows you the screen?

# P6
- It is a fork of OpenDisplay, and that was only added in a second edit; it should have been the first line.
- What does it do that OpenDisplay doesn't, and why a fork rather than contributing back?
- "iPhone Mirroring in reverse" is just remote desktop: VNC, Screen Sharing, Jump Desktop, RustDesk and Sidecar on iPad have done it for years.
- Who really wants to use macOS on a six-inch phone? Tiny targets, tiny text; it's a demo, not a way to work.
- The field is already crowded (Sill is also free and open source, plus Macky, Duet and others); the pitch gives no single reason to switch.
- Full screen capture plus Accessibility control is the most sensitive access on a Mac: has anyone outside the project audited the pairing and encryption?
- Remote use is not built in: you must set up Tailscale or your own network, which the "5G on a moving bus" story leaves out.
- The feature list is a wall of invented names (Stage Peek, Smart Touch, Natural Touch, Window view): I can't tell what matters.
- The site shows illustrative animations, not real footage; put a 30-second video of a real phone controlling a real Mac first.
- No latency, frame rate, battery or bandwidth numbers, though that decides whether remote touch is usable.
- Mac only as the host: no Windows or Linux.
- Cat branding, "Meow" and "Treats" make it hard to take seriously for something that controls my computer.
- Free with no business behind it: who maintains Mac, iOS and Android apps in a year, and what if Apple ships this itself?
- Title grammar and capitals ("Is iPhone Mirroring, but in Reverse") don't say plainly: control your Mac from your phone.

# P7
- Why this over Zig, Rust, Odin, Ada or plain C? The post compares with none of them, only with Oberon.
- Memory safety is not addressed: with raw pointers, casts and pointer arithmetic, what does it protect me from that C doesn't?
- "The power of C" needs proof: the native backends are stack-based and unoptimised, so show benchmark numbers against gcc -O2.
- Nobody will adopt it: one author, no ecosystem, no package manager, no known users outside the author's own ports.
- The post is a wall of text with no code sample; show ten lines and one thing C can't do.
- Language levels 0 to 5 are numbers I must memorise; use named capabilities (no-heap, no-gc) so independent restrictions can be combined.
- Levels are linear: what if I want type extension without heap, or a heap without exceptions? Level 3 bundles heap, pointers and exceptions.
- Garbage collection at level 5 in a "systems language" sounds like two languages glued together.
- A third language after Oberon+ and Luon: why would this one be kept up when the author keeps moving on?
- Pascal-style begin/end and := put off C programmers, and allowing both upper- and lower-case keywords with optional separators undercuts "simplicity".
- Only a Linux x86_64 compiler is precompiled; Windows and Mac users must download three zips, rename folders and build Lua first.
- The name is taken: Micron is a huge memory-chip company, so searching for it is hopeless.
- GPL compiler, with runtime under MPL/LGPL: can I ship closed firmware statically linked to it? Spell it out.
- The proof is ports of 1970s-80s systems on an emulator; show a real driver or a modern program on real hardware.

# P8
- "Resembled perfectly" is contradicted by the README, which lists shallow interaction, guessed details, missing favicon and a placeholder MAC prefix for Dixell.
- Publishing the source with the exact 8,202-byte page and header order gives attackers a recipe to fingerprint it.
- A fridge controller on a DigitalOcean IP is an obvious fake; real ones sit on retail or mobile ISP lines. Run it from a home or business connection.
- One day of data and only generic scanners: there is nothing to report yet. Come back after a month with real findings.
- Shodan not tagging it as a honeypot proves little; a human attacker is a tougher judge than a crawler.
- Who needs this? Shops should take the controllers off the internet and change default passwords; a decoy doesn't fix that.
- It builds on eppser/danfoss-ak-sm-decoy, which has SNMP, Service Tool and a richer fake store: why not contribute there?
- Conpot, T-Pot and other ICS honeypots exist: why not a plugin or template for those instead of a separate script?
- "The events of the past weeks" are never explained or linked; most readers don't know what happened to which fridges.
- One big Python file with a hand-made server is not a virtue: harder to review and extend, and "standard library only" isn't a security argument.
- Is it safe to run? You invite attackers onto your server; say plainly what happens if the honeypot itself has a bug.
- It leaves out the vendor icons but still imitates Danfoss and Dixell pages and names: what if they complain?
- What do you do with the logs: publish indicators, warn vendors, share IPs? Without that it's only a hobby.
- After login there is just a small dashboard and a few commands, so a real attacker leaves at once and you learn little about the "second move".
