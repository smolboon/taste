# taste.md

taste v0.1-draft (Phase 2: brief, build playbook and visual defaults written) · 2026-12-10 · License: MIT (see `LICENSE`; source credits at the end of this file)

> **What this is.** One self-contained file of design rules for building and reviewing interfaces. Hand it to any coding agent or LLM ("Follow taste.md for this UI.") and it applies without installing anything else.
>
> **Status.** Work in progress. Sections 3, 5 and 6 are written (Phase 2). Sections 2, 4, 7, 8, 9 and 10 are still outlines marked _(Phase n)_ and are written in Phases 3 and 4. Do not treat an unwritten section as "no rules".

Design rules are numbered `R-nnn`.

**Provenance (pinned upstream commits this file is distilled from):**
- Impeccable: `pbakaus/impeccable@bd7958fb298fbef62e3810e09b40800268edbfde` (2026-12-10), Apache-2.0.
- AI Design Skills: `elayadesign/ai-design-skills@456d9e0d3e2d84c748bb143c6ca3d90c45e16213` (2026-11-02), MIT.
- Format reference: `smolboon/smort` `smort.md` (single-file edition).

All content is rewritten in taste's own words. Nothing is vendored, and taste has no dependency on either source.

---

## 1. START HERE: how to use this file

_(Phase 3)_
1. Read §2 (always-on rules and precedence) before touching any UI.
2. Find or write the brief (§3). If none exists, ask the intake questions there, then record the answers.
3. Pick the mode (§4) that matches the visitor's intent. It decides which playbooks apply.
4. Building something new: follow §5, using the §6 defaults. Improving something that exists: pick a refine move (§7).
5. Before you call it done: run the §8 rules table, then §9 (critique) and §10 (verify).

## 2. Always-on rules and precedence

_(Phase 3; distilled from impeccable `skill/SKILL.src.md` and `skill/reference/craft-floor.md`)_

Precedence, highest first:
1. **The brief.** An explicit instruction in the project's brief or from the user wins.
2. **taste bans.** Rules tagged `ban` in this file. Only the brief can override them.
3. **taste defaults.** Rules tagged `default`. Use them when the brief is silent.

> **Decision (owner, 2026-12-10): the brief decides.** Where the two upstream projects disagree (impeccable leaves fonts and motion to each project's brief; ai-design-skills pins fixed values), taste.md follows the brief and supplies sensible fallback values. A fixed value from ai-design-skills is therefore tagged `default` (used only when the brief is silent), and only a small set of hard prohibitions is tagged `ban`.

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

## 4. Modes: Persuade, Operate, Read, Experience

_(Phase 3; distilled from impeccable mode references)_

| Mode | Visitor intent | Sections that apply |
|---|---|---|
| Persuade | Decide, sign up, buy | §5 (landing-page build playbook), §6 |
| Operate | Complete a task in a tool | §6, §7 |
| Read | Understand content | §6 (type, measure) |
| Experience | Explore, enjoy | §6, §7 |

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
- **Echo the source.** For paid traffic, repeat the ad's headline and promise in the hero, and keep the same visual mood.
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
- Do index evergreen pages whose promise matches what people search for: a clear title and meta description, links from the home page and feature pages, and the FAQ written as plain questions with direct answers. Add FAQ structured data when it fits.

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
- `[default]` Prefer Geist, Manrope, Poppins, or Geist Mono for code and figures. Avoid the overused system-looking faces: Inter, Roboto, Arial, Open Sans, Helvetica.
- `[default]` One typeface per site. A second face needs a reason in the brief; a monospace beside the main face is fine for code, data and numeric UI.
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
- `[default]` Optional heading treatment: a left-to-right fade on the text itself, white to `#9B9B9B` on dark themes, black to `#666666` on light themes. It is the only place a gradient appears and never on a background. _(Phase 3 will reconcile this with the slop rules in §8, which discourage gradient text; until then treat it as opt-in.)_

### 6.6 Icons

`[default]` Draw from Phosphor, Solar or Iconamoon. Avoid Material Icons and Material Symbols. Do not mix families.

### 6.7 Motion

- `[default]` Movement should feel weighted and settle softly. Never use the browser's stock curves (`ease`, `linear`, `ease-in-out`).
- `[default]` Base curve: a cubic Bézier with control points (0.22, 1) and (0.36, 1). Layout and position changes last 500ms. Hover color or opacity changes may take 300ms and never less than 200ms.
- `[default]` Animate `transform` and `opacity` only. Do not animate `top`, `left`, `width` or `height`.
- `[ban]` Ignoring `prefers-reduced-motion`. Under it, replace movement with a plain fade.
- `[ban]` Doing work on every scroll event. Use `IntersectionObserver` (or Framer Motion's `whileInView`); if a scroll listener is unavoidable, throttle it through `requestAnimationFrame`.

**Navigation**
- `[default]` At rest, a compact bar that floats clear of the top edge, centered and sized to its content, on a translucent blurred surface so the page shows faintly behind it. Spacing from §6.2, radius from §6.3.
- `[default]` The menu icon morphs between open and closed instead of swapping; use the base curve.
- `[default]` On small screens the open menu is a full-height panel (high-opacity base surface, strong blur), not a small dropdown.
- `[default]` Menu links enter one by one in reading order: each rises 24px while fading in, 60ms after the one before, with the whole sequence capped at 400ms.

**Scroll reveals**
- `[default]` A section entering view rises 32px and fades in, taking 600–800ms with the base curve. It plays once and does not repeat when the person scrolls back up.

### 6.8 Content realism

- `[ban]` Invented facts. On a real product's page, every price, guarantee, statistic, customer count, quote and logo comes from the person or a real source. When one is missing, use a visibly marked placeholder (`{{price}}`, `{{testimonial}}`) rather than making something up.
- `[ban]` Leaving placeholder text in the output ("Lorem ipsum", "Your headline here"). Write real sentences in the product's voice.
- `[default]` In clearly fictional demos only: full, specific names that fit the audience and region; never one face for two people; company names that sound native to the industry, not generic startup names.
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
- [ ] Type: one face, no italics, no 900 weight, every size on the scale, every text element a named style.
- [ ] Spacing only from §6.2; nested radii follow §6.3; no one-sided card borders or background gradients.
- [ ] Hero text capped at 680px with meaningful breaks; icons from one approved family.
- [ ] Motion uses the base curve, animates transform and opacity only, and respects reduced motion; no unthrottled scroll work.
- [ ] No invented facts, no placeholder text, no filler words; states and ship list complete; 390px check done.

## 7. Refine moves

_(Phase 3; impeccable playbooks, 5–8 lines each)_

Moves: bolder · quieter · distill · polish · harden · clarify · adapt · onboard.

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

_(Phase 3; impeccable `critique-rubric` and `audit`, condensed)_

Report template: findings grouped by severity P0–P3, each with the rule ID from §8, where it is, and the fix.

## 10. Verify before you call it done

_(Phase 3; both sources)_
- [ ] Screenshots at the set widths (mobile, tablet, desktop).
- [ ] States checked: default, hover, focus, active, disabled, loading, empty, error.
- [ ] Contrast meets the §8 thresholds.
- [ ] `prefers-reduced-motion` respected.
- [ ] §8 rules table run; every P0 and P1 resolved or justified by the brief.

Optional: if impeccable is installed, run `npx impeccable detect <path>` and treat its findings as authoritative for the mechanical checks.

## 11. Handoff log and changelog

| Date | Version | Change | Phase |
|---|---|---|---|
| 2026-12-10 | v0.0 | Skeleton: section outline, rules-table format, credits | 1 |
| 2026-12-10 | v0.1-draft | Phase 2: §3, §5, §6 distilled from ai-design-skills `landing-page-design` | 2 |
| 2026-12-10 | v0.0 | Owner decisions recorded: brief decides, no Figma/iOS/Android appendices, MIT, rule IDs renamed `R-nnn` | 1 |

---

## Credits

taste.md is an original rewrite. It distills ideas, rules and thresholds from the projects below and does not reproduce their text. The full notices are in `CREDITS.md`.

- **Impeccable** by Paul Bakaus (Renaissance Geek, Inc.), https://github.com/pbakaus/impeccable, Apache-2.0, pinned at `bd7958fb`. Source for the modes, precedence, craft floor, refine moves, critique rubric, audit severities and the design-check rules.
- **AI Design Skills** by Elaya, https://github.com/elayadesign/ai-design-skills, MIT, © 2026 Elaya, pinned at `456d9e0`. Source for the landing-page build playbook and the visual-system defaults (§3, §5 and §6 are distilled from its `landing-page-design` skill; its `figma-designer` skill is not used).
- **taste-skill** by Leon Lin (Leonxlnx), https://github.com/Leonxlnx/taste-skill, MIT. Indirect lineage only: ai-design-skills' `landing-page-design` says it adapts content-realism and motion ideas from it.
- **Format:** `smolboon/smort` `smort.md`, the single-file layout this file follows. Not a design source.

No AGPL, noncommercial or use-restricted material is used. Impeccable's browser-extension assets (MPL-2.0 consent rules, OFL-1.1 fonts) and its iOS/Android references are excluded.
