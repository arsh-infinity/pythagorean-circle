This is source-available, so thanks for saying so honestly in the title.
Still, why not a real open source licence such as GPL?
The 500,000 euro revenue limit makes studios nervous; explain it simply.
PolyForm Internal Use forbids forks, so what if you abandon it?
Would you promise to open source it if development stops?
Contributors sign a CLA while you sell the builds; why contribute free?
The post says binaries come later, but the site sells one for €29.
Building from source takes Rust and tools; most artists will never do it.
Please give a free trial build before asking for money.
No ready-made Linux build; I need an AppImage or Flatpak.
Linux tablet pressure is missing, which rules it out for Linux artists.
The site warns it may fail on laptops with integrated AMD graphics.
Post says Windows works "perfectly fine", the site says early alpha.
Is there an iPad version with Apple Pencil? That's where I draw.
Can it run in the browser, so I can try it quickly?
How is this different from Krita with a Python script or MCP?
There are already MCP servers for Blender, Photoshop, GIMP and Aseprite.
Why not let agents write SVG, then edit it in Inkscape or Illustrator?
Figma already has agent editing; how does this compare?
Adobe will put this in Photoshop; can a small app survive that?
Artists already know Procreate, Clip Studio and Photoshop; why switch?
How does the brush engine compare with Krita's or Procreate's?
Can I import Photoshop ABR or Procreate brushes?
Does PSD import work, or only PSD export?
The example drawings look like flat vector clip art, not painted art.
Honestly, image models still produce much better looking pictures.
LLMs are poor at spatial drawing; more brushes don't fix that.
Show failed drawings too, not only the best Fable 5.2 results.
How many tokens and dollars did each example drawing cost?
How long does an agent take to paint one scene?
How many prompts and human corrections were behind the hero image?
How does it do with Opus, Sonnet, GPT, Gemini or local models?
Does the agent look at renders while drawing, or work blind?
How does it see: full screenshots, crops, or stroke data as text?
Vision tokens for each check must become expensive fast.
Can it copy a reference image or trace my sketch?
Can it keep a character consistent across many poses and scenes?
Can it match my own style from my earlier drawings?
I'd rather draw myself and let the agent do flat colours.
Cleanup, in-betweening, line art and shading are the boring parts to automate.
In-betweens from my key drawings is the feature I want most.
How good is the in-betweening on hair, cloth and turning heads?
Artists don't want AI doing the creative first draft for them.
Editing hundreds of agent strokes may take longer than drawing it myself.
Are the strokes sensibly grouped and named, or one big mess?
With thousands of strokes, how do I find the one I need?
Can I select many strokes and restyle them together?
How do you render editable strokes as paint without redrawing everything?
What happens to performance at 10,000 or 100,000 strokes per layer?
Changing an early stroke under smudges: must everything above recompute?
Do you cache tiles, and how much memory does a 4K canvas use?
Is it GPU rendered with wgpu, Skia, or both?
Why Rust, and what UI toolkit is the editor built with?
Is rendering deterministic across Mac, Windows and different GPUs?
How large are files with infinite undo after months of work?
Undo history could leak abandoned ideas; warn before sharing.
The drawing is a folder of files, so git diffs should be lovely.
Can two people and an agent edit the same drawing together?
What happens if I draw while the agent changes that same layer?
CLI rather than only MCP is the right choice for agents.
How large is the skill text, and how much context does it use?
Does the agent batch strokes, or call the CLI hundreds of times?
Is there a Python or JavaScript API for generative art scripts?
Export to Godot is great; please add Unity and Unreal.
Spine, Lottie and Rive export would help game and web animators.
Pixel art is what I'd use, especially sprites and tilesets.
How does pixel mode compare with Aseprite, which costs about the same?
LLMs struggle with pixel grids; does the text grid really work?
Consistent walk cycles in eight directions would sell this to game developers.
Players dislike AI art; how should a game disclose drawings made here?
Steam asks developers to disclose AI-generated content (from memory).
Is agent-drawn art copyrightable if I only wrote the prompt?
Models learned from artists' work, so "no image model" doesn't remove that question.
This could still take paid work from junior illustrators and concept artists.
"Roll the dice every time" is outdated; image models now do local edits.
"Infinite undo" and "every function" are big claims; list the exceptions.
Is letting an agent build and run a whole repo safe?
Can the agent's access be limited to one drawing folder?
Does anything get uploaded, or does it work fully offline?
Open issues list Rust panics and a graphics startup failure; how stable is it?
Does it autosave and recover my drawing after a crash?
Put a video of the whole process on the page, unedited.
The replay stroke by stroke would make great tutorials for learners.
Can the agent teach me, commenting on my drawing instead of painting?
Accessibility: people with tremor or limited hands could draw through words.
Also useful for diagrams, icons, posters, storyboards and children's books.
Does it support CMYK, colour profiles and high-resolution print?
The name "Klad" means draft in some languages (from memory); nice fit.
How much of Klad itself was written by an agent?
Will older drawings open if the file format keeps changing?
