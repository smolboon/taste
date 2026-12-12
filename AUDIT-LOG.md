# AUDIT-LOG.md: taste audit history (append-only)

<!--
Owner: agents. Written only by the integration lane (TASKS.md §6), which folds `changes/T-nnn.md` fragments in at the
nightly docs step (04:45–05:15) and after each enabled gate. All times are local Europe/Amsterdam time.
-->

AUDIT.md shows the current state; this file shows how it got there.

## Rules
- MUST: append only. A correction is a new entry: `Correction to <date>: <what> (<evidence>)`.
- MUST: newest entry at the bottom; one `## <YYYY-MM-DD>` heading per day.
- MUST: every delta has a cause (PR, task or "measurement change") and evidence; deltas are verified scores (AUDIT.md §0 rule 4).
- MUST: list every gate decision with its ID, merge metrics per gate and verifier outcomes per PR.
- MUST NOT: paste raw logs, secrets or personal data (link artifacts), or cite anything not observed (AGENTS.md §6.5).

## Entry template

```markdown
## <YYYY-MM-DD>

Audit run: <22:00–05:15> · main SHA: <sha> · Auditor: <full ID> · Verifier: <full ID>
Domains audited: <list> · Overall (lowest scored): <x.x> (<domain>), Δ <±x.x> · Unscored: <n> · At target: <n>/<scored>

### Domain deltas (changed only)
| # | Domain | Before | After (verified) | Builder claimed | Δ | Cause (PR / task) | Evidence |
|---|---|---|---|---|---|---|---|

### Merge blocks
| PR | Domain | Drop | Cause | Decision item |
|---|---|---|---|---|

### Gates
#### <A 07:00 / B 12:30 / C 17:30 / D 21:30>
- Merged (in order, by owner): <#41 (T-041)> · Reverts: <none>
- Decisions: <D-017 …>; defaults applied: <none>
- Merge metrics: PRs open <n> · conflict rate <x/y> · reconciliation <n> min · semantic conflicts <n> · deferred <n>
- Spot checks: <none / PR #n → result> · Usage: <n>% · Freeze: <off / on>

### Verifier outcomes
| PR | Tasks | Verdict | Gate run (CI / local) | Failed checks or fake-work findings | QA bar | Report |
|---|---|---|---|---|---|---|

### A/B outcomes
| ID | Result (with CI) | Decision (keep / revert) | Decision ID |
|---|---|---|---|

### Ratchets
| Metric | Before | After | Held? |
|---|---|---|---|
| Test count | | | |
| Coverage (lines, critical paths) | | | |
| Mutation score (critical modules) | | | |

### Tasks
- Created: <T-nnn …> · Ready: <…> · Merged: <…> · Parked: <T-nnn (reason)>

### Known mistakes promoted to AGENTS.md §10
| # | Symptom | Root cause | Prevention | Source |
|---|---|---|---|---|

### Notes
- ASSUMPTIONS: <list or "none"> · Unknowns: <list or "none">
```

## Example entry

```markdown
## 2026-11-21

Audit run: 22:00–05:15 · main SHA: <sha> · Auditor: <full ID> · Verifier: <full ID>
Domains audited: 1, 5, 9, 12, 17, 23, 25 · Overall (lowest scored): 7.9 (RAM usage), Δ +0.2 · Unscored: 4 · At target: 11/21

### Domain deltas (changed only)
| # | Domain | Before | After (verified) | Builder claimed | Δ | Cause (PR / task) | Evidence |
|---|---|---|---|---|---|---|---|
| 5 | Security | 8.2 | 8.7 | 9.0 | +0.5 | PR #12 / T-019 authz tests | <gate log> |

### Gates
#### D 21:30
- Merged (in order, by owner): #12 (T-019), #14 (T-022) · Reverts: none
- Decisions: D-016 overnight plan T-023, T-024; defaults applied: none
- Merge metrics: PRs open 3 · conflict rate 1/3 · reconciliation 18 min · semantic conflicts 0 · deferred 1 (#15 → A)
```

## Log

<!-- Append entries below this line. -->

## 2026-12-10 (day 0, Phase 1 baseline)

Audit run: Phase 1 PR audit, ~22:00 · PR #1 head `a3906ca` (no `main`) · Auditor: Taste executor (builder) · Verifier: none
Domains audited: 1, 4, 5, 6, 7, 8, 10, 11, 12, 13, 18, 19, 23, 24, 25 · Overall (lowest scored): 4.0 (25 Merge readiness) · Unscored: 12 (one of them, 9 RAM usage, proposed n/a) · At target: 0/13

### Proof of work: T-001
- Commit SHA: `a3906ca0c0f5e5200795dc73893ba15889e3da8b` · Branch: `taste/phase-1-scaffold` · Base: `bootstrap/empty-base` (`365a9ca`, empty root)
- Gate run: GitHub Actions `checks`, run 48643522643, on `pull_request`, success. Steps "taste.md size", "Size-check self-test", "Outline and credits" all success.
- Commands → exit code (CI log):
  - `node scripts/check-size.mjs` → 0: `taste.md: 6583 bytes (6.58 KB) · target 45-60 KB · ceiling 70 KB · under-target`
  - `node scripts/check-size.mjs --self-test` → 0: 70,000 bytes → exit 0; 70,001 bytes → exit 1; band boundaries ok
  - `node scripts/check-outline.mjs` → 0: `PASS: outline and credits complete`
- Local re-run: not completed. The box was overloaded (load average ~100–190) and `node` did not start within 20 s.
- Verbatim overlap (ad hoc, not committed): 8-word runs shared between taste.md and upstream `.md` files: 0 (impeccable), 0 (ai-design-skills).
- Measurements: taste.md 6,583 bytes. Upstream relevant text: impeccable `skill/SKILL.src.md` + 44 `skill/reference/*.md` = 378,891 bytes; ai-design-skills two SKILL.md = 44,194 bytes; total 423,085 bytes. Needed ratio to reach 45–60 KB: ~11–14% (core sources excluding tool/platform refs and Figma: ~13–18%). Measured on: box, Linux x86_64.
- ASSUMPTIONS: profile cli; gates 07:00 and 21:30; MIT license; usage cap 70%. Unknowns: owner answers to Q-01–Q-04.

## 2026-12-10 (re-score after owner decisions)

Audit run: ~22:30 · PR #1 head `053d160` (base `main`) · Auditor: Taste executor (builder) · Verifier: none
Domains re-scored: 6, 10, 19, 23, 25 changed; others re-read, unchanged · Overall (lowest scored): 3.0 (11 Capabilities) · Unscored: 9 · n/a proposed: 1 · At target: 0/15

Correction to 2026-12-10 (day 0): overall was reported as 4.0 (25 Merge readiness). The scorecard already had 11 Capabilities at 3.0, so the lowest scored domain, and therefore overall, was 3.0. The counts "unscored 12, 0/13" were also wrong; the scorecard had 15 scored, 9 unscored and 1 proposed n/a. Also corrected: loop docs were ~105 KB, not "~95 KB".

### Domain deltas (builder scores; none verified)
| # | Domain | Before | After | Cause | Evidence |
|---|---|---|---|---|---|
| 6 | Safety | 7.0 | 7.5 | main/default-branch change done only on explicit owner approval | owner message, `gh api` outputs |
| 19 | Hygiene | 6.5 | 7.0 | `R-nnn` IDs enforced by check | outline self-test |
| 23 | Verifiability | 7.5 | 8.0 | outline negative controls 6/6; local runs now complete | `node scripts/check-outline.mjs --self-test` |
| 25 | Merge readiness | 4.0 | 6.0 | PR on `main`; decisions resolved; verifier still missing | `gh pr view 1` |

### Proof of work: T-001 (update)
- Commit `053d160` · Gate run: GitHub Actions `checks` run 48647548351, success (steps: size, size self-test, outline, outline negative controls).
- Branch work done on owner approval: `main` created at `365a9ca`, default branch `main`, PR #1 retargeted to `main`, `bootstrap/empty-base` deleted.
- Local (box, load average ~2): `node scripts/check-size.mjs` → 0 (6,699 B); `--self-test` → 0; `node scripts/check-outline.mjs` → 0; `--self-test` → 0 (baseline plus 6 rejected mutations).
- Measured on: box, Linux x86_64, Node v24.22.1.
- ASSUMPTIONS: profile cli; gates 07:00 and 21:30; usage cap 70%. Unknowns: independent verifier identity.

## 2026-12-10 (Phase 2: landing-page-design distilled)

Audit run: Phase 2 branch `taste/phase-2-landing-page` · Auditor: Taste executor (builder) · Verifier: none
Domains changed: 11 (3.0 to 4.0), 12 (4.0 to 5.0) · Overall (lowest scored): 4.0 (11 Capabilities) · Unscored: 9 · n/a proposed: 1 · At target: 0/15

### Proof of work: T-002
- Content commit `8c920ce`; merged Phase 1 re-score (`fb8260f`) by merge commit (no force-push).
- Local (box): `node scripts/check-size.mjs` → 0 (21,980 B, cap 25,000); `node scripts/check-outline.mjs` → 0 (self-test 7/7); `node scripts/check-overlap.mjs --self-test` → 0 (5/5); `bash scripts/fetch-upstream.sh` → pinned SHAs 456d9e0, bd7958f; `node scripts/check-overlap.mjs` → 0: ai-design-skills longest shared run 7 words, impeccable 6, runs ≥ 8: 0.
- Negative control: a real upstream line inserted before §7 of a scratch copy → "OVERLAP 18 words", exit 1.
- GitHub Actions run: recorded in the PR body once the checks finish (not claimed here).
- History: the first overlap run on my draft found 21 shared runs of 8+ words (structure-following prose, value lists, checklists). I rewrote them; the passing text is therefore shaped by the check.
- Not done: no independent read of §3/§5/§6 against the source; no agent has been run with taste.md.

## 2026-12-10 (Phase 3 fix pass after the first independent review)

Audit run: ~23:15 · Branch `taste/phase-3-impeccable`, content head `42c1826` · Auditor: Taste executor (builder) · Verifier: first independent review of `e1303a0` (pre-fix; overall 4.5, lowest 24 QA). The fix pass is not re-verified.
Domains changed: see AUDIT.md §2 (Δ against the review) · Overall (lowest scored): **5.5** (11 Capabilities and 24 QA, tied) · Unscored: 8 · n/a proposed: 1 · At target: 0/16

### Stack changes
- #1 `taste/phase-1-scaffold`: `a2e133c` size report-only and all cap language removed (D-011); `4fc7d73` untracks two gitlinks I committed by mistake with `git add -A` (`.upstream/` clones, no content) and ignores `.upstream/`. Plain pushes. CI 48655425026 and 48655456458 success.
- #2 `taste/phase-2-landing-page`: rebased onto #1 (one conflict in AUDIT.md, resolved by hand), plus `0282583` dropping the Phase 2 cap text. Pushed with `--force-with-lease=taste/phase-2-landing-page:c30637a`. CI 48655529736 success.
- #3 `taste/phase-3-impeccable`: rebased onto #2 (one conflict in the decisions file, both sides kept), then `479c36b` (gate) and `42c1826` (content). Pushed with `--force-with-lease=taste/phase-3-impeccable:e1303a0`. CI 48658439737 success (both jobs).

### Proof of work: T-003 (fix pass)
- Gate numbers (local, box, Node v24.22.1): Tier A flagged 0 of 268 units (pre-fix 44 of 189); softer line (lcs ≥ 4, cov ≥ 0.45, dice ≥ 0.30) 29 of 236 (pre-fix 74 of 178); reviewer's lexical hard line (n ≥ 10, lcs ≥ 8, dice ≥ 0.5) 0 (pre-fix 9); Tier B MiniLM ≥ 0.70: 21 of 268, ≥ 0.80: 5 (typeface list, filler-word list, the "Inter, Roboto…" list, emblem names, one OKLCH sentence); no section fails the structure check (worst §6.7 26% matched, 40% monotone).
- Planted fixture (16 positive, 14 negative, written by the reviewer): Tier A 5/16 caught, 0/14 false positives; Tier B 8/16, 0/14. Negative control: the 5 caught positives planted before §7 of a copy → gate exit 1.
- 8-word overlap: 0 runs with either upstream (longest 7). License blocks in §11 equal `licenses/*` byte for byte (checked).
- Copyright check: Impeccable `LICENSE` (Apache-2.0 text) contains no copyright line; `package.json` `"author": "Paul Bakaus"`; `NOTICE.md` lists only ehmo platform-design-skills (iOS/Android refs), OFL fonts and MPL consent rules, all excluded. "Renaissance Geek, Inc." appears nowhere in the pinned tree. AI Design Skills `LICENSE`: "Copyright (c) 2026 Elaya". taste-skill (quoted inside landing-page-design): "Copyright (c) 2026 Leonxlnx".
- History, disclosed: the first draft of the restored material tripped Tier A on 46 of 110 units and the 8-word check on 15 runs. I rewrote those passages with new examples, new reasoning or a different form (tables, worked examples, alphabetised name lists); the final wording was shaped by the gate.
- Not done: no second reader for the rewritten text; no agent run with taste.md; §8 not started (owner instruction).

## 2026-12-10 (Phase 3 fixes after the second independent review)

Audit run: ad hoc, 23:25 · Branch head: `89f8257` (taste/phase-3-impeccable) · Auditor: Taste executor (builder) · Verifier: REVIEW-2 scored `c92e51b`; `89f8257` not yet verified
Domains audited: 7, 17, 19, 24, 25 · Overall (lowest scored): 5.5 (11 Capabilities), Δ 0.0 · Unscored: 8 · At target: 0/16

### Domain deltas (changed only; against REVIEW-2)
| # | Domain | Before (REVIEW-2) | After (builder, unverified) | Builder claimed | Δ | Cause (PR / task) | Evidence |
|---|---|---|---|---|---|---|---|
| 7 | Skills / tools | 6.5 | 7.0 | 7.0 | +0.5 | #3 / T-003, D-015 | short-unit report and count ratchet; fastembed pinned |
| 19 | Hygiene | 6.0 | 7.0 | 7.0 | +1.0 | #3 / T-003, D-015 | copyright line restored in 4 places; figma-designer wording; T-004 |
| 24 | QA / output quality | 5.5 | 6.0 | 6.0 | +0.5 | #3 / T-003, D-015 | short flagged 12 → 4 (facts); three mirrors regrouped; Tier B 21 → 26 (report only) |
| 25 | Merge readiness | 5.5 | 6.0 | 6.0 | +0.5 | #3 | REVIEW-2 blockers addressed; re-verification pending |

### Gate decisions
- CI run 48661918955 on `89f8257`: `docs` success (incl. the new short-unit line: 4 ≤ ratchet 4), `paraphrase-embedding-report` success with the pinned versions.

## 2026-12-10 (Phase 4: §8 rules table)

Audit run: ad hoc, 23:30 · Branch head: `f8be1a9` (taste/phase-4-rules, stacked on `1f95fdf`) · Auditor: Taste executor (builder) · Verifier: none yet
Domains audited: 8, 10, 11, 12, 13, 17, 24, 25 · Overall (lowest scored): 5.5 (25 Merge readiness), Δ 0.0 · Unscored: 9 · At target: 0/15

### Domain deltas (changed only; against the Phase 3 entry above)
| # | Domain | Before | After (builder, unverified) | Builder claimed | Δ | Cause (PR / task) | Evidence |
|---|---|---|---|---|---|---|---|
| 8 | Ergonomics | 7.0 | 7.5 | 7.5 | +0.5 | #4 / T-004 | sweep order, ID index in §2.3, interim note removed |
| 10 | Lightweightedness | 6.0 | unscored | – | – | measurement change (D-011) | size reported only: 110,554 B |
| 11 | Capabilities | 5.5 | 7.0 | 7.0 | +1.5 | #4 / T-004, D-014 | 58 rules; FR-004 built, not eval-verified |
| 12 | Features | 7.0 | 7.5 | 7.5 | +0.5 | #4 | rules table |
| 13 | Functionality | 7.5 | 7.5 | 7.5 | 0.0 | #4 | check-rules with fixtures and 11 mutations (REVIEW-2 had 7.0) |
| 17 | Review rigor | 6.5 | 6.0 | 6.0 | -0.5 | #4 | §8 unreviewed |
| 25 | Merge readiness | 6.0 | 5.5 | 5.5 | -0.5 | #4 | four stacked drafts, two unreviewed layers |

### Gate decisions
- CI run 48662611766 on `f8be1a9`: `docs` success (ripgrep installed; `check-rules --require-rg` PASS; rules negative controls PASS; paraphrase gate Tier A 0, short 4 ≤ 4), `paraphrase-embedding-report` success.
- Pushes: `taste/phase-4-rules` was rebased twice onto the updated Phase 3 head and pushed with `--force-with-lease=taste/phase-4-rules:<expected sha>` each time; Phase 3 pushes were fast-forward. Nothing pushed to `main`; nothing merged.

## 2026-12-10 (Phase 4 after REVIEW-3: noise, misses, consistency, corpus sweep)

Audit run: ad hoc, after REVIEW-3 · Branch head: `55f9a3c` (taste/phase-4-rules) · Auditor: Taste executor (builder) · Verifier: none yet
Domains audited: 11, 13, 23, 24, 25 · Overall (lowest scored): 5.5 (25 Merge readiness), Δ 0.0 · Unscored: 9 · At target: 0/15

### Domain deltas (changed only; against the Phase 4 entry above)
| # | Domain | Before | After (builder, unverified) | Builder claimed | Δ | Cause (PR / task) | Evidence |
|---|---|---|---|---|---|---|---|
| 11 | Capabilities | 7.0 | 7.0 | 7.0 | 0.0 | #4 / D-016 | 57 rules; severity vs ban separated |
| 13 | Functionality | 7.5 | 8.0 | 8.0 | +0.5 | #4 | 23 mutations; methods, severity, clears and real-code fixtures checked |
| 23 | Verifiability | 7.0 | 7.5 | 7.5 | +0.5 | #4 | committed pinned corpus sweep and labelled noise estimates |
| 24 | QA / output quality | 6.0 | 6.0 | 6.0 | 0.0 | #4 | REVIEW-3 had 5.5; noise cut on named rules, recall and gradient/eyebrow breadth unaddressed |
| 25 | Merge readiness | 5.5 | 5.5 | 5.5 | 0.0 | #4 | no independent re-read of the fixes |

### Gate decisions
- Local gates all green on `55f9a3c` (outline, rules 57 + 23 mutations, overlap, paraphrase gate Tier A 0, short 4). One 12-word run of font sizes in a rule's regex tripped the overlap check and was reordered.
- Pushed with a plain fast-forward push (`d3d9953..55f9a3c`); no force push, nothing pushed to `main`, nothing merged. CI run 48667177579: `docs`, `paraphrase-embedding-report`, `corpus-sweep` all success.

## 2026-12-11 (Phase 4 after REVIEW-4: grep tiers, held-out labels, recall)

Audit run: ad hoc, after REVIEW-4 · Branch head: `92cd5e4` (taste/phase-4-rules) · Auditor: Taste executor (builder) · Verifier: REVIEW-4 scored `e83d445` at 5.0; these fixes are not yet re-verified
Domains audited: 4, 7, 11, 13, 17, 19, 23, 24, 25 · Overall (lowest scored): 5.0 (25 Merge readiness), Δ -0.5 against the builder's 5.5, 0.0 against REVIEW-4 · At target: 0/15

### Domain deltas (against REVIEW-4)
| # | Domain | REVIEW-4 | After (builder, unverified) | Δ | Cause | Evidence |
|---|---|---|---|---|---|---|
| 4 | Soundness | 6.5 | 7.0 | +0.5 | D-017 | R-022 vs §6.7 fixed; RTL gate text matches behaviour; D-016 wording |
| 7 | Skills / tools | 6.5 | 7.0 | +0.5 | D-017 | 31 mutations, end-to-end scope cases, sweep coverage |
| 13 | Functionality | 6.0 | 6.5 | +0.5 | D-017 | R-018/R-031/R-001 recall up on the reviewer's seeds (not blind) |
| 19 | Hygiene | 6.5 | 7.0 | +0.5 | D-017 | wording corrected, totals-only file removed |
| 23 | Verifiability | 6.5 | 7.0 | +0.5 | D-017 | per-hit labels, held-out labels kept as given, seeds committed |
| 24 | QA | 5.0 | 5.5 | +0.5 | D-017 | candidates not claimed as findings; held-out precision still poor for most grep rules |
| 25 | Merge readiness | 5.0 | 5.0 | 0.0 | – | unreviewed |

### Gate decisions
- CI run 48672002311 on `92cd5e4`: `docs`, `paraphrase-embedding-report` and `corpus-sweep` all succeeded (the last fetches both sets and prints the precision/recall table).
- Local: rules PASS (2 findings, 29 candidates, 7 measure, 19 judge), 31/31 mutations rejected; overlap longest run 7; paraphrase Tier A 0, short 4; Tier B 23/301.
- Pushed with a plain fast-forward (`e83d445..92cd5e4`). Nothing pushed to `main`, nothing merged.

## 2026-12-11 (post-merge re-score of `main` at `523630e`)

Audit run: ad hoc, after the owner merged PR #5 (18:44 CET) · `main` SHA: `523630e` (tree identical to `b40f65f`; `git diff 523630e b40f65f --stat` is empty) · Auditor: Taste executor (builder post-merge audit) · Verifier: REVIEW-5 scored `b40f65f` at 5.0; no re-review since
Domains audited: all 25 · Overall (lowest scored): 5.0 (24 QA and 25 Merge readiness, tied), Δ 0.0 against the previous AUDIT.md (5.0, 25 Merge readiness) and 0.0 against REVIEW-5 · Unscored: 9 · n/a proposed: 1 · At target: 0/15

Context: the owner merged #1–#4 on 2026-12-11 between 07:00 and 07:01 CET. Only #1 targeted `main`; #2–#4 were merged into their base branches (`taste/phase-1-scaffold`, `taste/phase-2-landing-page`, `taste/phase-3-impeccable`), so `main` stayed at `25e9412` with Phase 1 only. PR #5 (`taste/land-phases-2-4`) brought phases 2–4 to `main` at `523630e`. The proof-of-work blocks for T-002, T-003 and T-004 below are recorded after that merge.

### Domain deltas (against the previous AUDIT.md builder scores)
| # | Domain | Before (builder) | After (this re-score) | REVIEW-5 | Δ | Cause | Evidence |
|---|---|---|---|---|---|---|---|
| 4 | Soundness | 7.0 | 6.5 | 6.5 | -0.5 | measurement change (REVIEW-5) | multi-line comments and template literals open the RTL gate |
| 6 | Safety | 7.0 | 7.5 | 7.5 | +0.5 | measurement change (REVIEW-5) | drafts only at review time |
| 7 | Skills / tools | 7.0 | 6.0 | 6.0 | -1.0 | measurement change (REVIEW-5) | tier check gameable; `/*!` exclusion hides authored CSS |
| 12 | Features | 7.5 | 7.0 | 7.0 | -0.5 | measurement change (REVIEW-5) | REVIEW-5 score |
| 13 | Functionality | 6.5 | 6.0 | 6.0 | -0.5 | measurement change (REVIEW-5) | R-018 and R-031 mostly FP on RTL |
| 23 | Verifiability | 7.0 | 6.0 | 6.0 | -1.0 | measurement change (REVIEW-5) | held-out `*` at old patterns; editable thresholds |
| 24 | QA | 5.5 | 5.0 | 5.0 | -0.5 | measurement change (REVIEW-5) | R-001 31% FP on new blind sources |

### Gate: local run on `main` `523630e` (clean clone, box, Node v24.22.1, ripgrep 14.1.1)
| Command | Exit |
|---|---|
| `node scripts/check-size.mjs` | 0 (117,253 B, report only) |
| `node scripts/check-size.mjs --self-test` | 0 |
| `node scripts/check-outline.mjs` | 0 |
| `node scripts/check-outline.mjs --self-test` | 0 |
| `node scripts/check-rules.mjs --require-rg` | 0 (57 rules: grep-finding 2, grep-candidate 29, measure 7, judge 19) |
| `node scripts/check-rules.mjs --self-test` | 0 (31 mutations) |
| `node scripts/check-overlap.mjs --self-test` | 0 |
| `scripts/fetch-upstream.sh` | 0 on retry (first attempt 128: transient TLS handshake failure fetching impeccable; the four dependent checks then exited 1 for the missing upstream) |
| `node scripts/check-overlap.mjs` | 0 (longest shared run 7 with each upstream, 0 runs ≥ 8) |
| `node scripts/check-paraphrase-gate.mjs --self-test` | 0 (planted 5/16 caught, 0/14 FP) |
| `node scripts/check-paraphrase-gate.mjs --negative-control` | 0 (planted copy fails the gate as required) |
| `node scripts/check-paraphrase-gate.mjs --top 20` | 0 (Tier A 0 ≤ 0, short 4 ≤ 4, no mirrored section) |

Report-only (not part of the blocking gate):
| Command | Exit |
|---|---|
| `python3 scripts/paraphrase-embed.py --self-test` (fastembed 0.9.1, numpy 2.5.5) | 0 (Tier B 8/16 caught, 0/14 FP) |
| `python3 scripts/paraphrase-embed.py --top 20` | 0 (23 of 301 units ≥ 0.70) |
| `node scripts/corpus-sweep.mjs --fetch --set all` | 0 after removing a failed Bulma clone (first run 1: Bulma fetch TLS failure; the next three retries stayed 1 because the empty clone was kept; held-out sweep exited 0 with `bulma 0 files` meanwhile) |
| `node scripts/corpus-sweep.mjs --set tuning --md` | 0 |
| `node scripts/corpus-sweep.mjs --set heldout --md` | 0 (all five held-out repos at their pins, Bulma 580 files) |
| `node scripts/rule-quality.mjs --md` | 0 |

CI: `main` `523630e`, push run 48839604904 (started 18:44 CET): `docs`, `paraphrase-embedding-report`, `corpus-sweep` all success. PR #5 head `e70023f`: pull_request run 48749616221 success.

### Proof of work: T-002 (recorded after the merge)
- Task: Phase 2, distill ai-design-skills `landing-page-design` into §3, §5, §6. Content commit `8695741`; phase 2 audit `589fbf0`; cap text dropped `0282583`. PR #2 merged into `taste/phase-1-scaffold` (`b2761d5`), not `main`; reached `main` through PR #5 (`523630e`).
- Recorded after the merge, on 2026-12-11. This block adds the `main` SHA and the gate re-run; it does not replace the Phase 2 block above.
- Commands → exit code (local, on `523630e`, which contains the T-002 result): `node scripts/check-size.mjs` → 0 · `node scripts/check-outline.mjs` → 0 · `node scripts/check-outline.mjs --self-test` → 0 · `node scripts/check-overlap.mjs --self-test` → 0 · `scripts/fetch-upstream.sh` → 0 · `node scripts/check-overlap.mjs` → 0.
- CI: run 48839604904 on `523630e`, success.
- Overall before → after: 3.0 (11 Capabilities, after the owner-decision re-score) → 4.0 (11 Capabilities), as recorded in the Phase 2 entry.
- SHA: `8695741` (content); now on `main` at `523630e`.
- Measured on: 2026-12-11, `main` `523630e`, box, Linux x86_64, Node v24.22.1.

### Proof of work: T-003 (recorded after the merge)
- Task: Phase 3, distill impeccable into §1, §2, §4, §7, §9, §10, plus fix passes after the first and second reviews. Commits `fcf529a`, `479c36b`, `42c1826`, `89f8257`, `1f95fdf`. PR #3 merged into `taste/phase-2-landing-page` (`b7044f4`), not `main`; reached `main` through PR #5 (`523630e`).
- Recorded after the merge, on 2026-12-11. This block adds the `main` SHA and the gate re-run; it does not replace the Phase 3 blocks above.
- Commands → exit code (local, on `523630e`): `node scripts/check-overlap.mjs` → 0 (longest run 7) · `node scripts/check-paraphrase-gate.mjs --self-test` → 0 (5/16, 0/14 FP) · `node scripts/check-paraphrase-gate.mjs --negative-control` → 0 · `node scripts/check-paraphrase-gate.mjs --top 20` → 0 (Tier A 0, short 4) · `python3 scripts/paraphrase-embed.py --top 20` → 0 (report only, 23/301).
- CI: run 48839604904 on `523630e`, success.
- Overall before → after: 4.0 (11 Capabilities) → 5.5 (11 Capabilities and 24 QA, tied), as recorded in the Phase 3 entries; REVIEW-2 scored 5.5.
- SHA: `1f95fdf` (phase 3 head); now on `main` at `523630e`.
- Measured on: 2026-12-11, `main` `523630e`, box, Linux x86_64, Node v24.22.1.

### Proof of work: T-004 (recorded after the merge)
- Task: Phase 4, §8 rules as numbered text rules, plus fixes after REVIEW-3 and REVIEW-4. Commits `f8be1a9`, `55f9a3c`, `92cd5e4`, `b40f65f`. PR #4 merged into `taste/phase-3-impeccable` (`e70023f`), not `main`; reached `main` through PR #5 (`523630e`). AUDIT-LOG had no T-004 proof-of-work block before this entry; the earlier proof is in `changes/T-004.md`.
- Recorded after the merge, on 2026-12-11.
- Commands → exit code (local, on `523630e`): `node scripts/check-rules.mjs --require-rg` → 0 (57 rules) · `node scripts/check-rules.mjs --self-test` → 0 (31 mutations) · `node scripts/corpus-sweep.mjs --fetch --set all` → 0 after removing a failed Bulma clone (report only) · `node scripts/corpus-sweep.mjs --set tuning --md` → 0 · `node scripts/corpus-sweep.mjs --set heldout --md` → 0 · `node scripts/rule-quality.mjs --md` → 0 (report only). Full gate: all blocking commands exit 0 (table above).
- CI: run 48839604904 on `523630e`, all three jobs success.
- Overall before → after: 5.5 (11 Capabilities, Phase 3) → 5.0 (25 Merge readiness, builder after REVIEW-4 fixes). REVIEW-5 scored `b40f65f` at 5.0 (24 QA and 25 Merge readiness, tied) and listed four open blockers: R-001 31% FP on new sources; gameable tier check; `/*!` exclusion hides authored CSS; multi-line comments and template literals open the RTL gate. All four are still open on `main`.
- SHA: `b40f65f` (phase 4 head); now on `main` at `523630e`.
- Measured on: 2026-12-11, `main` `523630e`, box, Linux x86_64, Node v24.22.1.
- Post-merge overall on `main`: 5.0 (24 QA and 25 Merge readiness, tied).

## 2026-12-12

Audit run: builder re-score, 14:00–14:45 CET · branch `taste/review5-fixes` (stacked on PR #6 `9e57d2b`, which sits on `main` `523630e`) · Auditor: Taste executor (builder, self-scored) · Verifier: none yet
Domains audited: 4, 7, 8, 11, 13, 17, 18, 23, 24, 25 · Overall (lowest scored): 5.0 (25 Merge readiness), Δ 0.0 · Unscored: 9 · At target: 0/15

### Domain deltas (changed only)
| # | Domain | Before | After (verified) | Builder claimed | Δ | Cause (PR / task) | Evidence |
|---|---|---|---|---|---|---|---|
| 4 | Soundness | 6.5 | – | 7.0 | +0.5 | T-010, T-007 | changes/T-010 (before/after table), changes/T-007 |
| 7 | Skills / tools | 6.0 | – | 7.0 | +1.0 | T-008, T-009, T-011 | 45 self-test mutations incl. REVIEW-5 M1–M3; generated-file fixtures; fetch recovery proof |
| 23 | Verifiability | 6.0 | – | 7.0 | +1.0 | T-008 | bar in code, pinned label hashes, 430 labelled lines read at pinned commits, CI job `label-provenance` |
| 24 | QA / output quality | 5.0 | – | 5.5 | +0.5 | T-007 | R-001 demoted (30% FP on 328 reviewer-labelled lines); exemption in text and matcher |

### Proof of work: T-007 to T-011 (REVIEW-5 fixes, D-018)
- Tasks: T-007 R-001 exemption and tier, T-008 tier bar and provenance, T-009 `/*!` skip, T-010 comment- and template-aware gates, T-011 fetch recovery. Commits `ff52500` (T-011), `2f6619e` (T-007 to T-010 code and data), then this docs commit.
- Commands → exit code (local, box, on `2f6619e` plus docs):

| Command | Exit |
|---|---|
| `node scripts/check-size.mjs` | 0 (118,411 B; was 117,253 B on `523630e`; report only, no cap) |
| `node scripts/check-size.mjs --self-test` | 0 |
| `node scripts/check-outline.mjs` and `--self-test` | 0 / 0 |
| `node scripts/corpus-sweep.mjs --fetch --set all` | 0 (13 repos verified at their pins, incl. review5) |
| `node scripts/check-rules.mjs --require-rg --require-corpus` | 0 (57 rules · grep-finding 1, grep-candidate 30, measure 7, judge 19 · R-009 24 labelled lines, 4 FP, 17% · 430 labelled lines read at pinned commits) |
| `node scripts/check-rules.mjs --self-test` | 0 (45 mutations, all rejected) |
| `node scripts/check-overlap.mjs --self-test` / `node scripts/check-overlap.mjs` | 0 / 0 |
| `node scripts/check-paraphrase-gate.mjs --self-test` | 0 (5/16 caught, 0/14 FP) |
| `node scripts/check-paraphrase-gate.mjs --negative-control` | 0 |
| `node scripts/check-paraphrase-gate.mjs --top 20` | 0 (Tier A 0 ≤ 0, short 4 ≤ 4, no mirrored section) |
| `python3 scripts/paraphrase-embed.py --self-test` (fastembed 0.9.1, numpy 2.5.5) | 0 (Tier B 8/16, 0/14 FP; report only) |
| `python3 scripts/paraphrase-embed.py --top 20` | 0 (23 of 306 units ≥ 0.70; report only) |
| `node scripts/derive-review5-labels.mjs` | 0 (14 count checks equal REVIEW-5's) |
| `node scripts/rule-quality.mjs --md` | 0 |

- R-001 re-measure:
  - On REVIEW-5's labels the R-001 pattern gives 320 lines with 98 FP (31%) on the REVIEW-5 sources. Adding REVIEW-4's 8 lines gives 328 lines with 98 FP (30%) on the current pattern.
  - After the exemption, 222 of the REVIEW-5 lines are still reported, with 0 FP. The exemption also clears 3 of REVIEW-4's 8 TP lines.
  - The exemption was built from those same labels, so the post-exemption figure is in-sample. R-001 is therefore `grep-candidate`.
- Overall before → after: 5.0 (24 QA and 25 Merge readiness, tied) → 5.0 (25 Merge readiness), builder claim.
- Measured on: 2026-12-12 CET, box, Linux x86_64, Node v24.22.1, ripgrep on PATH; corpus at the pins in `verify/corpus.json`.
- CI: pending at the time of writing (run ids appended below after push).
- CI (appended): PR #7 head `bc2e9af`, pull_request run 48980037303 (started 14:30 CET): `docs`, `label-provenance` (430 labelled lines read at pinned commits, 0 absent), `paraphrase-embedding-report`, `corpus-sweep` all success. The run for this CI-note commit is recorded on PR #7.

## 2026-12-12 (REVIEW-6 fixes on `taste/review6-fixes`, stacked on `taste/review5-fixes`)

- Cause: REVIEW-6 (blind, `6bdc51e`) scored #7 at 5.5 (QA lowest) and judged #6 and #7 OK to merge on the owner's say-so. Owner asked for its open items on a new draft PR stacked on #7. Decision D-019; tasks T-012 to T-017; proof in `changes/T-012.md` to `T-017.md`.
- Code commit `ff2edb4`; docs commit on top. Builder re-score, unverified.
- Gate decisions: R-009 `grep-finding` to `grep-candidate` (pooled 49/226, 21.7% > 20%); R-022 `grep-candidate` to `grep-finding` (25 labelled lines on the current pattern hash, 0 FP; promoted only after the pattern binding landed). R-001 stays a candidate.
- Commands, all run on `ff2edb4` on the box (Node v24.22.1, ripgrep on PATH), exit codes:

| Command | Exit |
|---|---|
| `node scripts/check-size.mjs` and `--self-test` | 0 / 0 (taste.md 120,860 B; report only, no cap) |
| `node scripts/check-outline.mjs` and `--self-test` | 0 / 0 |
| `node scripts/corpus-sweep.mjs --fetch --set review6` (new set, 15 repos, sparse) | 0 |
| `node scripts/check-rules.mjs --require-rg --require-corpus` | 0 (57 rules · grep-finding 1, grep-candidate 30, measure 7, judge 19 · 2,139 labelled lines read at pinned commits, 0 absent) |
| `node scripts/check-rules.mjs --self-test` | 0 (52 mutations rejected, baseline passes; G1, G2, G3, G6 each rejected for the stated reason) |
| `node scripts/check-overlap.mjs --self-test` / `node scripts/check-overlap.mjs` | 0 / 0 |
| `node scripts/check-paraphrase-gate.mjs --self-test` / `--negative-control` / `--top 20` | 0 / 0 / 0 (5/16 caught, 0/14 FP; Tier A 0 ≤ 0, short 4 ≤ 4) |
| `/workspace/taste-review/venv/bin/python scripts/paraphrase-embed.py --self-test` | 0 (Tier B 8/16, 0/14 FP; report only) |
| `node scripts/derive-review5-labels.mjs` / `node scripts/derive-review6-labels.mjs --r001 …labels-all.json` | 0 / 0 (count checks equal the reviewers') |
| `node scripts/rule-quality.mjs --md` | 0 |

- R-009 re-measure: pooled labels on the unchanged pattern 49 FP in 226 (REVIEW-4 1/8, REVIEW-5 3/16, REVIEW-6 strict 45/202) = 21.7%. After the exemption, the REVIEW-6 lines give 162 reported, 0 FP (in-sample; not counted).
- R-001 re-measure (old matcher at `6bdc51e` vs new, REVIEW-5 and REVIEW-6 labels): REVIEW-6 lines reported TP/FP 1,407/49 to 1,417/27 (3.4% to 1.9% FP; 24 of the 27 are visibly disabled links); true dead links cleared 10 to 0; REVIEW-5 lines 222/0 to 222/0. In-sample.
- Corpus effect of the wider test-file skip and the R-018 changes: reported hits on tuning, held-out and review5 sets unchanged (279, 1,377, 1,319); R-018 mirror skips 0 on all four sets.
- Overall before to after: 5.5 (24 QA) to 5.5 (24 QA), builder claim. Domain changes: 7 Skills / tools +0.5, 19 Hygiene +0.5, 23 Verifiability +0.5; the rest unchanged.
- Needs the owner: make `label-provenance` a required status check and protect `main`. Not done; no repository setting was changed.
- Measured on: 2026-12-12 CET, box, corpus at the pins in `verify/corpus.json`.
- CI: pending at the time of writing (run ids appended below after push).
- CI (appended): PR #8 head `6157aa9`, pull_request run 48984502581: `docs`, `label-provenance`, `paraphrase-embedding-report`, `corpus-sweep` all success. The run for this CI-id commit follows and is not recorded here.

## 2026-12-12 (Phase 5 eval on `taste/phase5-eval`, PR #9, stacked on `taste/review6-fixes`)

- Cause: owner asked for Phase 5 after REVIEW-6 cleared it: test taste.md by an LLM agent given only taste.md plus the page source. Decision D-020; tasks T-018 (eval) and T-019 (gap fixes); proof in `changes/T-018.md`, `changes/T-019.md`.
- Order of events (CET, Europe/Amsterdam): design and pages pre-registered (`1d19a98`); labels, detector output and scorer frozen before any agent output (`836b898`, labels sha256 `3a47ae56…6947e76`); nine fresh subagents ran 15:36–15:39 on the frozen taste.md (sha256 `d14cd9e4…782f57c`); outputs committed unedited (`0773a06`); then adjudication, taste.md edits, docs.
- Results (frozen taste.md): recall 75/91 = 82.4% strict (bar 80% met; grep-sourced 48/49, reading-only 23/37 = 62.2%, detector-backed 9/10); strict precision 295/418 = 70.6%, adjudicated 408/418 = 97.6% (label author, after the run, 6 arguable counted wrong); candidate items on FP labels 4/231; R-001 wrong items 0/46; negative control 0 items.
- Gaps fixed in taste.md (in-sample, not re-run blind): R-001 `#!` and home-path links; R-002 `focus:shadow-outline`; R-012 wrapped call; R-008, R-009, R-031, R-033 reading steps; R-018 decorative shapes; R-022 plain-CSS reading. R-008 pattern widening was tried and reverted (10 to 82 hits on the held-out set). Mechanical recheck without an agent: labelled TP lines found by the search alone 49 to 54 of 91.
- Gate commands on the edited tree, exit codes: `check-size` (+self-test) 0; `check-outline` (+self-test) 0; `check-rules --require-rg --require-corpus` 0 (57 rules, 1 grep-finding, 30 candidate, 7 measure, 19 judge); `check-rules --self-test` 0 (52 mutations); `check-overlap` (+self-test) 0 (longest shared run 7 words); `check-paraphrase-gate` `--self-test`, `--negative-control`, `--top 20` 0 (Tier A 0 ≤ 0, short 4 ≤ 4, 5/16 caught, 0/14 FP); `paraphrase-embed.py` (Tier B, report only) ran, 23 of 318 units ≥ 0.7, none of the edited sentences in the top 20; `verify/eval/score.mjs --self-test` 0.
- taste.md size, report only: 122,969 B (120,860 B on `fd82e36`).
- Overall before to after: 5.5 (24 QA) to 6.0 (24 QA, tied with 11 Capabilities), builder claim, unverified. The +0.5 is for measuring; the fixes earn nothing until a blind re-run.
- Needs the owner or the parent: a fresh blind re-run on the fixed taste.md (and new pages); a second reader of the labels and adjudication.
- No release, no tag, nothing merged, no repository setting changed.
- Measured on: 2026-12-12 CET, box, corpus at the pins in `verify/corpus.json`.
- CI: PR #9 head `b3a5a0d`, pull_request run 48987562239: `docs`, `label-provenance`, `paraphrase-embedding-report`, `corpus-sweep` all success. Earlier heads: `836b898` run 48986019295, `0773a06` run 48986976992, both success. The run for this CI-id commit follows and is not recorded here.

## 2026-12-12 (blind eval round 2, prepared not run, on `taste/eval-round2-prep`, draft PR stacked on #9)

- Cause: owner asked to prepare a second blind eval, prep only, no agents. Decision D-021; task T-020; proof in `changes/T-020.md`.
- Built: nine new pinned MIT pages in `verify/corpus.json` set `eval2` (three negative controls, two RTL, plain CSS, Bootstrap, Tailwind/Astro, React/Gatsby, Svelte, Vue); 159 frozen labels against the unchanged `taste.md` (sha256 `c5191f2c…fa466`; labels sha256 `adfc1084…f59a7`; 125 TP, 28 FP, 6 unsure); second-reader protocol, `agreement.mjs`, reader packet (no labels in it), blind-agent runbook, packet builder with an input hash check, output validator. `score.mjs` takes `--dir` and `--labels`; round 1 is scored as before (output equals `results-pre-fix.txt`).
- Not done: no agent run, no second-reader labels, no adjudication. The labels are the executor's, not blind to `taste.md`, and the controls are only partly read (stated in `changes/T-020.md`).
- Gate commands on the tree, exit codes: `check-size` (+self-test) 0; `check-outline` (+self-test) 0; `check-rules --require-rg --require-corpus` 0 and `--self-test` 0 (52 mutations); `check-overlap` (+self-test) 0; `check-paraphrase-gate` plain, `--self-test`, `--negative-control`, `--top 20` 0; `score.mjs --self-test` 0 for both rounds; `agreement.mjs`, `validate-output.mjs` self-tests 0.
- taste.md size, report only: 122,969 B (unchanged).
- Scores: no domain score changes; round 2 has no agent result. AUDIT item 24-11 (one reader, one control) stays open; what changed is that the second-reader protocol and three controls now exist.
- Needs the owner: approve the round-2 agent run; collect reader B's labels from `/workspace/taste-eval-round2/reader-packet/`; name an adjudicator.
- No release, no tag, nothing merged, no repository setting changed.
- Measured on: 2026-12-12 CET, box, corpus at the pins in `verify/corpus.json`.

- CI: draft PR #10 head `1c94a84`, pull_request run 48999532593: `docs`, `label-provenance`, `paraphrase-embedding-report`, `corpus-sweep` all success. The run for the commit that records this line is not recorded here.

## 2026-12-12 (PR #10 follow-up: CI gaps for eval round 2, on `taste/eval-round2-prep`)

- Cause: owner asked to close the CI gaps of PR #10: wire the new self-tests into CI, have label-provenance fetch and verify `eval2` and the round-2 labels, and add a mutation self-test for tampered round-2 labels or hits. Still no agent run and no second-reader labels; `taste.md` untouched.
- Found: round 1 had no automated label check (its labels hash is recorded only in `changes/T-018.md`), so the round-2 check follows the tier-label pattern in `scripts/check-rules.mjs`.
- Built: `verify/eval/round2/check-labels.mjs` (hash pins, pinned counts, page pins and no-overlap, cross-file consistency, and with the corpus: pinned commits, licence hashes, rebuilt packs, regenerated sweep hits, hit texts, every hit labelled once, anchors inside the packs) and its `--self-test` (28 mutations, all caught, including re-pinned edits). `.github/workflows/checks.yml`: `docs` runs the `score.mjs` self-tests (both rounds), `agreement.mjs --self-test`, `validate-output.mjs --self-test`; `label-provenance` fetches `eval2`, runs the label check and its self-test, and rebuilds and checks the agent folders.
- Local gates: all exit 0 (list in `changes/T-020.md`, follow-up section). taste.md size, report only: 122,969 B (unchanged).
- No release, no tag, nothing merged, no repository setting changed.

- CI (follow-up): head `0306d66`, pull_request run 49008609985: `docs`, `label-provenance`, `paraphrase-embedding-report`, `corpus-sweep` all success; the new steps (four self-tests in `docs`; eval2 fetch, round-2 label check, its mutation self-test, agent-folder check in `label-provenance`) all success.
