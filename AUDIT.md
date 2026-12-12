# AUDIT.md: taste multi-domain audit (snapshot)

<!--
Owner: agents. Rewritten nightly 22:00–05:15 (local Europe/Amsterdam time; PROGRAM.md §2.1) by the integration lane only
(TASKS.md §6), for the domains in that night's rotation. History lives in AUDIT-LOG.md. PRs re-score touched domains
in `changes/T-nnn.md`; the integration lane folds them in. Other lanes never edit this file.
-->

Audit date: 2026-12-12 (builder re-score of the Phase 5 branch `taste/phase5-eval`, PR #9, stacked on PR #8 `taste/review6-fixes` `fd82e36`) · Code commit: see PR #9 head (docs on top) · Auditor: Taste executor (builder, self-scored, unverified) · Verifier: none yet; REVIEW-6 scored `6bdc51e` at 5.5

## 1. Summary

| Field | Value |
|---|---|
| Overall (lowest scored domain) | **6.0** (24 QA / output quality, tied with 11 Capabilities) · unscored 9 (10 Lightweightedness unscored: size is not scored, D-011) · n/a 1 proposed (9 RAM usage) |
| Previous audit | builder re-score of PR #8 (`fd82e36`): 5.5 (24 QA). REVIEW-6 of `6bdc51e` (PR #7): 5.5 (24 QA). REVIEW-5 of `b40f65f`: 5.0 |
| Scored domains at target (≥ 9.5) | 0/15 |
| Merge blocked by a drop ≥ 0.3? | no drop. Phase 5 evidence is the builder's own, not independently reviewed. REVIEW-6's two P1 and three P2 items and its P3 items are addressed on this branch (D-019, changes/T-012 to T-017), not yet re-reviewed. Making `label-provenance` a required check needs the owner (repo setting, not changed) |
| CI | PR #8 head `6157aa9`, pull_request run 48984502581: all four jobs (`docs`, `label-provenance`, `paraphrase-embedding-report`, `corpus-sweep`) success. Local gate on `ff2edb4`: every blocking command exit 0, including `check-rules --require-rg --require-corpus` (2139 labelled lines read at pinned commits) and `--self-test` (52 mutations) |

| # | Top risk | Domain | Likelihood × impact | Mitigation task |
|---|---|---|---|---|
| 1 | Nine blind agent runs exist (Phase 5), but the labels are the executor's and incomplete (strict precision 70.6% is a label-coverage floor), reading-only recall is 62.2%, and the gap fixes (T-019) were never re-run blind; judge-rule clarity is partly measured, not proven | 24, 11 | M × M | blind re-run on the fixed taste.md and on new pages |
| 2 | Paraphrase gates are lexical (Tier A) and embedding-based (Tier B, report only); heavy paraphrase passes both (about 6/16 planted cases). The restored material was written right after reading upstream and the first draft tripped Tier A on 46 of 110 units, so the gate shaped the final wording | 24 | M × M | re-review by a second reader (T-005) |
| 3 | One blind pass on 9 pages with one agent type and one adjudicator who also wrote the labels; no second reviewer; one clean negative control | 24, 14-16 | likely × M | independent review of `verify/eval/` |

## 2. Scorecard

Builder re-score of `taste/phase5-eval` (Phase 5, D-020). "Previous" is the builder's score of PR #8. "REVIEW-6" is the independent review of `6bdc51e` (the last independent score). "Now" is the builder's claim for this branch, unverified until a re-review. Δ is Now minus REVIEW-6.

| # | Domain | State | Previous | REVIEW-6 | Now | Δ | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | Architecture | scored | 7.0 | – | 7.0 | 0.0 | PROJECT-MAP and CHANGELOG updated; hand check with `git ls-files`; `scripts/verify/project-map` missing |
| 2, 3 | Memory, Swarm | unscored | – | | | |
| 4 | Soundness | scored | 6.5 | 7.0 | 7.0 | 0.0 | R-009's finding claim is withdrawn on the numbers (49/226, 21.7%); R-001 no longer clears tooltip toggles or `return false`; the template-literal gate regression is fixed for whole documents. Nuxt `htmlAttrs`, runtime `dir` and i18n-default gate misses are not fixed |
| 5 | Security | scored | 8.0 | 8.0 | 8.0 | 0.0 | no secrets; CI `contents: read`; clones pinned by SHA |
| 6 | Safety | scored | 7.5 | 7.5 | 7.5 | 0.0 | draft PR only; no force-push, no merge, no push to main, repo settings and branch protection not touched (a required `label-provenance` check needs the owner) |
| 7 | Skills / tools | scored | 6.0 | 6.5 | 7.0 | +0.5 | labels bound to the pattern they were made on; per-rule counts pinned; one line one label (found 2 real double counts); G1, G2, G3, G6 each rejected by a named self-test mutation (52 total). Residual: labels, hash and counts edited together in one commit still pass; not a required check |
| 8 | Ergonomics (incl. LLM usability) | scored | 7.0 | 7.0 | 7.0 | 0.0 | R-009 names its exemptions; R-001's Check cell is longer still |
| 9 | RAM usage | n/a proposed | – | | | no runtime |
| 10 | Lightweightedness | unscored | – | – | – | size is not scored (D-011). Reported: taste.md 120,860 B (118,411 B on `6bdc51e`); `verify/review6-labels.json` 690 KB |
| 11 | Capabilities | scored | 6.0 | 6.0 | 6.0 | 0.0 | one finding again (R-022, Tailwind-only, 25 labelled lines, 0 FP) in place of R-009; 30 candidates |
| 12 | Features | scored | 7.0 | 7.0 | 7.0 | 0.0 | no change |
| 13 | Functionality | scored | 6.0 | 6.5 | 6.5 | 0.0 | R-001 FP among reported labelled lines 3.4% to 1.9% and wrongly cleared dead links 10 to 0, both on REVIEW-6's own lines (in-sample). R-018 mirror and template fixes change no hit on the four corpora. R-018 and R-031 still noisy |
| 14–16 | Wiring over allow, Wiring Q&A, E2E testing | unscored | – | | | Phase 5 eval |
| 17 | Review rigor | scored | 7.0 | 7.5 | 7.5 | 0.0 | every REVIEW-6 item acted on; the R-009 demotion follows the checker, not the exemption's in-sample result; R-022's "41/0" count not used as evidence because it has no lines |
| 18 | Sanity | scored | 8.0 | 8.0 | 8.0 | 0.0 | every blocking gate exits 0 locally; CI run ids in AUDIT-LOG.md |
| 19 | Hygiene | scored | 7.0 | 7.0 | 7.5 | +0.5 | `by` strings say derived or hand; disputed REVIEW-4 labels corrected and attributed; README `.upstream/` note |
| 20–22 | Hardness, Holistic, A/B testing | unscored | – | | | |
| 23 | Verifiability | scored | 6.0 | 6.5 | 7.0 | +0.5 | pattern hash binds labels; 2,139 labelled lines read at pinned commits; REVIEW-6's R-001 labels (1,504) and R-009 labels (207, derived with count checks) are in the repo. R-022 evidence is REVIEW-5's only |
| 24 | QA / output quality | scored | 5.0 | 5.5 | 6.0 | +0.5 | first blind-agent evidence: 9 fresh agents, 418 items; recall 82.4% strict (bar 80% met; grep-sourced 98%, reading-only 62.2%), strict precision 70.6% (floor, labels incomplete), adjudicated 97.6% by the label author (upper estimate), candidates kept on FP labels 4/231, R-001 0/46 wrong, negative control 0 items. The gain is for measuring, not for the T-019 fixes, which are in-sample and not re-run blind; the after-fix agent score is not measured |
| 25 | Merge readiness | scored | 5.0 | 6.5 | 6.5 | 0.0 | new draft PR is stacked on #7 (and so on #6); not re-reviewed |

Overall = lowest scored domain: **6.0** (24 QA; 11 Capabilities is also 6.0). Not at target. Before this branch: 5.5 (24 QA).

Phase 5 (D-020, PR #9): `verify/eval/` holds the pre-registered design (`changes/T-018.md`), labels, 9 unedited agent runs, the scorer and the post-run adjudication; gap fixes are `changes/T-019.md`. A fresh blind re-run on the fixed taste.md is required before any claim of improvement.

REVIEW-6 items, status on this branch's base (D-019, PR #8):
1. (P1) R-009: exempted placeholder hints and fixture paths; 49/226 (21.7%) pooled on unchanged-pattern labels, so demoted to `grep-candidate` (changes/T-012).
2. (P1) Tier check: pattern hash bound to labels, per-rule counts pinned, labels deduped, G1/G2/G3/G6 rejected in the self-test. Residual limit documented; the required-check and branch-protection part needs the owner (changes/T-013).
3. (P2) R-001 exemption: over-clears removed, missing forms added; in-sample 1.9% FP, 0 true dead links cleared on labelled lines (changes/T-014).
4. (P2) R-018: `-rtl` mirrors skipped, whole-document template literals open the gate; Nuxt `htmlAttrs`, runtime `dir` and i18n default not done (changes/T-015).
5. (P2) R-022 promoted, Tailwind-only (changes/T-016).
6. (P3) Relabels, label provenance wording, README `.upstream/` note (changes/T-017).

## 3. Findings (all domains)

| ID | Severity | Finding | Evidence | Recommendation | Task | Status |
|---|---|---|---|---|---|---|
| R-01 | P1 | "Own words" not met in §2, §4, §7, §9, §10 and mirrored §3/§5/§6 (review §4, §6.1) | REVIEW.md | restructure and merge, not synonym swaps | T-003 | fixed in `42c1826` (gate: Tier A 0, no mirrored section); re-review pending |
| R-02 | P1 | Gates blind to paraphrase (16/16 planted passed) | REVIEW.md §5 | adopt sentence gate, fixture, ratchet, negative control | T-003 | fixed (D-012); catch rate 5/16 (A), 8/16 (B) |
| R-03 | P1 | Contradictions: hover/press, line length, display ceiling, agent-only rules, gradient checklist, tagline reveal, precedence, spacing tokens, translation growth | REVIEW.md §2 | reconcile | T-003 | fixed |
| R-04 | P1 | Dead §8 references | REVIEW.md §3 | interim rule | T-003 | fixed (§1 interim note; §2.3 is the stand-in) |
| R-05 | P2 | Repo meta in taste.md; size cap in CI | REVIEW.md §6.6 | move out; report-only size | T-001, T-003 | fixed (D-011, D-013) |
| R-06 | P2 | License notices not inside taste.md; "© 2025 Paul Bakaus" unverifiable | REVIEW.md §7 | NOTICE block in file; verify copyright | T-003 | fixed (§11 with full texts, guarded by check-overlap) |
| R-07 | P2 | Dropped upstream ideas (P1 list, P2/P3) | REVIEW.md §8 | restore in own words | T-003 | fixed for P1 and most P2/P3; Refuse list lives in §2.3 prose tables, §8 untouched |
| R-08 | P2 | Phase 3 audit trail missing | REVIEW.md §6.9 | AUDIT, log, changes/T-003 | T-003 | fixed (this audit) |
| 25-01 | P1 | No `main` branch; PR base was `bootstrap/empty-base` | owner decision 2026-12-10 | `main` created from `365a9ca`, default branch set, PR retargeted, bootstrap branch deleted | – | fixed (this PR) |
| 11-01 | P1 | Owner questions Q-01 to Q-04 | PRD.md §11 | decided D-002 to D-005 | – | fixed (this PR) |
| 19-01 | P2 | `T-` prefix for both rules and tasks | taste.md §8 | `R-nnn`, enforced by `check-outline` | – | fixed (this PR) |
| 19-02 | P3 | Template-format slots remain in loop docs | grep | keep (format templates); fill as used | T-006 | open |
| 23-01 | P2 | No independent verifier; loop scripts missing | scripts/verify empty | owner picks a verifier; build `scripts/verify/gate` | T-006 | open |
| 10-01 | P3 | Loop docs are ~103 KB; upgrade to smort v17 declined | D-006 | owner confirms D-006 or asks for v17 | – | open |
| 11-02 | P1 | §8 rules table empty (FR-004) | taste.md §8 | write 40-60 rules with checks | T-004 | fixed in Phase 4 (58 rules, D-014) |
| 24-04 | P2 | §8 grep patterns were fixture-tested only; real-code false-positive rate unknown | REVIEW-3 | committed corpus sweep over five pinned repos, real-code fixtures, before/after noise table | T-004 | partly fixed (D-016): estimates by one labeller, recall unmeasured, no blind pass; T-005 continues |
| 24-06 | P1 | REVIEW-4: blind grep precision poor outside React/Tailwind; executor labels optimistic and totals-only; recall unmeasured; RTL gate false opens; R-022 vs §6.7; R-031/R-018 recall; sweep blind to .js/.scss and vendored builds; D-016 slots wording | REVIEW-4 | D-017 | T-004 | partly fixed in `92cd5e4`: tiers, held-out labels, seeds, sweep and gate fixes; held-out precision is still poor for most candidate rules (by design they are not findings); re-review pending |
| 24-07 | P1 | REVIEW-5: R-001 is `grep-finding` but 31% FP on new blind sources (JS-wired `href="#"`, spec files) | REVIEW-5 §1, §4 | demote to candidate or add a written JS-control exemption; re-measure blind | T-007 | fixed on `taste/review5-fixes` (demoted; exemption in-sample); re-review pending |
| 7-02 | P1 | REVIEW-5: tier check gameable by editing `verify/heldout-labels.json` | REVIEW-5 §4 (M1–M3) | hard-code the bar; require a named, labelled added alternative; store label provenance | T-008 | fixed on `taste/review5-fixes`; re-review pending |
| 7-03 | P2 | REVIEW-5: `/*!` banner exclusion hides authored and RTL CSS | REVIEW-5 §5 | skip only with a minified/bundled signal or a vendor allow-list; never skip `*-rtl.css` unchecked | T-009 | fixed on `taste/review5-fixes`; re-review pending |
| 4-02 | P2 | REVIEW-5: multi-line comments and template literals open the RTL gate | REVIEW-5 §6 | track comment and string state across lines; add fixtures | T-010 | fixed on `taste/review5-fixes`; re-review pending |
| 7-04 | P3 | `corpus-sweep.mjs --fetch` leaves a failed clone in place and later runs skip it; the sweep then exits 0 with that repo at 0 files | local run on `523630e`: first Bulma fetch failed (TLS), three retries reported `FAIL heldout jgthms/bulma @ HEAD`, held-out sweep exit 0 with `bulma 0 files` | refetch when the directory has no commit; fail the sweep when a pinned repo has 0 files | T-011 | fixed on `taste/review5-fixes` |
| 24-10 | P1 | Phase 5 blind eval: reading-only recall 62.2% (R-031 eyebrows ×5, R-009 stand-ins ×3, R-001 `#!` ×3, R-002 `focus:shadow-outline`, R-008, R-033 token pairs); strict precision floor 70.6% because labels cover 91 of 408 correct items | `verify/eval/results-pre-fix.txt` | fix text and patterns; re-run blind | T-018, T-019 | fixed in-sample; re-run pending |
| 24-11 | P2 | Phase 5 labels and adjudication are the executor's, with no second reader; negative control is one page | `changes/T-018.md` deviations 5–7 | independent review of `verify/eval/`; more control pages | T-018, T-020 | open: round 2 is prepared (T-020: nine new pages, three controls, frozen labels, second-reader protocol and agreement script); no agent run and no second reader's labels exist yet |
| 24-08 | P1 | REVIEW-6: R-009 is `grep-finding` but 22% FP on fresh sources (`placeholder=` hints, fixture and snapshot files) | REVIEW-6 §R-009 | exempt both; re-measure; demote if above the bar | T-012 | fixed: demoted to candidate (21.7% pooled) |
| 7-05 | P1 | REVIEW-6: tier check gameable by narrowing or widening a pattern, flipping labels with a re-pin, or duplicating labels (G1, G2, G3, G6) | REVIEW-6 §Tier check | bind pattern hash to labels, pin counts, dedupe, add mutations | T-013 | fixed in code and self-test; residual limit (labels, hash and counts edited together) and required check need the owner |
| 24-09 | P2 | REVIEW-6: R-001 exemption over-clears tooltip/popover toggles, `return false`, bare `role="button"`; under-clears AdminLTE, Livewire, htmx, AngularJS, Stimulus | REVIEW-6 §R-001 | tighten and extend; re-measure | T-014 | fixed; 1.9% FP in-sample; `[routerLink]`, delegated handlers not added |
| 4-03 | P2 | REVIEW-6: R-018 gate closes for whole-document template-literal HTML; `-rtl` mirror stylesheets produce mirror hits | REVIEW-6 §R-018 | read whole-document templates; skip mirrors | T-015 | fixed with fixtures (no corpus hit changes); Nuxt `htmlAttrs`, runtime `dir`, i18n default open |
| 11-01 | P2 | REVIEW-6: R-022 should be promoted once the tier check is bound, stating Tailwind-only | REVIEW-6 §Open issues 5 | promote after T-013 | T-016 | fixed |
| 19-01 | P3 | REVIEW-6: REVIEW-4 labels disputed; derived labels read as hand labels; README silent on `.upstream/` | REVIEW-6 §Open issues 6, 7 | relabel, rename `by`, README note | T-017 | fixed |
| 25-02 | P2 | Stacked merges of #2–#4 landed on their base branches, not `main`; phases 2–4 reached `main` only through PR #5 | `gh pr list`: #2 base `taste/phase-1-scaffold`, #3 base `taste/phase-2-landing-page`, #4 base `taste/phase-3-impeccable`; PR #5 merged 18:44 CET | retarget stacked PRs to `main` before merging, or land the stack in one PR | – | fixed by PR #5 |
| 24-05 | P1 | REVIEW-3: noisy R-026, R-029, R-002, R-015, R-028, R-018, R-024, R-004; misses (Tailwind v4, tracking-tighter, video, visual eyebrow); severity vs ban inconsistent; overlaps; R-033 method | REVIEW-3 | D-016 | T-004 | fixed in `55f9a3c`; re-review pending |
| 24-03 | P1 | REVIEW-2: false copyright claim; short near-copies outside the gate; §2.3/§4.3/§9.3 mirrors; §11 overstated; "fifty years"; vague RTL; figma-designer wording; T-004 size line; fastembed unpinned | REVIEW-2 §6 | fix all | T-003 | fixed in `89f8257` (D-015); re-verification pending |
| 24-01 | P2 | Verbatim and lexical gates miss heavy paraphrase | planted fixture: 6/16 pass both tiers | Phase 5: second-agent read of the flagged list and the whole file | T-005 | open (narrowed by D-012) |
| 24-02 | P2 | §11 is exempt from the overlap checks | check-overlap.mjs | license blocks must equal `licenses/*` byte for byte; other prose capped at 4,000 B | – | fixed (D-013) |
| 4-01 | P3 | Distillation fidelity was self-checked against the source tables (scale, text styles, spacing, radius, palette, timings) but not by a second reader | – | verifier reads §6 against `landing-page-design` | T-005 | open |
| 12-01 | P3 | Hero gradient-text default conflicts with impeccable's stance | taste.md §2.4, §6.5 | off unless the brief asks | T-003 | fixed |
| 1-01 | P3 | Plan: "tiny TS" size check; shipped plain Node `.mjs` | scripts/check-size.mjs | accept | – | open |
| 7-01 | P3 | No routines (gates, nightly audit) were created by this run | dev-loop-setup "Start the loop" | parent bot creates them if the owner wants them | – | open |

## 4. Domains

Each domain: what to check, required evidence, rubric anchors (6 / 8 / 9.5 / 10). Commands follow the project's profile (AGENTS.md §3).

### 4.1 Architecture
- **Check:** PROJECT-MAP.md matches the code: constituent paths, declared vs extracted edges, layering, no cycles, allowed licenses, complete spec cards; one owner per piece of state; runtime topology matches ARCHITECTURE-TDD.md §2; scaling limits known; nothing outside the profile's stack.
- **Evidence:** `scripts/verify/project-map` report (PROJECT-MAP.md §6; `unverifiable (script missing)` until it exists, which leaves this domain unscored); the extracted graph it wraps (PROJECT-MAP.md §3.3); ADR links. Each drift line or cycle is a `1-nn` finding.
- **Anchors:** 6 map drift, a cycle, or unclear ownership · 8 map matches the code; a few optional card fields or `declared, not extractable` edges unexplained · 9.5 zero drift and zero cycles; every required card field filled; every cross-constituent call is a declared edge through a documented contract; licenses all allowed · 10 plus a measured scaling limit per component.

### 4.2 Memory (agent)
- **Check:** what agents persist between sessions (notes, AGENTS.md §10), whether it is retrieved, pruned, and free of secrets.
- **Evidence:** last 7 days of sessions (did they read AGENTS.md §10?); `gitleaks detect --no-git -s <memory_dir>`; stale-entry count.
- **Anchors:** 6 a known mistake repeated this week · 8 no repeats, some stale entries · 9.5 no repeats in 14 days, weekly pruning, zero secrets · 10 plus every entry has source and date and retrieval was tested with a planted question.

### 4.3 Swarm
- **Check:** coordination between agents: duplicate work, conflicting edits, handoffs with full IDs, deadlocks, PR count vs delivery mode.
- **Evidence:** active agents with claims; touch-set overlap check (TASKS.md §4); `gh pr list --state open`; conflicts this week; PR diffs vs touch-sets.
- **Anchors:** 6 duplicate work, overlapping running touch-sets, or too many PRs · 8 no duplicates, conflicts resolved within a day · 9.5 every running task claimed and disjoint, zero hand-merged hot files, PR count matches the mode, handoffs logged · 10 plus tooling enforces lanes and touch-sets.

### 4.4 Soundness
- **Check:** logic and invariants; doc and PR claims match behavior; edge cases; types prevent invalid states.
- **Evidence:** invariant list with a test each; property tests; 5 claims from the last PR spot-checked.
- **Anchors:** 6 a documented claim is false · 8 invariants tested, claims match · 9.5 every invariant tested, every claim spot-checked true, invalid states unrepresentable · 10 plus runtime invariant checks, fuzzed.

### 4.5 Security
- **Check:** threat model (ARCHITECTURE-TDD.md §9), authz on every entry point, secrets, CVEs, OWASP Top 10, webhook signatures, CSP and cookies (web).
- **Evidence:** AGENTS.md §7.5 commands; authz test list; headers check (`curl -sI <PREVIEW_URL>`, web).
- **Anchors:** 6 no critical CVEs but untested authz · 8 all entry points authz-tested, no high CVEs · 9.5 zero high/critical CVEs, secret scan clean, every threat mitigated with a test, strict CSP (web) · 10 plus an adversarial review found nothing new.

### 4.6 Safety
- **Check:** owner-only actions (PROGRAM.md §6.2) stay behind approval; guardrails on user-facing and AI output; domain gates (age, medical, financial).
- **Evidence:** agent token and scope inventory; tests that destructive endpoints need confirmation; action logs vs approvals.
- **Anchors:** 6 an action was taken without approval · 8 none, guardrails untested · 9.5 none in 30 days, guardrails tested, least-privilege tokens · 10 plus red-team prompts against AI features pass.

### 4.7 Skills / tools
- **Check:** every tool, script and dependency is needed, precise and fails loudly; repeated manual steps.
- **Evidence:** inventory with last use; failure test per tool; repeated manual steps.
- **Anchors:** 6 silent failures · 8 clear failures, a few unused tools · 9.5 every tool used and failure-tested, repeats scripted (incl. TASKS.md §6.1) · 10 plus docs generated from schemas.

### 4.8 Ergonomics
- **Check:** developer setup and errors; user task completion, onboarding, accessibility.
- **Evidence:** timed clean-clone setup; steps for top 3 jobs vs PRD targets; error-message review; accessibility report.
- **Anchors:** 6 undocumented setup or a job over target · 8 setup ≤ 15 min, jobs within target · 9.5 one-command setup ≤ 5 min, every error says what happened and what to do · 10 plus a usability test with a real persona.

### 4.9 RAM usage
- **Check:** peak and steady memory per component against AGENTS.md §2.5; leaks; behavior under load.
- **Evidence:** heap after a 5-minute scripted flow (web); `/usr/bin/time -v` or `-l` peak RSS; per-worker RSS under load; 30-minute growth. Every number has "Measured on".
- **Anchors:** 6 one component over budget · 8 all within budget, no leak test · 9.5 ≥ 10% headroom, flat 30-minute leak test · 10 plus tightened budgets still hold.

### 4.10 Lightweightedness
- **Check:** bundle and binary size, dependency count, cold start, idle CPU, no heavy runtimes.
- **Evidence:** build size report; dependency counts from the lockfile; cold start timing.
- **Anchors:** 6 over budget in one place · 8 within budget, some unused deps · 9.5 zero unused deps (`npx knip`, `cargo machete`), cold start measured · 10 plus a flat or falling size trend for 14 days.

### 4.11 Capabilities
- **Check:** what the system does vs PRD Musts/Shoulds and competitor parity rows.
- **Evidence:** requirement ID → status with test links; parity rows checked.
- **Anchors:** 6 Musts missing · 8 Musts built, parity gaps · 9.5 Musts verified, parity met, surpass targets planned · 10 plus a surpass target verified with numbers.

### 4.12 Features
- **Check:** each feature exists, is complete (loading/empty/error), reachable, and flagged if new (where the profile has flags).
- **Evidence:** navigation crawl; flag inventory; per-feature state checklist.
- **Anchors:** 6 unreachable or half-finished feature · 8 all reachable, some missing states · 9.5 all complete, new features flagged with removal tasks · 10 plus stale flags removed within 14 days of full rollout.

### 4.13 Functionality
- **Check:** each feature works end to end with normal, edge and invalid input.
- **Evidence:** test results per feature for each input class; manual check log for the untestable.
- **Anchors:** 6 edge inputs fail · 8 edges mostly covered · 9.5 happy, edge and invalid tests all pass · 10 plus property tests on input-heavy features.

### 4.14 Wiring over allow
- **Check:** grants (tokens, scopes, CORS, CSP, env vars, flags, public tables, entitlements) vs what is wired: nothing granted and unused, nothing used and ungranted.
- **Evidence:** grant-vs-usage table below.
- **Anchors:** 6 several unused or ungranted · 8 one unused grant · 9.5 exact match, documented · 10 plus the gate fails on divergence.

| Grant (type) | Declared in | Used at (file:line) | Verdict (match / unused / ungranted) | Action |
|---|---|---|---|---|

### 4.15 Wiring Q&A
- **Check:** questions traced through the code, e.g. "What calls `create_booking`, and what happens when it fails?"
- **Evidence:** at least 10 questions per audit, each answered with file:line and a proving test.
- **Anchors:** 6 under half traceable · 8 most traced, some untested · 9.5 all traced with a proving test · 10 plus the set covers every ARCHITECTURE-TDD.md §6 contract.

| Q# | Question | Answer | Code path (file:line) | Proving test | Verified |
|---|---|---|---|---|---|

### 4.16 E2E testing
- **Check:** critical journeys (ARCHITECTURE-TDD.md §12) covered, flake rate, run time.
- **Evidence:** 5 repeated runs (e.g. `npx playwright test --repeat-each=5`); journey table; total time.
- **Anchors:** 6 a journey has no E2E · 8 all covered, flake ≤ 5% · 9.5 flake 0% over 5 repeats, run ≤ 10 min · 10 plus UI evidence checks (visual and a11y on web) on every journey.

### 4.17 Review rigor
Merges self-reflection, steelman, scrutiny and creative brainstorm.
- **Check:** agents re-check their own output and scores; the strongest case for the current design is weighed against each proposal; the riskiest assumptions are tested; ideas are specific and ranked.
- **Evidence:** the four tables below.
- **Anchors:** 6 generic reflection, straw-man steelman, risks without checks or vague ideas · 8 specific reflections with one conclusion re-checked; steelman for main proposals; checks for the top 3 risks; ideas ranked · 9.5 every score and claim re-checked with recorded changes; steelman for every proposal with at least one changed or dropped; every top-10 risk has a check and one assumption was tested this week; the top idea has a draft task or A/B test; recurring issues promoted to AGENTS.md §10 · 10 plus a second agent reviewed the reflection and agreed, or a risk found tonight was fixed tonight.

| Claim or decision reviewed | Verdict (kept / changed) | Reason | Evidence | Promoted to AGENTS.md §10? |
|---|---|---|---|---|

| Proposed change | Strongest case for current design | Evidence | Verdict (proceed / modify / drop) |
|---|---|---|---|

| Rank | Weak point / assumption | Likelihood | Impact | Check or test | Task |
|---|---|---|---|---|---|

| Rank | Idea | Metric or domain | Impact (1–5) | Effort (1–5) | Confidence | Next step |
|---|---|---|---|---|---|---|

### 4.18 Sanity
- **Check:** builds, boots and the main path works from a clean checkout.
- **Evidence:** `scripts/smoke.sh` output from a clean clone.
- **Anchors:** 6 needs a manual fix to boot · 8 clean boot, smoke passes with warnings · 9.5 zero manual steps and zero warnings · 10 plus on every supported OS.

### 4.19 Hygiene
- **Check:** lint, format, dead code, TODOs without tasks, naming, commits, PR quality, docs current.
- **Evidence:** AGENTS.md §7.1 commands; `rg 'TODO|FIXME'` vs tasks; last 20 commit messages.
- **Anchors:** 6 warnings disabled or many untracked TODOs · 8 clean, a few untracked TODOs · 9.5 warnings as errors everywhere, zero dead code, every TODO tracked, conventional commits · 10 plus a pre-push hook runs the gate.

### 4.20 Hardness
- **Check:** robustness under faults: fuzzing, fault injection (dependency down or slow, network loss), retries, timeouts, recovery.
- **Evidence:** fuzz minutes and crashes; fault-injection results; timeout and retry per external call.
- **Anchors:** 6 no fuzzing, an outage crashes the app · 8 main parsers fuzzed, graceful errors · 9.5 ≥ 10 min/night fuzzing on every parser and reducer input, every external call has a tested timeout and retry · 10 plus weekly 1-hour fuzz runs with zero crashes.

### 4.21 Holistic
- **Check:** how domains fit together; trade-offs (RAM vs features, security vs ergonomics); progress toward PRD metrics.
- **Evidence:** trade-off table below; PRD metric progress; 7-audit trend of overall.
- **Anchors:** 6 domains in isolation · 8 trade-offs named, metric progress known · 9.5 trade-offs resolved with ADRs, overall improving, metrics on track · 10 plus the resolutions confirmed by data (benchmark or metric) for 14 days.

| Domains in tension | Trade-off | Current choice | ADR | Revisit when |
|---|---|---|---|---|

### 4.22 A/B testing
`n/a` without enough real user traffic for the minimum sample (owner-approved D-nnn).
- **Check:** experiments: hypothesis, metric, sample size, result, keep/revert.
- **Evidence:** experiment table below.
- **Anchors:** 6 changes shipped untested where a test was feasible · 8 experiments defined, some underpowered · 9.5 every uncertain user-facing change tested with adequate samples, decisions logged · 10 plus learnings feed PRD metrics and Review rigor.

| ID | Hypothesis | Flag | Split | Primary metric | Guardrail | Min sample | Start–end | Result (with CI) | Decision | Decision ID |
|---|---|---|---|---|---|---|---|---|---|---|

MUST: keep/revert decisions on user-facing changes are queued for a gate; agents may revert on a guardrail breach.

### 4.23 Verifiability
- **Check:** AGENTS.md §6 holds: checks written first and seen red; proof blocks complete; gate runs (CI or the local gate when CI is unavailable) as the source of truth; independent verifier; fake-work scan; diff-vs-claim; mutation; ratchets; no unobserved citations.
- **Evidence:** verifier reports; red-then-green runs; `git diff main...HEAD --stat` vs claims; fake-work scan; mutation reports; `verify/ratchet.json` vs gate output.
- **Anchors:** 6 a check never seen failing, or a verifier skipped on a merged PR · 8 every merged PR verified, ratchets hold, mutation incomplete · 9.5 100% verified from clean checkouts, all checks red-then-green, zero open fake-work findings, mutation ≥ <80%> on critical modules, every claim mapped · 10 plus an owner spot check this week matched.

| PR | Head SHA | Verifier (full ID) | Gate run (CI or local log) | Checks passed / total | Red-then-green? | Fake-work scan | Diff-vs-claim | Mutation | Ratchets | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|

MUST: `unverifiable` counts as not done and is never shown merge-ready.

### 4.24 QA / output quality
- **Check:** every merged output passes AGENTS.md §7 with no §7.8 slop.
- **Evidence:** gate results per merged PR; slop-scan output; UI evidence for the profile; coverage and mutation reports; spell check; verifier QA checklist.
- **Anchors:** 6 an item is checked by hand only, or slop reached `main` · 8 every item automated, one waiver recorded · 9.5 all items pass in the gate and the verifier's re-run for 7 days, zero waivers, zero slop hits, budgets held · 10 as 9.5 for 30 days plus a clean owner spot check.

| PR | Code | Tests | UI/UX | Performance | Security | Docs | Copy | Slop hits | Waivers | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|

### 4.25 Merge readiness
- **Check:** PROGRAM.md §4 holds: predictive analysis, current matrix, reconciliation in the window, generated files regenerated, semantic conflicts caught, ordered lists, deferral instead of blocking.
- **Evidence:** `verify/conflicts/` history; combined-result gate runs; per-gate metrics in AUDIT-LOG.md.
- **Anchors:** 6 conflicts found at the gate, or a generated file hand-merged · 8 matrix current, most PRs ready, ≤ 1 deferral per day · 9.5 for 7 days every presented PR merge-ready or reconciled, combined gate and verifier green after each merge, no behavior dropped, ≤ <1> deferral per week, reconciliation ≤ 30 min · 10 plus zero textual conflicts in 7 days.

Conflict matrix (one row per PR pair and per PR vs `main`):

| Run | PR A | PR B (or `main`) | Result | Files | Severity (none / textual / semantic) | Resolution |
|---|---|---|---|---|---|---|

Per-gate metrics:

| Gate | PRs open | Conflict rate | Reconciliation (min) | Semantic conflicts caught | Deferred | Merged |
|---|---|---|---|---|---|---|
