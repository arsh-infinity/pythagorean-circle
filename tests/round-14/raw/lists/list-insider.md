# P1
- Legal basis rests on "ESMA confirmed to me": please publish the actual letter/Q&A. The page itself admits "each venue may add its own conditions"; have the 41 venues (LSE, Euronext, Deutsche Börse) agreed, and what happens when one sends a cease-and-desist?
- Does the ESMA answer cover the UK at all? The UK is outside the EU and has its own UK MiFIR under the FCA, yet LSE, Cboe UK and Turquoise are included.
- "Free" still needs an account, an API key and a visible "Data by Sparcero" credit (waived only on Enterprise). Why a sign-up for data that must be public, and does selling removal of the credit count as charging for it?
- History starts only in Sept 2025 (Vienna Jan 2026, Eurex Nov 2026, several venues Dec 2026). That is far too short for the backtesting the post suggests.
- Prices are not adjusted for splits or dividends, and I see no corporate-actions feed for it. Raw OHLCV gives false jumps and wrong backtests.
- Who pays for this, and how long will it stay free? What is the business model, and what happens to users if the site closes?
- How is it different from Yahoo Finance/yfinance, Stooq, EODHD, Twelve Data, Alpha Vantage, Finnhub, Polygon/Massive or OpenFIGI-based setups? A comparison table is missing.
- No bulk download of the history: the bulk file is last prices only, and history is fetched per instrument. A daily Parquet/CSV dump would suit backtests far better than thousands of JSON calls.
- Is the collector/normaliser open source? 41 differing CSV/JSON feeds is the hard part; people would want to run it themselves and help fix parsers.
- How are cancelled, amended and duplicate trades, off-book/OTC prints, auctions and trade-condition flags handled? The sample trade row shows no flags, and these quietly wreck OHLCV bars.
- What happens when a venue changes its file format or your scraper misses the short publication window? Days are marked "incomplete", but is the gap ever filled, and what is the completeness per venue?
- Lookup is by ISIN + MIC only. Most hobbyists know tickers, so ticker lookup belongs in this API, not in a second call to a resolver.
- Coverage gaps: SIX Swiss and Warsaw are not in the venue list, nor are OTC trades reported through APAs, so volume is not the whole European market. Is there a consolidated price per ISIN across venues?
- The API key goes in the URL query string, so it lands in logs and browser history; support an Authorization header.

# P2
- Windows 10+ x86_64 only. No Linux, no macOS, no ARM, though a GPU renderer should port. When?
- It is paid, closed-source software with a 30-day trial, and the post never says so or gives the price. The price should be in the post.
- Which graphics API is it (Vulkan, D3D11/12, OpenGL), and which language did the third iteration use? What were the first two and why were they dropped?
- "1200-5700x faster than Acrobat" compares FPS on one machine (GTX 1080). Compare with fast viewers: SumatraPDF/MuPDF, PDFium in Chrome/Edge, Foxit, PDF-XChange, Bluebeam, Okular. No benchmark table or method is published.
- Hundreds or thousands of FPS is meaningless on a 60-144 Hz screen. Time to first page, load time and worst-case frame time matter more.
- What does it need on a weak office laptop with an Intel iGPU and shared memory? No minimum GPU, VRAM or RAM is stated, and only a discrete card is quoted.
- How is antialiasing done: MSAA, analytic coverage, supersampling? Triangle tessellation usually gives poor hairlines and thin CAD strokes.
- If geometry is static, what happens to curves when you zoom in very far? Fixed tessellation shows facets, or you pay for it in VRAM. What tolerance and what maximum zoom?
- How is small text rendered: glyph triangles, atlas or SDF? No hinting or subpixel rendering tends to look worse than Acrobat at 100%.
- How complete is the PDF support: transparency groups, blend modes, soft masks, overprint, ICC/CMYK, JPEG2000/JBIG2, Type 3 fonts, layers (OCGs)? No conformance list or test-suite result.
- It is a viewer only? Engineers need measuring, markup/comments, layers, forms, printing and signatures; the site lists none of those.
- The documentation page just says "Coming Soon", while the product is already on sale.
- Own parser on untrusted PDFs is a classic exploit target. Is it memory-safe, sandboxed, fuzzed? Is the installer code-signed?
- How does it differ from Vello, Pathfinder, NV_path_rendering or Skia Ganesh/Graphite, which already do GPU vector work? Why own CPU tessellation instead of compute shaders? Would you license the renderer as a library?

# P3
- The stories, keywords, example words and part trees are written by an LLM (stated in the README, not in the launch post). That should be disclosed up front; checking against JMdict cannot verify an origin story.
- Etymology versus mnemonic is mixed: which stories are real origins and which are invented? Label them, and cite sources such as Outlier.
- How is this different from WaniKani, Heisig's Remembering the Kanji + Kanji Koohii, KanjiDamage, jpdb, Ringotan, Kanji Study or an Anki deck? No comparison.
- Learning isolated kanji with one keyword is a disputed method; many learners would say learn vocabulary and read instead. Words come in only after a kanji is already remembered.
- Readings quizzed out of context: with several on/kun readings per kanji, "pick the reading among four" is ambiguous. Which one counts as right?
- Multiple choice trains recognition, not recall; you can guess one in four or eliminate. Offer typed answers from the start.
- No writing practice: it shows stroke order but never asks you to draw, which is how many people make similar kanji (待/持/侍) stick.
- Progress lives only in browser storage. Safari/iOS can evict it, and there is no sync between phone and laptop beyond a manual file. A sync option is needed.
- Custom memory formula (exp(−t/s)) instead of FSRS or SM-2, with no evidence that it schedules better. Why not FSRS, and has it been tested against review logs?
- No Anki export or import: people with years of WaniKani/Anki progress want to bring it in or take the cards out.
- No audio for readings or words, as far as I can see. Pronunciation and pitch accent are missing.
- The JavaScript bundle is about 5.5 MB uncompressed; split the data so the first load on a phone is quicker.
- Beginners need more explanation at the start: on versus kun readings, what the coloured tile borders mean, and whether kana is required first.
- Phonetic components (e.g. 寺 → 時/持/侍) are the most useful part of decomposition for readings; can I browse or learn by sound family instead of by frequency?

# P4
- How is this different from Graspable Math, which already lets you drag symbols in real algebra notation, and from DragonBox Algebra? Neither is mentioned.
- Allowing only correct moves may teach dragging, not algebra: a student can wiggle terms until something snaps. Mistakes are where learning happens; add a mode that allows a wrong move and shows why it fails.
- "Move the term across and flip its sign" is the shortcut many teachers fight against. The animation should show the same operation on both sides (−3 on each side), not just +3 turning into −3.
- Is there evidence that it transfers to paper? Any test with real students, before/after scores or a class trial?
- Mobile is admitted to be rough, but phones and tablets are where dragging feels natural and where pupils are. Small targets such as exponents and minus signs sit under your finger.
- The gestures are hard to discover: tap a sign, drag a term, press and hold for a single letter. When nothing happens you can't tell a wrong move from a missed grab.
- Is it accessible? Drag-only maths shuts out keyboard and screen-reader users; it needs a keyboard way to make every move.
- Which algebra engine is underneath: own rewrite rules or an existing CAS? How do you prove no rule is wrong (division by zero, √x² = |x|, lost roots)?
- Is it open source? No code link is given, and schools and contributors will ask.
- Progress is in the browser cache only, so it is lost on shared or wiped school computers and between devices. Add export/import.
- Teachers can share a set by link but get no results back: who finished, how many tries, where they got stuck. An export code would solve it without accounts.
- Teacher sets are written in a text format with fields like `exercises:` and `moves:`; most teachers need a visual editor.
- Whole exercise set inside the URL: how long can it get before chat apps, LMSs or QR codes break it, and can pupils read the answers from it?
- Free play is what I'd want: type my own equation and manipulate it, then export the steps as LaTeX for homework or real work.

# P5
- The web UI has no authentication: the README lists PIN, tokens and localhost-only mode as future roadmap. Anyone on the Wi-Fi can type into the target machine. That must be fixed before release.
- Plain HTTP on port 8088 by default while the headline use is sending passwords; HTTPS is an optional extra. Passwords cross the LAN in clear text.
- "Nobody blocks a keyboard" is false. USBGuard, Windows device-installation policies, EDR/DLP tools and BadUSB defences whitelist VID/PID, and high-security sites lock or fill USB ports.
- This is BadUSB / Rubber Ducky under another name. How does it differ from USB Rubber Ducky, Flipper Zero BadUSB, NetHunter's HID attacks, P4wnP1 or O.MG cable?
- Using it to get round an employer's lockdown can get you fired or worse. The "restricted workstation" use case and "spotless forensic audit trail" pitch read as policy evasion; a clear warning is missing.
- Existing tools do it already: Arian04's android-hid-client (USB HID Client), pelya's android-keyboard-gadget, USB Gadget Tool, InputStick. What is new here?
- Air gap: hooking a Wi-Fi-connected phone to an isolated machine makes a wireless bridge into it. The claim that the target "stays 100% network-isolated" is misleading.
- Why need a rooted phone? A Raspberry Pi Zero 2 W, a Pico W, an ESP32-S3 or a CH9329 cable does the same for a few dollars, without breaking a phone's security.
- Why not Bluetooth HID? Android has had a HID device profile since Android 9, with no root. It fails in BIOS, but would cover most everyday cases.
- US layout only: UK, AZERTY and QWERTZ are still on the roadmap. Typing a password on a German or French host silently produces wrong characters; what about Unicode, Caps Lock state and IMEs?
- 1000 WPM one way with no feedback: how do you know a character was dropped by a slow BIOS, VM or remote console? A dropped character in a root script is dangerous. Is there any verification?
- Zero trace is overclaimed: hosts log USB insertion with VID/PID, and EDR sees keystroke speed and the commands. Which VID/PID does it present, and can it be changed?
- The demos in the README are placeholders ("Actual demo soon"). A BIOS video is the one proof people want.
- The tested list is old phones (OnePlus 6/7, Pixel 3/4, Poco F1). Does it work on recent phones with GKI kernels, and why a web daemon rather than an ordinary APK?

# P6
- The fork origin was only added in an edit. What exactly is new compared with OpenDisplay, and why not contribute upstream?
- What is the measured latency, frame rate, resolution and bitrate on USB, Wi-Fi and 5G? "Pretty reliable on a moving bus" is no number.
- Crowded field: Sill (also free and open source), Mirage, TouchNow, Apperture, Duet, Luna, Astropad, Jump Desktop, Screens, RustDesk, Sidecar. Why pick this one? The comparison page is not a hands-on benchmark.
- The title confuses: "iPhone Mirroring in reverse" is simply remote desktop/VNC from a phone. Say plainly that it shows and controls a Mac from an iPhone.
- Extend relies on Apple's private CGVirtualDisplay interface. What happens when a macOS update breaks it? Is there a fallback?
- Remote access needs your own Tailscale/VPN; there is no relay or NAT traversal. The bus story hides that setup from ordinary users.
- An app with Screen Recording and Accessibility permission plus lock-screen password entry is a very big trust ask. Has anyone audited the pairing and encryption?
- The sender is Mac only. Windows and Linux hosts are what many people would want.
- Desktop windows on a 6-inch phone have tiny text and tap targets. Does Window view resize the app to phone shape, or only shrink the picture? The docs say the original window isn't resized.
- Battery drain and heat on phone and Mac over an hour of streaming are not mentioned.
- What happens with DRM video (Netflix, Apple TV), which normally shows black under screen capture? A big reason people want a second screen is video.
- Too many modes: Classic, Natural, Smart Touch, Trackpad, Mirror, Extend, Window, Stage Peek, trays, chords. A new user needs one good default and less text on the site.
- The website uses illustrative demos instead of a real, unedited video on a phone. Show actual use with a finger on screen.
- The cat name and "Meow" branding make a remote-control tool look like a toy; some will hesitate to install it on a work Mac. Is the GPLv3 licence compatible with the App Store for a fork with other contributors' code?

# P7
- Why this over Zig, Rust, Odin, C3, Hare, Nim, Ada/SPARK or Modula-2? The post compares only with C and Oberon.
- What about memory safety? With pointer arithmetic, `@` addresses and `cast`, is it as unsafe as C? Bounds checks, use-after-free and null handling are not explained in the post.
- Native code is stack-based and unoptimised ("expect that there are still bugs"). A C replacement needs benchmark numbers against gcc/clang -O0 and -O2; none are quoted, though an Are-we-fast-yet port exists.
- "With the power of C" oversells while it lacks an optimiser. Why not LLVM, QBE or GCC as backend, or lean fully on the C99 generator?
- The name clashes with Micron Technology (memory chips) and other "Micron" projects; it is unsearchable and a trademark risk.
- Language levels are the main new idea, but are shown too little. What do I do at level 1 when I need a library written at level 3? Do levels split the library ecosystem in two?
- Why is GC a level in a systems language at all, and how do GC-managed and manually managed pointers mix?
- GPL 2/3 compiler, runtime under MPL/LGPL: can I ship closed firmware statically linked with the runtime? LGPL on bare metal is awkward; add a clear exception.
- Prebuilt compiler exists only for Linux x86_64. No Windows, macOS or ARM binaries, no package.
- Building needs LeanQt, the custom BUSY build system and hand-renamed folders, while the IDE uses qmake/Qt 5. That stops casual testers; one plain build command is needed.
- Tooling: no LSP, VS Code support, formatter, package manager or debugger outside its own IDE. Who will use it without their editor?
- The syntax puts off C people (`begin/end`, `:=`, `^`), and allowing both upper- and lower-case keywords plus optional separators gives several dialects for no gain.
- Concurrency is not mentioned: atomics, volatile/MMIO, interrupts, threads, memory model, inline assembly. Kernels need them.
- One-person project: who else uses it, is the spec frozen at a 1.0, and which real hardware has it booted on? The Project Oberon port runs on an emulated RV32; the Raspberry Pi is unfinished.

# P8
- Publishing the code makes it easy to fingerprint: attackers and Shodan can match exact responses. The README admits it; how will you keep it hidden once the repo is popular?
- One day live and only generic scanners seen: there are no results yet. Come back with months of data; what did real attackers do?
- "Resembled perfectly" is overclaimed. The README lists guesses, invented XML responses and placeholder MACs, and there is no sign it was compared with a physical unit.
- Hosted on a $4 cloud droplet: a fridge controller in a DigitalOcean range is suspicious at once. Real ones sit on business DSL/4G lines; run it from a residential or mobile IP.
- Not being tagged as a honeypot by Shodan proves little. Was it checked against Censys, GreyNoise or a skilled human?
- How is it different from Conpot, GasPot, HoneyPLC, T-Pot, Cowrie or the eppser/danfoss-ak-sm-decoy it builds on? Why not a Conpot template or T-Pot plug-in?
- Shallow interaction: the dashboard has a few fake cases, so an attacker who tries anything else notices fast. Do temperatures drift, alarms fire and defrosts take effect believably over hours?
- Legal/trademark: it imitates Danfoss, Copeland/Dixell and Carel login pages. Have the vendors complained, and does copying firmware HTML or favicons create copyright trouble?
- No feed of the captured data: will you publish IPs, credentials and payloads, or export to MISP, STIX, GreyNoise or a SIEM? JSON lines in a file only.
- Which "events of the past weeks"? The post gives no link or explanation, and many readers don't know about the fridge attacks. Link a source.
- Python's standard-library HTTP and TLS stack has its own fingerprint (JA3S/JARM, TCP, error and timing behaviour) different from real nginx. Is JARM matched against real units?
- One 1,700-line Python file: easy to copy, harder to review and extend with personas. Split personas into data files.
- Exposing a purposely weak service is risky for newcomers: what if the container is escaped, or it runs on a company network? Outbound blocking is left to the user as a note, not enforced.
- Does it help defenders at all? The real fix is getting these controllers off the internet; add advice for shop owners or notify exposed operators.
