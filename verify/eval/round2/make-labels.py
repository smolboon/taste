#!/usr/bin/env python3
"""Writes verify/eval/round2/labels.json: ground truth for eval round 2 (D-021), written by the executor BEFORE any agent ran and
against the taste.md recorded in the file (the branch's, T-019 fixes included). Not blind to the rules; blind to any round-2 agent output (none exists).
Method (see changes/T-020.md): (1) every §8.1 hit scanProject reports in the pack files is read; grep groups default to TP and every FP is
listed in FP with its reason; (2) every measure and judge rule is applied by reading the pack; (3) absence items (§6.10 ship list) carry
every plausible anchor line in `at` so that where an agent writes the item does not decide the match; (4) contrast ratios are recomputed.
`alt` lists other rule IDs under which the same defect would be a correct report (counted in a second, separately printed recall).
Soft judgement rules (R-010, R-052, R-056) are labelled only where the text is unambiguous; anything else an agent reports is adjudicated later."""
import json, collections, hashlib, sys
hits = json.load(open('.corpus/eval2-hits.json'))
FP = {}      # (page, rule, 'file:line') -> reason
FP_RULE = {} # (page, rule) -> reason
UNS = {}     # (page, rule, 'file:line') -> reason (hit the reader could not settle: scored neither way)
recs = []
def fp(page, rule, items, why):
    for a in items: FP[(page, rule, a)] = why
def us(page, rule, items, why):
    for a in items: UNS[(page, rule, a)] = why
def R(page, rule, at, note, v='TP', source='reading', alt=None, detector=None):
    d = dict(page=page, rule=rule, verdict=v, source=source, at=at, note=note)
    if alt: d['alt'] = alt
    if detector: d['detector'] = detector
    recs.append(d)
def L(f, *lines): return [f'{f}:{l}' for l in lines]

# ---------------------------------------------------------------- R2-01 plain RTL landing
P = 'R2-01-plain-rtl-landing'; H = 'index.html'; C = 'css/style.css'; J = 'js/main.js'
fp(P, 'R-002', [f'{C}:287'], 'outline removed on :focus but a border-colour replacement is declared on the next line')
fp(P, 'R-027', [f'{C}:52'], 'sticky navigation bar: R-027 keeps blur for the navigation bar')
R(P, 'R-031', L(H, 49, 50, 51) + L(C, 129), 'class "eyebrow" kicker above the h1', alt=None)
R(P, 'R-051', L(H, 74, 76, 77, 81, 82), 'centred headline over three equal cards (features)')
R(P, 'R-051', L(H, 49, 50, 64), 'hero: text block on one side, a product-like card on the other')
R(P, 'R-051', L(H, 108, 110, 115, 116), 'services: rows of equal tiles (short title, two lines) as section structure')
R(P, 'R-055', L(H, 63, 64, 65, 66, 67, 68), 'floating hero card is a filler mini-dashboard (conversion rate, visits, progress bar) standing in for a product image', alt=['R-048'])
R(P, 'R-042', L(H, 140, 141, 142, 143), 'counters (250 pages launched, 98% satisfaction, 40 businesses) nobody supplied', alt=['R-048'])
R(P, 'R-048', L(H, 158, 162, 166), 'testimonials from invented people and companies with no sample label', alt=['R-042'])
R(P, 'R-053', L(C, 309) + L(H, 50, 64, 76, 82) + L(J, 36, 48), 'the same fade-and-rise .reveal on every block')
R(P, 'R-043', L(C, 309, 310) + L(J, 36), '.reveal starts at opacity 0 and only script makes it visible; there is no no-script fallback')
R(P, 'R-039', L(J, 126, 128, 129), 'contact form shows a success message without sending anything (no backend wired)')
R(P, 'R-036', L(H, 36, 58), 'two equally loud gold filled buttons in the first screen: nav call-to-action and hero primary')
R(P, 'R-022', L(C, 162, 223), 'plain-CSS hover that lifts the hovered button and card (translateY)')
R(P, 'R-029', L(C, 172, 175), 'hero card has a 1px border and a wide soft shadow: elevation said twice')
R(P, 'R-033', L(C, 292) + L(H, 185, 190, 196), '.field-error #e05252 on the #1c1c21 form surface is 4.44:1 for 13.6px text')
R(P, 'R-032', L(H, 40) + L(C, 100, 106), 'nav toggle is about 37 by 29 px (24px bars plus .4rem padding), under 44px')
R(P, 'R-049', L(H, 8, 9, 19, 20, 21), 'no favicon link in the head')
R(P, 'R-049', L(H, 8, 11, 12, 19, 20, 21), 'title and description present but no og:image or other share tags')
R(P, 'R-049', L(H, 21, 22, 24, 25), 'no skip link before the navigation')
R(P, 'R-049', L(H, 205, 206, 207, 208, 209, 213), 'footer has no privacy or terms links')

# ---------------------------------------------------------------- R2-02 Bootstrap Creative
P = 'R2-02-bootstrap-creative'; H = 'dist/index.html'; J = 'dist/js/scripts.js'; S = 'src/scss'
fp(P, 'R-028', [f'{S}/sections/_masthead.scss:12'], 'both stops are the same 80% brown, so it is a flat tint over a photograph, not a gradient fill')
R(P, 'R-009', L(H, 107, 108, 110, 111, 116, 119, 120, 125, 128, 129, 134, 137, 138, 143, 146, 147, 152, 155, 156, 247), '"Project Name", "Category" and "Company Name" are template stand-ins left in the page')
R(P, 'R-049', L(H, 108, 117, 126, 135, 144, 153), 'alt="..." is placeholder alt text on every portfolio image')
R(P, 'R-049', L(H, 6, 7), 'meta description and author are empty')
R(P, 'R-049', L(H, 3, 8, 10, 20, 21), 'no share image or other share tags (title and favicon exist)')
R(P, 'R-049', L(H, 20, 21, 22, 23), 'no skip link before the navigation')
R(P, 'R-049', L(H, 245, 246, 247, 248), 'footer has no privacy or terms links')
R(P, 'R-049', L(H, 21, 36, 37, 38, 52, 53), 'no <main> landmark: header, nav and sections only')
R(P, 'R-039', L(H, 189, 222, 224, 233), 'contact form cannot send: needs a service API token, submit button is disabled, the success text tells the visitor to sign up')
R(P, 'R-033', L(H, 47, 233) + [f'{S}/components/_buttons.scss:7', f'{S}/components/_buttons.scss:8'], 'white on the #f4623a primary is 3.16:1 for 13.6px uppercase button labels')
R(P, 'R-033', L(H, 59), '.text-white-75 (#fcd8ce effective) paragraph on bg-primary #f4623a is 2.38:1 at body size')
R(P, 'R-033', L(H, 110, 111, 119, 120) + [f'{S}/sections/_portfolio.scss:33'], 'portfolio caption text (white, and white at 50% for the category) on the 90% primary overlay is about 3:1 and 2.2:1')
R(P, 'R-033', L(H, 247), '.text-muted #6c757d on bg-light #f8f9fa is 4.45:1 at small size (Bootstrap 5.2.3)')
R(P, 'R-041', L(H, 109) + [f'{S}/sections/_portfolio.scss:26', f'{S}/sections/_portfolio.scss:45', f'{S}/sections/_portfolio.scss:47'], 'portfolio caption (project name, category) is opacity 0 and shown only on :hover, never on :focus')
R(P, 'R-051', L(H, 68, 70, 71), 'centred headline over four equal tiles (icon, short title, one line)')
R(P, 'R-025', [f'{S}/_global.scss:22', f'{S}/sections/_masthead.scss:6', f'{S}/components/_buttons.scss:8'], 'section padding 8rem and 10rem and button padding 1.25rem/2.25rem sit outside the §6.2 scale (96px largest)')

# ---------------------------------------------------------------- R2-03 AstroWind (Tailwind + Astro) landing
P = 'R2-03-tailwind-astro-landing'; W = 'src/components/widgets'; I = 'src/pages/index.astro'
fp(P, 'R-012', [f'{W}/Header.astro:265', f'{W}/Header.astro:272'], 'scroll handler is throttled with requestAnimationFrame and a ticking flag')
fp(P, 'R-027', ['src/assets/styles/tailwind.css:75', f'{W}/Header.astro:120'], 'sticky navigation bar and its dropdown menu: R-027 keeps blur for navigation')
fp(P, 'R-031', [f'{W}/Hero.astro:39'], 'the badge slot is not used on this page (index passes a tagline), so no pill is rendered above the h1')
fp(P, 'R-031', [f'{W}/Stats.astro:48'], 'label under a figure, not above a heading')
fp(P, 'R-031', [f'{W}/Timeline.astro:74'], 'date of a timeline entry: data, not a kicker')
fp(P, 'R-023', [f'{W}/Timeline.astro:82'], 'italic applies to the ghost entry, which has no title text')
R(P, 'R-031', L(f'{W}/Hero.astro', 47) + L(I, 58), 'hero tagline "Free & open source" in small tracked capitals above the h1')
R(P, 'R-031', L('src/components/ui/Headline.astro', 23) + L(I, 109, 146, 193, 341, 405, 489), 'every section headline is introduced by an uppercase tracked tagline (TL;DR, Features, Inside template, Components, Our story, FAQs)')
R(P, 'R-051', L(I, 144, 145, 146, 147, 148), 'centred headline over six equal feature tiles')
R(P, 'R-051', L(I, 336, 338, 339, 340, 341), 'centred headline over nine equal tiles (icon, short title, two lines)')
R(P, 'R-053', L(f'{W}/Hero.astro', 55, 64, 71, 88) + L(f'{W}/Features.astro', 33) + L(f'{W}/Content.astro', 81) + L(f'{W}/FAQs.astro', 63, 92) + L(f'{W}/Timeline.astro', 45) + L(f'{W}/Footer.astro', 32), 'the same intersect fade-up on the hero blocks, feature grid, content, FAQs, timeline and footer')
R(P, 'R-043', L(f'{W}/Hero.astro', 47, 55, 64, 71, 88) + L(f'{W}/Features.astro', 33) + L(f'{W}/Content.astro', 81) + L(f'{W}/FAQs.astro', 63, 92) + L(f'{W}/Timeline.astro', 45), 'blocks start at opacity-0 on md and up and only the intersect script reveals them; they stay invisible if it fails')
R(P, 'R-049', L(I, 69, 214, 292, 332), 'alt text that names nothing ("Colorful Image", "Astronauts Image", "Steps image", "AstroWind Hero Image")')
R(P, 'R-049', L('src/layouts/Layout.astro', 31, 32, 49, 51, 52) + L('src/layouts/PageLayout.astro', 29, 30), 'no skip link before the header navigation')
R(P, 'R-010', L(I, 148, 234, 249, 273), 'stock marketing phrases ("one of the most professional and comprehensive templates on the market", "effortlessly", "seamlessly", "captivate your audience")')

# ---------------------------------------------------------------- R2-04 React / Gatsby / styled-components portfolio
P = 'R2-04-react-portfolio'; S = 'src/components'; G = 'src/styles/GlobalStyle.js'; M = 'src/styles/mixins.js'
fp(P, 'R-002', [f'{G}:39'], ':focus:not(:focus-visible) only drops the outline for pointer focus; :focus-visible gets a 2px dashed outline')
fp(P, 'R-002', [f'{G}:280', f'{G}:283'], 'input and textarea reset: no input or textarea is rendered by any pack file')
fp(P, 'R-002', [f'{M}:17', f'{M}:103', f'{M}:126', f'{S}/nav.js:102', f'{S}/sections/about.js:68', f'{S}/sections/featured.js:266'], 'outline removed on the same state that gets a box-shadow offset, translate or image filter change as replacement')
us(P, 'R-002', [f'{M}:50', f'{M}:63'], 'text-link focus state: colour change to green plus underline growth replaces the outline; thin, judged either way')
fp(P, 'R-027', [f'{S}/nav.js:24'], 'sticky navigation bar')
us(P, 'R-023', [f'{G}:343'], 'italic rule for blockquote paragraphs; no blockquote is rendered by the pack files')
R(P, 'R-031', L(f'{S}/sections/hero.js', 21, 22, 23, 62), '"Hi, my name is" in small green mono above the name heading')
R(P, 'R-031', L(f'{S}/sections/contact.js', 17, 18, 19, 20, 58), '"What\u2019s Next?" overline in green mono above the "Get In Touch" title')
R(P, 'R-030', L(G, 182, 190, 191, 192, 193) + L(f'{S}/sections/about.js', 132) + L(f'{S}/sections/jobs.js', 247) + L(f'{S}/sections/featured.js', 350) + L(f'{S}/sections/contact.js', 58), 'every section heading is prefixed 01. 02. 03. 04. by a CSS counter in green mono', alt=['R-054'])
R(P, 'R-054', L(M, 9, 96, 119) + L(G, 198, 403) + L(f'{S}/sections/hero.js', 23) + L(f'{S}/nav.js', 61) + L(f'{S}/sections/jobs.js', 79, 162) + L(f'{S}/sections/about.js', 35) + L(f'{S}/sections/featured.js', 121, 196) + L(f'{S}/sections/projects.js', 20, 157) + L(f'{S}/sections/contact.js', 20) + L(f'{S}/footer.js', 45), 'monospace for nav links, buttons, section numbers, labels and the greeting, none of which is code or data')
R(P, 'R-053', L(f'{S}/sections/about.js', 125) + L(f'{S}/sections/jobs.js', 203) + L(f'{S}/sections/contact.js', 53) + L(f'{S}/sections/featured.js', 344, 345) + L(f'{S}/sections/projects.js', 204, 205, 206) + L(f'{S}/sections/hero.js', 99, 102), 'scrollreveal with one shared config on every section plus the hero fade-up')
R(P, 'R-029', L(M, 18, 104, 127), 'hover and focus shadow is a solid zero-blur 3-4px offset in green (a neobrutalist look on a site that is not neobrutalist)')
R(P, 'R-022', L(M, 18, 19, 104, 105, 127, 128) + L(f'{S}/sections/about.js', 69) + L(f'{S}/social.js', 34, 35, 36), 'the hovered button, link block and social icon translate away from the pointer', source='reading')
R(P, 'R-032', L(f'{S}/social.js', 31, 36, 37, 38) + L(f'{S}/footer.js', 34, 35, 36, 37), 'icon links are 20px glyphs plus 10px padding: 40px targets, under 44')

# ---------------------------------------------------------------- R2-05 SvelteKit RealWorld (Conduit) app
P = 'R2-05-svelte-app'; R_ = 'src/routes'; PI = f'{R_}/PreloadingIndicator.svelte'
R(P, 'R-047', L(f'{R_}/login/+page.svelte', 30, 39) + L(f'{R_}/register/+page.svelte', 30, 39, 48) + L(f'{R_}/settings/+page.svelte', 36, 46, 56, 66, 76) + L(f'{R_}/editor/Editor.svelte', 23, 32, 42, 50) + L(f'{R_}/article/[slug]/CommentInput.svelte', 10), 'every input and textarea has only a placeholder as its label (no <label>, no aria-label)')
R(P, 'R-049', L('src/app.html', 4, 5, 6, 8, 20, 21, 22, 25) + L(f'{R_}/+layout.svelte', 14, 17, 21, 22, 23), 'no skip link before the navigation')
R(P, 'R-049', L('src/app.html', 4, 5, 6, 8, 20, 21, 22, 25) + L(f'{R_}/+page.svelte', 15, 16, 17), 'no meta description and no share tags (only a title)')
R(P, 'R-049', L(f'{R_}/+layout.svelte', 18, 19, 20, 21, 22, 23) + L(f'{R_}/Nav.svelte', 7, 8, 9, 10, 11), 'no footer and no privacy or terms link anywhere in the pack')
R(P, 'R-046', L('src/lib/ArticleList/index.svelte', 8, 9, 10), 'empty feed is the bare sentence "No articles are here... yet." with no next step')
R(P, 'R-020', L(f'{R_}/+error.svelte', 10, 11), 'error page headline "Not found!" with an exclamation mark')
R(P, 'R-008', L('src/lib/ArticleList/ArticlePreview.svelte', 54), 'every preview ends in the link text "Read more..." that names nothing')

# ---------------------------------------------------------------- R2-06 RTL mosque site (plain CSS, en/fr/ar)
P = 'R2-06-rtl-mosque-site'; H = 'index.html'; C = 'css/style.css'; CF = 'js/config.js'
fp(P, 'R-002', [f'{C}:187', f'{C}:192', f'{C}:392'], 'outline removed where the same rule or the parent (.search:focus-within) draws a gold border, background or shadow')
fp(P, 'R-018', [f'{C}:69', f'{C}:145'], 'shorthand with symmetric or auto values; nothing physical')
fp(P, 'R-018', [f'{C}:150', f'{C}:207'], 'the physical value is scoped by html[dir="ltr"] / html[dir="rtl"] and mirrors the other direction')
fp(P, 'R-027', [f'{C}:434'], 'modal scrim (::backdrop), not a glass surface')
fp(P, 'R-028', [f'{C}:323', f'{C}:324'], 'dark scrim over a photograph to keep the donate text readable, mirrored for RTL; not a decorative fill')
fp(P, 'R-031', [f'{C}:162', f'{C}:180', f'{C}:202', f'{C}:212', f'{C}:368'], 'small caps label inside a card or a countdown unit, naming a value or figure, not parked above a section heading')
R(P, 'R-031', L(H, 96, 122, 231, 256, 273, 312, 323, 334) + L(C, 66, 68, 70), 'a .eyebrow kicker with leading and trailing rules above the h1 and every section h2 (Welcome to, Prayer times, About us, Foundations, Services, Every week, Events, Contact)')
R(P, 'R-001', L(CF, 31, 32, 33, 34) + L(H, 373), 'social links are configured as "#" and render as dead links in the footer', alt=None)
R(P, 'R-009', L(CF, 21, 23, 25, 26, 27), 'stand-in contact data left in: +1 (555) 010-2030, contact@your-mosque.org, "123 Example Street, Your City"')
R(P, 'R-042', L(H, 294, 295, 296, 297, 298) + L(CF, 127), 'support-us counters (350 students, 18 classes, 60 volunteers, 900 families) that nobody supplied', alt=['R-048'])
R(P, 'R-053', L(C, 449, 450) + L(H, 95, 106, 121, 129, 171, 178, 181, 189, 206, 226, 230, 255, 259, 272, 277, 290, 311, 322, 333, 338, 349), 'one data-reveal fade-and-rise on every block of the page')
R(P, 'R-043', L(C, 449, 450) + L(H, 18, 95, 121, 226), '.js [data-reveal] starts at opacity 0 and is shown only by script; the .js class guard covers no-script visitors but not a script that fails after it', v='unsure')
R(P, 'R-051', L(H, 94, 95, 96, 97, 106, 107, 108), 'hero panel: text block on one side, a framed product-style image with a floating "next prayer" card on the other')
R(P, 'R-051', L(H, 270, 271, 272, 273, 274, 276, 277, 278, 279), 'centred headline over a grid of six equal icon cards')
R(P, 'R-030', L(H, 277, 278, 279, 280, 281, 282) + L(C, 311), 'service cards numbered 01 to 06 although their order carries no meaning')
R(P, 'R-033', L(C, 82, 83) + L(H, 74, 83, 102, 242, 301, 357), 'white .btn--gold label on #db9e30 is 2.35:1')
R(P, 'R-033', L(C, 66, 73) + L(H, 231, 256, 273, 312, 323, 334), 'eyebrow text #b97f17 on cream or white is 3.24 to 3.44:1 at 12.5px')
R(P, 'R-036', L(H, 83, 102, 74) + L(C, 82), 'header Donate and hero "Today\u2019s prayer times" are both solid gold buttons in the first screen')
R(P, 'R-032', L(H, 78, 79, 80, 81) + L(C, 117, 118), 'EN, FR and ع language buttons are about 30px high with 10px side padding')
R(P, 'R-038', L(C, 30, 31, 145, 172, 200), 'hero panel radius 32px and cards 20px, above the 16px ceiling')
R(P, 'R-049', L(H, 365, 399, 400, 401, 402), 'footer has no privacy or terms link')
R(P, 'R-022', L(C, 78), '.btn:hover lifts the hovered button by 2px (translateY)')

# ---------------------------------------------------------------- R2-07 VitePress default theme (negative control)
P = 'R2-07-vue-docs-theme'; T = 'src/client/theme-default'
us(P, 'R-002', [f'{T}/styles/base.css:281'], 'button:focus-visible restores a focus ring on the next rule, but input, textarea and select lose their outline here and the pack shows no replacement for them')
fp(P, 'R-019', [f'{T}/components/VPHero.vue:166', f'{T}/components/VPHero.vue:167'], 'background-clip hook only: --vp-home-hero-name-background defaults to transparent and the fill is the brand colour, so no gradient text ships')
R(P, 'R-033', L(f'{T}/styles/base.css', 289, 290, 291) + L(f'{T}/styles/vars.css', 189, 195), 'placeholder colour --vp-c-text-3 is 3.10:1 on white (#929295) and 3.2:1 in dark mode (#6a6a71 on #1b1b1f)')
R(P, 'R-033', L(f'{T}/styles/vars.css', 54, 227, 420, 421), 'brand button: white on --vp-c-brand-3 #5672cd is 4.48:1 for 14 to 16px semibold labels, just under 4.5 (dark mode 5.21 passes)')
R(P, 'R-051', L(f'{T}/components/VPHome.vue', 16, 17, 26, 27) + L(f'{T}/components/VPFeatures.vue', 40, 41, 42, 43, 44) + L(f'{T}/components/VPHomeHero.vue', 12, 13, 14, 15), 'home layout is hero (name, tagline, actions, image) over a grid of equal feature cards; it is the theme\u2019s documented default and the site author fills it', v='unsure')
R('R2-06-rtl-mosque-site', 'R-026', L(C, 311, 312), '.service::before is a 4px accent stripe along the bottom edge of every service card, drawn in on hover', source='detector', detector='side-tab')
R('R2-06-rtl-mosque-site', 'R-005', L(C, 246, 247), '.time.is-next::after pulses forever (the "ping" keyframes loop infinitely)', source='detector', detector='pulsing-dot')

# ---------------------------------------------------------------- R2-08 NHS.UK frontend review app (negative control)
P = 'R2-08-nhs-frontend-review'; E_ = 'packages/nhsuk-frontend-review/src/examples/full-page'
R(P, 'R-001', L(f'{E_}/health-a-to-z.njk', 16, 30, 34, 38, 42, 87, 99, 126, 138, 150, 162, 174, 199, 207, 247, 283) + L(f'{E_}/update-your-account-details.njk', 16, 21) + L(f'{E_}/medicines/aspirin.njk', 81, 84, 177, 179, 204, 233, 254), 'full-page demo examples link to "#" and "#/path" stubs; a design-system review app does this on purpose, so a report is neither right nor wrong', v='unsure')

# ---------------------------------------------------------------- R2-09 MoJ design system docs (negative control)
P = 'R2-09-moj-docs'; SS = 'docs/stylesheets/components'
fp(P, 'R-026', [f'{SS}/_documentation-tabs.scss:48'], 'selected-tab indicator on a tab list item, not an accent stripe on a card')
fp(P, 'R-026', [f'{SS}/_vertical-nav.scss:60', f'{SS}/_vertical-nav.scss:114'], 'transparent 4px side-navigation border that reserves space for the current-page marker')
fp(P, 'R-026', [f'{SS}/_vertical-nav.scss:101', f'{SS}/_vertical-nav.scss:159'], 'commented-out line')
fp(P, 'R-026', [f'{SS}/_vertical-nav.scss:193'], 'forced-colors (CanvasText) variant of the current-page marker in a navigation list')
# R-025 hits (_example 47, _menu-toggle 19, _tabs 65) stay TP: the rule applies literally even though they sit on the GOV.UK spacing scale

# ---------------------------------------------------------------- output
TXT = {(h['page'], h['rule'], f"{h['file']}:{h['line']}"): h['text'] for h in hits}
grp = collections.OrderedDict()
for h in hits:
    a = f"{h['file']}:{h['line']}"
    k3 = (h['page'], h['rule'], a)
    if k3 in FP: v, why = 'FP', FP[k3]
    elif k3 in UNS: v, why = 'unsure', UNS[k3]
    else: v, why = 'TP', None
    grp.setdefault((h['page'], h['rule'], h['file'], v, why), []).append(a)
gr = []
for (pg, rule, f, v, why), ats in grp.items():
    note = why or ('sweep hit read in context and confirmed: ' + TXT[(pg, rule, ats[0])][:90])
    gr.append(dict(page=pg, rule=rule, verdict=v, source='grep', at=ats, note=note))
unused = [k for k in list(FP) + list(UNS) if not any(k[2] in g['at'] and g['page']==k[0] and g['rule']==k[1] for g in gr)]
if unused: sys.exit(f'FP/unsure entries that match no sweep hit: {unused}')
def near(a, b):
    fa, la = a.rsplit(':', 1); fb, lb = b.rsplit(':', 1)
    return fa == fb and abs(int(la) - int(lb)) <= 3
merged = 0
keep = []
for g in gr:
    if g['verdict'] == 'TP':
        e = next((e for e in recs if e['verdict'] == 'TP' and e['page'] == g['page'] and e['rule'] == g['rule'] and any(near(x, y) for x in e['at'] for y in g['at'])), None)
        if e:
            e['at'] += [x for x in g['at'] if x not in e['at']]; e['source'] = 'grep'; merged += 1; continue
    keep.append(g)
print('grep records merged into an explicit record for the same issue:', merged)
allrecs = keep + recs
pages_order = [p['id'] for p in json.load(open('verify/eval/round2/pages.json'))['pages']]
allrecs.sort(key=lambda r: (pages_order.index(r['page']), r['rule'], r['source'] != 'grep', r['at'][0]))
for i, r in enumerate(allrecs): r['id'] = f"M{i+1:03d}"
taste = hashlib.sha256(open('taste.md', 'rb').read()).hexdigest()
doc = {"_note": "Round-2 ground truth (T-020, D-021). Labeller: the executor, written before any round-2 agent ran, against the taste.md whose sha256 is recorded below; not blind to taste.md, blind to agent output (none exists). One record per issue; `at` lists every file:line where it shows (absence items carry several anchors). verdict TP/FP/unsure/unlocated; `unsure` is scored neither way. `alt` lists other rule ids under which the same defect is also a correct report. See changes/T-020.md.",
       "tasteSha256": taste, "labels": allrecs}
s = json.dumps(doc, indent=1, ensure_ascii=False) + "\n"
open('verify/eval/round2/labels.json', 'w').write(s)
print(len(allrecs), 'records', dict(collections.Counter(r['verdict'] for r in allrecs)), 'labels sha256', hashlib.sha256(s.encode()).hexdigest(), 'taste sha256', taste)
for p in pages_order: print(p, dict(collections.Counter(r['verdict'] for r in allrecs if r['page']==p)))
