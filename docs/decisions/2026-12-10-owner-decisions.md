# Owner decisions, 2026-12-10 (after the Phase 1 audit)

Source: the owner approved all recommended defaults (relayed to the Taste executor on 2026-12-10, about 22:00 Europe/Amsterdam). Items 1 to 6 are the approvals; D-006 and D-007 are agent decisions that need the owner's confirmation.

| ID | Decision | Status |
|---|---|---|
| D-002 | When the two sources disagree, the project brief decides. taste.md supplies sensible fallback `default` values; only a small set of hard prohibitions is tagged `ban`. Resolves Q-01. | approved |
| D-003 | License of taste: MIT. Apache-2.0 section 4 notices stay in `CREDITS.md` and `licenses/`. Resolves Q-03. | approved |
| D-004 | No Figma, iOS or Android appendices. `figma-designer` is not distilled; the only overlap is a few general facts it shares with `landing-page-design` (type scale, named text styles, WCAG large-text contrast), used in §6.1. Resolves Q-02. | approved |
| D-005 | Keep the optional hint "if impeccable is installed, run `npx impeccable detect <path>`". Resolves Q-04. | approved |
| D-008 | One draft PR per phase. Phase PRs are stacked: each targets the previous phase branch and is retargeted to `main` after its base merges. Only the owner merges. | approved |
| D-009 | Branches: `main` was created from the empty root commit `365a9ca` (the repo had no commits) and made the default branch; PR #1 retargeted to `main`; `bootstrap/empty-base` deleted. After that, nothing is pushed to `main` directly. | approved, done 2026-12-10 |
| D-006 | The loop docs stay on the dev-loop-setup template 2026-11-20.v2 instead of upgrading to smolboon/smort template 2026-12-03.v17. Reason: v17 is a different system (`A0`/`A1` approval classes, a `smort/dev` staging branch, 8 audit domains instead of 25) driven by about 500 KB of Python scripts; adopting only its docs would leave every check "script missing", and its staging flow conflicts with decision D-008. Web-only template sections were trimmed instead (AGENTS.md 27.8 KB to 23.3 KB). Revisit when `scripts/verify/*` is built (T-006). | proposed (owner confirms) |
| D-007 | Design-rule IDs are `R-nnn` (task IDs stay `T-nnn`). | done |

## D-011 No size cap (owner, 2026-12-10)

There is no size cap on `taste.md`. Size is reported only (`scripts/check-size.mjs` always exits 0 for an existing file) and is never a reason to cut content. Supersedes the 45-60 KB target, the 70 KB ceiling and the per-phase budgets (25 KB, 45 KB, 10 KB for §8).

## D-006 (ASSUMED, pending owner confirmation, recorded 2026-12-10, Phase 3)

Stay on the current lighter loop template (dev-loop-setup v2); no upgrade to smort v17. Assumed at the parent's instruction while the owner has not confirmed. Revisit in T-006.

## D-010 Paraphrase report (Phase 3)

`scripts/check-paraphrase.mjs` measures per-passage 5-gram density (d5) and stemmed content-word overlap with the closest upstream passage (cw). Phase 3 numbers: document d5 1.3%, max passage d5 21.4%, max cw 85% (factual lists). Limits: document 3%, passage d5 35%, cw 85%. Known gap: a deliberate close paraphrase of an impeccable paragraph planted in a scratch copy PASSED both this and the 8-word check. CI therefore runs it as a report only (`continue-on-error`), not as a gate, until the method is improved.

**Superseded by D-012.** `check-paraphrase.mjs` was removed in the Phase 3 fix pass.

## D-012 Sentence-level paraphrase gate (Phase 3 fix pass, after the independent review)

Adopted the reviewer's sentence-aligned content-word LCS scorer (`scripts/sentence-lcs.mjs`) as a blocking CI gate (`scripts/check-paraphrase-gate.mjs`): Tier A flags a taste unit with >= 8 content words when lcs >= 5, cov >= 0.5 and dice >= 0.40 against its closest upstream unit. The gate fails on any flagged unit not on `verify/ratchet.json` (max now 0, may only fall), and on any section where > 35% of units match on a softer line with >= 60% monotone alignment to one upstream file. Fact lines (typeface and emblem name lists) are exempted by exact text in `verify/fact-lines.json`, each with a reason. The planted fixture `verify/planted-paraphrases.json` (16 positives, 14 negatives, written by the reviewer) is asserted in CI: Tier A catches 5/16 with 0/14 false positives, and a negative control that plants the caught positives into a copy of taste.md must fail. Tier B (MiniLM embeddings, `scripts/paraphrase-embed.py`, 8/16 caught, 0/14 FP) runs as a non-blocking CI job. Known limit: heavy paraphrases (about 6/16) pass both tiers; a human or second-agent read remains part of review.

## D-013 Repo meta out of taste.md; license notices in (Phase 3 fix pass)

taste.md no longer carries size, status, provenance chatter or the handoff log; the changelog lives in `CHANGELOG.md`. §11 is now "Credits and license notices": attribution, the Apache-2.0 §4(b) change notice, a §4(d) NOTICE statement, and the full MIT (ai-design-skills, taste-skill) and Apache-2.0 texts between `license-text` markers. `check-overlap.mjs` verifies each license block equals its file in `licenses/` byte for byte and caps the remaining excluded prose at 4,000 B. Impeccable's copyright: its NOTICE.md lists only excluded third-party parts. **Correction (Phase 3 re-review, 2026-12-10):** this record first said its LICENSE has no copyright line. That was false: line 179 of `LICENSE` at the pinned commit, in the appendix after the terms, reads "Copyright 2025 Paul Bakaus". §11 and CREDITS.md now state that notice. "Renaissance Geek, Inc." stays removed (not in the pinned sources).

## D-014 §8 rules table; §2.3 folded into it (Phase 4)

§8 holds 58 numbered rules (`R-001` to `R-058`) in three subsections by method (8.1 `grep`, 8.2 `measure`, 8.3 `judge`), sorted by severity, then area, then name, so the order is taste's sweep order and follows no upstream list (second review, §8 avoid list). Each row with what to look for, how to check, method (`grep`, `measure`, `judge`), severity (P0-P3, as §9.6) and fix. The §2.3 craft floor no longer carries its own rows: it is a one-table index by area listing the rule IDs, so no rule is written twice. Every grep, measure and judge row carries taste's own detection recipe (a pattern, a threshold or a screenshot test); no Impeccable detector names or code are used. The §1 interim note is gone; §1, §2.1, §6, §9.1 and §10 cite rule IDs. `scripts/check-rules.mjs` (CI, with 11 negative-control mutations) enforces unique sequential IDs, 40-60 rows, valid method and severity, no dangling `R-nnn` references, and for every `grep` rule a portable pattern (no lookaround or backreferences) that matches every positive and no negative line of its fixture in `verify/rule-fixtures.json`, in JavaScript and in ripgrep (CI installs ripgrep and runs with `--require-rg`). There is no size limit on §8 (D-011). Grep hits are leads, not verdicts; fixtures prove a pattern works, not that it has no false positives in real code.

## D-015 Phase 3 re-review fixes (2026-12-10)

Acting on the second independent review of `c92e51b` (overall 5.5, not merge-ready):
- **Copyright.** Impeccable's `LICENSE` line 179 reads "Copyright 2025 Paul Bakaus"; §11, CREDITS.md (table row and the Apache §4(c) note) and D-013 now say so (D-013 carries a correction note).
- **Short units.** The paraphrase gate now also scores units of 5-7 content words with the Tier A thresholds (`lcs` capped at the unit length). They are listed in every run and block only above a count ratchet (`verify/ratchet.json` `shortA.max`, may only shrink). After rewriting the avoidable ones the count is 4, all factual (contrast thresholds, a list of claim types, share-tag names, audit score bands), recorded on the ratchet.
- **Structure.** §4.3 composition tests are a table ordered by when each test can still change the work, with taste's own examples; §9.3 overload patterns are grouped by what they cost the person; §2.3 rows are regrouped by where the problem shows on the page.
- **§11** no longer claims taste "does not reproduce" source text; it says short factual lines and lists can match.
- **Accuracy.** §4.2 says "before the web" (the invented "fifty years ago" is gone); §7 harden has an Arabic-script table (U+200C, Yeh and Kaf variants, locale digits, calendars).
- **Consistency.** One wording for `figma-designer` in D-004, §11 and CREDITS; T-004 drops "section ≤ 10 KB" (D-011). CI pins `fastembed==0.9.1` and `numpy==2.5.5` on Python 3.13.
taste.md no longer carries size, status, provenance chatter or the handoff log; the changelog lives in `CHANGELOG.md`. §11 is now "Credits and license notices": attribution, the Apache-2.0 §4(b) change notice, a §4(d) NOTICE statement, and the full MIT (ai-design-skills, taste-skill) and Apache-2.0 texts between `license-text` markers. `check-overlap.mjs` verifies each license block equals its file in `licenses/` byte for byte and caps the remaining excluded prose at 4,000 B. Impeccable's copyright: its LICENSE has no copyright line and its NOTICE.md lists only excluded third-party parts; taste credits "Paul Bakaus (author per package.json)" with no year. The earlier "© 2025 Paul Bakaus" and "Renaissance Geek, Inc." were not supported by the pinned sources and were removed.

## D-016 §8 fixes after REVIEW-3, and a pinned corpus sweep (Phase 4)

Acting on the third independent review of `d3d9953`:
- **Rule count 58 → 57.** The two template-skeleton rules merged; gradient text vs fills, shadow vs decoration, the any-product test vs the skeleton, and dead links vs the primary action cross-reference each other instead of repeating wording. IDs stay sequential `R-001` to `R-057`; every reference in §1 to §10 was remapped. (D-014's "58" and the old numbers are superseded.)
- **Grep grammar.** A grep row's Check cell starts with the pattern and may add `cleared on the same line / in the same file / anywhere in the project by <pattern>` and `applies only when the project contains <pattern>`. `scripts/rules-lib.mjs` parses it for `check-rules.mjs` and `corpus-sweep.mjs`. Patterns must run unchanged in JavaScript and `rg -i` (no lookaround, no backreferences).
- **Severity is separate from ban status.** `verify/rule-meta.json` records an impact class per rule (blocks P0; difficulty or WCAG AA P1; workaround P2; cosmetic P3) and `check-rules.mjs` fails when the severity disagrees. Consequences, all applied (old IDs): R-003 filler text P1 → P2 (template slots, old R-004, stayed P1; corrected 2026-12-11 after REVIEW-4 found this line named the wrong rule), R-005 scroll handlers P1 → P2, R-006 eyebrow labels P1 → P3 (still a never-lifted ban), sound autoplay P2 → P1, right-to-left physical properties P3 → P2, and the accent stripe, shadow and nested-card rows P2 → P3. R-007 stays a P2 ban and the focus ban stays P1.
- **Corpus sweep (report only).** `scripts/corpus-sweep.mjs --fetch` shallow-clones the five sources in `verify/corpus.json` at pinned commits into `.corpus/` (gitignored); without `--fetch` it prints hits per rule per repo. `verify/rule-fixtures.json` gained real-code fixtures with `owner/repo@sha path:line` provenance. The before/after false-positive estimates first stored in `verify/corpus-fp-estimates.json` were per-rule totals from one labeller; REVIEW-4 found them 10-30 points optimistic and not auditable, and D-017 replaced them.
- The `corpus-sweep` CI job is `continue-on-error`: hit counts never fail a build.

## D-017 Two grep tiers, decided on held-out labels (Phase 4, after REVIEW-4)

REVIEW-4 (blind, on five sources outside the tuning corpus) scored #4 at 5.0: grep precision was poor outside React/Tailwind, the executor's labels ran 10-30 points optimistic, and recall was never measured. Owner instruction: stop tuning patterns to one corpus.
- **Tiers.** A grep rule is `grep-finding` only when its blind false-positive share on the held-out set is at most 20% on a sample of at least 5 hits, labelled by an independent reviewer on the current pattern (or with a stated pattern change that only adds lines of a kind the reviewer labelled true). Every other grep rule is `grep-candidate`: the pattern surfaces lines and the agent confirms each one by judgment before reporting it. §8 says this in the Method bullet and the 8.1 intro. `check-rules.mjs` enforces the bar from `verify/heldout-labels.json`. The minimum sample of 5 is the executor's addition, chosen to be stricter, not looser. Result: 2 findings (R-001, R-009) and 29 candidates. R-011 met the bar on REVIEW-4's sample but was kept a candidate, because 13 of its 30 current held-out lines are in `.ts` files that REVIEW-4 did not scan.
- **Held-out set.** `verify/corpus.json` has a `heldout` set: nuxt/ui `df2612e`, hperrin/svelte-material-ui `cb8f9e3`, jgthms/bulma `7e6e20c`, fadyehabamer/RTL-simple-CV `dab6bf4`, AliOsm/alirator `2f57ac7`. Real-code fixtures may not come from it (checked). The executor did not relabel any held-out hit. Rules REVIEW-4 did not label, or labelled on fewer than 5 hits, are candidates.
- **Fixes REVIEW-4 named.** The RTL gate needs a real RTL locale (`<html lang>` or a locale list) on a non-comment line, and `dir="ltr"`, a bare `dir="rtl"` and doc-comment examples no longer open it. R-018 also matches `left`/`right` offsets, `text-align`, `float`, four-value shorthands, side borders and the Tailwind side utilities. R-022 no longer matches `group-hover:`/`peer-hover:` child moves (allowed by §6.7). R-031 matches arbitrary tracking and inline `letter-spacing` with uppercase. R-001 matches `href=""` and `javascript:;`. R-002 stays a candidate: honest cross-file clearing would need a stylesheet model.
- **Sweep.** It now scans `.ts/.js/.mjs/.cjs/.scss/.sass/.vue/.svelte`. It skips vendored and generated files (`*.min.*`, `*.map`, `bootstrap*.css|js`, files with a `/*!` build banner, and per-repo excludes such as Bulma's built `css/`). Comment lines never open gates and never clear at file or project scope.
- **Labels and recall.** `verify/tuning-labels.json` stores per-hit labels (location, label, clause, labeller) for the tuning set. `verify/heldout-labels.json` stores REVIEW-4's counts, plus per-hit labels where its counts fix them. `verify/recall-seeds.json` (the executor's seeds) and `verify/recall-seeds-review4.json` (the reviewer's seeds) measure seeded recall; `scripts/rule-quality.mjs` prints the table.
- **Checker.** `verify/scope-fixtures.json` runs whole tiny projects through the sweep's own scanner, so file-scope and project-scope clears and gates are tested end to end. The self-test strips `\b` from the gate and expects a failure, and also covers tier promotion without labels, a held-out fixture source, and scope downgrades (31 mutations).

## D-018 REVIEW-5 fixes: R-001 back to candidate, a tier bar the data cannot move, authored CSS scanned, comment-aware gates (2026-12-12)

REVIEW-5 (blind, at `b40f65f`) scored #4 at 5.0 and named five problems. Owner instruction: fix them on a branch off `main`, one change file per fix.
- **R-001 (T-007).** A new clause, *cleared in the same tag by*, reads the whole element around a hit (from its `<` to its `>`, across lines). R-001 is cleared by a JS hook on the element: `data-toggle`, `data-bs-*`, `role="button"`, `aria-controls`, an inline click handler (`onclick`, `on:click`, `@click`, `v-on:click`, `(click)`), or a `dropdown-toggle` class. Test, spec and testing-harness files are scanned, but their hits are marked cleared (`why: test`) for every rule. The §8 Check cell names the same exemptions and says to look for a script that binds a click elsewhere. **R-001 is `grep-candidate` again.** On REVIEW-5's labels it is 98 FP in 328 labelled lines (30%). The exemption clears all 98 on those sources, but it was built from the same labels, so it is in-sample and does not count as evidence. Promotion needs a fresh blind sample.
- **Tier bar (T-008).** `MIN_SAMPLE = 5` and `MAX_FP_RATE = 0.20` are constants in `scripts/check-rules.mjs`, and a label file that sets either fails. Only per-hit labels count. Each needs:
  - a reviewer listed in code (REVIEW-4: `heldout`; REVIEW-5: `heldout` and `review5`);
  - a repo in a set that reviewer labelled blind;
  - the repo's pinned SHA;
  - a `file:line`;
  - line text that the current pattern matches.

  The checker ignores `sample`, `fp`, `pattern` and `patternChange`. Clears added after labelling do not remove labelled lines from the count. Each label file is pinned by sha256 in code, so a label edit shows up as a code change. With the corpus present, every labelled line is read at its pinned commit and must still hold the labelled text. `--require-corpus` makes that mandatory, and the new blocking CI job `label-provenance` runs it.
  - `verify/review5-labels.json` comes from `scripts/derive-review5-labels.mjs`. That script turns REVIEW-5's named categories and per-line tables into per-hit labels, and refuses to write unless the derived counts equal the reviewer's. The executor added no judgement.
  - REVIEW-4's R-009 labels are derived the same way: its count was 1 FP in 8, and it named the FP's cause.
  - R-009 stays a finding at 4 FP in 24 (17%).
- **Generated files (T-009).** A `/*!` banner alone no longer skips a file. A file is skipped only if one of these holds:
  - its opening banner names a third-party library (normalize, minireset, Bootstrap, Tailwind, Bulma, Foundation, Font Awesome, jQuery and a few others);
  - it has a line over 1,000 characters (minified);
  - it embeds a CSS framework's banner further down (a compiled bundle).

  `_s/style.css`, `_s/style-rtl.css`, `_s/sass/style.scss` and AdminLTE's `src/scss` entry files are now scanned; the vendored normalize partial, compiled Tailwind output and SB Admin 2's Bootstrap bundle are still skipped. The cases are fixtures in `verify/generated-fixtures.json`.
- **Gates and comments (T-010).** `codeLines()` blanks comments before gates and file or project clears read the text:
  - block comments (`/* */`, `<!-- -->`), wherever they open and close;
  - line comments in scripts and Sass.

  Gates also skip the bodies of JS template literals. File and project clears still read template literals, because CSS-in-JS and class strings there are real code.
- **Fetch (T-011).** `corpus-sweep --fetch` re-clones a checkout that:
  - has no commit;
  - sits at the wrong HEAD;
  - has the wrong sparse paths;
  - has missing or modified tracked files.

  It retries network errors, verifies the pinned SHA, and fails loudly (exit 1) when a pinned source yields 0 frontend files. The sweep refuses to run on a bad checkout.


## D-019 REVIEW-6 fixes: pattern-bound labels, R-009 demoted, R-001 and R-018 matchers, R-022 promoted (2026-12-12)

REVIEW-6 (blind, at `6bdc51e`) scored #7 at 5.5 overall (QA lowest) and judged #6 and #7 OK to merge, on the owner's say-so. Owner instruction: fix its open items on a new draft PR stacked on `taste/review5-fixes`, one change file per fix (T-012 to T-017).
- **R-009 (T-012).** Exempt `placeholder=` hints in the same tag, and skip fixture, snapshot, mock and story paths for every rule. Pooled labels on the unchanged pattern give 49 FP in 226 (21.7%), above the 20% bar, so R-009 is `grep-candidate`. The exemption's own 162 hits / 0 FP is in-sample and does not count.
- **Tier check (T-013).** Labels carry `ph`, the hash of the pattern they were made on, and count only for that pattern (G1, G6). Each label file is pinned with the reviewer's per-rule TP/FP counts (G2). One line, one label (G3). Four self-test mutations, one per REVIEW-6 attempt, are each rejected for the stated reason; 52 mutations in all.
  - **Residual limit:** labels, hash and counts changed together in one commit pass every check. Only review of that diff, or a required `label-provenance` check with code owners on `main`, stops it. Making that check required is a repository setting and needs the owner. Settings and branch protection were not changed.
- **R-001 (T-014).** Tooltip/popover toggles, `onclick="return false"` and a bare `role="button"` no longer clear a dead link; `data-lte-toggle`, treeview parents, `wire:click`, `hx-*`, `ng-click`, `(click)` and `data-action` do. On the reviewer's labels: FP among reported lines 3.4% to 1.9%, dead links wrongly cleared 10 to 0. In-sample. R-001 stays a candidate and nothing says "0% FP".
- **R-018 (T-015).** `-rtl` stylesheets next to their LTR twin are mirrors and are skipped; a template literal that is a whole HTML document opens the gate. Neither changes a hit count on the four corpora; the proof is the fixtures.
- **R-022 (T-016).** Promoted to `grep-finding` after T-013, on 25 labelled lines bound to the current pattern, 0 FP. §8 says it is Tailwind-only. REVIEW-6's "41 hits, 0 FP" is a count with no lines and is not used as evidence.
- **P3 (T-017).** The REVIEW-4 labels REVIEW-6 disputes are relabelled and attributed to REVIEW-6; derived labels say "derived from …" in `by`; README says the overlap and paraphrase gates need `.upstream/`.
- Tier counts: 1 `grep-finding` (R-022), 30 `grep-candidate`.

## D-020 Phase 5: test taste.md with blind agents on real pages (2026-12-12)

Owner instruction: after REVIEW-6 cleared Phase 5 (its issues 1 and 2 fixed in #8), test taste.md the way it will be used, by an agent given only taste.md and a page's source. Draft PR #9, stacked on #8; no release, no tag.
- **Design pre-registered (T-018)** before labels or agents: 9 pinned pages in a new corpus set `eval` (Tailwind landing, Bootstrap with JS toggles, two RTL sites, plain-HTML portfolio, React/Tailwind landing, Angular app, a Tailwind/React starter, and the GOV.UK Design System as the negative control), none in any earlier set. `check-rules` treats `eval` as held-out, so real-code fixtures cannot come from it.
- **Ground truth:** `npx impeccable detect` (Apache-2.0, offline, free, no account) where it reads the source (static HTML/CSS; it found nothing on React, Angular or Nunjucks), plus the executor's own per-issue labels written and hashed before any agent output existed.
- **Agent run:** nine fresh subagents with only `prompt.md`, `taste.md` and one numbered source pack. The executor cannot start a blind agent and had written the labels, so the parent launched them.
- **Results are reported separately, strict and adjudicated, never mixed.** Recall bar (≥ 80%) met strictly, 82.4%; reading-only recall 62.2%. Adjudication was done by the label author after the run and is marked as such.
- **Gap fixes (T-019)** are in-sample. The after-fix agent score is not measured; a blind re-run is required before claiming improvement.
- Size is reported only: taste.md 122,969 B (120,860 B before).

## D-021 Phase 5, round 2: prepare a second blind eval, do not run it (2026-12-12)

Owner instruction: prepare blind eval round 2 on `taste/eval-round2-prep` (draft PR, base `taste/phase5-eval`), prep only, no blind agents until the owner approves.
- **Pages (T-020):** nine new MIT-licensed public pages in corpus set `eval2` (plain CSS and Bootstrap, Tailwind/Astro, React/Gatsby, Svelte, Vue, two RTL, three design-system or docs-theme negative controls); licence files hashed and pinned by commit.
- **Labels** frozen against the current `taste.md` (T-019 fixes included), hash-pinned, with a new `unsure` verdict and an `alt` list for ambiguous rule choices; reported beside, never instead of, the strict numbers.
- **Second reader:** protocol, agreement script (per-hit and per-item agreement, Cohen's kappa on hits and on the page-by-rule grid), blinded adjudicator sheet, consensus and union truth sets. Reliability bar fixed in advance: kappa >= 0.6 (hits and grid) and positive agreement >= 70%. The owner collects reader B's labels.
- **Runbook:** a context-free agent gets `taste.md` and one pack only; the owner or parent launches, after approval.
- Size is reported only: taste.md 122,969 B (unchanged; this task does not edit it).

