# P1
- "ESMA confirmed to me" carries the whole legal case, but the reply is not published; please post the exact question and answer.
- Does the free rule cover stored history? The law is about data 15 minutes after publication; an older ESMA Q&A reportedly let venues charge for historic data as an added-value service, and ESMA's page shows that Q&A as deleted on 18 December 2026.
- "EU and UK": ESMA has no say over the UK venues (LSE, Cboe UK, Turquoise). What did the FCA or the LSE say?
- Prices are not adjusted for splits or dividends (the page says so), which quietly breaks the backtesting use named in the post.
- History starts in September 2025 at best, and in November or December 2026 for several venues (Eurex, EEX, Malta, Zagreb): far too short for a serious backtest.
- What pays for it? Free forever with 50,000 requests a day, beside paid plans for other data: will it be limited or closed later?
- An account and API key are needed, which the post never says; for free public data, why not open bulk files (CSV/Parquet) without sign-up?
- The API key goes in the URL query string, where it ends up in logs and browser history; use a header.
- How complete and correct is it? No figures on missed files, cancelled or corrected trades, duplicates, or a check against official closing prices.
- Is the daily "close" the official closing auction price or just the last trade? Which trade types (off-book, negotiated, auctions) count in OHLCV and volume?
- "As long as no fee is charged" is blurry: can a paid app show these prices as one feature among many? Who decides?
- Lookup is by ISIN and MIC only, so ticker users need a second call; one ISIN has a different price on each venue and no consolidated price.
- Is the collector open source, or can the raw files be downloaded, so that others can check it or carry on if the site dies?
- How does it compare with existing sources (Yahoo/yfinance, Stooq, EODHD) or the coming EU consolidated tape?

# P2
- The post never says it is a paid, closed-source product with a 30-day trial; people learn that only on the site.
- "1200-5700x faster than Acrobat" comes with no method: which file, which Acrobat version and settings, how was Acrobat's FPS measured?
- The only named rival is Acrobat, the slow one; where are SumatraPDF, PDF-XChange, Bluebeam, Chrome/PDFium, Firefox, Okular or MuPDF?
- Thousands of FPS is beyond any monitor; time to open, time to first page and zoom delay matter more, and loading is "only" 2-10x.
- Windows x86-64 only; no Linux or macOS build and no word on plans.
- How correct is the rendering? Nothing on transparency, blend modes, overprint, soft masks, odd fonts, or a conformance test set.
- Tessellated triangles are static: do curves stay smooth and thin lines and small text stay sharp at extreme zoom? What anti-aliasing is used?
- How much VRAM and RAM do huge files take, and what happens on integrated graphics or when VRAM runs out? The only test machine named is a GTX 1080.
- What is missing: annotations, measuring, layers, forms, links, printing? CAD users need measuring and layers most.
- The documentation page only says "Coming Soon" while licences are on sale.
- The site has feature videos but no side-by-side run against other viewers on the same file.
- PDFs are untrusted input: is the hand-written parser sandboxed or fuzzed, and in which language is it written?
- The trial contacts the server with a hash that identifies the computer; say so before the download, as offices with confidential drawings will care.
- The stress test was made by the author; please test on public real-world CAD files and publish the numbers.

# P3
- The stories, keywords, example words and part trees are written by a language model (the README says so), but the post does not mention it; that needs a clear label.
- Who with real kanji knowledge checked the stories? The script checks against JMdict, a dictionary, which cannot confirm origins.
- Are the stories true etymology or invented mnemonics? Many popular kanji stories are folk etymology, and learners cannot tell which is which.
- Many kanji are meaning part plus sound part, so "understanding their parts" as a meaning story misleads; show the sound part much more clearly.
- How does it differ from WaniKani, RTK (Heisig), KanjiDamage, Kanji Koohii or an Anki deck?
- Learning kanji alone with English keywords is disputed; many would tell learners to learn whole words in context instead.
- No evidence that it works: one author and a partner who already speaks Japanese well are the only users named.
- Four-choice quizzes test recognition, so guessing is right 25% of the time and inflates the level estimate.
- No sign of an Anki export or a WaniKani/Anki import, so existing learners start over.
- Progress lives only in the browser: clearing data or changing phone loses it unless you remember the manual download; no sync.
- The headline keyword is narrow (本 is "book", though it also means origin or main); do the quizzes accept or teach the other meanings?
- No handwriting practice, only stroke order to look at.
- The review formula is home-made (exp(-t/s), no fixed intervals); why not FSRS, and has it been compared?
- A complete beginner needs kana first; the app should say so or link the kana trainer at the start.

# P4
- Only correct moves are allowed, so a learner can drag at random until something works; does that teach maths or just the interface?
- Seeing why a wrong move is wrong is part of learning; blocking it silently hides the misunderstanding.
- "Move across and flip the sign" is the magic trick teachers fight; the balance idea (do the same to both sides) should be shown during the drag.
- No evidence of learning: has any student or teacher used it, and do they then do better on paper?
- How is it different from Graspable Math, DragonBox or Algebra Touch, which already let you drag symbols?
- Gestures are hard to discover: tap, drag, quick press and press-and-hold mean different things (a quick press takes the whole term, a hold takes one letter).
- When a drop is refused there should be a reason, not just a snap back.
- Mobile is still rough by the author's own words, though touch is the natural way to use this and pupils have phones or tablets.
- Can it be used with a keyboard or screen reader? Dragging alone shuts some pupils out.
- Progress stays in the browser, so a shared school computer or cleared cache can lose it, and teachers cannot see results.
- Who is it for? Age, level and starting point are not stated in the post.
- Is the source open? No repository link is given, and teachers want to know it will not vanish.
- Are alternative valid routes accepted, or only the moves the author expected?
- Every drag should also show the written step, so pupils learn to do it on paper without the tool.

# P5
- "Nobody blocks a keyboard" is false: USB device control, USBGuard and allowlists by vendor/product ID do exactly that, and high-security sites do it.
- This is a BadUSB/Rubber Ducky tool in effect; using it on a locked-down work machine can break policy and get you sacked, and the post gives no warning.
- The control page has no login: the server listens on 0.0.0.0:8088, so anyone on the same Wi-Fi can type into the target machine. Add a PIN or pairing.
- Plain HTTP by default while the use case is sending passwords and SSH keys over Wi-Fi; TLS is an optional extra command.
- An "air-gapped" machine linked to a phone that is on Wi-Fi is no longer cleanly air-gapped.
- The BIOS claim is doubtful: setup_gadget.py sets HID protocol 0 and subclass 0 with report IDs, which is not a boot-protocol keyboard, so many BIOSes may ignore it.
- All demos in the README are marked placeholders while the text says they "prove" BIOS support and 1,000 WPM; show a real video.
- What is new against NetHunter HID, Android USB Gadget tools, Rubber Ducky, Flipper Zero, or a cheap Pi Pico/ESP32 that needs no rooted phone?
- "OS sees only a genuine keyboard" is overstated: it reports the Linux Foundation vendor ID 0x1d6b, and typing at 1,000 WPM is easy for security software to flag.
- Rooting the phone is a big security cost, and many recent phones cannot be unlocked; which current models work? The list stops at about Pixel 4 and Galaxy S10.
- Keyboard layout: does it work if the target is set to German, French or any non-US layout? Nothing is said, and passwords would come out wrong.
- One-way typing has no check: if the target drops keys at 1,000 WPM, how do you know a script or key arrived intact?
- The README reads like AI-written marketing ("Keystroke Cannon", "cyberdeck", emoji tables); plain text and honest limits would earn more trust.
- "Lab tested" and "hardware qualification suite" for a dozen phones: by whom, and where are the results?

# P6
- It began as a fork of OpenDisplay and this was added only in an edit; what exactly is new, and why not contribute upstream?
- How does it compare with Screens, Jump Desktop, Duet, Sidecar, RustDesk or plain VNC? The post says "a few things differently" but names no rival.
- No latency, frame-rate, resolution or battery numbers; "pretty reliable on 5G on a moving bus" is one anecdote.
- Remote use needs your own Tailscale or VPN, which the bus story does not mention.
- It needs Screen Recording and Accessibility rights, so full control of the Mac: has anyone independent reviewed the pairing and encryption?
- Mac text and buttons are tiny on a phone; is it really usable for more than small tasks?
- Only a Mac can be controlled; no Windows or Linux host.
- "iPhone Mirroring, but in reverse" is confusing: is it a second display, a remote desktop, or both?
- Too many modes and names (Window view, Stage Peek, Smart Touch, Natural, Classic, Trackpad, trays); which one should a new user start with?
- How does it create virtual displays: private Apple APIs that a macOS update can break?
- Its own docs say Mac-to-Mac input and Picture in Picture are not fully checked on real devices, and testing on older macOS versions is thin.
- What happens when the Mac sleeps, locks or restarts while you are away? The headless/clamshell limits belong in the post.
- Android lags behind iOS and has no USB connection.
- The cat branding makes a tool with full access to your Mac look less serious; also, how much of the code was AI-generated?

# P7
- Why use this rather than Zig, Rust, Odin, Modula-2, Ada or Oberon+? The post never compares with today's C alternatives.
- What is the memory-safety story? The spec leaves escaped local pointers undefined and there is unrestricted pointer arithmetic, so it looks no safer than C there.
- "Power of C" without speed numbers: native code is mostly stack based and unoptimised, so how much slower is it than gcc -O2 or its own C99 output? The benchmark suite exists, so show results.
- Status is mixed: the post calls native backends work in progress, the README ticks them as done but warns of bugs. What is safe to use today?
- One precompiled download only, for Linux x86-64; Windows and Mac users must build it.
- Building means downloading three repositories by hand and renaming folders, with an own build system and an own Qt fork; too much friction for a first try.
- GPL for the compiler; are programs linked with the runtime (MPL/LGPL) free to be closed or embedded?
- Language levels: does a module at level 1 calling back into higher-level code through a procedure variable get round the guarantee?
- What does "level" mean day to day: does one heap-using helper force a whole module up, and split libraries by level?
- Six levels (0 to 5) plus generics, interfaces, compile-time code and garbage collection is no longer Oberon's simplicity.
- Two spellings of every keyword, optional separators and Pascal operators too: several dialects in one language hurts readability.
- := and begin/end, and the old capital-letter style, will put off C programmers.
- Is anyone besides the author using or contributing to it? Editor support, package manager, debugger and libraries matter more than ports of old systems.
- The proof is ports of old software (Project Oberon, P4, Smalltalk-80), and the OS runs on an emulator; show a driver or kernel on real hardware.

# P8
- Publishing the code and the exact fingerprints lets attackers and Shodan recognise it; the README admits this.
- "Resembled perfectly" is contradicted by the README: guessed XML responses, a placeholder Dixell MAC prefix, a shallow dashboard.
- A fridge controller on a cloud IP looks fake at once; it should sit on a shop-like business or mobile connection.
- One day, two instances and only generic scanners: there is no result yet; come back with weeks of data.
- "Recognised by Shodan as real, not as honeypots" only shows it passes one crawler, not a human attacker.
- "The events on industrial fridge installations in the past weeks" has no link or explanation; what happened?
- How much is new compared with eppser/danfoss-ak-sm-decoy, which has SNMP, Service Tool and a richer simulated store?
- Why not a Conpot or T-Pot module, so that others could deploy it and share the data?
- Will the captured logs, attacker IPs and payloads be published or shared as a feed?
- It is low-interaction: after the defrost button there is little to do, so a skilled attacker leaves quickly.
- Are two or three personas in one Python file enough to hold a visitor for long, and has anyone who owns a real unit compared them side by side?
- Is it safe to expose a hand-written Python http.server parser to attackers? Isolation is left to whoever deploys it.
- Copying vendors' names, pages and certificate fields: any trademark or hosting-provider trouble?
- Real fix is keeping these controllers off the internet and changing default passwords; how does the honeypot help shop owners, and were vendors or CERTs told?
