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

## D-015 Phase 3 re-review fixes (2026-12-10)

Acting on the second independent review of `c92e51b` (overall 5.5, not merge-ready):
- **Copyright.** Impeccable's `LICENSE` line 179 reads "Copyright 2025 Paul Bakaus"; §11, CREDITS.md (table row and the Apache §4(c) note) and D-013 now say so (D-013 carries a correction note).
- **Short units.** The paraphrase gate now also scores units of 5-7 content words with the Tier A thresholds (`lcs` capped at the unit length). They are listed in every run and block only above a count ratchet (`verify/ratchet.json` `shortA.max`, may only shrink). After rewriting the avoidable ones the count is 4, all factual (contrast thresholds, a list of claim types, share-tag names, audit score bands), recorded on the ratchet.
- **Structure.** §4.3 composition tests are a table ordered by when each test can still change the work, with taste's own examples; §9.3 overload patterns are grouped by what they cost the person; §2.3 rows are regrouped by where the problem shows on the page.
- **§11** no longer claims taste "does not reproduce" source text; it says short factual lines and lists can match.
- **Accuracy.** §4.2 says "before the web" (the invented "fifty years ago" is gone); §7 harden has an Arabic-script table (U+200C, Yeh and Kaf variants, locale digits, calendars).
- **Consistency.** One wording for `figma-designer` in D-004, §11 and CREDITS; T-004 drops "section ≤ 10 KB" (D-011). CI pins `fastembed==0.9.1` and `numpy==2.5.5` on Python 3.13.
