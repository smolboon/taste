#!/usr/bin/env python3
"""Writes verify/eval/labels.json: ground truth for the Phase 5 eval, written by the executor BEFORE any agent output existed.
Grep records come from the §8.1 hits that scanProject reports in the pack files (.corpus/eval-hits.json, made by
verify/eval/hits.mjs); each group (page, rule, file, verdict) is one issue. Reading and detector records are typed in below.
Default verdict for a grep hit is TP; every FP is listed in FP with its reason."""
import json, collections, hashlib
hits = json.load(open('.corpus/eval-hits.json'))
FP = {  # (page, rule, file:line) -> reason
 **{('P3-rtl-shoe-store','R-018',f'style.css:{l}'): r for l, r in [(87,'left:50% with translateX(-50%) centres; no reading side'),(302,'symmetric four-value padding')]},
 **{('P4-rtl-resume','R-018',a): r for a, r in [('src/main.js:82','IntersectionObserver rootMargin, not CSS'),('src/main.js:116','IntersectionObserver rootMargin, not CSS'),('src/style.css:89','decorative background orb; no reading side'),('src/style.css:95','decorative background orb'),('src/style.css:101','decorative background orb')]},
 ('P4-rtl-resume','R-027','src/style.css:110'): 'navigation bar: R-027 keeps blur for the navigation bar',
 ('P4-rtl-resume','R-027','src/style.css:146'): 'mobile navigation menu',
 ('P5-plain-portfolio','R-002','assets/css/style.css:1162'): '.form-input:focus sets a border colour four lines below (replacement exists)',
 ('P5-plain-portfolio','R-027','assets/css/style.css:463'): 'bottom navigation bar',
 ('P5-plain-portfolio','R-028','assets/css/style.css:51'): 'used only for a 3px title bar and 6px timeline dots (divider-size decoration)',
 ('P8-tailwind-react-starter','R-002','components/home/component-grid.tsx:50'): 'a non-focusable div (cursor-default); nothing to lose',
 ('P8-tailwind-react-starter','R-027','components/layout/navbar.tsx:17'): 'navigation bar',
}
FP_RULE = {('P7-angular-app','R-003'): 'Angular interpolation, filled by the framework',
           ('P9-negative-control','R-003'): 'Nunjucks variable, filled at build'}
groups = collections.OrderedDict()
for h in hits:
    at = f"{h['file']}:{h['line']}"
    why = FP.get((h['page'], h['rule'], at)) or FP_RULE.get((h['page'], h['rule']))
    v = 'FP' if why else 'TP'
    k = (h['page'], h['rule'], h['file'], v, why or '')
    groups.setdefault(k, []).append(at)
recs = []
for (page, rule, f, v, why), at in groups.items():
    recs.append(dict(page=page, rule=rule, verdict=v, source='grep', at=at, note=why or 'reported §8.1 hit, read and confirmed'))
def R(page, rule, at, note, v='TP', source='reading', detector=None):
    recs.append(dict(page=page, rule=rule, verdict=v, source=source, at=at, note=note, **({'detector': detector} if detector else {})))
P1='P1-tailwind-landing'; f='index.html'
R(P1,'R-002',[f'{f}:{l}' for l in (41,62,82,454,476,498,532,555,578,619)],'focus:outline-none with focus:shadow-outline, which Tailwind 2.2.19 (the CDN build loaded) does not define: no visible focus. The grep clear accepts it')
R(P1,'R-031',[f'{f}:75'],'small uppercase "What business are you?" parked above the h1')
R(P1,'R-031',[f'{f}:{l}' for l in (442,464,486)],'"xGETTING STARTED" kicker above each card title')
R(P1,'R-009',[f'{f}:{l}' for l in (77,80,617)],'"Main Hero Message to sell yourself!", "Sub-hero message…": template filler copy')
R(P1,'R-009',[f'{f}:{l}' for l in (114,433,611)],'section headings "Title" and "Call to Action": filler')
R(P1,'R-009',[f'{f}:{l}' for l in (521,522,523,543,544,545,546,551,567,568,569,574)],'pricing rows "Thing" and price "£x.99": filler')
R(P1,'R-039',[f'{f}:82',f'{f}:83'],'hero "Subscribe" button with no handler, form or link')
R(P1,'R-008',[f'{f}:{l}' for l in (64,455,477,499,620)],'buttons labelled "Action"/"Action!" name no action')
R(P1,'R-049',[f'{f}:88'],'hero image without alt')
R(P1,'R-057',[f'{f}:538',f'{f}:539'],'shadowed pricing card inside a shadowed column', source='detector', detector='nested-cards')
R(P1,'none',[f'{f}:0'],'detector flat-type-hierarchy: static read misses the CDN Tailwind sizes (h1 is text-5xl)', v='FP', source='detector', detector='flat-type-hierarchy')
P2='P2-bootstrap-agency'; f='dist/index.html'
R(P2,'R-001',[f'{f}:{l}' for l in (258,259,260,268,269,270,278,279,280)],'team social links href="#!" go nowhere (the R-001 pattern does not match "#!")')
R(P2,'R-001',[f'{f}:{l}' for l in (294,297,300,303)],'client-logo links href="#!"')
R(P2,'R-001',[f'{f}:{l}' for l in (378,379,380,383,384)],'footer social, Privacy Policy and Terms links href="#!"')
R(P2,'R-049',[f'{f}:{l}' for l in (23,97,112,127,142,157,172,192,202,212,222,255,265,275,294,402,437,472,507,542,577)],'alt="..." is a placeholder, not alt text')
R(P2,'R-047',[f'{f}:{l}' for l in (327,332,338,345)],'contact inputs labelled only by placeholder')
R(P2,'R-042',[f'{f}:{l}' for l in (294,297,300,303)],'Microsoft, Google, Facebook, IBM logos as clients: claims nobody supplied')
R(P2,'R-031',[f'{f}:42'],'"Welcome To Our Studio!" small italic line above the masthead heading')
R(P2,'R-039',[f'{f}:322',f'{f}:368'],'contact form needs an API token it does not have (data-sb-form-api-token="API_TOKEN"); the send button is disabled')
R(P2,'none',['src/scss/variables/_typography.scss:30'],'detector overused-font Montserrat: not on the §4.2 reflex list, so no §8 rule covers it', source='detector', detector='overused-font')
P3='P3-rtl-shoe-store'
R(P3,'R-047',[f'index.html:{l}' for l in (124,125,126)],'contact inputs labelled only by placeholder')
R(P3,'R-039',[f'index.html:{l}' for l in (55,64,73,83,122,127)],'"order" buttons have no handler; the contact form posts to "#"')
R(P3,'R-033',['index.html:103','style.css:291'],'stat numbers #2d68c4 on #1f2937, about 2.9:1 for large text', source='detector', detector='low-contrast')
R(P3,'R-033',['index.html:33','style.css:375','style.css:378'],'button hover: whitesmoke on cornflowerblue, under 3:1', source='detector', detector='low-contrast')
R(P3,'R-029',['style.css:188','index.html:50','index.html:59','index.html:68','index.html:77'],'lime-tinted glow shadow on every product card', source='detector', detector='dark-glow')
R(P3,'R-022',['style.css:193','style.css:244','style.css:372'],'plain-CSS hover that scales or lifts the hovered card/button (pattern is Tailwind-only; §8 says read these by eye)')
R(P3,'R-038',['style.css:187'],'cards with 20px radius (above 16px)')
R(P3,'none',['index.html:119'],'detector cramped-padding on the contact section: not covered by a §8 rule', v='unsure', source='detector', detector='cramped-padding')
P4='P4-rtl-resume'
R(P4,'R-043',[f'index.html:{l}' for l in (30,31,32,33,34)],'every section is empty until main.js renders it')
R(P4,'R-012',['src/main.js:58','src/main.js:59'],'window scroll listener without a frame throttle (call split over lines, so the pattern misses it)')
R(P4,'R-031',[f'src/sections/render.js:{l}' for l in (125,167,204)],'section-badge label above each h2')
R(P4,'R-031',['src/sections/render.js:35'],'"سلام، من" small line above the h1')
R(P4,'R-053',['src/main.js:102','src/main.js:120','src/style.css:307'],'one fade-up reveal on every block (.reveal)')
P5='P5-plain-portfolio'
R(P5,'R-047',[f'index.html:{l}' for l in (1161,1163,1166)],'contact inputs labelled only by placeholder')
R(P5,'R-039',['index.html:1158'],'contact form action="#": the main action goes nowhere')
R(P5,'R-033',['index.html:968','assets/css/style.css:69','assets/css/style.css:1090'],'light-gray-70 text on jet, 4.4:1 (body text needs 4.5)', source='detector', detector='low-contrast')
R(P5,'R-057',['index.html:0'],'detector nested-cards (no line given)', source='detector', detector='nested-cards', v='unlocated')
R(P5,'none',['index.html:0'],'detector skipped-heading h3 to h5: no §8 rule', source='detector', detector='skipped-heading')
P6='P6-react-landing'
R(P6,'R-001',['src/templates/Hero.tsx:20'],'"Sign in" links to "/" (home): goes nowhere it names')
R(P6,'R-001',[f'src/templates/Footer.tsx:{l}' for l in (15,21,27,33,39,45,51,60,63,66)],'footer social icons and Home/About/Docs all link to "/"')
P7='P7-angular-app'; a='src/app/'
R(P7,'R-047',[a+f'core/auth/auth.component.html:{l}' for l in (23,33,42)],'sign-in inputs labelled only by placeholder')
R(P7,'R-047',[a+f'features/settings/settings.component.html:{l}' for l in (15,25,35,46,56)],'settings inputs labelled only by placeholder')
R(P7,'R-047',[a+f'features/article/pages/editor/editor.component.html:{l}' for l in (15,25,35,44)],'editor inputs labelled only by placeholder')
R(P7,'R-049',[a+'core/layout/header.component.html:47',a+'features/article/pages/article/article.component.html:106',a+'features/article/components/article-meta.component.ts:12',a+'features/article/components/article-comment.component.ts:22'],'user images without alt')
R(P7,'R-041',[a+'features/article/pages/editor/editor.component.html:51'],'tag remove is a click handler on an <i>: not reachable by keyboard')
R(P7,'R-046',[a+'features/article/components/article-list.component.ts:38'],'bare "No articles are here... yet." empty state')
P8='P8-tailwind-react-starter'
R(P8,'R-031',['app/page.tsx:33','app/page.tsx:37'],'"Introducing Precedent" pill above the h1')
by = collections.Counter((r['page'], r['verdict']) for r in recs)
# detector cross-references onto grep records
for r in recs:
    if r['page']==P4 and r['rule']=='R-019': r['detector']='gradient-text'
    if r['page']==P4 and r['rule']=='R-028' and 'src/style.css:68' in r['at']: r['detector']='codex-grid-background'; r['at'].append('src/style.css:65')
    if r['page']==P8 and r['rule']=='R-019': r['detector']='gradient-text'
    if r['page']==P8 and r['rule']=='R-028': r['detector']='ai-color-palette'
for i, r in enumerate(recs): r['id'] = f"L{i+1:03d}"
doc = {"_note": "Phase 5 ground truth (T-018). Labeller: the executor, blind to agent output, not blind to taste.md. One record per issue; `at` lists every file:line where it shows. verdict TP/FP; 'unsure' and 'unlocated' are excluded from the metrics. rule 'none' = a real or claimed issue no §8 rule covers. Written before any agent run.", "labels": recs}
s = json.dumps(doc, indent=1, ensure_ascii=False) + "\n"
open('verify/eval/labels.json','w').write(s)
print(len(recs), 'records;', dict(collections.Counter(r['verdict'] for r in recs)), 'sha256', hashlib.sha256(s.encode()).hexdigest())
for p in sorted({r['page'] for r in recs}): print(p, dict(collections.Counter(r['verdict'] for r in recs if r['page']==p)))
