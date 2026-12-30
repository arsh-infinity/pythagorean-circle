# P6: MeowDisplay

I read the website, README, comparison, compatibility, parity and security documents. I did not install the app.

## Most important

1. **The post is out of date against your own site.** It says floating windows are "coming in the 2.1 release" and Android is "in closed testing". The website offers version 2.2 for Mac and iOS, lists floating windows as "New in 2.1", and links Android 2.0 on Google Play. The README still offers 2.1.0 as the current download. Fix all three before sharing, or the first comments will be corrections.

2. **The fork disclosure must be in the opening line.** "EDIT 2: I should've mentioned that MeowDisplay started as a fork of OpenDisplay" is honest but reads as something you were pushed into. Start with: "MeowDisplay is a fork of OpenDisplay by Philip Poloczek, which provides capture, virtual displays, encoding and the first iOS receivers. I added...". Then list what is yours, and say why it is a separate project and whether you send changes back.

3. **The title doesn't say what it does.** "iPhone Mirroring, but in Reverse" takes a moment to decode and covers only one of your modes. It also invites the reply "so, remote desktop or Sidecar?". Try: "Use your Mac from an iPhone, one window at a time (open source)". Window view is the real difference; the title should carry it.

4. **The post doesn't answer "why not the alternatives?"** Your own comparison page lists many, including Sill, which it describes as also free and open source, with selected windows, direct touch and gestures. Readers will find it. State the two or three things Sill doesn't do. "A few things differently, some of which I prefer" is too vague to persuade anyone.

5. **Security deserves a paragraph.** The app needs Screen Recording and Accessibility permission, which means it can see the screen and control the Mac, and version 2.1 lets a trusted device use the Mac's lock screen. People will be cautious about granting that to a new project. You have good answers: pairing by a matching code, TLS 1.3 with pinned keys, no hosted relay, separate control permission. None are in the post. Also say whether anyone independent has reviewed the code.

## Claims that need support

- **"Pretty reliable even on a 5G network on a moving bus"** is an anecdote. Give latency, frame rate, resolution and data use on USB, home Wi-Fi and mobile data. Latency is the first number people want from this kind of app, and I didn't find one in the README.
- **How that remote session worked.** The README says remote access needs a private network that you set up, such as Tailscale. A reader of the post would think it works from anywhere without setup. Say so in the same sentence.
- **Tested platforms.** The compatibility page is commendably open: release testing for 2.1 used a Mac on macOS 27, one iPhone and one iPad, and older supported systems weren't run. It also says receiving on a second Mac hasn't been tested on hardware, while the website headline includes "another Mac" as a receiver. Mark that as experimental everywhere, and tell users of older macOS versions what to expect.
- **"Doesn't sacrifice display space for a trackpad"** is presented as special. Your comparison page says no product owns direct touch. Keep the claim modest.

## Too many features, not enough explanation

- The post introduces Window view, Mirror, Extend, Floating windows, Direct Touch (Classic or Natural), Smart Touch, Trackpad mode, Pencil and Stage Peek. That is a lot of product vocabulary for a first visit. Choose one task, such as "reply in a Mac-only app from your phone", and describe it step by step.
- Three touch systems, one experimental, suggest you haven't decided which is best. Say which is the default and who should change it.
- "Multiple tabs in split-screen type panes" is unclear. "Put Safari and Notes side by side on your phone, as separate panes" is easier.
- What does a desktop window look like on a 6-inch screen? Is the text readable without zooming? Show an unedited phone recording. The website's demos are illustrations, as you say, so readers will want the real thing.

## Missing

- Requirements: macOS 14+ for the main app, iOS 16.4+, Android 10+, and no USB on Android.
- Battery and heat on the phone, and the load on the Mac.
- Protected video: does streaming content appear black, as often happens with screen capture (from memory)?
- What happens when the connection drops while a key or drag is held?
- The licence. It is GPLv3, like OpenDisplay. Readers may ask how a GPLv3 app with other contributors is distributed on the App Store, a known area of dispute (from memory). Prepare an answer.
- How it is funded and whether it will stay free.

## Style

- Remove the "EDIT" labels and rewrite as one clean post; edits only make sense after publication.
- Fix "acbook", "rn" and the capital in "Is iPhone Mirroring".
- The cat theme is fine, but beside a request for full control of someone's Mac, put the serious information first.

## Questions to expect

- How does it compare with Screen Sharing over Tailscale, or Jump Desktop?
- Does Window view resize the real window on my Mac?
- Can someone standing near my Mac see what I'm doing? (Privacy Shield is your answer; mention it.)
- Can two devices connect at once?
- Is a Windows or Linux version planned? Your documents say no, so say it early.
