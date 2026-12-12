# taste.md

> **What this is.** One self-contained file of design rules for building and reviewing interfaces. Give it to any coding agent or LLM ("Follow taste.md for this UI.") and it works without installing anything else. Tags: `[ban]` is a prohibition, `[default]` is a fallback the brief may replace. Numbered rules use `R-nnn` (§8).

---

## 1. START HERE: how to use this file

Answer five questions in order. Each one points at the section that settles it.

| # | Question | Where | What the answer changes |
|---|---|---|---|
| 1 | What has the person already fixed (font, palette, era, material, layout, copy)? | §3 | Those choices are locked. This file fills only the gaps around them. |
| 2 | What kind of surface is it: a page that sells, a tool, a document, a showcase? | §4 | How far the look may go, and which conventions are an asset. |
| 3 | What is the job: extend, refine, redesign, or start from nothing? | table below | Which things you are allowed to touch. |
| 4 | What does the build need? | §4.2, §5, §6, §7 | Direction, structure, values, or one targeted fix. |
| 5 | How will you show it works? | §10, plus §9 for visible changes | The evidence you hand back, including what you could not check. |

**Four kinds of job.** Decide which one you have before editing anything; mixing them is the most common way a change goes wrong.

| Job | What may change | What must survive | Go to |
|---|---|---|---|
| Extend (new section, screen or state inside a working look) | The new part only | The existing system: tokens, components, voice | §4.2 (first table), then §6 |
| Refine (one named problem) | The named target | Look, behaviour and wording everywhere else | §7 |
| Redesign | The whole look | What the product is, what it does, its facts | §4.2, then build in full; never a half-polished old look |
| New (empty project) | Everything, chosen with the person | Nothing yet | §3, §4.2, §5, §6 |

**Rules by ID.** §8 numbers every check as `R-nnn` with a method (`grep-finding`, `grep-candidate`, `measure`, `judge`) and a severity. Wherever this file says "run §8", sweep those rules in that order; §2.3 is their one-screen index.

## 2. Always-on rules and precedence

### 2.1 Who wins

1. **The brief.** Anything the person or the brief states explicitly beats every `[default]` and every ordinary `[ban]` in this file. If you think a pinned choice is a mistake, say so once, then build it anyway; quietly nudging a clear brief toward your own preferences is a failure.
2. **Two bans that nothing lifts.** The eyebrow label (R-031) and hate or militarist emblems used as ornament (R-045). The brief cannot unlock these two.
3. **Ordinary bans** (`[ban]`). Hold unless the brief explicitly asks for the banned thing by name.
4. **Defaults** (`[default]`). Used for whatever the brief leaves open.

> **Owner decision (2026-12-10): the brief decides.** The two source projects disagree on how much to fix in advance (one leaves faces and motion to each project, the other pins exact values). taste.md keeps the exact values as `[default]` fallbacks and keeps the set of hard bans small.

### 2.2 Habits for every task, one-line fixes included

*Before you touch code*
- Know the job (§1 table) and the mode (§4). A refinement that grows into a redesign must be called out and agreed, not slipped in.
- Copy that states facts (prices, numbers, claims, names) is changed only with the person's approval. Layout and styling are yours; facts are theirs.

*While building*
- Deliver something that works end to end. The only gaps left open are inputs the person has to supply, and those are listed.
- How bold to be follows the mode. On selling and showcase surfaces, pick a clear point of view and carry it through. On tools and documents, ambition shows up as precision and calm, and familiar patterns are a feature.
- Between a polished but timid version and one with a clear stance, ship the stance. The floor below is about mechanics; it never argues for blandness.

*Before you say done*
- Look at the rendered result at the widths people will use, not at the source. Each look should produce a list; fix the whole list, and only then look again.
- Report what you checked, how, and what you could not check.

### 2.3 The craft floor

The floor is the short list of habits that make output look machine-made or broken. Each one is written out once, as a numbered rule in §8 with what to look for, how to check it and the fix; this table only says where to find it. Every rule is a `[default]` the brief can overrule by naming that exact thing, except the ones marked `[ban]`. Anything on the list that nobody chose on purpose gets reworked.

| Area | What the floor rules out | Rules |
|---|---|---|
| Truth and copy | Claims nobody supplied (`[ban]`), leftover filler (`[ban]`), unfilled slots, believable samples, hype and in-jokes, vague button text, shouting messages | R-003, R-008, R-009, R-010, R-020, R-042, R-048 |
| Page structure | Interchangeable pages, template skeletons (first screens and rows of identical tiles), nested cards, eyebrow labels (`[ban]`, no exceptions), ornamental numbering, competing or broken primary actions, dialogs by reflex | R-030, R-031, R-036, R-039, R-050, R-051, R-052, R-057 |
| Surfaces and shapes | Decoration in place of a real asset, hate or militarist emblems (`[ban]`, no exceptions), gradient text and fills, glass everywhere, one-edge stripes, decorative or doubled shadows, radii off the system, a theme picked by category habit | R-019, R-026, R-027, R-028, R-029, R-038, R-045, R-055, R-056 |
| Type | Off-scale sizes, extra-heavy weights, italics and hyphenation, oversize display, tracking past -0.04em, bad measure, reflex or system display faces, mono as costume | R-013, R-014, R-015, R-016, R-023, R-024, R-037, R-054 |
| Colour and icons | Contrast under AA, colour as the only signal, symbols or Material sets as icons | R-017, R-033, R-044 |
| Motion | Ignoring reduced motion (`[ban]`), per-scroll work (`[ban]`), stock easings and bounce, animated layout, one reveal everywhere, hover that moves the box, content hidden until a script runs, unrequested sound or motion | R-004, R-005, R-011, R-012, R-021, R-022, R-043, R-053 |
| States and access | Removed focus rings, `window.alert()` errors and dead links (all `[ban]`), missing states, blank empty states, OK buttons, placeholder labels, small targets, mouse-only use | R-001, R-002, R-006, R-007, R-032, R-040, R-041, R-046, R-047 |
| Layout and delivery | The phone check, spacing off the scale, physical directions on right-to-left pages, slow pages, an incomplete ship list | R-018, R-025, R-034, R-035, R-049 |

### 2.4 Where the sources disagree, and what taste.md does

| Topic | One source says | The other says | taste.md |
|---|---|---|---|
| Gradient text | Never | One soft fade on the hero headline | `[default]` none; only an explicit brief unlocks the §6.5 hero fade |
| Typefaces | Choose per subject; avoid the usual generated picks | Fixed fallback list | By mode (§6.1): workhorse faces for tools and documents, a subject-specific face for selling and showcase pages |
| Motion | One authored moment | Fixed recipes for every section | One authored moment per page; §6.7 recipes are optional |
| Tagline reveal | (not covered) | A mandatory word-by-word reveal section | Optional `[default]` recipe (§6.7), not required |
| Page structure | Compose from the chosen world | A fixed list of sections | §5.1 lists what the page must contain, not the order or layout |
| Blur and glass | Only as a specific effect | Translucent blurred navigation bar | Allowed for the floating navigation; nowhere as a general style |
| Light or dark | From the physical setting | Fixed dark surface set | Setting decides; when dark, use the §6.4 surface set |
| Elevation and radius | One source pins card radius and border-or-shadow for one agent family only | (not covered) | Kept, but as `[default]`, not as a universal rule |

## 3. Brief and project context

Good design work starts from written answers, not from fonts. Collect what is missing in one round of questions. Unanswered questions block nothing: take the likeliest answer, note it as an assumption in one line, and keep building.

### 3.1 Three records, kept apart

| Record | Holds | Lifespan | Rule |
|---|---|---|---|
| Product truth (`PRODUCT.md` or a README section) | Who uses it and for what, what sets it apart, hard limits, available evidence, voice, standing commitments | As long as the product | Nothing here is invented: no testimonials, prices or benchmarks that were not supplied |
| Design system (`DESIGN.md`) | Palette with named jobs for each colour, type hierarchy, layout and spacing, elevation, shapes, components, do and don't | As long as the look | Write it from what was actually built, not from intentions |
| Surface brief (one per page or flow) | Which mode; who it serves and the job they bring; the evidence to show; the edges of the work, including parts nobody may touch; the direction picked; what is still undecided | Until the surface ships | Short: three to five bullets once settled; never repeats the other two records |

A useful `DESIGN.md` has, in order: an overview with the one-sentence north star; colours with the rule each follows; the type hierarchy; layout and spacing; elevation; shapes and radii; components; a short do and don't list.

### 3.2 What to find out

For a page that sells (Persuade), these answers decide the structure and the copy:

| Topic | Ask | It decides |
|---|---|---|
| The action | What is the one thing a visitor should do (sign up, book a call, pay, get on a list, download), and which event proves it happened? | The one primary button and what success is measured by |
| The offer | What exactly does the visitor get? | The headline and the button wording |
| The visitor | Who is it for, what problem brought them, and what are the three objections that stop them today? | The order of the argument and the FAQ |
| Arrival | Where do they come from (ad, search, social, email) and how much do they know already? | How much the page must explain, and whether to index it (§5.6) |
| Evidence | Logos, quotes, figures, case studies, screenshots, video, demos | Which proof sits beside which claim |
| Terms | Guarantee, refund, cancellation, trial | The risk-reducing line near the button |
| Voice and look | Casual or formal; any visual direction already in mind; phone first or not | The `[default]` values the brief overrides |

For the other modes, ask two or three of these instead, and never ask for CSS values or a named style:
- **Operate:** the work itself. What do people do here and how often, with which data, and which situations hurt most when handled badly (nothing yet, waiting, failed, two people editing at once)?
- **Read:** what question brings the reader, what sources exist, how they find their way back.
- **Experience:** the opening image, the path a visitor takes through it, and the single moment of interaction everything builds toward.
- **Any mode:** how success will be judged; what is off limits; what would disappoint them even if everything looked right.

### 3.3 How to run the questions

- Ask in rounds of two or three questions, not a long form. A one-line request gets at least one round.
- Lead with your best reading of the request ("I take this as a pricing page for teams; correct?") so the person can confirm instead of compose.
- Round one: what is uniquely true about this product; the smallest, typical and largest amount of content each part must hold; how finished the result should be (sketch, working prototype, production).
- Round two: only what round one left open.
- Write the result into the surface brief so the next session does not ask again. Explicit answers there outrank every `[default]` (§2.1).

## 4. Modes: Persuade, Operate, Read, Experience

Mode belongs to a surface, not to a whole product. One developer tool can have a Persuade pricing page, Operate settings and Read docs. Write the mode into the surface brief.

### 4.1 The four modes side by side

| | Persuade | Operate | Read | Experience |
|---|---|---|---|---|
| Visitor wants to | decide and act | finish a task | understand | explore the work |
| Typical surfaces | landing, pricing, campaign | apps, dashboards, admin, settings | docs, guides, articles, changelogs | portfolios, galleries, showcases |
| Leads the first screen | the offer, the proof and a working action | the task, its data and its states | the reader's question and the way through | the work itself; chrome recedes |
| The chosen look may own | the whole page | type, palette, density and one signature detail | everything around the text: page header, side navigation, background, chapter openings, the styling of code blocks and tables | the whole page, as long as the work stays central |
| Stays standard | that parts still work as page parts (§4.3) | layout, navigation model, every control | reading order, navigation, the text column | keyboard and touch access to everything |
| Type `[default]` | a face with a point of view from the subject's world | one workhorse family; fixed rem sizes; small steps (ratio 1.125 to 1.2) | a reading face, 65 to 75 characters per line near 16px; mono only for code and small labels | as Persuade |
| Colour `[default]` | bold strategies allowed (§4.2) | restrained; colour is kept for the main action, the current selection and status | restrained in the column, free in the frame | as Persuade |
| Motion `[default]` | one authored moment | 150 to 250ms, only for state, feedback and continuity; no entrance choreography | quiet; navigation feedback only | one authored moment |
| A sample screen shows | the hero with its working action | realistic data, one state worth seeing, a headline number with its recent history and the moment it changed | the page's true opening lines and its most demanding block, for instance an API example or a dense parameter table | the strongest piece of work at full size |
| The failure to fear | a mood with no offer | unexplained novelty | a document that looks like a poster | chrome louder than the work |
| Self-check | Could a visitor say what is offered and do it from the first screen? | Cover the product name. Would a regular user of this kind of tool recognise it and get the task done at once? Is it as tidy as the best competitor, with more character? | Hide the logo: could this be anyone's docs? If yes, push the frame further. At first glance, is it an object from the world, and only second a page of text? Then pull back. | Does the work lead, and is everything reachable? |

**Notes on Operate.** Plainness is not the risk here; surprise is. People who know the category should find everything before they notice the styling. A good signature detail is specific enough to point at: build status laid out like a departure board, storage use drawn as a filling shelf. A direction you can see only in the palette is not a direction yet. Borrowing the costume of an instrument the audience uses (terminal, oscilloscope, cockpit) is not a direction. Also:
- Sidebars and toolbars sit on a second neutral, slightly warmer or cooler than the work area.
- Name the states once and reuse them: interaction (hover, focus, pressed, disabled), selection, progress, and outcome (info, success, warning, error). Restraint is chosen; grey everything with a single coloured button is just the unfinished starting point.
- One button shape, one set of form controls, one icon style across screens. Menus and popovers must escape clipping containers (`<dialog>`, the popover API, fixed positioning or a portal).
- Out of place: display faces in labels, buttons or data; home-made versions of standard controls; saturated colour on inactive items; a modal where an inline or stepwise flow would do.
- No need to avoid: the operating system's fonts, the usual app shells (header plus sidebar, tabs, breadcrumbs, a keyboard command menu), dense screens, and every screen resembling its neighbours.
- Alternatives change how the product is organised: where navigation lives, how the screen splits, which data comes first, how dense it is. Adding ornament is not an alternative.

**Notes on Read.** A doc page stays recognisably a doc page, a changelog a changelog. Options for a docs surface explore how readers move around (a tree at the side, tabs on top, a contents list within the page), the margins, and how tightly reference material is packed. None of them decorates the text column.

### 4.2 New work: choose a direction

How much to invent depends on what already exists.

| Situation | What to do |
|---|---|
| Existing code or design files with a coherent look | That look is the authority. New sections, components and states join it; nothing restarts the identity. |
| A new page inside an established look | Keep the system, but still sketch five to seven layouts that differ in structure, derived from the content and the task, before picking one. "It is a pricing table" does not settle the layout. |
| A partial brand (a logo, a colour, nothing more) | Keep what is confirmed; invent only the rest, and say which is which. |
| A redesign | Keep the facts and what the product does; replace the look completely. |
| An empty project | Find a new direction together with the person, as below. |

**Finding a direction (empty project or redesign)**

- *Start from the product, not the category.* Write down three things: how the product actually works (its mechanism), the everyday setting of the people it is for, and what this first surface has to prove to them.
- *Name the rut, then step out of it.* The rut is the page every competitor ships plus its predictable opposite. A literal reading of the product's name or metaphor may fill one candidate slot at most.
- *Look where the audience lives.* Collect about seven candidate worlds from the audience's own culture: objects, places, rituals, printed matter, notation, signage, the charts and screens they already read. Two quick lenses: the product as an object in the hand, and its world in the years before the web. Draw from at least three kinds of material, and order the list by how strongly each one resonates. For Operate and Read surfaces, never take a candidate from a tool the audience operates; for Persuade and Experience, at most one.
- *Describe each candidate concretely:* why it fits in one line, and how it looks in another (ground, key colours, letterforms, the one detail that makes it recognisable).
- *Develop the best ones into full directions*, each a reusable world plus a concrete first screen. Show the person three: your strongest, one genuine alternative, and the category's conventional look done well. The conventional option stays available as their choice; you never steer toward it.

**Colour strategy comes before colours.**

| Strategy | Means | Suits |
|---|---|---|
| Restrained | Neutrals tinted toward the world, one accent | Operate and Read; colour still has jobs to do |
| Committed | One saturated hue across roughly 30 to 60% of the surface | Persuade, Experience |
| Full palette | Three or four colours, each with a named role | Persuade, Experience, data-rich pages |
| Drenched | The colour is the surface | Persuade, Experience, when the brief allows |

Colour works at the scale of whole regions; accents sprinkled on grey do not count as a strategy. Choose light or dark from where the product is used, never by habit: a night-shift dispatcher and a gardener in full sun need different answers. Write that one sentence about the setting first.

**Write the direction down before any code.** Put a short direction contract in the surface brief, about 150 words in six blocks:

| Block | Answers |
|---|---|
| Thesis | The single idea that belongs to this page alone, and which category habit it turns down |
| World | The palette and component language; recognisable with the content removed |
| Story | What the visitor understands, then believes, then does |
| First screen | What is on it, how large each part is, and the spot the main button occupies |
| Form | Which candidate world was chosen and why, or the brief's words that pinned it |
| Finish | What "done" means: reviewed against §9 and §10, `DESIGN.md` written from the build, every image's source recorded |

A block that would fit a candle shop and a bank equally ("warm, modern, trustworthy") is not a decision yet; rewrite it until it could only be this product. The contract is a working document: it never appears in shipped code, comments, hidden markup, data attributes, bundles, metadata or any file a browser receives.

**Build what was decided, at full strength.**
- *No stock parts.* Menus, buttons, fields and links are all restyled into the chosen world; one default library component left inside it breaks the spell. The first build lands fully committed. Later passes make it clearer and work better; they never water it down. When nobody is reviewing as you go, timidity is the failure to watch for, not excess.
- *The first screen is an argument.* Show the product's mechanism working, at the size it has in real life, not trapped in a standard hero box. Test it with a retelling: what would a visitor tell a friend the next day? "It felt premium" means nothing was decided.
- *Author the material.* Pages that impress are made of well-made things: plausible entries and product names, cover art, thumbnails, surfaces with texture, sharp copy. Reaching for decoration (a gradient wash, frosted glass, an icon in a rounded square) usually means an asset is missing; make the asset.
- *Illustrate in the world's own technique.* If the world is etched or inked, build pictures out of strokes, shade with cross-hatching and lay colour in as a see-through wash. Flat colour shapes with a hairline outline look like clip-art. One drawn subject per panel, and no home-made drawing engine.
- *Use the medium.* When the idea is made of something browsers can really do (a live canvas, 3D, page transitions, generated motion), implement it; a still picture of the effect is a placeholder.
- *Rhythm down the page.* Alternate busy and calm stretches, large and small, picture and text, all in one visual language, and finish with a closing section that resolves the page instead of just stopping.
- *One lead move.* Everything else carries the material calmly. A second element shouting at the same volume makes the page noisy, not bold.
- *Real photographs when the brief implies them.* Search for the subject's actual object, not the category. Spend the space on the strongest single image rather than a gallery of passable ones. Check every URL loads.

**Truth versus demonstration.** Honesty limits what you claim, not what you may illustrate. On a fresh project, build the sample entries, names and charts the idea needs and make them good; mark them as samples wherever someone could believe them; give the person a replace-before-launch list. Never invented: what the product costs, who uses it, how fast it is, what it connects to, features it does not have. Missing demo data is a to-do item. Using "we have no real data" as the reason to fall back on a timid design is the timid reflex in disguise.

**Calibration: the looks machines fall into.** Generated interfaces drift toward a handful of looks whatever the subject:
- the off-white "paper" page with a sharp, contrasty serif and a brick or orange-red highlight;
- the black page lit by a single electric colour with glowing borders;
- the fake front page: hairlines everywhere, italic serif titles, wee mono tags with airy spacing;
- poster pop: flat bright fills boxed in thick black lines, solid shadows, squeezed bold lettering.

Each is fine when the brief asks for it. When the look was left open and you arrive at one anyway, or someone could predict your look from the category alone (or from the category and what it avoids), rework it. Related traps:
- Warm, literary or children's subjects are no excuse for the cream-and-serif look; the bindings, threads, dust jackets and marbled papers of real books run through every strong colour.
- "No gamification" or "no hype" in a brief removes those specific devices; it does not ask for a sleepy page. Words that describe the product's behaviour ("calm coaching") do not set the page's volume.
- A world the brief pins is pinned in full; its gentlest, most predictable rendition is not the default.
- Typeface reflexes for Persuade and Experience, alphabetically: Cormorant, Crimson, DM Sans, DM Serif, Fraunces, IBM Plex, Instrument Sans, Inter (as a display face), Lora, Newsreader, Outfit, Playfair Display, Plus Jakarta Sans, Space Grotesk, Space Mono, Syne. Picking one needs a reason only that face satisfies. Subject clichés (serif because it is about books, lettering because it is a shop, mono because it is technical) are exactly what the list is meant to break.

### 4.3 Persuade and Experience: composing with a world

When a selling or showcase page commits to a visual world (a shopfront, a ledger, a stage, a field notebook), run these tests at the moment each one can still change the outcome:

| When | Test | It fails when | Repair |
|---|---|---|---|
| Before drawing | The world is the structure, not a picture of it | the first screen is one poster with nothing to click; the idea is illustrated, not built | make the world's parts do page work: a shopfront's windows hold the sections, a ledger's rows are the price list |
| Before drawing | One object, one body | the central object is copied, resized or bent in ways the real thing never bends | show it once, at one size and angle (an open book is two facing pages and a spine); for more room, turn it over or move to the next spread lower down |
| First draft | Enough of the page is made of the world | a neutral template carries one themed accent, like a badge on a uniform | set headlines in the world's lettering and build the big areas from its material; small regions may simply sit in that material without acting it out |
| First draft | The skeleton survives colour-off | in greyscale it is text left with product right and logos below, or a centred headline over three cards | rebuild the layout from the world's own arrangement (§4.2) |
| First draft | Everything still works as a page | a link stops looking clickable, copy sinks into the background, section spacing drifts, the main button hides | fix each part where it stands: a ledger's column heads that navigate still read as links, a price written into a row is still selectable text, a stamped "Order" mark is plainly a button. Do not retreat to a stock layout tinted in the world's colours |
| Offering alternatives | Each option pushes harder | the second option is the first one with the theme turned down | lean further into the same world: more of the page built from it, a bolder centrepiece, a layout this category would not attempt |

On a selling page the first screen has three jobs: make clear what is on offer and why it is worth having, put the main action within reach, and prove one thing competitors could not. "In reach" means the working thing itself (a route-and-date search for a rail company, a grid of open slots for a dentist, an add-to-basket control for a shop), not a link that leads to it.

## 5. Build playbook: structure, layout, conversion copy, build order

This section serves **Persuade** surfaces (§4). Landing pages and homepages do different jobs. The homepage sends many kinds of visitor in many directions; the landing page is built around one offer, one audience and one action, and everything on it either moves that visitor toward the action or comes out. Settle the brief (§3) first, then the content below, then the look (§4.2, §6).

### 5.1 What the page must contain

The list is about content, not layout. The order below is the usual reading order of the argument; the chosen direction decides how each part looks and where it sits.

| Stage of the argument | Content | Notes |
|---|---|---|
| The promise (first screen) | Headline stating the outcome for this audience | Outcome, not category: "Close the books in two days", not "Accounting software" |
| | Subheadline: how it works, with one concrete detail | One or two sentences |
| | Primary button: verb plus what the visitor gets | See §5.4 |
| | One piece of proof: a logo row, a figure or a short quote | Right next to the claim it supports |
| | A look at the actual product: a capture, a clip, or one drawing good enough to carry the page | Working demo where possible (§4.3) |
| The case (middle) | Problem and solution, together in one section | |
| | Three to five benefits, each phrased as a result | |
| | How it works, in three steps | |
| | Testimonials or one case study | Real ones only (§6.8) |
| The reassurance (end) | FAQ with the 6 to 12 questions people actually ask | Move it higher for expensive or unusual offers |
| | Risk reducer: trial, easy cancellation, guarantee | |
| | A closing button that repeats the first one exactly | |

Optional: a **statement band**, one large-type section of two lines or more saying the core promise in the product's own voice (an animated version is in §6.7). Worth it on long pages; skip it on short ones.

### 5.2 Pick a layout and give the reason

| Layout | Choose it when | Watch out for |
|---|---|---|
| Classic: hero then sections | One screenshot makes the product clear; most pages | Sliding into the stock skeleton (§4.3 test 4) |
| Long-form story | The visitor has to be taught something or argued out of doubt | Losing the button; repeat it after each major section |
| Minimal conversion page | The visitor already knows you (existing contacts) or the offer is tiny (a download, a waitlist) | Padding it with sections nobody needs |
| Comparison page | People search for alternatives ("X vs Y", "best tool for ...") | Claims about competitors you cannot source |

### 5.3 Conversion: principle, the symptom when it is broken, the fix

| Principle | Broken when | Fix |
|---|---|---|
| The page continues the ad | A visitor from a paid ad lands somewhere that does not echo the ad's words, offer or look | Mirror the ad's headline and visual cue in the first screen |
| One next step | Two or more buttons compete in the first screen, or a visitor finishes reading and is unsure what to do | One primary button; everything else is visibly secondary |
| Results before features | Benefits read as a feature list ("real-time sync, SSO, API") | Say what changes for the visitor, then name the feature that does it |
| Numbers over adjectives | Vague verbs: "streamline", "optimise", "save time" | A figure with a unit: "Weekly reporting drops from four hours to fifteen minutes" |
| Lower the risk of trying | Nothing near the button says what happens if it does not work out | Put a safety net beside the button: a trial period, a free plan, no card at signup, leave any time, or a refund |
| Proof beside the claim | Testimonials and logos collected far below the promises they support | Put each piece of evidence next to its claim |
| Objections answered | Hesitations are left for the visitor to resolve | An FAQ section; for expensive or unusual offers, move it up |
| Reading works on phones | Long lines, tiny type or side-by-side blocks crushed on small screens | Design the phone layout as its own composition (§7 adapt) |

### 5.4 Copy patterns

- Headline shapes that tend to work: an outcome without the usual pain ("{Outcome} without {pain}"), the category for a named audience ("The {category} for {audience}"), a result within a time ("{Result} in {time}"). They are starting shapes; rewrite until the line could only belong to this product.
- Subheadline: one or two sentences saying what the product is and who it is for.
- Button text names the action and what it gets you ("Try it for 14 days", "See a live demo", "Download the template"). "Learn more" and "Submit" say neither.
- Benefit bullet: the benefit in bold, a dash, then the detail that proves it.
- §6.8 (content realism) applies to every line.

### 5.5 Build order

Build and show one section at a time: hero, benefits, how it works, proof, FAQ, closing button. Regenerating the whole page on every pass hides what changed and takes steering away from the person.

### 5.6 Search and answer engines

| Page type | Index it? | What to do |
|---|---|---|
| Made for one ad campaign or a short-lived offer | No | `noindex`, or a path crawlers skip |
| Lasting page that answers something people search for | Yes | A precise title and description; links from the main navigation pages; FAQ written as real questions with short, direct answers, plus FAQ structured data where it fits |

### 5.7 What to hand back before writing code

When asked for a page from scratch, first return seven things: the section outline; hero copy (headline, subheadline, button, proof line); the benefit list; the three steps; the FAQ; the index decision (with title and description if indexed); the chosen layout and why. Then build in the §5.5 order.

### 5.8 Quick checklist

- [ ] One offer, one audience, one primary action; nothing competing with it in the first screen.
- [ ] Claims carry numbers; a safety net sits near the button; every piece of proof is next to what it proves.
- [ ] Layout chosen deliberately, with the reason written down.
- [ ] Every §6.10 ship-list item covered.

## 6. Visual system defaults: type, spacing, radius, color, surfaces, icons, motion, states

Every visual value should trace back to a rule here or to the brief, never be made up on the spot. Values are written as Tailwind-style utilities because that is the common case; map them onto the project's own tokens when it has some. Unless marked `[ban]`, everything in this section is a `[default]` that the brief may replace (§2.1).

### 6.1 Type

**Choosing faces, by mode**

| Mode | Default choice | Needs a reason |
|---|---|---|
| Operate, Read | The system stack or a sturdy workhorse sans. With nothing else specified: Geist, Manrope or Poppins for text, Geist Mono for code and figures | Any display face in labels, buttons or data |
| Persuade, Experience | A face with a point of view, chosen from the subject's world and self-hosted | Inter, Roboto, Arial, Open Sans, Helvetica, and the reflex list in §4.2 |

- One family usually covers everything. A second face must do a job the first cannot; monospace is for code, data and measurements.
- `[default]` No italics in interface text.
- `[default]` Weights stop at bold (700). No 800 or 900.
- `[default]` No hyphenation in running text, headings or labels; rewrite the line instead.
- `[default]` Headings: `text-wrap: balance`. Paragraphs: `text-wrap: pretty`. Both keep a final line from holding a lone word; `pretty` does that without evening out the other lines. Manual breaks go between phrases, never inside one, and a ragged edge is fine if each line is a complete thought.
- `[default]` Running text: 65 to 75 characters per line is the target; 45 to 75 is the acceptable range for narrow columns and cards. Body text 16px or more.
- `[default]` Tracking: never tighter than -0.04em; -0.02em to -0.03em is the comfortable range for large type. Pale type on a dark ground looks thinner and tighter than it is, so give it a touch more weight, letter-spacing and line height.
- `[default]` Numbers that line up in columns use tabular figures. Load only the weights you use, and give the fallback font matched metrics (`size-adjust`) so the page does not jump when the web font arrives.
- `[default]` Mark a new paragraph one way only: a gap or an indent.
- `[default]` To centre a button label or icon caption by eye rather than by box, trim its text box to cap height and baseline (CSS `text-box`).

**Scale and named styles.** `[default]` Text never gets an ad-hoc size and weight pair. It gets a named style, declared once as a kebab-case token or class such as `heading-2` or `caption-3`. Each style sits on one step of the utility scale and takes that step's line height. Off-scale sizes round down: 19px becomes 18px (lg) and 1.4rem (22.4px) becomes 20px (xl), each with its step's line height. Fine-tune tracking and leading only inside that step.

| Step | Size / line height (px) | Named styles on this step |
|---|---|---|
| xs | 12 / 16 | Title 5, Button xsm, Caption 3 to 5 |
| sm | 14 / 20 | Title 4, Body 4 to 6, Button sm, Caption 1 and 2 |
| base | 16 / 24 | Title 3, Body 1 to 3, Button md |
| lg | 18 / 28 | Title 2, Button lg |
| xl | 20 / 28 | Heading 6, Title 1 |
| 2xl | 24 / 32 | Heading 5 |
| 3xl | 30 / 36 | Heading 4 |
| 4xl | 36 / 40 | Heading 3 |
| 5xl | 48 / 48 | Heading 2 |
| 6xl | 60 / 60 | Heading 1 (the hero headline) |
| 7xl | 72 / 72 | Display only |
| 8xl | 96 / 96 | Display only. **The ceiling for display text (96px = 6rem).** |
| 9xl | 128 / 128 | Outside the default range; only when the brief asks for one oversized word or mark |

| Group | Used for | Weight |
|---|---|---|
| Heading 1 to 6 | page and section headings | semibold |
| Title 1 to 5 | names of cards and lists, lead-ins, navigation | medium |
| Body 1 to 6 | running text | 1 and 4 semibold, 2 and 5 medium, 3 and 6 regular |
| Button xsm to lg | text inside buttons, nowhere else (standard: md; compact header: sm) | semibold |
| Caption 1 to 5 | small supporting text: dates, hints, badges, legal lines | heaviest first within each size, down to regular |

Need another style? Give it the next free number in the group it belongs to and build it on a size the scale already has; new groups are not allowed. Name type tokens by role (`heading-2`), not by look (`big-bold`).

**Contrast** (WCAG AA): body text and placeholders 4.5:1 or more. Text counts as large from 24px, or from roughly 18.7px when bold; large text, controls, icons and focus rings need 3:1. On a coloured panel, quieter text is a deeper or paler version of the panel's own hue; grey looks dirty there.

### 6.2 Spacing

`[default]` The scale below is closed: every gap, padding and margin is one of these thirteen values, and 96 is the largest.

| Token | px | Token | px |
|---|---|---|---|
| spacing-0 | 0 | spacing-400 | 32 |
| spacing-25 | 2 | spacing-500 | 40 |
| spacing-50 | 4 | spacing-600 | 48 |
| spacing-75 | 8 | spacing-700 | 64 |
| spacing-100 | 12 | spacing-800 | 80 |
| spacing-200 | 16 | spacing-900 | 96 |
| spacing-300 | 24 | | |

- Main buttons: spacing-75 (8px) above and below the label, spacing-100 (12px) at each side.
- Rhythm: spacing tells people what belongs together. Keep related items close and put clear distance between groups; a heading sits nearer the content it introduces than the content above it. Use `gap` for siblings rather than margins on each child.

### 6.3 Corner radius

- `[default]` Only the framework's radius steps.
- `[default]` **Nested shapes.** `inner = outer − gap`, applied whenever the gap between the two edges is below 32px. A result of 2 or less means the inner shape stays square. Worked case: outer 16, gap 8, inner 8 (`rounded-2xl` around `rounded-lg`).
- `[default]` Cards around 12 to 16px; full pills only for small controls (R-038).

### 6.4 Surfaces, borders and colour roles

- `[default]` A card's border goes all the way round or not at all; never on one side only (R-026).
- `[default]` Background fills are flat colours; no gradient backgrounds.
- `[default]` Elevation is declared once per element: a border or a shadow, not both. Shadows have an offset and a soft blur.
- `[default]` Dark surfaces come from this set: `#000000`, `#181818`, `#1F1F1F`, `#272727`, `#313131`, `#131209`. Dark mode is designed, not computed by inverting the light theme.
- `[default]` Colours are defined by role (surfaces, text levels, action, focus and selection, borders, the four status colours, chart series), not by swatch. Build new palettes in OKLCH and lower the chroma as lightness approaches either end. The action colour is never used for decoration, and colour is never the only signal.
- `[default]` Nothing keeps the browser's stock styling by accident: selected text, the text cursor, scrollbars, focus outlines and link underlines are all coloured from the palette.

### 6.5 Hero

- `[default]` Headline and subheadline are each at most 680px wide.
- `[default]` Lines break where the thought breaks, never inside a phrase.
- `[default]` No gradient text (R-019). **Unlock:** only when the brief explicitly asks for it, the hero headline (and nothing else) may take a soft left-to-right fade: white to `#9B9B9B` on dark, black to `#666666` on light.

### 6.6 Icons

`[default]` Use Phosphor, Solar or Iconamoon, one family per project. Not Material Icons or Material Symbols. No emoji or Unicode symbols as icons (R-017).

### 6.7 Motion

**Timing grows with distance and consequence.**

| What moves | Duration | Notes |
|---|---|---|
| Acknowledging a press | 100 to 150ms | |
| Hover, colour and routine state changes | 200 to 300ms | Operate surfaces stay within 150 to 250ms overall |
| Layout, position, overlays | about 500ms | Tailwind: `duration-500` plus the base-curve class below |
| One authored entrance | 600 to 800ms | Once per page |
| Exits | shorter than the matching entrance | |

- `[default]` Base curve: a cubic Bézier through control points (0.22, 1) and (0.36, 1), written `cubic-bezier(.22, 1, .36, 1)` in CSS or `ease-[cubic-bezier(.22,1,.36,1)]` as a Tailwind class. It decelerates into place. Not the browser's `ease`, `linear` or `ease-in-out`, and no bounce or elastic by reflex.
- `[default]` Routine movement animates `transform` and `opacity`. The page's one focal moment may also use blur, `clip-path`, masks or shadow if it stays smooth on a mid-range phone. Do not tween properties that force layout (position offsets, sizes, margins); move things with transforms or FLIP.
- `[default]` One authored moment per page instead of the same rise-and-fade on every section. Where a section does reveal: about 32px of travel, 600 to 800ms, once.
- `[default]` **Hover and press.** On hover, change colour or background, or move a child element (an arrow, an icon); the hovered box itself stays put, so the pointer never loses its target at the edges. On press (active state), the pressed control itself may shrink slightly (`scale(0.98)`) or sink 1px, because the pointer is already inside it.
- `[default]` Content is visible without JavaScript; a failed script never leaves a section hidden. Loops pause offscreen. No sound unless the person turned it on.
- `[ban]` Ignoring `prefers-reduced-motion`. Under it, motion becomes fewer and gentler, not none: drop the travel, keep short fades and every colour or state change that carries meaning. A global rule that sets every duration to near zero also kills useful feedback; prefer targeted fallbacks.
- `[ban]` Doing work on every scroll event. Use `IntersectionObserver` (or `whileInView` in Framer Motion); a scroll handler that cannot be avoided is throttled with `requestAnimationFrame`.

**Recipe: statement band reveal** (optional `[default]`; use only when §5.1's statement band is on the page)
- Copy: the core promise in the product's voice, at least two lines. Type: Heading 1, 2 or 3 depending on length, capped at the hero width (§6.5) with meaningful breaks.
- Each word begins dimmed to roughly a quarter to a third of full text strength.
- As the band scrolls through a trigger line, words switch to full colour one by one in reading order, each on the base curve, never as one block and never on a linear fade.
- Each word lights up as it crosses the reading line. Detect that with IntersectionObserver entries, or compute it in one scroll handler gated by `requestAnimationFrame`.
- With reduced motion on, skip the effect and render the band fully coloured.

**Navigation**
- `[default]` The bar is a small floating pill: centred, hugging its links, a little below the top edge, with a translucent blurred backing that lets content show through faintly. Spacing per §6.2, radius per §6.3.
- `[default]` The menu icon morphs between its open and closed shapes on the base curve rather than swapping.
- `[default]` On phones the open menu fills the screen height on the base surface (mostly opaque, strongly blurred) instead of dropping a short list.
- `[default]` Menu links stagger in from top to bottom, 60ms apart, each fading in as it rises 24px; the last has landed by 400ms.

### 6.8 Content realism

| | Real product | Obviously fictional demo |
|---|---|---|
| Prices, guarantees, statistics, customer counts, quotes, logos | `[ban]` Only supplied or sourced facts. A gap becomes a visibly marked slot: `{{price}}`, `{{testimonial}}` | Invented, plausible, labelled as sample (§4.2) |
| People | Real, with permission | Believable full names from the right region, each with their own photo |
| Companies | Real customers only | Names that fit the industry, not a startup-name generator |
| Figures | Real | Make them look measured, not round: $49 and $129 rather than $50 and $100, 12.4% rather than 10%, dates that differ row to row |
| Copy | `[ban]` No lorem ipsum or "headline goes here" in shipped work; the product's own words | Written for the demo's subject, never filler |

Applies to both:
- `[default]` Drop filler language: "world class", "supercharge", "harness the power", "effortless", "revolutionize", "cutting edge", "next level", "transform your workflow". Say what the product does.
- `[default]` Sentence case for headings and buttons.
- `[default]` System messages are calm and exact, with no exclamation marks or cute interjections. A confirmation names what happened ("Invoice sent to Dana"); an error names what failed and what to do ("Upload failed. The file is over the 20 MB limit.").

### 6.9 States

| State | Requirement |
|---|---|
| Hover | Colour, background or child movement (§6.7); the box itself stays still |
| Active (pressed) | `scale(0.98)` or a 1px downward shift of the pressed control |
| Focus | `[ban]` Removing or hiding the visible focus indicator |
| Disabled | Visibly inactive, with the reason available where it is not obvious |
| Loading | `[default]` Grey placeholder blocks in the shape of the content that is coming; no spinning wheel |
| Empty | `[default]` A composed first-use view: what will appear here, why it helps, and the first action or a template. Never a blank panel |
| Error | `[default]` Inline and specific. `[ban]` `window.alert()` |
| Success | Confirmed in words, close to where the action happened |
| Links | `[ban]` Dead links. A control pointing at `#` is either wired up or visibly disabled. The current page is marked in navigation |

### 6.10 Ship list

A page missing these feels unfinished. Confirm each before calling it done.

| Area | Item |
|---|---|
| Legal | Every page reaches the privacy statement and the terms from its last row; a consent banner or cookie choice only where the law asks for one |
| Recovery | A 404 page in the brand's style; a way back from every page |
| Forms | Browser validation for required fields and email format |
| Sharing and search | Favicon; page title, meta description, `og:image` and the other share tags |
| Access | Skip link past the navigation; alt text on every image that carries meaning; landmarks (`nav`, `main`, `article`, `aside`, `section`) |
| Phone | Test at 390px: the page never scrolls horizontally, every label fits its button, and the main button is on screen at load |

### 6.11 Quick checklist

- [ ] Type: faces fit the mode; no gradient text unless the brief unlocked the hero fade (§6.5); no italics; nothing above bold; display text at most 8xl; no off-scale sizes and no unnamed text styles.
- [ ] Spacing only from §6.2; nested radii per §6.3; no one-sided borders, gradient backgrounds or doubled elevation.
- [ ] Hero text at most 680px with meaningful breaks; one approved icon family.
- [ ] Motion on the base curve; routine movement on transform and opacity; hover never moves the hovered box; reduced motion handled; no unthrottled scroll work.
- [ ] No invented facts, placeholder copy or filler words; all §6.9 states present; ship list done; 390px check done.

## 7. Refine moves

For improving something that already exists. Start from the symptom, pick one move, and stay inside it.

| Symptom | Move |
|---|---|
| A part reads flat or forgettable | bolder |
| Too loud, too busy with colour or effects | quieter |
| Too much on screen | distill |
| Finished, but small things are off | polish (always the last move) |
| Breaks with real-world data, slow networks or other languages | harden |
| Words confuse people | clarify |
| Wrong on phones, tablets, wide screens or touch | adapt |
| First run is empty or bewildering | onboard |
| The type feels off | typeset |
| Flat, grey, or colour without logic | colorize |
| Hierarchy or spacing is wrong | layout |
| Changes happen without explanation | animate |
| Correct but lifeless | delight |
| Wants one spectacular technical moment | overdrive |
| Slow | optimize |

**Rules shared by every move**
- *Scope is fixed.* Change the named target only. A new colour, face, radius or shadow that the system does not already have needs the person's agreement first.
- *Evidence before edits.* Name the problem with something checkable (file, selector, measured value, screenshot) before touching it.
- *Inside the current look.* If the real problem is the idea underneath, say so and recommend a redesign (§4.2) instead of polishing a look that should be replaced.
- *Facts stay.* Rewriting factual copy needs approval (§2.2).
- *Finish* with polish and the §10 checks.

### 7.1 Making it stronger or calmer

**bolder.** Usually the weak section is skipping the moves its neighbours make. Find the system's own loudest register (display type at full size, the signature motif, a change of density) and use it here once, decisively; then calm everything near it, because when everything is turned up, nothing leads. Check the result with the words removed: the shapes alone should still say what matters. More effects is not bolder.
- *Done when* the section reads as a peak of the page in a squint test, using only tokens the system already had.

**quieter.** Pull saturation down to roughly 70 to 85% of where it was, use fewer colours, step weights down (900 becomes 600, 700 becomes 500), shrink the jumps between sizes, add space, thin or remove borders, drop glows and stacked shadows, and shorten motion travel to 10 to 20px with a gentle ease-out. Keep the accent to roughly a tenth of the surface. Quiet is not grey: tint the neutrals, keep a few strong anchors and a point of view. A white page of grey type and matching tiles is not calm, just anonymous. On Persuade pages quieter means confident restraint; on Operate screens it means less visual noise per task.
- *Done when* the page has one clear lead and nothing competes with it, and it still could not belong to another product.

**distill.** Name the one goal of the screen. Keep one primary action and one or two secondary ones; move the rest behind a menu or a later step (progressive disclosure). Remove repeated information. Narrow the palette to one or two brand colours plus neutrals and status colours, one family, three or four sizes, two or three weights. Use spacing instead of boxes, and never nest a card in a card. Shorten copy and put it in the active voice. Keep everything people need to decide, and every accessible name.
- *Avoid:* hiding things people use daily; mystery passed off as minimalism; removing labels that only seemed redundant.
- *Done when* you can list what was removed or moved and where it went; good ideas that do not serve the goal were declined, not crammed in.

### 7.2 Finishing and resilience

**polish.** First make sure a system exists (tokens, shared components); polishing without one only moves the drift around. Then classify each inconsistency, because the class decides where the fix goes:

| Kind | Fix at |
|---|---|
| A value that should be a token but is hard-coded | the token |
| A one-off that a shared component should replace | the component |
| Similar areas that disagree with each other | whichever is wrong, after deciding which is right |
| A plain local mistake | the spot itself |

Work in this order: broken tasks and misleading states first; then missing states; then inconsistent flows and system drift; then visual and motion detail; code tidying last. Check the entire journey, not only the screen in the request, and do it three times: pointer, keyboard, finger. A detector's report is evidence, not proof. Polish never smuggles in a redesign.

**harden.** Assume the data is hostile and the network is bad. Try:

| Category | Inputs to try |
|---|---|
| Text | one character, very long strings, emoji, accented letters, right-to-left text (Hebrew; Arabic-script languages, see the table below), Chinese, Japanese and Korean |
| Numbers and lists | zero items, one item, thousands of rows, very large numbers |
| Network | offline, slow, timed out, 4xx and 5xx answers, permission errors, rate limits |
| People | double submits, two people editing at once, an interrupted swipe or drag, a refresh in the middle of a flow |
| Locale | translations about 30% longer than English, local formats for dates, numbers, currencies and plural forms |
| Display | Windows high-contrast mode, 200% zoom |

Flipping the layout is only the start for Arabic script. Four more traps, each with the people it hits:

| Trap | Hits | Symptom | Keep it working |
|---|---|---|---|
| A sanitiser strips invisible characters | Persian, Kurdish | U+200C (zero-width non-joiner) disappears, so two halves of a compound fuse into a different word | never remove or normalise U+200C |
| Search compares raw code points | Persian text, Arabic keyboards | ي U+064A and ك U+0643 typed on one keyboard never match ی U+06CC and ک U+06A9 stored by the other; real names fail validation | store input untouched; fold each pair together only while matching |
| Digits formatted by hand | `fa-IR` and Arabic locales | 1234 appears where ۱۲۳۴ or ١٢٣٤ belongs | `Intl.NumberFormat` with the person's locale |
| Dates assume Gregorian | Persian (Solar Hijri, also called Jalali); many Arabic locales (Hijri) | the date is right but the calendar is foreign | `Intl.DateTimeFormat` with the locale, plus its calendar option where needed |

Common fixes: clamp text on purpose (and show the full value somewhere); give flex and grid children `min-width: 0`; use logical properties (`margin-inline-start`) so right-to-left layouts flip; keep whole sentences as single translatable strings; validate on the server too; debounce rapid input; set `touch-action` on custom gestures; clean up listeners and timers so long sessions do not leak memory; give phone text inputs 16px type, because iOS zooms into anything smaller.

### 7.3 Words, screens and first use

**clarify.** For every state, a message answers four things in this order of importance: the one fact the person needs now, the action they can take next, any context that would change that decision, and a tone that fits the moment.
- Labels say what happens, as verb plus object ("Export invoices").
- Before anything is destroyed, say which thing goes and what is lost with it; offer undo where you can instead of a confirmation dialog; the confirming button repeats the action ("Delete project"), never "OK".
- Placeholders show an example value; they never replace the label.
- Errors say what went wrong, why if known, and the way out. No raw error codes. No jokes when money, privacy or work is at stake.
- "Nothing here" has several causes, and each needs its own message: the person is new, the search matched nothing, the filters hide everything, they lack access, or loading failed.
- One term per concept across the product; a short glossary helps when the domain has jargon.
- Help text goes next to the field it explains. Images get alt text that says what they show and why; icon-only buttons get accessible names. Never show progress that is not real.
- *Done when* the screen makes sense when read aloud, and still works at 200% zoom.

**adapt.** Recompose for each context instead of shrinking one layout.

| Context | Approach |
|---|---|
| Phone | one column; the key content first; drawer or bottom navigation; touch targets 44px or more; nothing that only works on hover; main actions within thumb reach |
| Tablet | list beside detail |
| Desktop | use the width up to a maximum; add shortcuts and fuller tables |
| Landscape phone, print, email | check them separately; each has its own constraints |

Breakpoints go where the content breaks, not at device widths. Reused components respond to their container (container queries). Input type is detected with the `pointer` and `hover` media queries; safe-area insets respect notches. Responsive images use `srcset` with `sizes`; remember that `display: none` still downloads what it hides. Emulators are a start; real devices settle it. Never remove a core function on small screens.

**onboard.** The goal is a first real success, quickly, not a tour of every feature. Show rather than tell; teach inside the real product; let experts skip; introduce a feature at the moment it is first useful; ask for the minimum at signup and say why each field is needed. Tours, when used, run three to seven steps, can be skipped and can be replayed. Tooltips point at one thing each; announcements of new features appear once, where the feature is. An empty state follows §6.9: what will appear, why it is useful, how to start, a visual, and where to get help.

### 7.4 Type, colour, space and motion

**typeset.** Most type problems are role problems: a label and a timestamp that look identical, a heading that differs from body text only by size. Give every role its own mix of size, weight, spacing and colour, so two of the four always differ. The mechanical values are in §6.1; leading is the last thing to tune, per face and per column.

**colorize.** Assign roles before picking hues (§6.4). The strongest colour owns a region rather than sprinkling across the page; the action colour stays off decoration; status colours always come with an icon or a word. Dark mode is designed separately.

**layout.** Blur a screenshot until the text is unreadable. The most important element should still jump out first, then the supporting ones, and the groups should be visible as groups. Use proximity before boxes, tight against generous gaps on the §6.2 scale, and `gap` for siblings. Cards or columns shown side by side must be genuinely equal in kind. A screen reader and the Tab key should meet things in the same sequence the eye does.

**animate.** First name the job: confirming an action, explaining a change of state or place, keeping continuity, or drawing the eye. Then choose the technique by that meaning:

| Job | Typical technique |
|---|---|
| Continuity (this became that) | shared-element or View Transitions, FLIP |
| Focus and depth | scale, blur, shadow on the focal element |
| Reveal and composition | `clip-path`, masks, staged entrances |
| Material and energy | springs or physics, only where the brand's character allows |

Sketch the plan in four lines before coding (the one focal moment, what stays continuous, what gives feedback, what it costs on a weak phone); "everything fades up" is not a plan. Do not stack several techniques on one element. Stagger only real lists, and cap the total. Simple state changes belong in CSS; sequences that may be interrupted belong in the Web Animations API or whatever animation library the project already uses. Motion never justifies a new dependency. Set `will-change` only while something animates. Measure on the target devices. Timing values: §6.7.

### 7.5 Character and performance

**delight.** Start by writing down the intended feeling and the reason it fits this product, in a single sentence; if you cannot, skip the move. Spend it where effort deserves recognition, where a wait can inform, on a first use, or on a recovery, scaled to how often it happens and what is at stake. Never slow down the task, fake progress, play sound nobody asked for, or joke about a loss.

**overdrive.** Propose it before building it; this is the move most likely to misfire. On marketing pages it is sensory (a shader, a scroll-linked scene); in product interfaces it is felt (a dialog that grows out of the button that opened it, a huge table that scrolls without a hitch). One per page; the page must work fully without it (progressive enhancement is not optional); 60 frames per second on a mid-range phone; heavy work starts only near the viewport and pauses offscreen. If removing it changes nothing, remove it.

**optimize.** Measure first, then fix the real bottleneck. Targets: Largest Contentful Paint under 2.5s, Interaction to Next Paint under 200ms, Cumulative Layout Shift under 0.1. Usual suspects, by area:

| Area | Typical fix |
|---|---|
| Images | right size and format, lazy loading below the fold, reserved dimensions |
| JavaScript | split bundles, defer what is not needed for the first view |
| CSS | remove unused rules, avoid huge selectors on hot paths |
| Fonts | subset, preload the critical face, matched fallbacks |
| Rendering | avoid reading and writing layout in the same frame; keep effects on the compositor |
| Lists | virtualise long ones |
| Network | cache headers, fewer round trips |
| Monitoring | keep measuring real users after the fix |

## 8. Slop and quality rules

Every rule below is one row: what it forbids or requires, what to look for, how to check, the method, the severity and the fix. Cite rules by ID in critiques, audits and hand-backs ("R-019, P2, hero headline"). The tags in §2.1 still decide who wins: a rule without `[ban]` is a `[default]` the brief can lift by naming the thing, and two of them (R-031, R-045) are never lifted.

**Method.**
- `grep-finding` and `grep-candidate`: a pattern you can search code for. The pattern is the first code span in the Check cell; inside the table `\|` stands for `|`. Run it case-insensitively, for example `rg -i -e '<pattern>' src/`. Patterns avoid lookaround and backreferences and are checked in both ripgrep and JavaScript; plain `grep -E` lacks `\d`, so prefer `rg` or `grep -P`. The suffix is the tier, and it changes what a hit means:
  - `grep-finding`: the pattern was tried on code it was never tuned against, and a reader who had not seen the author's labels rejected at most one sampled hit in five. That is a rate, not a guarantee. Before you report a hit, read the lines around it, not only the matched line: the whole element, the file's path (a test or a fixture?), and any script that handles the element. Apply any exemption the Check cell names. A hit that survives that reading is a finding.
  - `grep-candidate`: the pattern is a net, not a test. On unfamiliar stacks (plain CSS, Sass, Vue, Svelte, right-to-left sites) half or more of its hits can be innocent. A candidate hit is never a finding by itself: open the file, hold the line against the rule's Look-for, and report only the lines you confirm. Say how many candidates you read and how many you kept.
- `measure`: compute a number on the rendered page or the styles and compare it with the stated threshold.
- `judge`: look at the rendered result and decide, writing down what you compared against.

**Severity and ban status are separate.** Severity (§9.6) says how much an instance hurts people: `P0` blocks the task, `P1` causes real difficulty or fails WCAG AA, `P2` has a workaround, `P3` is cosmetic. `[ban]` says who may lift the rule (§2.1). A cosmetic ban stays P3, and a P1 rule can be an ordinary default. A rule's listed severity is the usual case; raise it when the instance blocks a task or fails WCAG AA, and lower it only with a written reason. `verify/rule-meta.json` records the impact class behind each severity, and `scripts/check-rules.mjs` fails when the two disagree.

**Order of a sweep.** Run the grep rules first (cheap; findings, then candidates, each candidate confirmed by reading it), then the `measure` rules at the §10 widths, then the `judge` rules on screenshots. Report the scope of each pass.

### 8.1 Search the code (`grep-finding`, `grep-candidate`)

Run these first. The Method cell gives each pattern's tier; only the `grep-finding` row (R-022, which searches Tailwind utility classes only) may be reported without the confirmation step (read its element, §6.7 allows a child to move), and every `grep-candidate` hit needs the confirmation step above. A pattern can carry two kinds of clause after it: *cleared on the same line / in the same tag / in the same element / in the same file / anywhere in the project by* a second pattern (a hit that matches it is not reported; the tag runs from `<` to `>`, even across lines, and the element runs on to the closing `</a>`), and *applies only when the project contains* a pattern (a gate: without it the whole rule is skipped). Text inside comments and inside JS template literals never opens a gate or clears a hit, except a template literal that is a whole HTML document (`<html …>` with `</html>` or a doctype), which is read as HTML. Skip test, spec, fixture, snapshot, mock and story files (`*.spec.*`, `*.test.*`, `*.stories.*`, and anything under `__tests__/`, `testing/`, `e2e/`, `fixtures/`, `__fixtures__/`, `__snapshots__/`, `mocks/`, `stories/`): they are not shipped UI. A `-rtl` stylesheet next to its left-to-right twin is a mirror build and is skipped.

| ID | Rule | Look for | Check | Method | Severity | Fix |
|---|---|---|---|---|---|---|
| R-001 | `[ban]` Dead links | Links or buttons pointing at `#`, at the `#!` stub, at an empty `href=""` or nowhere; also a nav, footer or sign-in link whose label promises a page but whose target is the home path `/` | `href=['"](#!?)?['"]\|\bto=['"]#['"]\|href=['"]javascript:(void\|;)`, cleared in the same tag by `\bdata-(bs-)?(target\|dismiss\|slide\|ride\|parent)\b\|\bdata-(bs-)?toggle=['"](dropdown\|collapse\|modal\|tab\|pill\|offcanvas\|button\|toast\|list)\|\bdata-lte-toggle\b\|\bdata-widget=\|\bdata-action=\|\bonclick=\{\|\bonclick=['"]\s*([^r'"\s]\|r[^e'"]\|re[^t'"]\|ret[^u'"]\|retu[^r'"]\|retur[^n'"]\|return\s*[^f\s'";]\|return\s+f[^a])\|\bon:click\|@click\|\bv-on:click\|\(click\)=\|\bng-click=\|\bwire:click\|\bhx-(get\|post\|put\|patch\|delete\|on)\|\bdropdown-toggle\b`, and cleared in the same element by `\bnav-arrow\b\|<ul[^>]*\bnav-treeview\b`. The tag is the opening tag from `<` to `>`, even across lines; the element runs on to the closing `</a>` and the next 120 characters, so a submenu after an anchor is seen. A JS hook makes the anchor a control, not a dead link: a Bootstrap `data-toggle` or `data-bs-toggle` whose value opens something (dropdown, collapse, modal, tab, pill, offcanvas, button, toast, list), `data-target`, `data-dismiss`, `data-lte-toggle`, `data-widget`, `data-action`, an inline click handler (`onclick` unless it is `return false`, `on:click`, `@click`, `(click)`, `ng-click`, `wire:click`, `hx-get` and its kin), a `dropdown-toggle` class, or a menu parent whose submenu follows it (`nav-arrow`, `nav-treeview`). A tooltip or popover toggle, a bare `role="button"` or `aria-controls`, and `onclick="return false"` do not make a link live, so those hits stay. Hits in test, fixture, snapshot, mock and story files are skipped (§8.1). A visibly disabled link is the "disable it visibly" fix, not a dead link. Before keeping a hit, look for script that binds a click to the element elsewhere (by id, class or ref): then it is a control too. The pattern cannot see a link that goes to `/` under a label like "Sign in", "Pricing" or "Terms": read the nav and footer links and report those by eye | `grep-candidate` | P1 | Wire it up, or disable it visibly. The primary action's end-to-end run is R-039 |
| R-002 | `[ban]` Focus indicator removed | Outlines turned off (`outline: none`, `outline-none`, Tailwind v4 `outline-hidden`) with nothing visible in their place | `outline:\s*(none\|0)\b\|\boutline-(none\|hidden)\b`; cleared on the same line by `(focus\|focus-visible\|focus-within\|data-\[focus\]):(ring\|outline-[0-9\[]\|outline-offset\|bg-\|border-\|underline\|shadow(-(sm\|md\|lg\|xl\|2xl\|inner\|\[)\|[\s"']))\|:focus-visible\|outline:\s*[1-9]\|bg-popover\|aria-selected:\|data-\[(selected\|highlighted)\|\bring-(opacity\|offset\|[0-9])\|fixed inset-0`; a hit is cleared when a replacement (ring, outline, border, background or underline) is declared for focus on the same line, or when the element is a popover or a selectable item whose selected state is styled; in a stylesheet, look at the neighbouring rules before reporting. `focus:shadow-outline` is a Tailwind 1 class: Tailwind 2 and later (including the 2.x CDN build) define no such utility, so beside `focus:outline-none` it leaves nothing visible and stays a hit unless the project pins Tailwind 1 | `grep-candidate` | P1 | A visible focus style at 3:1 contrast |
| R-003 | Template slots shipped unfilled | Mustache-style gaps such as `{{price}}` still in production output (not template syntax that the page's own framework fills in) | `\{\{\s*[a-z_][a-z0-9_]*\s*\}\}`; cleared on the same line by `=\{\{`; cleared in the same file by `<template>\|\bv-(if\|for\|bind\|model\|on\|show)\b\|\{%\|\{\{[#/>]` | `grep-candidate` | P1 | Fill from supplied facts, or keep the page unpublished until they arrive |
| R-004 | `[ban]` Motion that ignores reduced-motion settings | Animations and transitions in a project that has no `prefers-reduced-motion` handling anywhere | `@keyframes\|\banimation(-name)?:\|\banimate-\[\|\banimate-(spin\|ping\|pulse\|bounce)\b\|\bgsap\.\|from ["']framer-motion["']\|from ["']motion/react["']`; cleared anywhere in the project by `prefers-reduced-motion\|\bmotion-reduce:\|\bmotion-safe:\|useReducedMotion\|reducedMotion`; a project with any reduced-motion handling is cleared at this step, so then open three animated components with the setting on and confirm the travel is gone while short fades and state changes stay | `grep-candidate` | P1 | Drop travel, keep short fades and state changes (§6.7) |
| R-005 | Sound or motion nobody asked for | Autoplaying audio, loops that keep running offscreen | `<audio[^>]*\bautoplay\|<video[^>]*\bautoplay\|new Audio\(`; then check for consent, and that loops pause offscreen; a muted autoplaying video still needs a visible pause control | `grep-candidate` | P1 | Play only on request; pause loops outside the viewport |
| R-006 | `[ban]` Browser alert dialogs for errors | `alert()` used to report problems | `\bwindow\.alert\(\|(^\|[^.\w])alert\(` | `grep-candidate` | P2 | Inline, specific error messages (§6.9) |
| R-007 | Confirm buttons that say OK | Destructive or important confirmations labelled OK, Yes or Confirm | `>\s*(ok\|yes\|confirm)\s*<`; check the dialog's action | `grep-candidate` | P2 | Repeat the action: "Delete project" |
| R-008 | Button text that names neither the action nor the payoff | Generic verbs on buttons and links, including the template's own stand-ins ("Action", "Button"), which the pattern does not search: read every button label once | `>\s*(learn more\|submit\|click here\|read more)\s*<` | `grep-candidate` | P2 | Verb plus payoff: "Start the 14-day trial", "Download the template" |
| R-009 | `[ban]` Filler text left in shipped work | Latin dummy text, "your headline here", "placeholder", and the stand-ins templates leave in headings, tiers and prices: a bare "Title", "Thing" or "Call to Action", prices like `£x.99`, "Main hero message to sell yourself" | `lorem ipsum\|dolor sit amet\|headline (goes )?here\|your (text\|title) here`, cleared in the same tag by `\bplaceholder=['"][^'"]*your (text\|title) here`. An input's `placeholder="Your text here"` is a hint, not filler copy. The pattern finds Latin and "here" phrases only; read every heading, pricing row and tagline once for template stand-ins that carry no Latin. Hits in test, fixture, snapshot, mock and story files are skipped (§8.1); read the file's path and the line before you report: about one hit in five was still not filler on blind data | `grep-candidate` | P2 | Write the real copy or ask for it |
| R-010 | Hype vocabulary instead of a statement | Stock marketing phrases any product could use; copy that names an idea only to wink at it | `world[- ]class\|supercharge\|harness the power\|effortless\|revolutioni[sz]e\|cutting[- ]edge\|next[- ]level\|transform your workflow`; then read the headlines for in-jokes that replace a claim | `grep-candidate` | P2 | Say what the product does, with a number if there is one (§5.3) |
| R-011 | Animating layout properties | Transitions on position offsets, sizes or margins | `transition(-property)?:[^;]*\b(top\|left\|right\|bottom\|width\|height\|margin)\b\|\btransition-\[(width\|height\|top\|left\|right\|bottom\|margin\|inset)\|\btransition-(width\|height\|spacing)\b` | `grep-candidate` | P2 | Transforms or FLIP |
| R-012 | `[ban]` Work on every scroll event | Scroll listeners that run without throttling | `addEventListener\(\s*['"]scroll['"]\|^\s*['"]scroll['"]\s*,\|onscroll\s*=\|\bonScroll\s*=`; a formatter often wraps the call so the event name sits alone on the next line, and the second alternative catches that line (confirm that the line above is an `addEventListener(` call and not a list of event names); then check for an animation-frame throttle | `grep-candidate` | P2 | `IntersectionObserver`, or throttle with `requestAnimationFrame` |
| R-013 | A display face nobody chose | Impact, Arial Black or the default sans setting headlines on a custom look; a face from the §4.2 reflex list on a selling or showcase page without a stated reason | `font-family:[^;]*(impact\|arial black)\|fraunces\|playfair\|cormorant\|newsreader\|space grotesk\|space mono\|plus jakarta\|instrument sans\|dm serif` | `grep-candidate` | P2 | Self-host a face from the subject's world, or record a reason only that face meets (§4.2) |
| R-014 | Display type above the ceiling | Headlines larger than 8xl (96px) without a brief asking for it | `text-9xl\|font-size:\s*(9[7-9]\|[1-9]\d{2})px` | `grep-candidate` | P2 | Step down to 8xl or smaller |
| R-015 | Off-scale font sizes | Arbitrary size values outside the utility scale | `text-\[\d+(\.\d+)?(px\|rem)\]\|font-size:\s*(13\|15\|17\|19\|21\|22\|26\|28\|32\|40)px`; cleared on the same line by `text-\[(96\|72\|60\|48\|36\|30\|24\|20\|18\|16\|14\|12)px\]\|text-\[(0?\.75\|0?\.875\|1\|1\.125\|1\.25\|1\.5\|1\.875\|2\.25\|3\|3\.75\|4\.5\|6)rem\]\|\btw=`; a size that equals a §6.1 step is cleared, and so is an image-generation `tw=` string | `grep-candidate` | P2 | Round down to the scale step with its line height (§6.1) |
| R-016 | Weights heavier than bold | 800 or 900 weights | `font-(extrabold\|black)\b\|font-weight:\s*(800\|900)` | `grep-candidate` | P2 | Bold at most; size carries the rest |
| R-017 | Icons not drawn from one approved library | Ticks, stars, arrows, rockets and sparkles typed as characters; Material Icons or Material Symbols | `[✓✔✕✖★☆→←↑↓⚡✨🚀🔥]\|material-icons\|material-symbols\|@mui/icons-material` | `grep-candidate` | P2 | Stick to one family from §6.6 and one stroke width |
| R-018 | Physical directions on right-to-left pages | Left and right in any form on a page that ships a right-to-left language: side margins, paddings and borders, `left`/`right` offsets, `text-align`, `float`, four-value shorthands, and the Tailwind `ml-`/`mr-`/`pl-`/`pr-`/`left-`/`right-`/`rounded-l`/`border-l` family; a product with no RTL locale is out of scope | `(margin\|padding\|border)-(left\|right)(-[a-z]+)?\s*:\|(^\|[\s;{])(left\|right)\s*:\s*-?[0-9.]\|text-align:\s*(left\|right)\|float:\s*(left\|right)\|(margin\|padding):\s*[^;\s]+\s+[^;\s]+\s+[^;\s]+\s+[^;\s]+\|\b(ml\|mr\|pl\|pr\|left\|right)-(\d\|\[\|px\b\|auto\|full)\|\b(text-left\|text-right\|float-left\|float-right)\b\|\b(rounded\|border)-[lr](-\|\b)`; applies only when the project contains `<html[^>]*\slang=["'](ar\|he\|fa\|ur\|yi\|ps\|ckb\|dv\|sd\|ug)\b\|\blocales?\s*[:=][^\n]*["'](ar\|he\|fa\|ur\|yi\|ps\|ckb\|dv\|sd\|ug)(-[a-z]+)?["']`; the gate needs a real right-to-left locale on a code line: `dir="ltr"`, a bare `dir="rtl"` demo and examples inside comments do not open it. A page that ships as a whole HTML document inside a template literal (`<html lang="ar">` closed by `</html>`) does open it; a one-line snippet quoted in a string does not. A `-rtl` or `.rtl` stylesheet whose left-to-right twin is in the project is a mirror build and is skipped (its sides are the flipped copy); a lone one is scanned. A four-value shorthand is a hit only when its left and right values differ. A purely decorative shape with no text, arrow or reading order (a blurred background orb, a corner glow) may sit on a physical side without harm; keep the hits on things that follow reading order: text alignment, icon-beside-label gaps, drawers, arrows, progress direction | `grep-candidate` | P2 | Logical properties (`margin-inline-start`, `ms-`, `ps-`, `start-`, `text-start`, `float-start`) |
| R-019 | Gradient-filled text | Text painted with a gradient through background clipping. Gradient fills are R-028 | `background-clip:\s*text\|bg-clip-text` | `grep-candidate` | P2 | Weight and size; only the brief-requested hero fade is allowed (§6.5) |
| R-020 | Shouting system messages | Exclamation marks or cheerful interjections in toasts, errors and confirmations | `(toast\|notify\|snackbar\|message)[.\w]*\(\s*['"][^'"]*![^'"]*['"]` | `grep-candidate` | P3 | Calm and exact: what happened, and what to do if anything (§6.8) |
| R-021 | Easing off the base curve | `linear`, `ease`, `ease-in` or `ease-in-out` on interface transitions; bounce or elastic on routine changes (`ease-out` decelerates like the base curve and passes) | `\bease-(linear\|in\|in-out)\b\|\b(transition\|animation)[^;{]*\s(linear\|ease\|ease-in\|ease-in-out)(\s\|;\|,\|$)\|\b(bounce\|elastic)\b`; cleared on the same line by `\binfinite\b\|>\s*(ease\|linear)[a-z-]*\s*<`; bounce is fine when the brand's character asks for it; endless loops (spinners, marquees) may run linear | `grep-candidate` | P3 | The base curve (§6.7) |
| R-022 | Hover that moves the hovered box | Scale or translate on the element under the pointer, in Tailwind utility classes. The pattern is Tailwind-only: hover rules written in plain CSS, Sass or Svelte are not searched. Open each `:hover` block in those files and look for `transform` with `translate` or `scale`, or a changed `top`, `margin` or `padding`; report what you find by eye. Moving a child while its parent is hovered (`group-hover:`, `peer-hover:`) is allowed by §6.7 and is not matched | `(^\|[\s"':])hover:(-?translate-[xy]\|scale)-`. Read the element before you report: a child that moves while its parent is hovered is allowed by §6.7, and a `:hover` rule in a stylesheet is not searched | `grep-finding` | P3 | Change colour or move a child; press may scale (§6.7) |
| R-023 | Italics or automatic hyphenation in the interface | Italic labels, headings or body copy; words split with hyphens at line ends | `font-style:\s*italic\|\bitalic\b\|hyphens:\s*auto\|\bhyphens-auto\b`; cleared on the same line by `\.woff2?\|\.ttf\|style:\s*["']italic\|@font-face\|<(blockquote\|em\|cite\|var\|q\|i)\b`; quotations and titles of works are exempt from the italics part; font-loading configuration is cleared | `grep-candidate` | P3 | Upright type, weight for emphasis; turn hyphenation off and rewrite lines that break badly |
| R-024 | Letter-spacing tighter than -0.04em | Display type squeezed until letters collide | `letter-spacing:\s*-0?\.(0[5-9]\|[1-9])\d*em\|tracking-\[-0?\.(0[5-9]\|[1-9])\d*em\]\|\btracking-tighter\b`; cleared on the same line by `</span>`; lines that show the class inside prose (a closing `</span>` before it) are cleared | `grep-candidate` | P3 | -0.02em to -0.03em for large type |
| R-025 | Spacing values outside the scale | Arbitrary paddings, margins and gaps | `\b(p\|m\|gap\|space-[xy])[trblxy]?-\[\d+(\.\d+)?px\]\|(padding\|margin\|gap):\s*(5\|6\|7\|10\|14\|18\|20\|22\|28\|30)px` | `grep-candidate` | P3 | Snap to the nearest §6.2 token |
| R-026 | Accent stripe on one edge of a card | One edge of a card picked out in colour (3px or thicker), whether by a single-side border, an inset shadow or a `::before` bar | `\bborder-(l\|r\|t\|s\|e)-[3-8]\b\|border-(left\|right\|top)(-width)?:\s*[3-9]px\|inset\s+[3-9]px\s+0`; cleared on the same line by `\b(after\|before):\|border-solid\|border-y-\d\|\bw-px\b`; hairlines (1px or 2px), underlines on tabs and carets drawn with `::after` are not stripes | `grep-candidate` | P3 | Treat the whole card instead: border all round, a background tint, or an icon or word leading the title |
| R-027 | Glass as the general surface style | Blurred translucent panels on cards, sections and buttons (modal scrims are not glass) | `\bbackdrop-filter:\s*blur\|\bbackdrop-blur(-[a-z0-9]+)?\b`; cleared on the same line by `fixed inset-0\|inset-0 z-\|^\s*["'\[]\|--tw-\|var\(--tw`; more than the floating navigation fails; scrims behind dialogs are cleared | `grep-candidate` | P3 | Solid surfaces; keep blur for the navigation bar |
| R-028 | Gradient or patterned background fills | Linear, radial or conic gradients as fills, Tailwind v3 `bg-gradient-to-*` and v4 `bg-linear-to-*` included; stripes or graph-paper grids drawn in CSS as texture. Gradient text is R-019 | `(linear\|radial\|conic)-gradient\(\|\bbg-(gradient\|linear\|radial\|conic)-(to-\|\[\|\d)\|repeating-(linear\|radial)-gradient`; cleared on the same line by `bg-clip-text\|background-clip:\s*text\|\bmask-\|mask-image\|from-transparent\|to-transparent\|via-transparent\|\b[hw]-px\b\|transparent, transparent`; legibility fades over photos, divider hairlines and gradient text (reported by R-019) are cleared; patterns over a real map, chart or blueprint are exempt | `grep-candidate` | P3 | Flat fills from the palette (§6.4) |
| R-029 | Shadows used as decoration | Solid zero-blur shadows shifted to the side (outside a neobrutalist world); coloured glows with no offset; a thin border under a wide soft shadow on one card (elevation said twice) | `box-shadow:\s*-?\d+px\s+-?\d+px\s+0(px)?\s+[#a-z]\|shadow-\[-?\d+px_-?\d+px_0\|box-shadow:\s*0(px)?\s+0(px)?\s+[1-9]\d*px`; then look at each card for a border plus a wide shadow | `grep-candidate` | P3 | A soft shadow with an offset, a border, or nothing; never both on one card |
| R-030 | Decorative section numbers | Big "01 / 02 / 03" markers on sections whose order carries no meaning | `>\s*0[1-9]\s*[./·—-]?\s*<`; then check whether the order is real information | `grep-candidate` | P3 | Remove them, unless the sequence is real (steps, a process) |
| R-031 | `[ban]` Eyebrow labels above headings. No exceptions | A small label, kicker or overline parked above section headings, whether named so or just styled as small tracked-out capitals | `\b(eyebrow\|kicker\|overline-label\|section-label)\b\|uppercase[^"']*(tracking-(wide\|wider\|widest\|\[[0-9.]+(em\|rem\|px)\])\|\[letter-spacing:)\|(tracking-(wide\|wider\|widest\|\[[0-9.]+(em\|rem\|px)\])\|\[letter-spacing:)[^"']*uppercase\|text-transform:\s*uppercase[^"'}]*letter-spacing\|letter-spacing[^"'}]*text-transform:\s*uppercase`; then confirm that the label sits above a heading. The pattern finds only labels styled as small capitals; a pill, a badge, a mixed-case line ("Welcome to our studio", "Hi, I'm") or an italic aside is an eyebrow too. With no screenshot, walk the source: for every `h1`, `h2` and `h3`, read the element just before it, and report any short line or chip that sits there to introduce the heading | `grep-candidate` | P3 | Delete it; the heading carries the section |

### 8.2 Measure (`measure`)

Run these on the rendered page at the §10 widths, or on computed styles.

| ID | Rule | Look for | Check | Method | Severity | Fix |
|---|---|---|---|---|---|---|
| R-032 | Touch targets too small | Tap areas under 44px (24px is the hard minimum) | Measure hit areas at phone width | `measure` | P1 | Enlarge to 44px or add spacing that compensates |
| R-033 | Contrast below WCAG AA | Body text and placeholders under 4.5:1; large text, controls, icons and focus rings under 3:1 | Measure each colour pair on its actual background, in every theme. Without a render, resolve the colour variables to hex and compute the pairs that usually fail first: muted and secondary text, placeholders, links, text over gradients or tinted panels, and white on a mid-tone brand colour | `measure` | P1 | Adjust the lighter or darker side until the threshold is met |
| R-034 | Slow pages | Largest Contentful Paint 2.5s or more, Interaction to Next Paint 200ms or more, Cumulative Layout Shift 0.1 or more | Measure on a throttled mid-range profile | `measure` | P1 | Fix the measured bottleneck (§7.5 optimize) |
| R-035 | The phone check fails | Horizontal overflow, labels spilling out of buttons, the main action below the first screen | Screenshot at 390 by 844px; compare `scrollWidth` with the viewport; find the primary action | `measure` | P1 | Recompose for the narrow layout (§7.3 adapt); move or repeat the action higher |
| R-036 | More than one primary action in the first screen | Two or more equally loud buttons competing above the fold | Screenshot at 390px and 1280px; count buttons with primary styling in view | `measure` | P1 | Keep one primary; demote the rest to secondary or text links |
| R-037 | Lines too long or too short to read | Running text outside the measure | Measure characters per line at each width: 65 to 75 target, 45 to 75 tolerated | `measure` | P2 | Cap the column width (`max-width` in `ch`) |
| R-038 | Radii off the system | Cards above 16px radius, pills on large containers, nested shapes whose curves do not match | Read computed `border-radius`; for nested pairs with a gap under 32px, check inner = outer − gap (square when 2 or less) | `measure` | P3 | Cards 12 to 16px, pills only for small controls; recompute inner radii (§6.3) |

### 8.3 Look and decide (`judge`)

Run these on screenshots, writing down what you compared against.

| ID | Rule | Look for | Check | Method | Severity | Fix |
|---|---|---|---|---|---|---|
| R-039 | The primary action does not work | A main button that errors, leads nowhere or needs a missing backend (links that point at `#` are caught by R-001) | Use it, end to end, on the running build | `judge` | P0 | Wire it up, or show a clear disabled state with the reason |
| R-040 | Missing interaction states | A button that gives no sign it was pressed, a list that shows nothing while it loads, a form that fails silently | Take each control and each data view down the rows of the §6.9 table and note any row it lacks | `judge` | P1 | Add the missing states |
| R-041 | Not usable without a mouse | Functions that appear only on hover; tab or reading order that jumps around the page | Complete the main tasks by touch only and by keyboard only; compare tab order with the visual order | `judge` | P1 | Make every function reachable by tap and keyboard; fix DOM order and avoid positive `tabindex` |
| R-042 | `[ban]` Claims on a real product that nobody supplied | Prices, user counts, ratings, benchmarks, customer logos, quotes, integrations | Trace each claim on the page to the brief or a source the person gave; anything untraceable fails | `judge` | P1 | Replace with a marked slot (`{{price}}`) and list it for the person |
| R-043 | Content hidden until a script runs | Sections that stay invisible if JavaScript fails | Load the page with JavaScript disabled; every section must be readable | `judge` | P1 | Visible by default; animate from a visible state |
| R-044 | Colour as the only signal | Status, errors or selection shown by colour alone | View in greyscale; can every state still be told apart? | `judge` | P1 | Add an icon, a word or a shape |
| R-045 | `[ban]` Hate or militarist emblems as ornament. No exceptions | Symbols of militarism, supremacy or hate movements, stylised or not, used as decoration | Review every icon, pattern and illustration; factual documentation is exempt | `judge` | P1 | Replace with neutral forms |
| R-046 | Blank empty states | Empty panels or a bare "No results" | Empty the view every way it can be emptied (a new account, a search with no match, filters that exclude everything, a user without permission, a failed request) and read what each one says | `judge` | P2 | Say what will appear, why it helps, and the first action (§6.9) |
| R-047 | Placeholders used as labels | Inputs whose only label is the placeholder | Inspect each form field for a visible label and an accessible name | `judge` | P2 | Visible label; placeholder shows an example |
| R-048 | Sample content that a visitor could believe | Invented people, numbers or companies in a demo without a sample label | Find every piece of illustrative data; check a visitor can tell it is sample, and that a replace-before-launch list exists | `judge` | P2 | Label it as sample and hand over the list (§4.2) |
| R-049 | Ship list incomplete | Missing privacy and terms links, 404 page, favicon, title, description, share image, skip link, landmarks or alt text | Tick every §6.10 row against the build | `judge` | P2 | Add what is missing |
| R-050 | A modal by reflex | A dialog for edits or choices that need neither interruption nor locked focus | List every dialog; for each, ask whether inline, a disclosure or a separate step would do | `judge` | P2 | Move the task inline or into the flow |
| R-051 | A template skeleton | Text left with product right and logos beneath; a centred headline over three cards; the big-stat hero (oversized figure, tiny caption, a strip of lesser numbers); or rows of equal tiles (icon, short title, two lines) as the page's main structure | Grey out colour and imagery in a screenshot of the first screen and compare with these patterns; then scroll the page and count sections built from equal tiles (more than one, or tiles as the page's only argument, fail) | `judge` | P2 | Let the chosen world shape the structure (§4.3); lead with the product working; vary the tiles by content: a comparison, a sequence, one large worked example |
| R-052 | The page could belong to any product, or lands on a machine-default look | Composition, type and colour that survive swapping in another product's name; one of the four calibration looks (§4.2) when the brief left the look open | Run the §9.2 specificity verdict and list each interchangeable part; compare the result with the four calibration looks. A template skeleton (R-051) is one common cause: report it there, not twice | `judge` | P2 | Rework the listed parts, starting with the first screen; if the whole look is the rut, return to direction finding (§4.2) |
| R-053 | The same reveal on every section | Every block fading and rising into view the same way | Scroll the page; count sections with identical entrance motion | `judge` | P3 | One authored moment; most sections simply appear |
| R-054 | Monospace as a technical costume | Mono used for headings, body or labels that are not code, data or measurements | Find mono font usage and check what each instance sets | `judge` | P3 | Mono only for code, data and measurements |
| R-055 | Decoration standing in for a missing asset | Filler mini-charts, ring gauges or icon squares where real content belongs; a circle or polygon mask faking a cut-out; paper grain or jittery paths faking hand-drawn work. Shadows, gradients and glass have their own searches (R-029, R-028, R-027); this rule is for what a search cannot see | Point at each decorative element and name the content it stands in for | `judge` | P3 | Make or source the real asset (an alpha cut-out, a real illustration, the real data); otherwise remove the decoration |
| R-056 | Light or dark by category habit | A theme picked because the category usually looks that way | Ask for the one-sentence setting (who, where, what light); check the theme follows it | `judge` | P3 | Decide from the setting (§4.2); when dark, use the §6.4 surfaces |
| R-057 | A card inside a card | Bordered or shadowed boxes nested in each other | Inspect the DOM or screenshot for container depth of two or more | `judge` | P3 | One container; group the inner parts with spacing |

## 9. Critique and audit protocol

A **critique** asks whether the design is good for its people and its product. An **audit** asks whether the implementation is sound. Both produce a report; neither edits anything while reviewing.

### 9.1 Running a critique

Judgement comes before measurement, so tool output cannot anchor taste. Run two passes:
- **Pass A, judgement:** look at the rendered result and the source, then work through §9.2 to §9.4.
- **Pass B, evidence:** run every mechanical check available (the §8 grep rules of both tiers, candidates confirmed by reading, the `measure` rules, any detector, screenshots at the §10 widths). Say exactly what was scanned; a clean scan of the wrong files is not a clean result.

If you can hand the passes to two separate agents that cannot see each other's work, do so. If you cannot, the report's first line says `DEGRADED: single context (<reason>)`. A critique that was degraded without saying so has failed.

### 9.2 Scoring kit

**First, the specificity verdict.** Imagine a different product's name and content dropped in: would the layout, type and colours still fit? List every part that would. This comes before any score.

**Then Nielsen's ten heuristics, 0 to 4 each.** The general anchors: 0 means absent; 1 means rare and mostly missing; 2 means present but with major gaps; 3 means solid with small gaps; 4 is reserved for work with no gaps a careful reviewer could name.

| # | Heuristic | A 4 looks like | A 0 or 1 looks like |
|---|---|---|---|
| 1 | Status is visible | every action answers within a moment; progress, location and validation are always shown | clicks with no visible result; the person guesses |
| 2 | The user's language and world | labels, order and icons match how people already talk about the task | internal or technical terms; an order that mirrors the database |
| 3 | Control and freedom | undo, cancel, back and exit everywhere it matters | dead ends, irreversible steps, traps |
| 4 | Consistency | the same thing looks and behaves the same everywhere, and platform conventions are honoured | each screen invents its own controls |
| 5 | Preventing errors | risky inputs constrained, defaults sensible, destructive actions guarded | easy to make costly mistakes |
| 6 | Recognition over recall | options visible, recent items and context carried forward | people must remember codes or earlier screens |
| 7 | Speed for experts | shortcuts, bulk actions, saved settings | every task the long way |
| 8 | Focused design | every element earns its place; hierarchy is clear | noise competes with the task |
| 9 | Recovering from errors | messages say what happened and how to fix it, in plain words | codes, blame, or silence |
| 10 | Help where needed | short help in context, searchable docs | nothing, or a manual nobody can find |

Some heuristics do not fit some surfaces; expert shortcuts and documentation rarely matter on a selling or showcase page. Mark those `n/a` with a reason and score out of a smaller maximum, 4 less per skipped heuristic. Print the total over the applicable maximum (for example 24/32), never over 40 when some were not scored. Read the band from the percentage of the applicable maximum:

| Share | Band |
|---|---|
| 90% and up | excellent |
| 70% and up | good |
| 50% and up | acceptable |
| 30% and up | poor |
| under 30% | critical |
 Calibration: real products usually score in the 20s or low 30s out of 40, so a row of 4s needs evidence for every one.

### 9.3 Cognitive load

| Check | It fails when |
|---|---|
| One focus | the main task competes with other elements for attention |
| Small chunks | a group holds more than four items |
| Grouping | related items are not visibly together |
| Hierarchy | it is not instantly clear what matters most |
| One decision at a time | the person must settle several things at once |
| Few options | a decision point shows more than four choices |
| Nothing to remember | acting here needs information from an earlier screen |
| Gradual detail | complexity shows before it is needed |

Count the failures: zero or one is fine, two or three need work soon, four or more is critical.

**Working memory.** People hold about four things at once. At any decision point, count the options, actions and facts on offer: up to four is comfortable, five to seven is a stretch (group them or disclose gradually), eight or more overloads. Practical caps: one primary action with one or two secondary ones and the rest in a menu; at most five top-level navigation items; at most four sibling choices per level in a docs sidebar; one reading path in an article, with related links gathered at the end; one decision per screen in a portfolio index.

**Overload patterns, grouped by what they cost the person**

| Cost | Pattern | How it shows | Fix |
|---|---|---|---|
| Attention | Flat volume | every element shouts at the same level | one element leads, two or three support it, the rest step back |
| Attention | Too many doors | ten or more options of equal weight and none suggested | sort into groups, recommend one, reveal the rest on demand |
| Attention | Juggling | the person reads, chooses and moves around in the same moment | split the work into steps in a fixed order |
| Memory | Carry it in your head | a later step needs a value that was only shown earlier | keep the value on screen, or show it again where it is needed |
| Memory | Tab hopping | one choice depends on facts spread over several screens or dialogs | gather those facts in one place |
| Orientation | Where am I? | nothing says where in the product or flow this is | breadcrumbs, a marked current item, a progress indicator |
| Meaning | Insider words | labels use the team's vocabulary, not the person's | everyday words; explain any term that must stay, right where it appears |
| Meaning | Same action, different behaviour | controls that look alike do different things on different screens | one pattern for each kind of action, everywhere |

### 9.4 Persona walk-through

Walk the main task as two or three of these people and report the exact element that fails each, not general traits.

| Persona | How they behave | Probe | Report when you see |
|---|---|---|---|
| The first-timer | reads everything, takes labels literally, hesitates on anything unfamiliar | Can they name the first thing to do after five seconds of looking? Are icons labelled? Is there help at decision points and a way back at each step? | icon-only navigation; unexplained jargon; no visible help; unclear next step after an action; no confirmation that it worked |
| The one-handed commuter | uses a thumb, gets interrupted, switches apps, has a weak connection | Are main actions in the lower half? Is progress kept after leaving? Usable on a slow network? Autofill and sensible defaults? Targets 44px or more? | key actions at the top; progress lost on interruption; typing where a choice would do; heavy assets on every page; small or crowded targets |
| The keyboard and screen-reader user | moves by Tab and headings, may zoom to 200%, cannot see hover or colour-only cues | Can the whole flow be done by keyboard? Visible focus? Alt text? 4.5:1 contrast? Are loading, success and errors announced? | click-only controls; missing focus; meaning by colour alone; unlabelled fields; time limits without extension; custom widgets that break reading order |
| The edge-case tester | treats every form as a puzzle to break: odd values, the back button, a reload halfway, the same flow in two windows | Feed it nothing, one item and thousands; very long strings, emoji, right-to-left script, cells pasted from a spreadsheet. Reload in the middle. | features that silently fail; technical errors shown raw or leaving the screen broken; empty results with no guidance; data lost on navigation; similar actions behaving differently |
| The expert in a hurry | skips instructions, reaches for shortcuts and bulk actions, leaves if anything feels slow or patronising | Can the core task be done in about a minute? Keyboard shortcuts? Esc closes dialogs? Can onboarding be skipped? | forced tours; no keyboard route for main actions; slow unskippable animation; one-at-a-time work where batch is natural; confirmations for trivial actions |

| Surface | Start with |
|---|---|
| Landing or marketing page | first-timer, edge-case tester, commuter |
| Dashboard, admin, data-heavy screens | expert, keyboard and screen-reader user |
| Shop and checkout | commuter, edge-case tester, first-timer |
| Onboarding flow | first-timer, commuter |
| Long forms and wizards | first-timer, keyboard and screen-reader user, commuter |

If §3.1 records who the real users are, derive one or two extra personas from that record, each written as: role and name; two or three defining traits from that description; three or four behaviours; three or four things that would put them off. Never invent an audience that was not described.

### 9.5 The critique report

Lead with what the reader must act on, then the evidence:
1. Method line: two independent passes, or `DEGRADED: single context (<reason>)`.
2. Specificity verdict (§9.2).
3. A short gut reaction: the strongest thing, the weakest thing, and the one change that would help most.
4. Priority issues, three to five, most important first. Each: severity, the problem, who it hurts and how, and a concrete fix.
5. What already works, two or three items, and why it works, so the fixes do not break it.
6. Scores: the heuristic table (score and key issue per row, total over the applicable maximum, band) and the cognitive-load count.
7. Persona red flags (§9.4), each tied to an element.
8. Minor observations.
9. Open questions: a few pointed questions that could unlock a better solution.
10. Appendix: every finding as a row (`F1`…, severity, rule or heuristic, where, what, fix), noting which fixes would lift each heuristic scored below 4.

Be direct. Name the element, the effect on people and the fix. Never soften a finding and never write "consider exploring".

### 9.6 Audit

Five dimensions, each 0 to 4, out of 20. Bands: 18 or more excellent, 14 good, 10 acceptable, 6 poor, below that critical.

| Dimension | Checks | 4 means | 0 or 1 means |
|---|---|---|---|
| Accessibility | contrast; keyboard paths and focus; semantics, headings and landmarks; labels and alt text; form errors; a reduced-motion alternative that keeps useful feedback (a blanket "all durations 0.01ms" rule does not) | passes WCAG AA with no workarounds | core tasks impossible without a mouse or sight |
| Performance | layout thrashing, unbounded paint effects, heavy assets and bundles, `will-change` left on permanently | meets the §7 optimize targets on a mid-range phone | visibly janky or slow to first content |
| Theming | hard-coded colours, broken dark mode, tokens used inconsistently | every value from tokens; both themes designed | colours scattered through the code |
| Responsive | fixed widths; touch targets (44px recommended, 24px the WCAG 2.2 minimum unless spacing compensates); gestures that fail or hijack page scroll; sideways scrolling; text zoom; right-to-left (logical properties; note that `left: 50%` plus `translateX(-50%)` centring works in both directions) | composed for each context | broken below desktop width |
| Integrity | a coherent system made for this product, or shortcuts and drift any product could ship? | one system, clearly authored | a template with the logo swapped |

The audit report opens with pass or fail on integrity and a short executive summary, then the scores, then verified findings by severity (location, impact, the standard broken, the fix). Call out systemic patterns (one cause, many symptoms), note what is done well, and keep P3 items few.

**Severity, used by critiques, audits and §8:** `P0` blocks the task, fix now; `P1` causes real difficulty or fails WCAG AA, fix before release; `P2` irritating, but people can work around it, so it goes in the next round; `P3` cosmetic, with no real effect on users. Anything that would make people write to support is P1 or worse.

## 10. Verify before you call it done

Check the rendered result in batches. No running app? Work from screenshots in the repo, after confirming they were taken from the current code. Every item gets a note saying how it was checked (measurement, screenshot, emulated device, real device); anything not checked is reported as not checked.

**Measure**
- [ ] Contrast meets the §6.1 thresholds, measured with a tool rather than judged by eye.
- [ ] Type per §6.1: running text 65 to 75 characters per line (45 to 75 in narrow columns), display text no larger than 8xl, tracking no tighter than -0.04em.
- [ ] Every spacing, size and radius value comes from §6.2, §6.1 and §6.3.
- [ ] When the project runs: Largest Contentful Paint under 2.5s, Interaction to Next Paint under 200ms, Cumulative Layout Shift under 0.1, on a throttled mid-range profile.

**Look** (screenshots at 390px, about 768px, and 1280px or wider, plus the person's own width if known)
- [ ] No sideways scrolling or clipped text; the primary action is on the first phone screen.
- [ ] The blur test from §7.4 layout passes: groups and their headings read as units.
- [ ] Depth comes from shadows with an offset and blur, or from borders, not both on one element; no glow halos.
- [ ] One authored motion moment rather than the same effect everywhere; measured twice, with standard settings and then with reduced motion switched on.
- [ ] No browser default survived by accident (§6.4 last bullet).

**Try**
- [ ] Every §6.9 state, including success; long, missing and translated content; the full keyboard path.
- [ ] Content stays visible with scripts off or failing; loops stop offscreen.
- [ ] Every requirement in the brief is present and can be found in a few seconds; copy follows §7 clarify with no invented claims.
- [ ] Every §8 rule passes, or each exception is justified by the brief and listed with its rule ID.

Optional: if impeccable is installed, run `npx impeccable detect <path>` and treat its findings as authoritative for the mechanical checks.

## 11. Credits and license notices

taste.md is an original work that distills ideas, rules and thresholds from the projects below, reorganised and rewritten in taste's own wording. Short factual lines, thresholds and lists of names or terms can match the sources, because facts cannot be reworded without changing them. The repository's `CREDITS.md` and `licenses/` folder carry the same notices.

**Sources**
- **Impeccable** (https://github.com/pbakaus/impeccable), pinned at `pbakaus/impeccable@bd7958fb298fbef62e3810e09b40800268edbfde`, licensed under Apache-2.0. Copyright 2025 Paul Bakaus (the copyright line in the appendix of the project's `LICENSE`, reproduced in full below). Used for §1, §2, §4, §7, §9 and §10 (modes, precedence, direction finding, craft floor, refine moves, critique and audit) and the reconciliations in §2.4 and §6.
- **AI Design Skills** (https://github.com/elayadesign/ai-design-skills), pinned at `elayadesign/ai-design-skills@456d9e0d3e2d84c748bb143c6ca3d90c45e16213`, MIT, Copyright (c) 2026 Elaya. Used for §3, §5 and §6 (its `landing-page-design` skill). `figma-designer` is not distilled (D-004): no Figma workflow, no appendix. The only overlap is a few general facts that it shares with `landing-page-design` (type scale, named text styles, the WCAG large-text contrast threshold), used in §6.1.
- **taste-skill** (https://github.com/Leonxlnx/taste-skill), MIT, Copyright (c) 2026 Leonxlnx. Indirect lineage only: AI Design Skills states that `landing-page-design` adapted content-realism, motion and navigation ideas from it. Not read directly.
- Format reference: `smolboon/smort` (`smort.md`), the single-file layout this file follows. Not a design source.

**Change notice (Apache-2.0, section 4(b)).** This file is a derivative of Impeccable that has been modified: its guidance was condensed, reorganised into a single file, rewritten in new wording, merged with material from AI Design Skills, and in places changed (for example gradient text and the tagline reveal are optional defaults here; §2.4 lists every such decision). Changes made 2026-12-10 by the taste project.

**NOTICE (Apache-2.0, section 4(d)).** Impeccable ships a `NOTICE.md` listing third-party material in its iOS and Android references, browser-extension fonts (OFL-1.1) and consent rules (MPL-2.0). None of that material is used in taste.md, so no further attribution notices apply.

No AGPL, noncommercial or use-restricted material is used. Impeccable's browser-extension assets, its iOS and Android references, its native-platform variants and its tool-only references are excluded.

**License texts.** taste.md itself is released under the MIT license (see `LICENSE`). The upstream license texts follow unchanged.

<details><summary>MIT license of AI Design Skills</summary>

<!-- license-text:start licenses/MIT-ai-design-skills.txt -->
```text
MIT License

Copyright (c) 2026 Elaya

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
<!-- license-text:end -->
</details>

<details><summary>MIT license of taste-skill</summary>

<!-- license-text:start licenses/MIT-taste-skill.txt -->
```text
MIT License

Copyright (c) 2026 Leonxlnx

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
<!-- license-text:end -->
</details>

<details><summary>Apache License 2.0 (Impeccable)</summary>

<!-- license-text:start licenses/Apache-2.0.txt -->
```text
                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to the Licensor for inclusion in the Work by the copyright
      owner or by an individual or Legal Entity authorized to submit on
      behalf of the copyright owner. For the purposes of this definition,
      "submitted" means any form of electronic, verbal, or written
      communication sent to the Licensor or its representatives, including
      but not limited to communication on electronic mailing lists, source
      code control systems, and issue tracking systems that are managed by,
      or on behalf of, the Licensor for the purpose of discussing and
      improving the Work, but excluding communication that is conspicuously
      marked or otherwise designated in writing by the copyright owner as
      "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   Copyright 2025 Paul Bakaus

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
```
<!-- license-text:end -->
</details>
