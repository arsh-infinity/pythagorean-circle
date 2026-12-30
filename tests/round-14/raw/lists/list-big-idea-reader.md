# P1
- How does this survive? You carry the hosting for 41 venues of trade data and can never charge for it, so what stops it vanishing or being cut back once people depend on it?
- The free API is the front door for Sparcero's paid plans ($14.99 to $199+/month for fundamentals, ETF details, logos); the post says "completely free" and never mentions them.
- "Free" still needs an account, an API key and a visible "Data by Sparcero" credit; if the law makes the data free, why is there no open bulk download without a key?
- The EU's official consolidated tape for shares and ETFs (EuroCTP) went live in September 2026; what does this offer that the tape will not, and does it still matter in two years?
- "ESMA confirmed to me" is a private reply; publish the letter, because nobody will build a business on a stranger's summary of it.
- ESMA does not cover the UK: who confirmed that LSE, Cboe UK and Turquoise data can be redistributed on the same terms?
- History starts in September 2025 (some venues only December 2026), so "backtesting" is an oversell; one year is too short to test most strategies.
- No split or dividend adjustment, so daily bars show false crashes and are unsafe for backtests or portfolio charts unless you fix them yourself.
- "No fee for the data" is vague: is a paid portfolio app that shows these prices allowed or not? The page both allows indirect income and forbids paid access.
- Only post-trade prices with a 15-minute delay, no bid/ask; many retail users can already see that on Yahoo Finance or at their broker, so who is this for?
- Why not open source the collectors and parsers? Standardising the messy CSV/JSON is the real value, and that would outlive one company.
- Venues make these files awkward on purpose; what happens when they change format, add captchas or block your scraper?
- Lookup is by ISIN and MIC, not by ticker, so a hobbyist needs a second API call before getting a first price.
- How are gaps, cancelled or corrected trades and duplicates across venues handled, and is there any check against official closing prices?

# P2
- Windows only: no macOS, Linux, or web version, which rules out many of the people reading this.
- It is a paid closed product ($60 individual, $120 per team seat, 30-day trial) and the post never says so.
- "1200-5700x faster than Acrobat" compares against the slowest known rival; show numbers against SumatraPDF, PDF-XChange, Bluebeam, Chrome/PDFium and MuPDF.
- Thousands of FPS means nothing on a 60-144 Hz screen; what people feel is time to first page, smooth zoom and memory use, so lead with those.
- Viewing is only half the job: CAD and construction users need measuring, markup, comments and layers, which Bluebeam-type tools have and this does not list.
- Does it render correctly? No word on conformance for transparency, blend modes, overprint, odd fonts or colour, and a fast wrong drawing is dangerous.
- PDFs are a classic attack route: a hand-written parser by one person needs a word on sandboxing, fuzzing and memory safety.
- How much VRAM does a huge drawing take when it is all turned into triangles, and what happens on an office laptop with integrated graphics?
- Triangles at deep zoom: do curves show facets, or thin lines and small text look worse than a normal rasteriser?
- Is the real cause the PDF viewer, or CAD software exporting millions of junk paths? A DWG/DXF viewer or a cleaner export may solve it better.
- One developer and only version 1.1.0 so far: who fixes bugs in five years, and is the engine going to be open sourced or licensed to others?
- The documentation page says only "Coming Soon" while the product is already on sale.
- Which language, graphics API and parser is it built on? "Three iterations in three languages" is the interesting story and is left out.
- Most people's PDFs already open fine in a browser; the market is a narrow group, so why not sell the renderer as a library?

# P3
- The mnemonics, stories, keywords and part trees are written by a language model; the post does not say this, and learners cannot tell a real origin from an invented one.
- The model output is checked against JMdict, which covers words and readings, not whether the origin stories or part breakdowns are right; has a Japanese speaker reviewed them?
- Is learning single kanji the right goal at all? Many learners find that learning whole words in context works better.
- What does this do better than WaniKani, Heisig's Remembering the Kanji, Kanji Damage or an Anki deck, which already teach by parts?
- Many kanji are sound-plus-meaning compounds, so stories built on meaning parts mislead; phonetic parts should be shown clearly from the start.
- "Helpful for my girlfriend" is the only evidence; there is no sign that people remember more than with ordinary spaced repetition.
- Progress lives only in the browser; clearing data or changing phone loses months of work unless you remember to export, and there is no sync.
- No Anki export or import, so existing learners must start in a separate silo.
- A home-made memory model replaces proven ones such as FSRS; why, and was it compared?
- With instant phone translation and AI, who still needs 2,136 kanji? For a trip, a small set of signs and menu words would be more useful.
- It asks beginners for meanings and readings they have never seen (quiz first, card later), which feels like guessing.
- Recognition only: is there writing practice or handwriting input, which many use to tell similar kanji apart?
- The part names are the author's or model's choice; do they match the names of the standard radicals, or must I unlearn them later?
- Too many ideas at once (tile borders, two memory times, reader, graph, e-ink frame); a new user needs one simple path.

# P4
- If only correct moves are allowed, do students learn algebra or just drag until something snaps? They never have to know why a wrong move is wrong.
- Mistakes are how people learn; blocking them without an explanation hides the misconception instead of fixing it.
- Does the skill carry over to paper and exams, where nothing stops a wrong move? There is no test or evidence.
- Graspable Math and DragonBox Algebra already do drag-the-symbols algebra; what is new here?
- "Moving a term across the equals sign flips it" teaches a trick, not "do the same to both sides"; many teachers fight exactly this habit.
- The feel in a physicist's head comes after years of practice; does showing it to beginners first really give them the understanding?
- Who is it for: a child starting algebra, a struggling student or an adult refreshing? Notation and pace suggest people who already know it.
- Gestures are hard to discover: tap, short drag, press-and-hold and drop target each mean something different, so I fight the interface instead of the maths.
- Mobile is still rough, yet phones and tablets are where dragging makes most sense and what students have.
- Dragging shuts out keyboard and screen-reader users; is there another way to make a move?
- Computers and AI already simplify expressions; the harder skill is setting up the equation from a real problem, which this does not touch.
- Progress only in the browser cache means it is lost on shared school computers, and a teacher cannot see who did what.
- Is the source open? A teacher building lessons on one person's free site needs to know it will not disappear.
- Trigonometry and calculus have many valid paths and need a goal, not just legal moves; can the drag idea stretch that far?

# P5
- "Nobody blocks a keyboard" is not true: device allowlists, USBGuard and BadUSB detection do, and your own roadmap plans vendor spoofing to get past port whitelisting.
- This is a Rubber Ducky / BadUSB in a phone; the pitch about locked-down corporate machines reads as a way round security policy and could get someone fired.
- If you bridge your Wi-Fi into an air-gapped machine through a phone, it is no longer air-gapped; calling it isolated is misleading.
- A rooted phone runs a web server that types into a PC, and pairing PIN and access tokens are still only on the roadmap: anyone on the same Wi-Fi could send keystrokes.
- Passwords typed from your main phone pass through the rooted phone you say you don't trust.
- "Zero footprint" and "spotless forensic audit trail" are false: the host logs a new USB device, and EDR still records the commands typed.
- Why a rooted Android phone and not a $5-15 microcontroller or Raspberry Pi Pico/Zero, which does the same with less risk?
- Android HID keyboard gadget apps for rooted phones have existed for years; how is this different?
- If the job is legitimate, the real fix is asking IT for access or a proper KVM; what is the honest use case beyond BIOS and headless servers?
- Keystrokes go one way: no screen view, so a long script typed blind at 1,000 WPM can go wrong with no feedback or check.
- US keyboard layout only (UK, AZERTY, QWERTZ are still planned), so symbols in passwords and scripts will come out wrong on many hosts.
- The README demos are placeholders ("Actual demo soon"), so the claims cannot be seen working.
- The README is stuffed with marketing ("Keystroke Cannon", "Superpowers", emoji tables) and reads as AI-written, which hurts trust in a security tool.
- Few people have a rooted phone with the right kernel support, and that group is shrinking; which devices are tested?

# P6
- Why would I run Mac desktop apps on a phone screen at all? They are built for a pointer and a large display, and nicer gestures don't fix that.
- It started as a fork of OpenDisplay, and that was only added in an edit; credit belongs in the first line, with what is actually new.
- What does it do better than Screens, Jump Desktop, RustDesk, Chrome Remote Desktop or plain VNC, which already work from a phone?
- Remote use needs your own Tailscale or private network; the "on a moving bus over 5G" story hides that setup from ordinary users.
- An app with screen recording and full input control of my Mac is a huge trust request; has anyone outside audited the pairing and encryption?
- Unlocking the Mac from the phone's lock-screen control, plus clipboard and file access, means a stolen phone may open the whole computer.
- "iPhone Mirroring in reverse" sets the wrong expectation: Apple's version is built in and seamless, while this needs an app on both sides, permissions and pairing.
- If Apple adds this, or brings Sidecar to iPhone, the project is finished overnight; what is the long-term plan?
- Mac only as the host; a Windows or Linux sender would matter to far more people.
- Free with no paid tier: who maintains Mac, iOS and Android apps through each yearly OS change?
- If AI agents can do small Mac tasks from a chat on my phone, do I still need to poke at tiny windows?
- Too many modes (Mirror, Extend, Window view, Stage Peek, three touch styles, trays); pick one good default for a phone.
- No latency, battery or bandwidth numbers, which decide whether it is usable.
- The cat name and "Meow" branding make it hard to tell what it does or to suggest it at work.

# P7
- Why this and not Zig, Rust, Odin, or Ada, which already target "C without the pain" and have users, libraries and tooling?
- What does it do about memory safety? Raw pointers, pointer arithmetic and manual memory leave C's main problem in place, and that is why people leave C today.
- Who will use it? Oberon never caught on, and a one-person language with no package ecosystem is a big risk for a kernel or driver.
- "The power of C" is partly on paper: native backends are stack based with no optimisation and "expect bugs", so how slow is it compared with gcc -O2?
- Language levels are the one new idea, but it is buried; lead with it and show a real bug it prevents that a linter or `no_std` in Rust would not.
- Do levels hold up in big projects, or does everything drift to the highest level because one import needs it?
- With an `extern C` call at level 1, any C function can allocate heap, so the "cannot accidentally depend on the heap" guarantee has a hole.
- One language from no stack to garbage collection and inheritance is a lot; is this still Wirth's simplicity, or several languages under one name?
- Lower-case and upper-case keywords, optional semicolons, Pascal operators as well as its own: several ways to write the same thing hurts readability.
- If AI writes more of the code, languages with huge training data win; who writes or maintains Micron code then?
- GPL for the compiler and unusual build tools (LeanQt, BUSY) will put off contributors and companies.
- Only a Linux x86_64 binary is ready to download; Windows and Mac users must build it by hand.
- All the proof is ports of old systems (P4 Pascal, Smalltalk-80, Project Oberon) by the author; show one new real program or a driver on real hardware.
- The post is a dense wall of history; a ten-line code sample and a side-by-side with C would explain it faster.

# P8
- After a day live it has caught only generic scanners, so there is nothing to learn yet; come back with months of data and real attacks.
- Publishing the exact code, header order and page size lets attackers fingerprint it and skip it; doesn't open sourcing defeat the purpose?
- Hosting on a $4 cloud server gives it away: a supermarket fridge controller would sit on a shop's business or mobile connection, not DigitalOcean.
- "Resembled perfectly" is an overclaim: the README itself lists guesses, shallow pages and missing favicon and start page.
- Not being labelled a honeypot by Shodan proves little about fooling a human attacker.
- Does this fix the real cause? The controllers are on the open internet with default passwords; warning owners or getting them offline would help more.
- What happens with the findings: are they shared with CERTs, Danfoss, Copeland or the shops, or do they just sit in a log?
- Who should run this? A supermarket needs its real units behind a VPN, and researchers already have Conpot and T-Pot; why not a plugin for those?
- The post says "events of the past weeks" without a link or explanation; tell us what happened to the fridges.
- Attackers who log in find a tiny dashboard that does nothing, so they leave quickly and you never see the interesting second step.
- It copies vendor names, pages and certificates of Danfoss and Dixell; is there a trademark or legal risk for people who deploy it?
- It builds on eppser/danfoss-ak-sm-decoy; why a separate project rather than improving that one?
- Adding fake units to Shodan pollutes the counts of exposed devices that researchers and defenders rely on.
- One big Python file is easy to copy but hard to review or extend as more device types are added; how will this scale beyond fridges?
