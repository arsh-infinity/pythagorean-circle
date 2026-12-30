# P2: Pryzmera

I read the website, terms, privacy policy, pricing and download pages. I did not install the program or run the stress test, so I cannot confirm any speed.

## Most important

1. **The post doesn't say it is paid, closed-source and Windows-only.** The site offers a 30-day trial, then a perpetual licence with one year of updates (I was shown ₹5,000 for an individual and ₹10,000 per seat for teams). The only download is for Windows 10+ x86_64. A reader who learns this after clicking will feel misled. Put price, trial and platform in the first paragraph.

2. **"I wrote it by hand" needs a clear boundary.** Your terms say the software "incorporates technology owned by Artifex Software", the company behind MuPDF (from memory). Your post describes interpreting pages and says you wrote your own tessellator, but never mentions a third-party component. State exactly what Artifex code does (parsing? fonts? images?) and what is yours. Volunteered, this is an ordinary engineering choice. Discovered in the EULA, it looks like concealment.

3. **The benchmark is not reproducible.** "1200–5700x faster" than Acrobat is the claim everyone will attack. Missing: Acrobat version and settings, how you measured its frame time, the file, page, zoom, resolution, anti-aliasing level, and whether this is panning, zooming or a cold first draw. "Depending on how Acrobat is feeling on the day" is funny but tells readers you didn't control the test. Publish a table with medians, spread and the method.

4. **The comparison is too easy.** Acrobat is not the fast option. People will ask about SumatraPDF, MuPDF, PDFium in Chrome or Edge, Foxit, PDF-XChange, and Bluebeam for CAD users. Without these, "over 1000x faster compared to other PDF viewers" on the homepage isn't supported by a post that only compares Acrobat.

5. **Thousands of FPS is the wrong headline.** Beyond the monitor's refresh rate nobody sees the difference. What users feel is time to first page, time until sharp, worst-frame time, and memory. You give loading as 2–10x faster; that may be the more valuable result. Lead with "your father's file: opens in X seconds instead of Y, and pans without stutter".

## Technical gaps readers will probe

- **Quality.** Triangles raise questions about anti-aliasing, hairlines, curve smoothness at deep zoom and small text. If geometry is static, what tolerance is used for flattening curves, and what happens at 6400%? Show side-by-side crops at several zoom levels.
- **Correctness.** Which PDF features work: transparency groups, blend modes, soft masks, overprint, shading patterns, ICC colour, Type 3 fonts, optional-content layers? CAD users need layers. Publish a support list and known failures.
- **Memory.** Static geometry trades memory for speed. Give RAM and VRAM for the stress file, and say what happens when it doesn't fit, particularly on integrated graphics, which many office machines have.
- **Large documents.** Is every page tessellated on opening, or only nearby pages?
- **"3–4 draw calls"** sounds impressive but doesn't measure work. Triangle count and overdraw would mean more.
- **Hardware.** One 2016-era GTX 1080 desktop is a single data point. Add a laptop with integrated graphics.

## Missing product information

- **The Documentation page says only "Coming Soon"** for a paid product at version 1.1.0. Fill it before sharing: features, shortcuts, supported PDF features, system requirements.
- **Scope.** Can it print, annotate, measure, fill in forms, or show bookmarks and links? CAD reviewers often need measuring and markup. If it is only a viewer, say so.
- **Security.** PDF parsers handle untrusted files. Say whether parsing is sandboxed, how security fixes reach users whose update year has expired, and whether the installer is signed.
- **Network use.** The privacy policy says an unlicensed copy contacts the server and sends a hash that identifies the computer. Mention this beside the download. Some of your audience works with confidential drawings, and "your files never leave the machine" is worth saying too.
- **Activation.** Offline activation exists, which is good for restricted sites. What happens to buyers if the company closes?
- **The licence terms** call the right to use "revocable" while the pricing page promises a perpetual licence that works "indefinitely". Reconcile those.

## The post itself

- The father story is your best material, but the result is missing: does he use it daily, and what does he still open in Acrobat?
- "After more than 5 years and 3 iterations in 3 different languages" begs for detail. Name the languages and say why each earlier version failed. That would interest technical readers more than the feature list.
- "As fast as I could possibly imagine" and "this trend continues..." read as advertising. Replace them with one more measured number.
- A 20-second side-by-side video of the stress file would do more than all the multipliers.
- The stress file is about 29 MB and made by you. Expect "you built a file that suits your renderer". Add public CAD drawings, maps or datasheets that others can check.

## Questions to expect

- Is there a Linux or macOS version?
- Will it be open source, or is there a free tier for personal use?
- Which graphics API does it use?
- Why not contribute the renderer to an existing viewer?
- How does it compare with other GPU vector renderers such as Vello or Pathfinder?
- Does it work over remote desktop or in a virtual machine?
