# Klad: review (checked 30 December 2026)

**1. The post is out of date. Rewrite it before sharing.**
- Adobe MAX "this week": it was around 10 November.
- Fable 5.2 "came out on Monday": it launched 9 November.
- Pixel art expected "this weekend": the README already documents it.
- "Plan to sell pre-built binaries later": klad.studio already sells signed Mac and Windows builds for €29.

Readers will conclude you're recycling an old announcement or hiding that it's now paid.

**2. Telemetry: your README and privacy page don't match.** The README says Klad only checks for a new version once a day. Your privacy page says that from 1.0.6, the Mac and Windows builds from klad.studio also send startup and error reports to PostHog **by default**. Someone will find this and it will dominate the discussion. Fix the README, mention the opt-out (Settings, or `KLAD_NO_TELEMETRY=1`), and consider asking on first launch. Also say whether source builds send anything.

**3. Windows is described too optimistically.** The post cites reports that it works perfectly. Your pricing page calls Windows early alpha, confirms no GPU, and warns it may fail to open on laptops with integrated AMD graphics. Automated crash and graphics-startup reports from 24 December are open in your issue tracker. Replace the sentence with the pricing page's caveat.

**4. Be exact about the licence.** "Individuals and small companies" means under €500,000 revenue last year; above that it's €79 per seat per year. You may not distribute source or builds, and contributions are licensed into your sold builds under a CLA. Say the threshold in the post. Expect: "Why would I contribute to this?", "What about contractors working for big clients?", and "Do I own art made with the unpaid source build in a large company?" The README says drawings are yours to share; make the commercial case unambiguous.

**5. The post doesn't show the thing it claims.** Put an image or short video first. Then show honest evidence:
- one unedited, single-prompt result, not a curated hero piece;
- the same prompt on two or three agents, including a cheaper one;
- tokens, cost and wall-clock time per drawing;
- a before/after of you editing one stroke.

Your demos were made with Fable 5.2. Readers will assume other agents do much worse and that stroke-by-stroke painting is token-hungry. "This will only improve" isn't an answer.

**6. State the core limitation.** There is no image model: the agent places strokes by coordinates and judges the result by looking at renders. Explain what it is good at (props, flat shapes, pixel sprites?) and bad at (anatomy, faces, consistent characters across animation frames). Game developers need to know this before building.

**7. The Adobe paragraph weakens you.** "It works today" versus a preview invites a comparison of feature depth with Photoshop. Lead with your own problem, which is concrete and credible: AI art you can't edit precisely.

**8. Missing comparisons.** Expect:
- Why not SVG, which agents can already write and which is editable?
- Why not Krita or Aseprite with scripting or an MCP server (from memory)?
- Why not generate an image and have the agent touch it up?

Answer with what only Klad does: pressure and brush data per stroke, repainting after edits, shared undo history.

**9. Smaller points**
- Linux has no tablet pressure, and there is no ready-made Linux build. For a paint app, say both bluntly.
- Bones are still a preview per the README, but the post lists them as a finished feature.
- The file format is still changing; say that old drawings are migrated.
- Say how the agent connects: CLI and MCP. The post mentions only CLI.
- "Ask it to build it" means an agent cloning a repo and running build commands. Offer the installer too, and show the manual commands.

**Your two questions** are good but hard to answer casually. Add one ready-to-paste prompt (your README already has one) and ask people to post the resulting file, agent, model and where it got stuck.

I did not build or run the app; this is based on the repo, site and issue tracker.
