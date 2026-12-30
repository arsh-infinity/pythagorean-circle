# Klad: what readers will notice

I read the README, licence, website and open issue titles. I did not build it.

## Most important
- The post shows no picture. It is an art tool, so put a drawing and short video first.
- "Already quite impressive" is your opinion. Show the prompt, time, token cost and unedited result.
- How good is the art really? Many will find agent drawings stiff, generic or childlike.
- Why place strokes with a language model, when image models give better pictures in seconds?
- "Your only options right now" is wrong. Several Krita MCP servers already let agents paint with real brushes.
- One, opitcho/krita-mcp, says an agent can replace stroke 12 and leave the others alone.
- Expect "why not Krita, which is free, mature and open source?"
- The post says pre-built binaries come "later". The site already sells them for €29.
- Fix that before posting, or it looks like you hid the price.

## The post and site disagree
- Post: Windows "works perfectly fine". Pricing page: "early alpha", and it may fail to open on some AMD laptops.
- Open issues include Rust panics and a graphics startup failure.
- Post: pixel art is coming. README: pixel art is there, with Aseprite import and export.
- Post: not used on Windows yourself. README: Windows pen pressure works through Windows Ink.
- Update the post so people judge the current version.

## Licence and price
- "Small companies" is vague. The licence says under €500,000 revenue last year.
- Above that, each user needs a yearly seat, €79 on the site. Say so.
- Is that limit too low for a studio with only a few people?
- Contractors: does the client's revenue count, or mine?
- You may not share your own build, even a fixed one, with a friend.
- Can Linux distributions package it? It seems not.
- If you stop, who can continue it? Consider a promise to open the code later.
- Contributors sign a CLA so you can sell their work. Some will refuse.
- Personal covers 1.x updates only. What will 2.0 cost?
- The post does the right thing by saying "source-available". Expect a licence argument anyway.

## The agent side
- Tokens: how much does one character, scene or eight-frame walk cost?
- How long does a drawing take, and how many attempts?
- How does the agent see its work: rendered images, stroke data or both?
- Which models did you test besides Claude Fable 5.2? Does a cheap or local model manage?
- Can it follow a reference image, colour palette or my existing style?
- Can it keep one character consistent across twenty drawings?
- Hands, faces, perspective: show failures as well as good examples.
- Does an agent stroke mean anything? Fixing 400 odd strokes may be slower than redrawing.
- Are layers and strokes named, so I can find "left eye"?
- The agent can run commands. Can it damage other files, or a drawing I have open?
- What happens when we both edit the same stroke at once?

## The artist side
- Professional artists may not want an agent at all. Is Klad good enough without one?
- Non-artists can't fix strokes well. So who exactly is the user?
- Compare it with Krita, Procreate, Clip Studio Paint, Aseprite, Photoshop and Rive.
- Artists will ask about AI training and stolen style. Say what Klad sends, and where.
- The README says there is "no image model in klad". Put that in the post.
- But the agent's model was trained on something too. Expect that reply.
- Can I prove which strokes were mine, for clients or stores that require AI disclosure?
- Will this take paid work from junior game artists?

## Technical questions
- Smudge depends on paint below it. What is recalculated when I move an early stroke?
- How many strokes before it slows down? Give canvas size, layers, memory and frame time.
- How large is a file with "infinite undo"? Can history be trimmed?
- Does history leak deleted content when I send someone the file?
- What draws the paint: GPU, Skia, your own engine? The post promises a challenge but gives no detail.
- Are renders identical on different machines and after updates?
- Do PSD exports keep editable layers, blending and text? Can I import PSD or Krita files?
- The format "still moves". Will today's drawings open in a year?

## What people will ask for
- Linux builds and tablet pressure. Linux users are a big share of this audience.
- iPad with Pencil, and an Android tablet version.
- A web demo or sample file to try before a Rust build of about ten minutes.
- Unity, Unreal and Spine export, not only Godot.
- MCP setup shown in the post, since many don't want a CLI.
- A replay video of the agent painting.
- Tilemaps, symmetry, references, colour-blind checks and batch variants.

## Wording and comparison
- The Adobe comparison invites a fight you may lose once theirs ships. What stays unique?
- "Built on the same core idea" makes you sound like a copy.
- "It works today" clashes with "early", preview bones and a changing file format.
- "Roll the dice" is unfair to current image editors, which can change one region.
- "Every last stroke" is the best idea here. Lead with one stroke being edited.
- The site says its chat sequence is a mock-up. Show a real recording instead.

An AI made this list, so show your work to a real person too. For the check sheet, ask for **full**.
