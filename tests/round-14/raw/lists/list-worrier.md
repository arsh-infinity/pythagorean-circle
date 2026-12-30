# P1
- Will this stay free? One company collects 41 venues for nothing; what pays for it, and what happens to apps built on it if it stops, gets limited or changes price? (Paid plans exist for other data, but no promise is given for this API.)
- Is it really legal to redistribute? The ESMA confirmation is only paraphrased; publish the actual letter or email so others can rely on it.
- ESMA's answer covers EU venues only; the UK part rests on FCA rules and LSEG's own terms, so UK redistribution is on weaker ground than the post says.
- "Free of charge" is fuzzy for real products: if my app has a subscription and shows these prices as one feature, am I breaking the terms? LSEG's terms mention "added value services where a charge is applied".
- Why do I need an account and an API key for data the law makes public? Offer plain bulk files without sign-up.
- The API key goes in the URL (`&api_key=...`), so it leaks into logs, browser history and any front-end code.
- Prices are not adjusted for splits or dividends, so a backtest will be silently wrong for anyone who doesn't notice; adjusted data or a corporate-actions feed is needed.
- History only starts in September 2025 (some venues December 2026), which is too short for serious backtesting.
- The docs say data may be incomplete or incorrect with no guarantee; how are missed trades, cancellations and corrections found, and how often does it happen? (BMEX history was corrected on 19 December 2026.)
- Is the collector open source? Since venues delete files after about two days, a gap can never be refilled if this one service fails; others should be able to mirror it.
- Visible "Data by Sparcero" credit is required unless you pay for Enterprise: that is a condition the company adds to data it says is free to all.
- The operator is a US LLC in New Mexico with no named person in the imprint; who is behind it and who answers for European users?
- 15 minutes late and no bid/ask: beginners may trade on stale prices of thinly traded venues; a delay label should be required next to displayed prices.

# P2
- Windows only: no Linux, no macOS. That leaves out many of the people who would try it.
- Not open source, and it is a closed program that opens untrusted PDF files; is the hand-written parser fuzzed or sandboxed at all? PDFs are a classic way to deliver malware.
- The post never says it is paid: it is a 30-day trial and then a licence. State the price up front.
- Every trial start sends a hash that uniquely identifies your computer to the server, where it is stored; the post and front page don't mention it.
- Activations are permanent, can't be transferred or deactivated, and a Windows reinstall may use one of the 5. Paying users will run out.
- What happens to a licence if this small company closes and the activation server goes away?
- The 1200-5700x claim is against Adobe Acrobat only; compare with SumatraPDF, MuPDF, Chrome/PDFium, Foxit or Bluebeam.
- Hundreds or thousands of FPS means nothing above the monitor's refresh rate; show load time, memory and time to first page instead.
- Is it accurate? Triangulated curves, thin lines, overprint, transparency and fonts can come out wrong, and in CAD drawings a missing hairline costs money. Show a rendering test-suite result.
- It is only a viewer: no measuring, markup, forms, printing or signing are listed, which is what people with CAD drawings need every day.
- What happens on an ordinary office laptop with integrated graphics? The numbers are from a desktop with a GTX 1080; also battery and VRAM use.
- The documentation page just says "Coming Soon" for a product that is already sold.
- No word on accessibility: does a GPU-drawn page work with a screen reader?
- Is the installer code-signed? People will hit a SmartScreen warning, and offices won't allow an unknown .exe that opens confidential drawings.

# P3
- The stories, keywords and example words are written by a language model; the post doesn't say so. It should be stated clearly on the site, not only in the README.
- Some stories are not the real origin of the kanji; learners will take invented etymology as fact. Mark each as "real origin" or "memory aid".
- Were the AI-written cards checked by a Japanese speaker? The check against a dictionary can't catch a misleading story or odd keyword.
- Learning kanji by one English keyword is the wrong way for many people: learn words in context instead of isolated characters.
- How is it different from WaniKani, Heisig's Remembering the Kanji / Kanji Koohii, KanjiDamage or an Anki deck?
- Progress lives only in browser storage; clear the browser, change phone or have iOS evict it and months of study are gone. A manual download isn't enough: add sync or reminders to back up.
- I can't move progress easily between laptop and phone.
- I already know hundreds of kanji from WaniKani or Anki; can I import that instead of being tested again?
- No export to Anki, so I'm tied to this one site if it stops.
- Not suitable for complete beginners: readings need kana first, and the app doesn't teach it.
- Many kanji have several on and kun readings; asking for one reading in a multiple-choice quiz can teach a wrong sense of how a word is read.
- Multiple choice lets you guess and only trains recognition; writing practice or stroke input is missing.
- Sound comes only from the browser's built-in speech voice: it differs by device, may misread words, and pitch accent is not taught.
- English only: explanations don't help learners who read other languages.

# P4
- Only correct moves are allowed, so students can win by dragging until something sticks, without understanding why; mistakes are how people learn.
- It won't transfer to paper: in an exam nobody stops the wrong move. Is there any evidence, or a small classroom test, that learners do better afterwards?
- "Moving a term across the equals sign flips its sign" teaches a trick, not the idea of doing the same thing to both sides; many teachers argue against it. Show both sides changing.
- Dragging and tapping isn't discoverable: it's unclear which gesture does what (tap a sign, long-press one letter, drag a whole term), so people get stuck and blame their maths.
- When a move is refused, does it say why? A silent snap back leaves a weak student frustrated.
- Mobile is rough, yet phones and tablets are what many pupils have; small symbols are hard to grab with a finger.
- How would someone who can't drag use it: keyboard, switch or screen reader? A school would have to ask about accessibility before adopting it.
- How does it compare with DragonBox Algebra and Graspable Math, which already do draggable algebra?
- Progress is only in the browser, so shared school computers or a cleared cache lose it.
- Teachers can make sets by link but can't see who finished or where pupils got stuck.
- One step I do in my head takes several small drags and taps; stronger students will find it slower than pen and paper.
- Who is it for? A true beginner needs numbers and pictures first, and someone who knows algebra doesn't need it.
- Is it open source? If the author loses interest, a school's exercise links stop working.

# P5
- "Nobody blocks a keyboard" is false: USBGuard on Linux, and endpoint tools that allowlist device IDs, can block unknown keyboards; serious air-gapped sites also lock or fill USB ports.
- This is a way around your employer's security policy; using it on a locked-down work or client machine can get you fired or prosecuted. The README needs a clear "only with permission" warning.
- It is basically a BadUSB / Rubber Ducky, and NetHunter already does HID attacks from a rooted phone; what is new?
- The web page has no login: the server listens on 0.0.0.0 with no PIN or token, so anyone on the same Wi-Fi can type into the target computer. Pairing is only on the roadmap.
- No WebSocket origin check either (their own SECURITY.md lists it as future work), so a web page you visit might be able to send keystrokes.
- Plain HTTP by default while the main use is sending master passwords across Wi-Fi.
- Bridging an air-gapped machine to a Wi-Fi phone means it is no longer air-gapped; that is exactly what the rule exists to prevent.
- Trusting a rooted phone with SSH keys and passwords is a bad idea; rooting weakens the phone itself.
- "Spotless forensic audit trail" and "zero footprint" are wrong and sound like advice for hiding: the OS logs a new USB device, and it announces itself with its own ID and serial "EMITTR-0001".
- Needs a rooted phone with the right kernel, which few people have; a cheap Raspberry Pi Zero or Pico, or an off-the-shelf KVM, does the same job.
- US keyboard layout only: on German, French or UK machines passwords and symbols come out wrong; other layouts are only planned.
- At 1000 WPM one lost focus or a popup sends a password or root command into the wrong window, and there is no feedback from the target.
- The demos are placeholders, though the README shows a table of "Verified" devices; show a real video.
- The README is full of hype and emoji and reads as AI-written, which makes it hard to trust software that runs as root.

# P6
- It should have credited OpenDisplay from the first line; admitting the fork only in an edit looks bad. What exactly is new compared with upstream?
- Full screen and input control of my Mac from a small unknown project: has anyone independent reviewed the security?
- A lost or stolen unlocked phone set to "Always Allow" can control the Mac, even type at its lock screen; is there a Face ID check before connecting?
- It could be used to spy: someone with a minute at a partner's or colleague's Mac can pair a phone and watch later. Is there a clear always-visible sign on the Mac?
- Why not use Screens, Jump Desktop, RustDesk, Duet, Luna, or plain VNC over Tailscale?
- Remote use away from home needs your own Tailscale/VPN; that isn't clear from the "worked on a moving bus" story, and it is too hard for normal users.
- Desktop apps on a phone screen are tiny; who really works this way for more than a minute?
- What is the latency and picture quality in numbers, on Wi-Fi and on 5G, and how much battery and mobile data does it use?
- Mac only: no Windows or Linux host.
- Employers won't allow it: work Macs often forbid Screen Recording and Accessibility permissions for such apps; the project says it is not an IT remote-desktop suite.
- Leaving a MacBook closed, powered and awake at home for remote access: heat, battery wear and safety?
- "Privacy Shield" only covers the screen; people nearby may think the Mac is locked when it isn't.
- Free with no income beyond donations: who keeps it working after each macOS release, and will features become paid?
- The cat name and jokes make it hard to tell what it does and hard to suggest at work.

# P7
- Why use this instead of Zig, Rust, Odin, Modula-2, Ada or modern C? There is no direct comparison.
- Memory safety: it has raw pointers, pointer arithmetic, casts and manual heap, so it brings back the bugs that hurt users in C. What does it really prevent?
- One-person language: who maintains it if the author stops, and why would anyone risk real work on it?
- "Micron" is the name of the big memory-chip company: impossible to search for, and a trademark risk.
- The compiler is GPL (runtime MPL/LGPL): can I ship closed firmware that is statically linked with the runtime? Spell it out.
- The native backends are stack-based, unoptimised and "expect that there are still bugs"; "the power of C" isn't true yet for speed. Show benchmark numbers against C.
- Only a Linux x86_64 binary is offered; Windows and Mac users must build it by hand from three renamed zip files.
- Downloads are over plain http with no checksums or signatures, which is bad for a compiler.
- Numbered levels 0-5 say nothing to a reader; named features (stack, heap, gc) would be clearer.
- If one low module needs a heap function, does the level rule force everything above it up too, or force people to copy code? How do callbacks across levels work?
- Optional semicolons, both upper- and lower-case keywords, and Pascal operators as well: too many ways to write the same thing for a "lean" language.
- Begin/end Pascal syntax will put off most C programmers.
- No sign of a package manager or of LSP support for normal editors; tooling outside its own IDE decides whether people can use it.
- Is there concurrency: threads, atomics, volatile, interrupts? A kernel language needs a clear answer.

# P8
- Publishing the source and announcing it helps attackers recognise and skip it; any exact response becomes a fingerprint.
- It sits on cloud hosting, where no real supermarket fridge lives; a scanner that checks the IP owner will know. It needs home or business connections.
- One day of data with only generic scanners is no result; come back with findings after a few months.
- Copying Danfoss, Dixell and Carel names, pages and certificates: is there a trademark or copyright problem, and did you ask or tell the vendors?
- It logs IP addresses and attempted passwords, which are personal data in the EU; what is the legal basis, and how long are logs kept? The README says nothing.
- What will you do with what you catch: report to CERTs, vendors, or the shops? Without that it only watches.
- Could the honeypot itself be broken into and used to attack others? It is home-made parsing of hostile input in one Python file; isolate it from anything real.
- Someone running it at a shop or on an office network could draw attackers to the real controllers next door; warn clearly where not to deploy it.
- The README collects default logins, CVE links and the login-bypass write-up in one place; does that help copycats against shops that haven't patched?
- Filling Shodan with fakes "recognised as real" spoils the numbers researchers and authorities use to find and warn exposed shops.
- The real fix is that these controllers shouldn't be on the internet with default passwords; how does a honeypot help a shop owner?
- What are "the events of the past weeks"? The post doesn't link or explain the attacks, or say what harm was done (spoiled food, lost medicine).
- Interaction is shallow (the README says so): a small dashboard and a few commands, so a human attacker will notice soon and leave before showing anything useful.
- How is it different from Conpot, T-Pot or the danfoss-ak-sm-decoy it builds on? Could it be a plugin for those?
