# P1
- History only starts around September 2025 (some venues only December 2026), far too short for the backtesting the post advertises; EODHD and other paid sources go back years.
- Prices are not adjusted for splits or dividends (the page says so), so the daily bars give wrong returns unless you find corporate actions elsewhere.
- What stops this from disappearing or turning paid? One small company hosts it, and it sits next to its paid APIs, so the free feed looks like a lead magnet; is there a bulk dump or open-source collector as a fallback?
- The licence is a trap for real products: no charging for the data and no general fee to display it, so can a paid portfolio app or subscription SaaS use it at all? Where exactly is the line?
- "ESMA confirmed to me" is the whole legal basis: publish the letter. The page itself says each venue may add its own conditions; have LSE, Euronext or Deutsche Börse objected?
- UK venues are included, but ESMA has no authority over the UK after Brexit; did the FCA confirm the same thing?
- The post says "completely free" but not that you need an account with an email, an API key and a visible "Data by Sparcero" credit; why a sign-up for public data?
- How does it differ from EuroCTP, the official EU consolidated tape for shares and ETFs that started in September 2026?
- It is 15-minute delayed trades only, with no bid/ask, order book or real-time prices; the title "stock prices API" should say delayed.
- Keyed by ISIN and MIC, so people used to tickers (Yahoo Finance/yfinance style) need a second lookup call first.
- How are cancelled, corrected, duplicate and off-book or auction trades handled? Raw post-trade files are messy, and one bad print spoils the high and low.
- The API key goes in the URL query string, where it leaks into logs; use a header.
- No bulk history download (Parquet/CSV) is advertised; for backtests people want whole files, not 50,000 single requests.
- Which venues or trades are missing (dark pools, systematic internalisers, SIX Swiss, Warsaw)? Volume per share is not the full market volume.

# P2
- Windows only (Windows 10+, x86_64): no Linux, macOS or web version, though the approach should be portable.
- The post never says it is paid, closed-source software with a 30-day trial; readers find "Buy" only on the site. What does it cost, one-time or subscription?
- Compares only with Adobe Acrobat, the slowest target; show numbers against SumatraPDF/MuPDF, PDF-XChange, Foxit, Chrome's PDFium and Bluebeam Revu.
- "1200-5700x faster rendering" compares redraw FPS of already uploaded triangles; what matters is time to first page and page change, where the claim is only 2-10x.
- It is view-only: no measuring, markup, annotation, commenting or printing advertised, which is what CAD and construction people use Bluebeam Revu for.
- How correct is the rendering? Transparency groups, blend modes, soft masks, overprint, ICC colours, odd fonts: any results from a PDF conformance test set against PDFium or MuPDF?
- Text and thin lines as triangles: how is anti-aliasing done, and does small text look as good as in normal viewers without hinting?
- A hand-written PDF parser opening untrusted files is a big attack surface; which language, is it sandboxed or fuzzed, and who patches it?
- How much VRAM does a huge drawing take, and what happens on integrated graphics or when VRAM runs out? The numbers come from a GTX 1080, not an office laptop.
- The documentation page only says "Coming Soon" while the product is already being sold.
- Will it be open source, or sold as a library/SDK? The renderer looks more valuable inside other apps than as one more viewer.
- Do forms, links, outlines, signatures, layers (OCG) and password-protected files work? CAD PDFs rely on layers, and the site doesn't list them.
- Why not use existing GPU vector renderers (Vello, Pathfinder, Skia) instead of your own tessellator?
- It needs activation (with an offline option): what happens to a bought licence if a solo developer stops or sells?

# P3
- Keywords, stories, example words and part trees are written by a language model; the README says so but the post doesn't, and learners can't tell invented etymology from real.
- How is this better than WaniKani, Heisig's Remembering the Kanji, KanjiDamage or Kanji Study, which already teach by components? The post doesn't compare.
- Some part breakdowns are only visual (照 = 昭 + 灬) and don't explain origin; Outlier and Dong Chinese separate sound parts from meaning parts more carefully.
- Learning single kanji with isolated readings is widely criticised; vocabulary first (Anki decks, jpdb) sticks better.
- Multiple choice among four tests recognition and lets you guess; I would want typed answers or "I don't know" from the start.
- Its own home-made memory model (exp(-t/s)) instead of FSRS as in Anki; is there evidence it schedules better?
- No Anki export or import, so years of existing WaniKani/Anki progress can't come along.
- Progress lives only in one browser; no sync between phone and laptop, and clearing site data (or Safari's storage eviction) loses it unless you exported by hand.
- No handwriting or drawing practice; stroke order is only shown, while rivals such as Kanji Study let you write.
- No audio for readings and words.
- The name "Kanly" is nearly identical to Hanly, the app it copies the idea from; confusing, and did Hanly's author agree?
- Total beginners who don't know kana are stuck: readings appear in kana, and there is no path from hiragana into this.
- The English keywords and simple meanings can mislead for kanji with several senses; how do I report or fix a wrong card?
- Do the component names match anything standard (radicals, WaniKani, RTK)? Another private naming set clashes with what learners know.

# P4
- Graspable Math already does this: drag terms in real algebra notation, free in the browser, with teacher activities; what is different here?
- DragonBox Algebra (now Kahoot!) and Algebra Touch did "learn algebra by dragging" years ago; the post mentions none of them.
- Allowing only correct moves means you never learn why a move is wrong; students can wiggle symbols until something snaps and learn the interface, not the maths.
- "Moving" a term across the = teaches the magic "change side, change sign" trick instead of doing the same operation to both sides; many teachers fight exactly this.
- Does it transfer to pen and paper? DragonBox was criticised for this; any test with real students?
- On phones it is rough by the author's own words, yet touch is the natural device for dragging; small symbols are hard to grab under a finger.
- It is hard to discover what can be dragged, tapped or split and where to drop it; needs highlighted targets and hints.
- Not usable by keyboard or screen reader; drag-only maths shuts out disabled students, which matters for schools.
- No free-form box to type my own equation and play with it, or I couldn't find it.
- Teachers get problem sets by link but no way to see students' answers or progress, which Graspable Math offers.
- Progress sits in the browser cache only, so it is gone on a shared school computer or another device.
- Is it open source? No code link or licence is given, so schools can't self-host or contribute translations.
- Is there a real computer algebra engine behind it or hand-written rules? What about division by zero, lost roots and domain conditions in harder chapters?
- Wish: undo/step history that shows each line as normal written algebra, plus graphs, trigonometry and calculus.

# P5
- "Nobody blocks a keyboard" is false: USBGuard, Kaspersky's BadUSB protection and Windows device-installation policies do block or require approval for new keyboards.
- This is a BadUSB/Rubber Ducky by another name; using it on a locked-down work machine bypasses company policy and can get you fired.
- Already exists: USB HID Client (android-hid-client), pelya's Android keyboard gadget, Kali NetHunter HID; what does Emittr add?
- Bridging an "air-gapped" machine to a phone on Wi-Fi breaks the air gap; calling it "air-gap safe" is wrong.
- The web UI on the LAN has no login: pairing PIN and API tokens are only on the roadmap, so anyone on the Wi-Fi can type into the target machine.
- Passwords travel over plain HTTP by default; HTTPS is an optional extra command with a self-made certificate.
- Needs a rooted phone, which is rare, voids banking apps and weakens security; a Raspberry Pi Zero, Pico or ESP32-S3 stick for a few dollars does the same without root.
- Only US keyboard layout: UK, AZERTY and QWERTZ are still "roadmap", so passwords with symbols come out wrong on other hosts.
- One-way typing: no way to see the target's screen or read anything back; PiKVM/JetKVM/NanoKVM give keyboard plus video for the BIOS case.
- The demos are placeholders ("Actual demo soon"); show a real video before launching.
- "Zero host footprint" is not true: the OS logs a new USB device with vendor ID, and EDR tools flag 1,000 WPM typing.
- Which phones and kernels really work? Many stock kernels lack ConfigFS HID, and the tested list is short.
- README and site are all hype, emojis and slogans, and read as AI-written; it is hard to find what it actually does.
- No Unicode or file transfer; does it check that long scripts arrive without dropped characters at full speed?

# P6
- It is a fork of OpenDisplay, but this was only added in a late edit; that belongs in the first line. Why not contribute the changes upstream?
- How is it different from Jump Desktop, Screens, Astropad Workbench, Duet, Luna Display, or Moonlight/Sunshine? No comparison is given.
- The title is confusing: "iPhone Mirroring in reverse" sounds like something Apple's Sidecar/Screen Sharing/VNC already does; say "control your Mac from your phone".
- A desktop on a phone screen is tiny; are Mac windows really resized for the phone, or just scaled until text and buttons are unusable?
- Remote access needs your own VPN such as Tailscale; rivals like Workbench or Chrome Remote Desktop connect without network setup.
- It wants Screen Recording and Accessibility permission, full control of the Mac, from a small unknown developer; has the pairing and encryption been independently reviewed?
- What are the latency, frame rate and battery drain over Wi-Fi and 5G? No numbers next to Jump Desktop or Moonlight.
- Mac hosts only: no Windows or Linux computer support.
- The virtual display probably relies on Apple's private/undocumented API; one macOS update can break it.
- The name and cat jokes make it hard to take seriously or recommend at work, and don't say what it does.
- How does it stay free? With no income, will it be abandoned, get subscriptions or be sold like other display apps?
- Can it unlock a Mac after reboot or at the FileVault/login screen? Wake is described only for a logged-in Mac.
- The website is overloaded with features and simulated demos; one short real video of the phone controlling a Mac would explain more.
- Typing is the weak point: does it work well with an external keyboard, shortcuts and dictation for terminal or AI-agent work?

# P7
- Why this instead of Zig, Rust, Odin, Ada/SPARK or Modula-2, which also target C's place? There is no comparison.
- Memory safety is not addressed: raw pointers, ptroff arithmetic and manual heap; what does it protect against that C doesn't?
- The name collides with Micron Technology, the memory-chip maker: hard to search and a trademark risk; "MicroOberon" would be clearer.
- Native backends are stack-based, unoptimised and "expect that there are still bugs"; how slow is it next to C with gcc -O2? Show the Are-we-fast-yet numbers in the README.
- The only prebuilt compiler is for Linux x86_64; no Windows or macOS binaries.
- The build is unusual: three zips to rename, a custom BUSY build system and LeanQt; a compiler should build with make or CMake.
- "C interop without wrappers" still means hand-declaring each extern procedure; can it import C headers like Zig, and handle structs, varargs and macros?
- Compiler under GPL 2/3 and runtime under MPL/LGPL: can I ship closed or statically linked firmware? Needs a clear statement or linking exception.
- One person's project, after Oberon+ and Luon by the same author: who uses it, and will it be dropped for the next language?
- Language levels 0-5 are hard to remember as bare numbers; named capabilities (no-heap, no-stack, gc) would explain themselves, and a strict ladder can't say "objects but no exceptions".
- Why no LLVM, QBE or GCC backend for optimisation and more targets?
- Pascal/Oberon syntax (begin/end, :=, #, ^) puts off C programmers; two keyword cases and optional semicolons mean two styles in one codebase.
- No concurrency story shown: threads, atomics, volatile, memory ordering and interrupts matter for kernels and drivers.
- No package manager, LSP/editor plugin, formatter or debugger outside its own Qt IDE.

# P8
- Publishing the source and announcing it lets attackers and Shodan fingerprint it; the README admits this, so how long does it stay convincing?
- "Resembled perfectly" is an overclaim: the README lists guessed paths, XML replies and MAC prefixes, a missing favicon and a shallow dashboard.
- A fridge controller on a DigitalOcean IP is obviously fake; it needs a residential, mobile or retail ISP address.
- One day live and only generic scanners and Shodan: there are no findings yet; come back with a month of data.
- eppser/danfoss-ak-sm-decoy already does this, with SNMP, Service Tool and a richer store; why a second project instead of contributing there?
- Why not a Conpot template or a T-Pot module, so people get existing logging, dashboards and other ICS protocols?
- Not being labelled a honeypot by Shodan proves little; skilled attackers check behaviour, not headers.
- Copying Danfoss, Dixell and Carel page titles, certificates and layout: any trademark or legal trouble from the vendors?
- Low interaction: the fake store barely reacts, so a human leaves after a few clicks; do temperatures change after a defrost?
- What happens with the data: is there a shared feed, IP blocklist, or export to MISP, GreyNoise or a SIEM? Only JSON lines and a small summary script exist.
- Who should run this? A supermarket gains more from taking controllers off the internet or behind a VPN than from a decoy.
- Everything in one Python file is hard to maintain and review as more devices are added; personas should be data or plugins.
- Link the actual fridge attacks: "events of the past weeks" has no source, so readers don't know the background.
- Default store name and MAC are the same unless changed, so careless manual deployments share an easy signature.
