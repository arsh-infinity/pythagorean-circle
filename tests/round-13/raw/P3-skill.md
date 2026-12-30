# Klad: what readers will catch

## Fix before sharing

1. **The post is out of date.** "I plan to sell pre-built binaries later": your site already sells them for €29.
2. **Windows contradiction.** You "haven't used it there myself", yet sell a signed Windows installer. The pricing page calls it early alpha.
3. **Known failure is missing.** The site says Klad "may fail to open" on laptops with integrated AMD graphics.
4. **Licence terms are too vague in the post.** "Small companies" means under €500,000 revenue; above that, €79 per seat yearly.
5. **Old timing words.** "This week", "on Monday" and "this weekend" are stale. README already describes pixel art.

## Wrong or weak

- "Works today": README says "early"; bones are preview, file format still changes.
- "Works perfectly fine" rests on "some reports". Say how many, or drop it.
- "Clone the repo to try it out" hides Rust, `just` and build tools.
- The Adobe comparison invites "Adobe will do this better" before showing your difference.
- Your difference is editable *paint* strokes. Lead with that, not Adobe.
- "Drawings are already quite impressive" is taste. Show prompt, time and unedited result.
- The night-scene sample looks like flat vector clip art to me, not brushwork.
- Its hands are simple blobs. Artists will zoom in on exactly that.
- "Actual brushes" needs a close-up proving texture, pressure and smudge.
- Agents place coordinates blind between looks. How good is that really?
- "Change absolutely every brush stroke" is hard to use with thousands of strokes.

## Missing or unclear

- How does the agent see its work: rendered PNGs after each stroke?
- How many tokens, dollars and minutes does one drawing cost?
- How much human correction went into the showcased pictures?
- The post never mentions MCP or Claude Desktop, though README does.
- Do local or cheaper models manage it at all?
- What happens when I paint while the agent is painting?
- Can I undo only the agent's changes, keeping my later ones?
- "Infinite undo" after reopening: how large do files grow?
- Performance limits: canvas size, stroke count, layers, animation length?
- Which tablets, pressure and tilt work on each system?
- Does PSD export keep strokes, or only pixel layers? Import too?
- Can Godot, Unity or Aseprite users fit this into existing files?
- Does a future engine change make old strokes render differently?
- What does the app send out, beyond the daily update check?
- May I fork or share patches? Licence forbids distributing changed versions.
- Contributors sign a CLA letting you relicense their work. Expect objections.

## Criticism and questions to expect

- "Source-available, then a paid app: why should I contribute?"
- Why not Krita with its Python scripting, or an MCP bridge? (MCP servers exist)
- Aseprite already has several agent MCP servers. Why switch?
- Why not SVG plus Inkscape? Agents already write SVG.
- Why not generate an image, then edit layers or inpaint?
- Game artists: why would I let an agent draft my art at all?
- Developers without art skill: can I get consistent characters across many assets?
- Can it match my existing art style from reference images?
- Is the showcased art original, or echoing familiar styles?
- What stops Adobe, Figma or model makers making this redundant?
- Will agents actually read the docs, or flounder through CLI options?
- If I ask my agent to clone and build, what code am I trusting?

## Requests to expect

- Ready-made Linux build and tablet pressure on Linux.
- A one-minute uncut video: prompt, agent drawing, your stroke edit.
- A gallery with prompts, models, costs and failed attempts.
- Reference-image tracing and reusable character or palette sheets.
- A trial build before paying, without installing Rust.
- iPad or touch support.

## Questions you asked, readers will turn back

- Can the agent learn the CLI unaided? Publish your own test results.
- Where does it get confused? Name the known cases.

## Order of work

Rewrite the post to match today's README and site: price, platforms, licence limit, maturity. Then add one honest, uncut demonstration.

An AI made this list, so show your work to a real person too. For the check sheet, ask for **full**.
