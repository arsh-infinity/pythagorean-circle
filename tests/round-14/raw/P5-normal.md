# P5: Emittr

I read the README, website, security policy and parts of the source. I did not run it or test any hardware.

## Most important

1. **The network relay has no access control, and the post doesn't warn about it.** Your security policy says that anyone who can send commands to Emittr can type on the target machine, and that pairing, tokens and origin checks are still on the roadmap. The relay is also reachable from the local network by default. That is a serious gap in a tool you recommend for passwords and SSH keys. Before sharing, make the relay off by default, require pairing, and use encryption by default. Until then, put the warning beside the feature in the post, not in a separate file.

2. **The framing invites the wrong reading.** "Nobody blocks a keyboard", "locked-down systems" and the README's lines about DLP, "spotless" audit trails and an "observant sysadmin" describe getting around an employer's controls. Readers will ask whether this is an admin tool or a policy-evasion tool, and corporate users could be disciplined for using it. The roadmap item on imitating other vendors' keyboards strengthens that impression. Lead with legitimate jobs: recovering your own headless server, entering a disk passphrase, using a phone when a keyboard fails. Add a clear line: "Use only on machines you own or are authorised to administer." Remove the evasion language.

3. **The title claim is false.** Organisations can and do restrict USB input devices by device policy, and endpoint tools can flag unusual typing (from memory). Your own README mentions strict port whitelisting. "Usually works where USB storage is disabled" is accurate and still interesting.

4. **"Air-gapped" stops being true in relay mode.** If a phone on Wi-Fi is plugged into an isolated machine and can type on it, there is now a path from the network to that machine. The website calls this "100% offline & air-gap safe". People who run isolated systems will reject that immediately. Separate the two modes: direct use with the phone's radios off, and relay use, which is not suitable for isolated systems.

5. **"Zero host footprint" is overstated.** The computer records that a USB device was connected, and whatever is typed can appear in shell history or application logs. Say "no software installed on the host". Phrases such as "zero forensic footprint" are wrong, and worrying in a tool for "strict audit" environments.

## Claims that need proof

- **BIOS and GRUB support.** The README says it speaks the USB Boot Protocol, but the gadget setup script I read doesn't declare a boot-protocol keyboard. Some firmware may accept it anyway; some may not. Either correct this or list the exact machines and firmware where it worked.
- **The demos don't exist yet.** The README's "Field Demos in Action" are marked placeholders, though the text beside them says what each one "proves". The post says you plan to record them. Record one before sharing: a phone, a cable and a BIOS menu, in one unedited shot. It is the evidence everyone will want.
- **Compatibility table.** It says about a dozen phones and boards were "Lab Tested (Full Suite)". Who tested them, and where are the results? If you own one or two, list those.
- **"Certified USB-IF Composite HID"** on the website. Following a standard isn't certification. Remove "certified" unless you hold it.
- **"Zero browser warnings"** with a self-signed certificate. Browsers normally warn until the user trusts it. Explain that step.
- **"~1000 WPM" and "sub-5ms".** State how you measured them, on what, and the error rate. One dropped character in a long script or key matters more than speed.

## Unclear or missing

- **Keyboard layouts.** International layouts are on the roadmap. A host set to French or German will therefore receive wrong characters, which is dangerous for passwords and commands. Put "US layout only" in the post.
- **Unsupported characters.** What happens to accents, emoji or non-Latin text? The user should be told before typing starts, not after.
- **Verification.** Typing is one-way, so the phone can't know what the host received. The README advertises "real-time bidirectional feedback"; explain what comes back.
- **Phone risks.** Rooting may void the warranty, break banking apps and weaken the phone's security. The installer also changes the phone's USB settings. Explain how to undo everything.
- **Why a phone?** A cheap microcontroller board or a Raspberry Pi can do this without rooting anything. The honest answer is probably "you already have an old phone". Say that.
- **Earlier work.** Several projects turn rooted Android phones into USB keyboards; I found PhoneKB and DroidHID in a quick search. Mention them and explain what's new, perhaps the browser relay and horizontal scrolling.

## The post itself

- Point 5, "Uses USB-IF 0x0238 via on-screen joysticks", means nothing to most people. Write "smooth horizontal scrolling".
- "Types long scripts (chatgpt debuggings)" suggests pasting unreviewed generated code into sensitive machines. Drop it.
- Point 2 is confusing: first say that the rooted phone is a bridge, then that your normal phone holds the passwords.
- Fix capitalisation, "to turn a rooted android phone to", and the spaces before punctuation.
- The README is very long and written like advertising: "cyberdeck", "keystroke cannon", "unapologetic". For a tool that asks for root and handles secrets, a calm one-page guide would earn more trust.

## Questions to expect

- How is this different from a USB Rubber Ducky?
- Can someone else on my Wi-Fi type on my computer?
- Does the relay store or log what I send?
- Does it work without NetHunter or a custom kernel?
- Why does a password tool need to be on the network at all?

## Note

A web search returned a third-party page that republishes this post. I ignored it and did not open it.
