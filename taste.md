# taste.md

taste v0.2-draft (Phase 3: everything except the §8 rules table) · 2026-12-10 · License: MIT (see `LICENSE`; source credits at the end of this file)

> **What this is.** One self-contained file of design rules for building and reviewing interfaces. Hand it to any coding agent or LLM ("Follow taste.md for this UI.") and it applies without installing anything else.
>
> **Status.** Work in progress. All sections are written except the §8 rules table (Phase 4). Until then, use the bans in §2 and §6 and the checks in §10.

Design rules are numbered `R-nnn`.

**Provenance (pinned upstream commits this file is distilled from):**
- Impeccable: `pbakaus/impeccable@bd7958fb298fbef62e3810e09b40800268edbfde` (2026-12-10), Apache-2.0.
- AI Design Skills: `elayadesign/ai-design-skills@456d9e0d3e2d84c748bb143c6ca3d90c45e16213` (2026-11-02), MIT.
- Format reference: `smolboon/smort` `smort.md` (single-file edition).

All content is rewritten in taste's own words. Nothing is vendored, and taste has no dependency on either source.

---

## 1. START HERE: how to use this file

1. Read §2: precedence and bans apply to every task, one-line fixes included.
2. Find or write the brief (§3); ask its questions in one batch, or record assumptions and go on.
3. Name the surface's mode (§4); it sets how much ambition is welcome.
4. New surface or new look: settle a direction (§4.2), then build with §5 (Persuade) and §6. Existing surface: pick one refine move (§7) and stay in its scope.
5. Before calling it done: §8 rules, a §9 critique for visible changes, §10 checks. Report what you could not check.

## 2. Always-on rules and precedence

**Precedence, highest first**
1. **The brief.** Whatever the brief or the person pins explicitly (a font, palette, era, material, layout) wins, even against a warning in this file. Steering a clear brief toward your own taste is a failure.
2. **Bans** (`[ban]`). Hard prohibitions. Only explicit words in the brief lift one, and those marked "no exceptions" cannot be lifted.
3. **Defaults** (`[default]`). Fallback values for whatever the brief leaves open.

> **Decision (owner, 2026-12-10): the brief decides.** Where the two upstream projects disagree (impeccable leaves fonts and motion to each project's brief; ai-design-skills pins fixed values), taste.md follows the brief and supplies sensible fallback values. A fixed value from ai-design-skills is therefore tagged `default` (used only when the brief is silent), and only a small set of hard prohibitions is tagged `ban`.

**Working rules**
- **Finish.** Complete, working output; only material the person must supply stays open, listed.
- **Ambition depends on the mode.** Persuade and Experience: commit to a distinct, opinionated look. Operate and Read: ambition means exactness and calm, and known patterns are an asset.
- **Judge the render** at the widths it ships at, not the code. Fix what one look reveals as a batch, then look again.
- **Know which job you have.** A refinement changes only what was asked; look, behaviour and wording stay. A redesign keeps what the product is and does but discards the old look instead of polishing it. Never stop halfway.
- **Facts need permission.** Rewriting factual copy, adding claims or supplying numbers needs approval (§6.8).

**Bans that hold everywhere** (details in §6 and §8)
- `[ban]` Invented facts and leftover placeholder text (§6.8).
- `[ban]` Hiding the focus indicator, ignoring `prefers-reduced-motion`, unthrottled scroll handlers, `window.alert()` for errors, dead links (§6.7, §6.9).
- `[ban]` A small label parked above a heading (the "eyebrow" or kicker) as a recurring section device. No exceptions: delete it and let the heading do the work.
- `[ban]` Emblems of militarism, supremacy or hate movements, or stylised versions of them, used as decoration. No exceptions. Documenting them factually is not decoration.

**Where the two sources pull apart, taste.md settles it**

| Topic | Position |
|---|---|
| Gradient text | `[default]` None; weight and size give emphasis. Only an explicit brief unlocks the §6.5 hero fade. |
| Typefaces | By mode (§6.1): workhorse faces to operate and read, a subject-specific face to persuade and show. |
| Motion | One authored moment beats the same reveal on every section (§6.7). |
| Page structure | §5.1 lists what a landing page contains, not its layout; compose it in the chosen direction (§4.2). |
| Blur and glass | Only with a job (the floating nav); never as a general surface style. |
| Light or dark | Set by where and in what light people use it, not by category. |

## 3. Brief and project context

A design is only as good as the brief behind it. Before choosing sections, words, fonts or spacing, make sure these answers exist in writing. Ask for what is missing in one batch, never as a drip of single questions. If the person cannot answer, assume something reasonable, say the assumption in one line, and keep going. Never stall a build on intake.

**Purpose**
- The single action the page exists to produce (start a trial, book a demo, buy, join a waitlist, download).
- The offer, stated exactly: what does the visitor get?
- What counts as a conversion: a click, a signup, a purchase.

**Audience and context**
- Who the ideal visitor is, and the problem they came to solve.
- The three strongest objections that stop them today.
- Where visitors arrive from (ads, search, social, email) and how much they know before arriving.

**Proof and assets**
- Evidence available: customer logos, quotes, numbers, case studies.
- Visual material: screenshots, a demo video, product animations.
- Terms to state: guarantee, refund, cancellation.

**Constraints**
- Voice (casual or professional) and visual direction (for example quiet editorial, playful 3D, glass surfaces).
- Whether small screens come first.

**Record the answers.** Keep the brief in the project (a short `brief` section in its README or design notes) so the next session does not re-ask. The brief outranks every `default` in this file (see §2): when it names a font, a palette or a motion style, use it.

**Three layers of context.** Keep them apart.
- *Product truth:* users, their job, what makes the product different, constraints, evidence on hand, voice. Never invented testimonials, prices or benchmarks.
- *Design system:* palette, type, spacing, components, motion. Best recorded from the built result.
- *Surface brief:* one page or flow. Its mode, audience, job, proof, scope, what must stay untouched, the chosen direction and the open decisions.

**Questions that change the work**, by mode. Ask two or three; never ask for CSS values or for a style "lane".
- Persuade: who acts, what they must believe, which real proof convinces them. Operate: the task, its frequency, its data and key states.
- Read: the reader's question, the sources, the wayfinding. Experience: what leads, how exploring unfolds, the key interaction.
- Always: how success will be judged, what is off-limits, and what would disappoint them even if it all looks right.

## 4. Modes: Persuade, Operate, Read, Experience

Set the mode per surface, not per product: a developer tool's pricing page is Persuade, its settings screen Operate, its docs Read. Write the mode into the surface brief.

| Mode | The visitor wants to | Typical surfaces | What leads | Ambition |
|---|---|---|---|---|
| Persuade | decide and act | landing, pricing, campaign pages | the offer, proof and one working action | a full point of view; §5 applies |
| Operate | get a task done | apps, dashboards, admin, settings | the task, its data and its states | precision and familiar controls |
| Read | understand something | docs, guides, articles, changelogs | the reader's question and wayfinding | a distinctive frame around a calm column |
| Experience | explore the work | portfolios, galleries, showcases | the work itself, with chrome stepping back | a full point of view |

### 4.1 Mode details

**Persuade.** The first screen makes the offer clear and wanted, shows the main action, and demonstrates something only this product can. The action is the thing visitors came to do, in working form (the flight search, the open appointment slots, add to basket), not a link pointing elsewhere. The visual world may shape the whole page, but every part still works as a page part: links read as links, text stays legible on its ground, the main action is unmistakable.

**Operate.** Someone who knows the category should find everything before noticing the styling. Here the failure is unexplained novelty, not plainness; good tools stop being noticed.
- The direction contributes type, palette, density and one signature move (for example service health drawn like a transit map). Layout, navigation model and controls stay standard for the platform. Borrowing the look of a device the audience operates (terminal, oscilloscope, cockpit) ends up as costume.
- Type: one well-tuned family usually covers everything; a fixed rem scale, no fluid headings; steps close together (ratio around 1.125 to 1.2). Tables and dense data may run wider than prose.
- Colour: restrained by default. The accent marks primary actions, the current selection and states, never decoration. Sidebars and toolbars sit on a second neutral, a little warmer or cooler than the work area. Name the states once and reuse them everywhere: interaction (hover, focus, pressed, disabled), selection, progress, and outcome (info, success, warning, error). Grey plus one accent is not restraint, just the unpolished default.
- Components: every state in §6.9 on every control; one button shape, one form vocabulary and one icon style across screens. Menus and popovers escape clipping parents (`<dialog>`, the popover API, fixed positioning or a portal).
- Motion: 150 to 250ms, only for state, feedback or continuity. No load-in choreography.
- Avoid: display faces in labels, buttons or data; custom versions of standard controls; saturated colour on inactive items; reaching for a modal before inline or step-by-step options.
- Fine here: system fonts, standard navigation (top bar with side nav, tabs, breadcrumbs, command palette), high density, sameness across screens.

**Read.** Docs stay recognisably docs. The direction may be fully distinctive in the frame (masthead, nav rail, background, openers, how code and tables are set) but never sets the reading order or invents navigation. The column stays calm: a text face, real contrast, 60 to 75 characters per line near 16px, mono only for code and small labels.

**Experience.** The work leads from the first screen while navigation and chrome recede. Composition and motion may carry the voice as long as the work stays central and everything is reachable by keyboard and touch.

### 4.2 New work: choose a direction

**Inherit before inventing.** Existing code or a design file with a coherent look is the authority: new sections, components and states join it, they never restart identity. A partial brand keeps what is confirmed; a redesign keeps the facts and swaps the look; only an empty project gets a new direction, made with the person. A new page inside an existing look keeps the system but still compares several structurally different layouts (five to seven, derived from content and task) before one is picked; "it is a pricing table" does not settle the layout.

**Deriving a new look**
1. Write three sentences: the product's distinctive mechanism, the everyday scene of its audience, what this first surface has to prove.
2. Rule out the obvious: what every competitor's page looks like, and the contrarian version of it. A literal take on the product's name or metaphor may take one slot.
3. Collect seven candidates from the audience's own culture (objects, places, rituals, print, notation, signage, charts they read), each with a line on why it fits and a line on its look: background, key colours, letterforms, the single detail that identifies it. Draw from three or more material families.
4. Grow the best into full directions (a reusable world plus a concrete first screen) and present a short list: your strongest, one real alternative, and the conventional category look done properly, which stays available but which you never push.
5. Pin the winner down in the surface brief before any code: the idea and the cliché it rejects; the palette and component language; what a visitor should grasp, believe and do; the exact first screen and where its main action sits. Anything that still sounds like a mood is not a decision.

**Colour strategy first.** Restrained (tinted neutrals, one accent), committed (a single saturated hue across a third or more of the page), full palette (three or four colours with named jobs), or drenched (the colour is the page). Persuade and Experience can go bold when the brief allows. Colour should fill regions, not sprinkle accents over grey.

**Calibration.** Machine-made interfaces keep converging on a few looks: cream paper, a high-contrast serif and a rust or signal-red accent; black with a single neon and glow; newsprint rules, slanted serif headlines and tiny spaced-out mono captions; flat bright colour with heavy black outlines and hard drop shadows. Fine when the brief asks; if the look was open and you landed there, or the category alone predicts it, push further. A cosy or literary subject does not justify cream and serif.

**Building it**
- The first screen argues the product's case by showing the mechanism working at real size. If a visitor could only retell a mood, it has not committed.
- Sample data is design material: make it convincing and mark it as sample. Prices, customers, benchmarks and capabilities stay true.
- Author the content. Gradients, glass, stock icon tiles or jagged clip shapes where an image or artifact should be mean the asset is missing.
- One lead move. Everything else carries the material calmly; a second element shouting at the same size makes the page busy, not bold.
- Vary density and scale down the page within one grammar, and end on a proper close.
- Where the brief calls for photos, use real ones of the actual subject, one strong image over several weak ones, and confirm each URL loads.

## 5. Build playbook: structure, layout, conversion copy, build order

Used for the **Persuade** mode (§4). A landing page differs from a homepage: the homepage juggles several intents, while a landing page serves exactly one. Hold the line with a single offer, a single audience and a single primary action. Finish the brief (§3) first, then the structure below, then the visual system (§6).

### 5.1 Page structure

Top of the page (all required):
1. Headline: the outcome, aimed at the audience.
2. Subheadline: how it works, with one concrete detail.
3. Primary button: an action verb plus what the visitor receives.
4. One proof signal: a logo row, a figure, or a short quote.
5. Hero visual: a product screenshot or video, or one strong illustration.

Middle (the argument):
6. Problem and solution, in a single section.
7. Three to five benefits, each phrased as an outcome.
8. A three-step explanation of how it works.
9. Social proof: testimonials or one case study.

Bottom (remove doubt):
10. An FAQ that answers the 6 to 12 questions people actually ask.
11. Reduced risk: a trial, an easy exit, or a guarantee.
12. A closing button identical to the one at the top.

Optionally add a **statement band**: one large-type section, two lines or more, that states the core promise in the product's own voice. It earns its place when the page is long; skip it on short pages. (It is a `default`, not a requirement.)

### 5.2 Choose a layout and say why

| Layout | Pick it when |
|---|---|
| Classic hero plus sections | A screenshot in the hero makes the product clear. The common case. |
| Long-form story | The visitor must be taught something or talked out of skepticism. |
| Minimal conversion page | Traffic is warm (existing contacts) or the offer is tiny (a download, a waitlist). |
| Comparison page | People search for alternatives ("X versus Y", "best for ..."); pair it with search content. |

### 5.3 Conversion rules
- **Continuity with the ad.** Someone arriving from a paid ad should recognise its wording, offer and look the moment the page loads.
- **One obvious next step.** One primary button; never rival buttons above the fold.
- **Benefit before feature.** A feature is what the product does; a benefit is what changes for the visitor.
- **Concrete beats vague.** Replace "save time" with a number and a unit: "Cut weekly reporting from four hours to fifteen minutes."
- **Lower the risk.** Offer at least one of: free trial, free tier, no card needed, cancel anytime, refund.
- **Objections get their own section.** Move the FAQ higher when the offer is expensive or unusual. Place each proof next to the claim it backs.

### 5.4 Copy patterns
- Headline shapes that work: promise an outcome while removing a pain; name the category and who it is for; or commit to a result within a time limit.
- Subheadline: one or two sentences saying what the product is and who it serves.
- Button text: verb plus payoff ("Try it free", "Book a demo", "Download the checklist"). Never "Learn more" or "Submit".
- Benefit bullet: a bold benefit, a dash, then the detail that proves it.
- The copy rules in §6.1 and §6.8 apply to all of the above.

### 5.5 Build order
Build one section at a time in this order: hero, benefits, how it works, proof, FAQ, closing button. Do not regenerate the whole page on each pass; section-by-section keeps changes reviewable and lets the person steer.

### 5.6 Search and answer engines
- Do not index pages made only for one ad campaign or for a short-lived offer (`noindex`, or a path crawlers skip).
- Let search engines index lasting pages that answer what people actually search for. Give them a precise title and description, link them from the main navigation pages, and phrase the FAQ as real questions with short direct answers (plus FAQ structured data where it fits).

### 5.7 Pitfalls
Rival buttons in the first screen; abstract promises ("streamline", "optimize"); features listed without outcomes; evidence hidden far below the claim; small-screen layouts that hurt reading; a visitor left unsure what to do next.

### 5.8 What to hand back before writing code
When asked for a page from scratch, first return: (1) the section outline, (2) hero copy (headline, subheadline, button, proof line), (3) the benefit list, (4) the three steps, (5) the FAQ, (6) an index/noindex call, with title and description when indexed, (7) the chosen layout and the reason. Then build per §5.5.

### 5.9 Quick checklist
- [ ] A single offer, audience and primary action; no competing buttons in the first screen.
- [ ] Figures replace vague verbs; some form of risk reduction is present; each proof sits beside its claim.
- [ ] A layout was chosen on purpose.
- [ ] Every item in §6.10 (ship list) is covered.

## 6. Visual system defaults: type, spacing, radius, color, surfaces, icons, motion, states

Every visual value should come from a rule below instead of being invented on the spot. Two tags:
- `[default]`: use it when the brief is silent. The brief may replace it (§2).
- `[ban]`: a hard prohibition. Only an explicit instruction in the brief may lift it.

Values are written for Tailwind-style utilities because that is the common case; translate them to the project's own system when it differs.

### 6.1 Type

**Faces**
- `[default]` Faces follow the mode (§4). Operate and Read: a system stack or a solid workhorse sans; with nothing specified, Geist, Manrope or Poppins, and Geist Mono for code and figures. Persuade and Experience: a face with a point of view, picked from the subject's world and self-hosted. There, Inter, Roboto, Arial, Open Sans, Helvetica and the usual generated picks (Space Grotesk, DM Sans, Plus Jakarta Sans, Outfit, Playfair Display, Fraunces) need a product-specific reason; "books want a serif" is not one.
- `[default]` One family usually does the job. A second face needs a role only it can fill; monospace is for code, data and measurements, not a "technical" costume.
- `[default]` No italic type anywhere in the interface.
- `[default]` Cap weight at bold; never use 900 or "black".

**Copy mechanics**
- `[default]` Avoid hyphens inside running text, headings and labels; rephrase instead.
- `[default]` No stranded single word on the last line: balanced wrapping for headings, pretty wrapping for paragraphs (`text-wrap: balance`, `text-wrap: pretty`).

**Scale.** `[default]` Every font size lands on a step of the standard utility scale. Arbitrary values (`text-[19px]`, `22px`, `1.4rem`) are snapped to the nearest step below, together with that step's line height. Adjust tracking and leading only inside what the matched step already provides.

| Step | Size | Line height |
|---|---|---|
| xs | 12 | 16 |
| sm | 14 | 20 |
| base | 16 | 24 |
| lg | 18 | 28 |
| xl | 20 | 28 |
| 2xl | 24 | 32 |
| 3xl | 30 | 36 |
| 4xl | 36 | 40 |
| 5xl | 48 | 48 |
| 6xl | 60 | 60 |
| 7xl | 72 | 72 |
| 8xl | 96 | 96 |
| 9xl | 128 | 128 |

**Named text styles.** `[default]` All text uses a named style, never a loose size-plus-weight pair. Define each once as a token or class (kebab case, for instance `heading-2`, `body-5`, `button-sm`, `caption-3`).

| Group | Used for | Steps (large to small) | Weights |
|---|---|---|---|
| Heading 1 to 6 | page and section headings; Heading 1 is the hero | 6xl, 5xl, 4xl, 3xl, 2xl, xl | semibold |
| Title 1 to 5 | card titles, list titles, lead-in labels, nav items | xl, lg, base, sm, xs | medium |
| Body 1 to 6 | running text | base (1 to 3), sm (4 to 6) | semibold, medium, regular within each size |
| Button | text inside buttons only: lg, md, sm, xsm | lg, base, sm, xs | semibold |
| Caption 1 to 5 | metadata, helper text, badges, timestamps, fine print | sm (1, 2), xs (3 to 5) | strongest to regular within each size |

When a project needs another style, extend its group with the next number and derive it from a scale step; do not coin a new family name. Standard buttons take Button-md; compact header buttons take Button-sm.

### 6.2 Spacing

`[default]` Allowed spacing values, in px: zero; then 2 and 4; 8 and 12; 16, 24 and 32; 40 and 48; and finally 64, 80 and 96. Nothing in between, nothing larger. Name them as tokens (for example spacing-75 for 8, spacing-300 for 24).

`[default]` Main buttons: 8 vertical, 12 horizontal padding.

### 6.3 Corner radius

`[default]` Use the framework's standard radius steps only.

`[default]` **Nested shapes.** If a rounded shape lives inside another one with less than 32px between their edges, subtract that gap from the outer radius to get the inner radius. Apply it only if the result is above 2; at or below 2 leave the inner shape square. Example: an outer 16px card with 8px padding gives an inner 8px radius.

### 6.4 Borders, backgrounds, dark surfaces

- `[default]` A card's border wraps the whole card or is omitted; avoid borders on one side only.
- `[default]` Backgrounds are flat colors, with no gradient fills.
- `[default]` Dark theme surfaces come from this set only: `#000000`, `#181818`, `#1F1F1F`, `#272727`, `#313131`, `#131209`.

### 6.5 Hero

- `[default]` Heading and subheading each stop at 680px wide.
- `[default]` Break headline lines where the thought breaks, never in the middle of a phrase.
- `[default]` No gradient text (§2); weight and size carry emphasis. Only when the brief explicitly asks for it may the hero headline, and nothing else, take a soft left-to-right fade (white to `#9B9B9B` on dark, black to `#666666` on light).

### 6.6 Icons

`[default]` Draw from Phosphor, Solar or Iconamoon. Avoid Material Icons and Material Symbols. Do not mix families.

### 6.7 Motion

- `[default]` Motion decelerates into place with some weight; the browser's stock `ease`, `linear` and `ease-in-out` curves are out, and so are bounce and elastic by reflex. Base curve: cubic Bézier with control points (0.22, 1) and (0.36, 1).
- `[default]` Timing grows with distance and consequence: 100–150ms to acknowledge a press, 200–300ms for hover and routine state changes (Operate surfaces stay within 150–250ms), around 500ms for layout, position and overlays, 600–800ms only for one authored entrance. Exits are quicker than entrances.
- `[default]` Routine movement uses `transform` and `opacity`. The focal moment may also use blur, clip-path, masks or shadow when it stays smooth on a mid-range phone. Layout properties (`top`, `left`, `width`, `height`, margins) are not animated directly; use transforms or FLIP.
- `[default]` One authored moment per page beats the same rise-and-fade on every section, which reads as a template. Where a section does reveal: about 32px of travel, 600–800ms, once only.
- `[default]` Hover effects move a child, never the hovered box, so the pointer keeps its target at the edges.
- `[default]` Content is visible without JavaScript; a failed script must not leave sections hidden. Looping motion stops when offscreen; no sound without consent.
- `[ban]` Ignoring `prefers-reduced-motion`. Under it, drop the travel and keep a short fade plus any colour or state change that carries meaning.
- `[ban]` Doing work on every scroll event. Use `IntersectionObserver` (or `whileInView` in Framer Motion); a scroll listener that cannot be avoided is throttled with `requestAnimationFrame`.

**Navigation**
- `[default]` The bar is compact, centred, only as wide as its content, and hovers a little below the top edge. A see-through, blurred backing lets the page show through faintly. Spacing per §6.2, radius per §6.3.
- `[default]` Toggling the menu, the icon changes shape smoothly between its two states on the base curve rather than being replaced.
- `[default]` On phones the opened menu covers the full height on the base surface (mostly opaque, heavily blurred) instead of dropping a small list.
- `[default]` Menu links arrive in reading order, each lifting 24px as it fades in, 60ms apart, all done within 400ms.

### 6.8 Content realism

- `[ban]` Made-up evidence. For a real product, prices, guarantees, statistics, customer numbers, quotes and logos are supplied or sourced; a gap gets a visibly marked slot (`{{price}}`, `{{testimonial}}`).
- `[ban]` Shipping filler copy (lorem ipsum, "headline goes here"). The page carries the product's real words.
- `[default]` Only in obviously fictional demos: people get believable full names from the right region, each with their own photo; companies get names that sound like the industry, not like a startup generator.
- `[default]` Sample figures should look real: prices that resemble real pricing, metrics with a decimal or an odd last digit, dates that vary down a list.
- `[default]` Avoid filler language such as "world class", "supercharge", "harness the power", "effortless", "revolutionize", "cutting edge", "next level" or "transform your workflow". Say plainly what the product does.
- `[default]` Sentence case for headings and buttons.
- `[default]` System messages are calm and specific, with no exclamation marks and no cute interjections. Confirmation: "Invoice sent to Dana". Error: what failed plus what to do ("Upload failed. The file exceeds the 20 MB limit.").

### 6.9 States

Each interactive control needs all of these states:
- Hover: a background shift, slight scale, or small translation.
- Active: `scale(0.98)` or a 1px downward shift, for tactile feedback.
- Focus: `[ban]` removing or hiding the visible focus indicator. Keyboard users need it.
- Loading: `[default]` skeletons shaped like the real layout, not spinners.
- Empty: `[default]` a composed first-use view, never a blank panel.
- Error: `[default]` inline and specific. `[ban]` `window.alert()` for errors.
- `[ban]` Dead links. A control that points at `#` is either wired up or visibly disabled. The current page is marked in navigation.

### 6.10 Ship list

Gaps here make a page feel unfinished. Confirm each: footer links to the privacy policy and terms; a 404 page in the brand's style; form validation in the browser for required fields and email format; a favicon; consent or cookie handling where the law asks for it; a skip link that lets keyboard users jump past the navigation; a page title, meta description, `og:image` and other share tags; alt text for every image that carries meaning; landmark elements such as nav, main, article, aside and section; a route back from every page; and a pass at 390px wide with no sideways scrolling, labels contained inside their buttons, and the primary action visible without scrolling.

### 6.11 Quick checklist
- [ ] Type: faces per mode, no gradient text, no italics, no 900 weight, every size on the scale, every text element a named style.
- [ ] Spacing only from §6.2; nested radii follow §6.3; no one-sided card borders or background gradients.
- [ ] Hero text capped at 680px with meaningful breaks; icons from one approved family.
- [ ] Motion uses the base curve, animates transform and opacity only, and respects reduced motion; no unthrottled scroll work.
- [ ] No invented facts, no placeholder text, no filler words; states and ship list complete; 390px check done.

## 7. Refine moves

For improving what exists. Every move shares four rules: change only the named target (a colour, font, radius or shadow the system lacks needs a question first); work inside the current look, and if the underlying idea is the problem, recommend a redesign (§4.2) openly; name the problem with evidence (file, selector, measured value) before editing, and change factual copy only with approval; finish with **polish** and the §10 checks.

**bolder** (a part reads flat). The section usually skips moves its neighbours already make. Raise it to the system's own strongest level (display type at full strength, the signature motif, a density shift so it reads as a peak), make one decisive move, and settle everything around it; when everything is turned up, nothing leads. Strip the words out: the structure alone should still say what matters. More effects is not bolder.

**quieter** (too loud). Lower saturation to roughly 70–85%, fewer colours, lighter weights (900 to 600, 700 to 500), smaller jumps in scale, more space, thinner or fewer borders, no glows or stacked shadows, motion travel of 10–20px. Keep a point of view and a few anchors; grey on white over identical cards is generic, not quiet. Secondary text on colour uses a darker shade of that colour.

**distill** (cluttered). Find the one goal. One primary action, one or two secondary, the rest tucked away; no repeated information. One or two brand colours plus neutrals and semantic colours, one family, three or four sizes, two or three weights. Spacing instead of cards, never a card in a card. Shorter copy in active voice. Record what moved where; keep what people need to decide and every accessible name.

**polish** (final pass). Sort each inconsistency: missing token, one-off that a shared component should replace, mismatch with similar areas, or local defect, and fix it at the narrowest correct level. Order: broken tasks and misleading state, missing states, flow and system drift, visual and motion detail, code cleanup. Cover the whole path; polish never hides a redesign.

**harden** (works only with ideal data). Try long and one-character text, emoji, accents, right-to-left and CJK scripts, huge numbers, a thousand rows and none; offline, slow and timed-out requests, 4xx and 5xx answers, permission errors, rate limits, double submits; translations a third longer, local dates, numbers, currencies and plurals. Clamp on purpose, give flex and grid children `min-width: 0`, use logical properties, whole translatable strings, server-side validation, phone inputs at 16px (iOS zooms smaller ones).

**clarify** (confusing words). Per state: the one fact needed now, the next action, context that changes the decision, the tone. Labels name the outcome as verb plus object. Destructive actions name object and consequence, prefer undo over a confirm dialog, and the confirm button repeats the action ("Delete project"), never "OK". Placeholders are examples, not labels. Errors: what failed, why if known, the way out; no raw codes, no jokes about money, privacy or lost work. Empty states distinguish first use, no results, filtered out, no access and failure. One term per concept.

**adapt** (other screens and inputs). Restructure instead of shrinking. Phones: one column, key content first, drawer or bottom navigation, targets of 44px or more, nothing hover-only. Tablets: list plus detail. Desktop: use the width up to a max, add shortcuts and fuller tables. Breakpoints where the content breaks, container queries for reused components, `pointer` and `hover` media queries for input, safe-area insets, `srcset` with `sizes`. Never drop core functions on small screens.

**onboard** (first run, empty states). Get people to a first real success fast rather than touring every feature. Teach inside the real product, let experts skip, introduce features when first needed, ask the minimum at signup and say why. Tours: three to seven steps, skippable, replayable. Empty states say what will appear, why it helps, and offer the first action or a template.

**typeset** (type feels off). Map roles (heading, body, label, metadata, data) and separate them with size, weight, spacing and tone together. Body 16px or more, 45–75 characters per line, leading tuned to face and width. Light-on-dark text wants a bit more leading, tracking and weight. Tabular figures for aligned numbers; load only weights in use, with metric-matched fallbacks; hand breaks only between phrases.

**colorize** (flat or grey). Roles, not swatches: surfaces, text levels, action, focus and selection, borders, the four semantic states, data series. OKLCH for new palettes, chroma reduced near white and black. The strongest colour owns a region; the action colour stays off decoration. Never colour alone as a signal. Design dark mode, don't invert it.

**layout** (hierarchy or spacing wrong). Squint: blurred, the page should still show primary, secondary and groups in order. Proximity before boxes; tight against generous gaps on a 4-based scale; `gap` for siblings. Repeated cards or columns must be truly equal in kind. DOM and focus order follow the visual order.

**animate** (motion needed). Find the job: confirm an action, explain a change of state or place, keep continuity, point at what matters. Plan the focal moment, continuity, feedback and cost before code; a generic fade-and-rise is not a plan. Stagger only real lists, capped. CSS for simple states, Web Animations or the project's library for interruptible sequences, View Transitions for continuity. Timing: §6.7.

**delight** (character needed). One sentence: what should people feel, and why does it belong to this product? Spend it on effort worth acknowledging, an informative wait, a first use, a recovery, scaled to frequency and stakes. Never delay the task, fake progress, play unrequested sound or joke about a loss.

**overdrive** (push technical limits). Propose before building; this move misfires most. Marketing: sensory (shaders, scroll-linked scenes). Product UI: felt (a dialog growing from its button, huge tables scrolling smoothly). One per page, fine without it, 60fps on a mid-range phone, heavy work started near the viewport and paused offscreen. If removing it changes nothing, remove it.

**optimize** (slow). Measure, then fix the real bottleneck. Targets: LCP under 2.5s, INP under 200ms, CLS under 0.1. Usual fixes: right-sized images, lazy loading, split JavaScript, subset fonts, reserved media space, virtualised long lists.

## 8. Slop and quality rules

_(Phase 4; target 40–60 rules, section ≤ 10 KB. Sources: impeccable `craft-floor` Refuse list and detector rule names, ai-design-skills pitfalls.)_

Each rule is one row. **Method** is one of:
- `grep`: find it by searching code (class names, CSS properties, copy patterns).
- `measure`: compute a number and compare it with a threshold (contrast ratio, line length, tracking, tap-target size).
- `judge`: look at the rendered result and decide (identical card grids, template hero metrics).

**Severity:** `P0` blocks shipping · `P1` fix before done · `P2` fix if cheap · `P3` nice to have.

| ID | Rule | Look for | Check | Method | Severity | Fix |
|---|---|---|---|---|---|---|
| R-000 | _(example row: format only, not a rule)_ | | | | | |

## 9. Critique and audit protocol

A **critique** judges the design; an **audit** checks the implementation. Both report; neither fixes during the review.

**Critique runs as two separate passes.** Make the design judgment first and only then read mechanical evidence, so tool output cannot steer taste. Where possible, give each pass to its own agent with no view of the other, and state in the report whether that happened.

*Pass A: design judgment* (the rendered page as well as the source).
1. **Specificity verdict, first.** Could an unrelated product use this composition and visual language unchanged? Name the interchangeable choices.
2. **Heuristics.** Score Nielsen's ten usability heuristics 0 to 4 (0 absent, 2 partial with real gaps, 4 excellent throughout): status always visible; words and order from the user's world; easy exit, undo and cancel; consistency with itself and the platform; errors prevented up front; options shown rather than remembered; shortcuts for experts; focused, minimal design; error messages that diagnose and help recover; help where it is needed. A heuristic that does not apply (often shortcuts or help on Persuade and Experience pages) is `n/a` and the maximum drops by 4. Bands by share of the applicable maximum: 90% excellent, 70% good, 50% acceptable, 30% poor, below that critical.
3. **Cognitive load.** Check eight things: one focus for the main task; groups of at most four; related items grouped; clear hierarchy; one decision at a time; at most four visible options per decision; nothing to carry over from an earlier screen; complexity shown only when needed. Zero or one miss is fine, two or three need work, four or more is critical.
4. **Emotional path.** Is there reassurance where stress peaks (payment, deletion, errors), and does it end well?
5. **Personas.** Walk the main task as two or three of: a first-timer new to this kind of product; an expert in a hurry; a keyboard and screen-reader user; a one-handed phone user on a weak connection, often interrupted; a tester who tries odd inputs. Landing pages favour the first-timer, phone user and tester; dashboards the expert and screen-reader user. Add one or two from the brief and name the exact element that fails each.

*Pass B: evidence.* Run the §8 `grep` and `measure` rules, any detector available, and screenshots at the §10 widths. Say what was scanned; an empty scan of the wrong files is not a clean result.

**Critique report**, in order: method (two independent passes, or one context and why); specificity verdict; heuristic table with total and band; two or three real strengths; three to five priority issues with severity, what, why it matters and a concrete fix; persona red flags; minor notes; then every finding as a row (`F1`…, severity, §8 `R-nnn` or heuristic, where, what, fix), noting which fixes lift each heuristic under 4.

**Audit.** Score five dimensions 0 to 4, out of 20 (18 or more excellent, 14 good, 10 acceptable, 6 poor, lower critical):
- *Accessibility:* contrast; keyboard paths and focus; semantics, headings and landmarks; labels and alt text; form errors; a real reduced-motion alternative rather than a global switch that kills useful feedback.
- *Performance:* layout thrashing, unbounded paint effects, heavy assets and bundles, `will-change` left on.
- *Theming:* hard-coded colours, broken dark mode, tokens used inconsistently.
- *Responsive:* fixed widths; touch targets (44px recommended, 24px minimum under WCAG 2.2 unless spacing makes up for it); touch gestures that fail or steal page scroll; sideways scroll; text zoom; logical properties on right-to-left pages.
- *Integrity:* is this a coherent system made for this product, or shortcuts and drift that any product could ship?

Lead with pass or fail on integrity, then scores, then verified findings by severity (location, impact, standard broken, fix), with systemic patterns called out and few P3 items.

**Severity**, shared with §8: `P0` blocks the task; `P1` real difficulty or a WCAG AA failure, fix before release; `P2` annoying but has a workaround; `P3` polish. Anything people would contact support about is at least P1.

## 10. Verify before you call it done

Check the rendered result in batches. If the app cannot run, use committed screenshots that match the current code.

- [ ] **Widths.** Screenshots at 390px, about 768px and 1280px or wider, plus the person's own width if known. No sideways scroll or clipped text; the primary action shows on the first phone screen.
- [ ] **Contrast.** Body and placeholder text 4.5:1 or more; large text, controls, icons and focus rings 3:1 or more. Secondary text on a coloured surface is tinted from that colour, not grey.
- [ ] **Type.** Body lines 65 to 75 characters; display text at most 6rem; tracking no tighter than -0.04em, with about -0.02em to -0.03em the more comfortable range; headings balanced; clear steps in size and weight. Tried with real copy at every width.
- [ ] **Spacing and depth.** Tight inside groups, generous between them, more room above a heading than below. Shadows have an offset and soft blur (a coloured glow with no offset is decoration); elevation uses a border or a shadow, not both.
- [ ] **States.** Every §6.9 state plus success seen; long, missing and translated content tried; full keyboard path works.
- [ ] **Motion.** One authored moment instead of the same effect everywhere; checked once normally and once with reduced motion; content stays visible if scripts fail; loops stop offscreen.
- [ ] **Browser details.** Selection colour, caret, scrollbars, focus ring, underline offset and tabular figures come from the palette instead of browser defaults.
- [ ] **Copy and coverage.** Copy per §7 clarify, no invented claims; every brief requirement present and quick to find.
- [ ] **Speed.** When the project runs: LCP under 2.5s, INP under 200ms, CLS under 0.1 on a throttled mid-range profile.
- [ ] **Rules.** §8 table run; every P0 and P1 fixed or explicitly justified by the brief.

Say how each item was checked (screenshot, measurement, emulated or real device); anything unchecked is reported as unchecked.

Optional: if impeccable is installed, run `npx impeccable detect <path>` and treat its findings as authoritative for the mechanical checks.

## 11. Handoff log and changelog

| Date | Version | Change | Phase |
|---|---|---|---|
| 2026-12-10 | v0.0 | Skeleton: section outline, rules-table format, credits | 1 |
| 2026-12-10 | v0.1-draft | Phase 2: §3, §5, §6 distilled from ai-design-skills `landing-page-design` | 2 |
| 2026-12-10 | v0.2-draft | Phase 3: §1, §2, §4, §7, §9, §10 from impeccable; §6.1, §6.5, §6.7 reconciled | 3 |
| 2026-12-10 | v0.0 | Owner decisions recorded: brief decides, no Figma/iOS/Android appendices, MIT, rule IDs renamed `R-nnn` | 1 |

---

## Credits

taste.md is an original rewrite. It distills ideas, rules and thresholds from the projects below and does not reproduce their text. The full notices are in `CREDITS.md`.

- **Impeccable** by Paul Bakaus (Renaissance Geek, Inc.), https://github.com/pbakaus/impeccable, Apache-2.0, pinned at `bd7958fb`. Source for §1, §2, §4, §7, §9 and §10 (modes, precedence, direction-finding, craft floor, refine moves, critique and audit) and the §6 reconciliations; Phase 4 adds the §8 rules.
- **AI Design Skills** by Elaya, https://github.com/elayadesign/ai-design-skills, MIT, © 2026 Elaya, pinned at `456d9e0`. Source for the landing-page build playbook and the visual-system defaults (§3, §5 and §6 are distilled from its `landing-page-design` skill; its `figma-designer` skill is not used).
- **taste-skill** by Leon Lin (Leonxlnx), https://github.com/Leonxlnx/taste-skill, MIT. Indirect lineage only: ai-design-skills' `landing-page-design` says it adapts content-realism and motion ideas from it.
- **Format:** `smolboon/smort` `smort.md`, the single-file layout this file follows. Not a design source.

No AGPL, noncommercial or use-restricted material is used. Impeccable's browser-extension assets (MPL-2.0 consent rules, OFL-1.1 fonts) and its iOS/Android references are excluded.
