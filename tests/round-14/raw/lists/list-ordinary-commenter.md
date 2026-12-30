# P1
- "Free, thanks to the regulation", but you need an account and an API key. If the exchanges must publish it free, why the sign-up?
- How does this stay alive? You can't charge for the data, so who pays for 41 venues of tick storage, and what happens to my app when you stop?
- History only starts around September 2025 (some venues only December 2026), so "backtesting" is a stretch. Can older data be had anywhere?
- Prices are not adjusted for splits or dividends, so the charts and backtests will be wrong unless I find corporate actions elsewhere.
- Is there a bulk download (Parquet/CSV dump, or a torrent) instead of calling an API for every day and instrument?
- Is the collector/parser code open source, so I can run it myself if the site disappears?
- ESMA "confirmed to me" is just your word: can you publish the letter or email? Will the exchanges really accept it?
- What does "free" allow in practice? If my paid app shows these prices as one feature, is that selling the data? The "indirect commercial benefit" line is blurry.
- 15 minutes delayed only becomes clear on the page; the post never says it, and "stock prices API" makes people expect live prices.
- You must show "Data by Sparcero" on every plan except Enterprise. How can you add that condition to data that is free by law?
- I search by ticker, not by ISIN plus MIC code. Why do I need a second resolver call to get SAP?
- How complete and clean is it? Cancelled/corrected trades, duplicates, off-book trades and odd currency units (pence vs pounds) are not explained in the post.
- Is there an equivalent for the US, or for Switzerland and others outside the EU/UK rules?
- MiFID II, MiFIR, ESMA, MIC, post-trade: a non-finance developer needs one plain sentence saying what this is.

# P2
- Windows only (10+, x86_64). No Linux or Mac build, and no word on whether one is coming.
- It is paid with a 30-day trial, and the post never says so. Say the price and "closed source" up front.
- Compared only with Adobe Acrobat, the slowest target. How does it do against SumatraPDF, MuPDF, Chrome/PDFium, Foxit, Bluebeam or Preview?
- "1200-5700x faster" and "thousands of FPS" sound like marketing: my monitor does 60-144 Hz. What matters is time to first page and time to a sharp zoom.
- No video or side-by-side demo of the stress-test file; I'm not installing an unknown .exe to see it.
- Is it open source? PDFs are a classic malware route, so why trust a new hand-written closed parser? Is it sandboxed or fuzzed?
- How correct is the rendering? Fonts, transparency, blend modes, overprint, thin CAD lines, odd broken PDFs: any test-suite results?
- Can it do anything besides view: annotate, measure, fill forms, sign, print, copy text? CAD people need measuring and markup.
- How is anti-aliasing and small text quality done with triangles? Does text look as crisp as in Acrobat?
- How much VRAM/RAM does a large file use, and does it work on an integrated laptop GPU, not a GTX 1080?
- The Documentation page only says "Coming Soon", yet you are selling licences.
- The trial contacts your server with a hash identifying my computer. Does it need internet, and what is sent?
- What language and graphics API is it written in? "3 languages, 3 iterations" and then you don't name them.
- Licence activations, one year of updates: what happens to my licence if the one-person company closes its server?

# P3
- The stories and keywords are written by a language model (it says so in the README, not in the post). How many are wrong or invented etymology?
- How is this better than WaniKani, Anki decks, RTK/Heisig or Kanji Koohii, which already teach by parts?
- Some parts or stories look off or don't match real character origins; is a story a mnemonic or real history? Label which is which.
- Learning single kanji with readings in isolation is not useful; learn words in context instead.
- Four-choice quizzes let me guess, and a lucky right answer counts as known. I want to type the answer from the start.
- Can I sync between phone and laptop? Progress lives in one browser, and Safari or a cleared cache can wipe it.
- Can I export to Anki or import what I already know from WaniKani/Anki?
- What is the order? Frequency-first shows complicated kanji early; I'd want simple parts, JLPT or school-grade order.
- Audio is only the browser's robot voice, so it depends on my device. I'd want real recordings with pitch accent.
- No writing/drawing practice, only stroke order to look at. I forget kanji I don't write.
- I'm a total beginner: do I need kana first? The first screens don't make clear where to start or what on'yomi/kun'yomi are.
- "Kanly" is a confusing name: one letter from Hanly, and Dune readers will think of the vendetta.
- Parts are shown with a meaning but the sound part (phonetic component) should be made much clearer, since it helps you guess readings.
- Does the PWA work fully offline on iPhone and Android, and how large is it (the script alone is over 5 MB)?

# P4
- Isn't this DragonBox / Graspable Math / Algebra Touch again? What does it do that they don't?
- If only correct moves are allowed, I can win by random dragging without understanding. How do you know anyone learns it?
- Blocking wrong moves hides why they are wrong. I want it to show or explain the mistake, not just refuse.
- "Move it to the other side and flip the sign" teaches a trick, not "do the same to both sides". Show the step that happens in between.
- On my phone it's fiddly: small symbols, my finger covers the term, and drags get mixed up with scrolling or tapping.
- Tap, drag, press-and-hold and quick press all do different things, and I can't tell which one is expected without reading the hint.
- Sometimes a mathematically valid move is refused, or my right answer in another form isn't accepted. Say why.
- I want to see my steps written out line by line, like work on paper, not only the final equation (undo alone isn't enough).
- I just want to type my own equation and play: a sandbox exists, but the post never mentions it and I didn't notice it.
- Where is the source? The site footer says MIT, but the post gives no repository link.
- Who is it for: 12-year-olds or adults refreshing algebra? The age or grade is not stated.
- Is there keyboard or screen-reader access? Dragging alone shuts out some students.
- Does the notation match what my school uses (× or nothing instead of ·, ÷ signs, decimal comma)?
- Teachers get a link but no way to see whether students finished it.

# P5
- "Nobody blocks a keyboard" is not true: many locked-down places whitelist USB IDs, glue ports, or alert on new or fast-typing keyboards.
- Isn't this just a Rubber Ducky / BadUSB? Using it on a work machine you're not allowed to install on could get you fired.
- "Air-gapped" is wrong once the phone on the USB port is on Wi-Fi. You just bridged the gap.
- Anyone on the same Wi-Fi could type into the machine: PIN pairing and token authorization are still only on the roadmap.
- Rooting a phone is a big ask. Why not a $5-10 Raspberry Pi Pico, ESP32-S3 or Pi Zero, or a Flipper?
- Sending passwords over my LAN through a rooted phone sounds less safe than typing them; the default address is plain http.
- US keyboard layout only: UK, French and German maps are only on the roadmap, so my passwords will come out wrong.
- The demos are placeholders ("Actual demo soon"). Show one real video of it in a BIOS.
- The README is full of hype and emoji ("Keystroke Cannon", "unapologetic") and reads as AI-written. Say plainly what it does.
- "Leaves a spotless forensic audit trail" / "zero footprint" is false: the OS logs a new USB device, and it reads like an ad for attackers.
- Which phones does it really work on? Many stock kernels lack the HID gadget option, so root alone isn't enough.
- How is this different from existing Android USB HID keyboard apps, NetHunter's HID tools or KeePass-to-USB projects?
- No way to get text back out: it types blind, so how do you know a long script arrived without dropped characters?
- Could it work without root over Bluetooth HID? I'd use that version.

# P6
- "iPhone Mirroring, but in Reverse" confused me: so it is remote desktop/VNC to my Mac? Say that in one line.
- How is this better than Sidecar, Duet, Luna, Jump Desktop, Screens or plain VNC, and what is the latency compared with them?
- What does it add over OpenDisplay, which it was forked from? The credit was only added in an edit.
- It asks for Screen Recording and Accessibility access on my Mac: that is total control given to an unknown developer's app. Has anyone audited it?
- Mac only. Is there a Windows or Linux host planned?
- How does it connect away from home? You need your own private network such as Tailscale; the post says "5G on a bus" without explaining that.
- No real video: the site uses drawn interactive demos instead of a recording of an actual phone and Mac.
- Using Mac apps on a 6-inch screen: text and buttons are tiny. What is it actually good for day to day?
- The name and "Meow"/cat theme hide what it does and make it hard to recommend at work.
- What are the latency, frame rate and battery/heat numbers on USB, Wi-Fi and mobile data?
- Too many modes to learn: Mirror, Extend, Window view, Stage Peek, Direct Touch, Natural, Smart Touch, Trackpad. What's the default?
- Android is behind the iPhone version. When does it catch up?
- Free with no catch? How will it be maintained, and will features become paid later?
- Can an old iPad be used as a second monitor, and which is the oldest iOS that works?

# P7
- Why use this instead of Zig, Rust, Odin, C3, Modula-2 or Ada? The post never compares it to any of them.
- What about memory safety? It has raw pointers and pointer arithmetic like C, so what do I gain over C there?
- "With the Power of C" is a vague slogan. Show a code sample in the post, next to the same thing in C.
- The name is taken: Micron is the memory chip company, so it's impossible to search for and maybe a trademark problem.
- I don't know Oberon. Say in one sentence what it is and why I'd care in 2026.
- Begin/end blocks, := and # for "not equal" look like Pascal; that will put C people off.
- Every keyword exists in both upper and lower case, and semicolons are optional: that means mixed styles in every codebase. Why allow it?
- Language levels: a function that merely might allocate forces the whole module up. Is per-module too coarse, and why numbers instead of names?
- How fast is the compiled code? The native backend is simple and stack-based, and there are no numbers against C with gcc -O2.
- Only a Linux x86_64 binary is offered. Where are the Mac, Windows and ARM downloads?
- Building means renaming three zip folders and compiling Lua by hand. Why not one git clone and make?
- Is anyone besides you using it? One author with several languages (Oberon+, Luon, Micron): which one will still be maintained?
- Compiler is GPL: does that affect my program when it links the runtime library? State it plainly.
- No editor support mentioned (VS Code, LSP, syntax highlighting), only its own Qt IDE.

# P8
- Publishing the exact code and the byte counts on GitHub lets attackers fingerprint it. Doesn't posting it here burn the honeypot?
- One day live and only scanners: there are no results yet. Come back with data after a few months.
- "Events of the past weeks" needs a link. What happened to the fridges? I have no idea what you're referring to.
- A supermarket fridge controller on a cloud/VPS address is an obvious fake. Can it run from a home or shop connection?
- "Resembled perfectly" is too strong: the README itself lists guessed pages, a placeholder MAC prefix and shallow screens.
- Why is a fridge controller on the public internet at all? Shouldn't the vendor or the shops fix that first?
- Is it safe to run on my own network? What if someone breaks out through the one Python file?
- Copying Danfoss and Dixell pages and names: could the vendors complain about trademark or copyright?
- What will you do with what you catch: publish the logs, feed blocklists, warn the shops or a CERT?
- How is it better than existing industrial honeypots such as Conpot, or than the danfoss-ak-sm-decoy it builds on?
- Default logins succeed at once. Won't a real attacker find that suspicious, or see that the temperatures don't react to a defrost?
- No screenshot of the fake dashboard in the post; that's the fun part and I want to see it.
- Could it show believable physics (temperatures rising, alarms going off) so that attackers stay longer?
- Have you ever touched a real unit? How much was checked against hardware rather than Shodan records and manuals?
