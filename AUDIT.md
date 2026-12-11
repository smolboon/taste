# AUDIT.md: taste multi-domain audit (snapshot)

<!--
Owner: agents. Rewritten nightly 22:00–05:15 (local Europe/Amsterdam time; PROGRAM.md §2.1) by the integration lane only
(TASKS.md §6), for the domains in that night's rotation. History lives in AUDIT-LOG.md. PRs re-score touched domains
in `changes/T-nnn.md`; the integration lane folds them in. Other lanes never edit this file.
-->

Audit date: 2026-12-10 (Phase 3 re-review fix audit, on `taste/phase-3-impeccable`) · Commit: `89f8257` · Auditor: Taste executor (builder self-audit) · Verifier: second independent review (REVIEW-2, of `c92e51b`; overall 5.5, lowest 11 and 24 tied). The fixes in `89f8257` are **not yet re-verified** · Profile: cli (ASSUMPTION)

## 1. Summary

| Field | Value |
|---|---|
| Overall (lowest scored domain) | **5.5** (11 Capabilities: FR-004 §8 is Phase 4) · unscored 8 · n/a 1 proposed (9 RAM usage) |
| Previous audit | Builder fix-pass 5.5; REVIEW-2 of `c92e51b`: 5.5 (11 and 24 tied) |
| Scored domains at target (≥ 9.5) | 0/16 |
| Merge blocked by a drop ≥ 0.3? | no drop. Not merge-ready: §8 empty (FR-004), the fix pass needs a re-review, stack must merge #1 → #2 → #3 |
| CI | `89f8257`: run 48661918955, jobs `docs` and `paraphrase-embedding-report` success. Earlier `42c1826`: run 48658439737 |

| # | Top risk | Domain | Likelihood × impact | Mitigation task |
|---|---|---|---|---|
| 1 | §8 rules table still empty; the §2.3 floor stands in (FR-004 unmet) | 11 | certain × M | T-004 |
| 2 | Paraphrase gates are lexical (Tier A) and embedding-based (Tier B, report only); heavy paraphrase passes both (about 6/16 planted cases). The restored material was written right after reading upstream and the first draft tripped Tier A on 46 of 110 units, so the gate shaped the final wording | 24 | M × M | re-review by a second reader (T-005) |
| 3 | No agent has yet been run with taste.md; no fixture evals | 24, 14-16 | certain × M | T-005 |

## 2. Scorecard

Builder scores after the fix pass. "Review" is the independent reviewer's score of the pre-fix head `e1303a0` (blank where the reviewer did not score). Δ is against the review score where one exists, else against the Phase 2 builder score.

| # | Domain | State | Builder | Review | Δ | Evidence |
|---|---|---|---|---|---|---|
| 1 | Architecture | scored | 7.0 | – | 0.0 | PROJECT-MAP updated for the gate (S2.C5) and CHANGELOG; hand check with `git ls-files`; `scripts/verify/project-map` missing |
| 2, 3 | Memory, Swarm | unscored | – | | | |
| 4 | Soundness | scored | 7.0 | 6.0 | +1.0 | all nine review contradictions fixed (hover vs press; one line-length rule 65-75 with 45-75 tolerated; display ceiling 8xl; agent-specific rules tagged `default`; gradient unlock in §6.11; tagline reveal in §2.4 and §6.7; precedence states the two unliftable bans; full spacing token table; 30% translation growth). The "own words" claim is now backed by a gate, but the gate is lexical |
| 5 | Security | scored | 8.0 | 8.0 | 0.0 | no secrets, CI `contents: read`; the new CI job installs `fastembed` from PyPI (unpinned, report-only job) |
| 6 | Safety | scored | 7.0 | 7.5 | -0.5 | stack rebased and pushed only with `--force-with-lease=<branch>:<expected sha>`; never pushed to main, nothing merged. Mistake: `git add -A` on phase-1 committed two gitlinks for `.upstream/` clones (no content); fixed in the next commit (`4fc7d73`) and `.upstream/` is now ignored on #1 |
| 7 | Skills / tools | scored | 7.0 | 6.5 | +0.5 | the gate now scores 5-7 content-word units too (listed every run, blocking above a count ratchet `shortA.max` 4); `fastembed==0.9.1`, `numpy==2.5.5` pinned on Python 3.13. Catch rate on the planted set unchanged (5/16 A, 8/16 B) |
| 8 | Ergonomics (incl. LLM usability) | scored | 7.0 | 6.5 | +0.5 | repo meta removed from taste.md; decision tables (§1 jobs, §4.1 mode matrix, §7 symptom→move); interim rule replaces dead §8 references. File is long (93 KB, 16 KB of it license texts) |
| 9 | RAM usage | n/a proposed | – | | | no runtime |
| 10 | Lightweightedness | scored | 6.0 | – | -0.5 | taste.md 93,475 B (report only, D-011; size is not a reason to cut). Loop docs unchanged ~103 KB |
| 11 | Capabilities | scored | 5.5 | 5.0 | +0.5 | FR-001 better (no dead refs, no meta), FR-002 gate-backed, FR-003 met inside the file (§11), FR-005 met; FR-004 (§8 rules) still unmet, a Must. Anchor 6 = "Musts missing" caps this below 6 |
| 12 | Features | scored | 6.5 | 5.5 | +1.0 | restored: craft floor (§2.3), direction contract, composition tests, truth vs demonstration, mode self-checks and sample-screen content, heuristic anchors and calibration, working-memory caps, eight overload patterns, five personas with probes and a selection table, project-persona template, report order, audit anchors and RTL notes, refine-move depth (polish taxonomy, harden matrix, adapt table, animate by meaning, optimize table), DESIGN.md outline, discovery cadence, headline patterns, tagline reveal recipe, token table |
| 13 | Functionality | scored | 7.5 | 6.0 | +1.5 | every check has a self-test or negative control; the gate fails on 5 planted paraphrases (CI step) |
| 14–16 | Wiring over allow, Wiring Q&A, E2E testing | unscored | – | | | Phase 5 eval |
| 17 | Review rigor | scored | 6.5 | 6.5 | 0.0 | second review acted on item by item (D-015); its fixes are not yet re-verified |
| 18 | Sanity | scored | 8.0 | 8.0 | 0.0 | CI run 48658439737 `docs` job success; local runs of every check exit 0 |
| 19 | Hygiene | scored | 7.0 | 6.0 | +1.0 | false copyright claim corrected in §11, CREDITS (2 places) and D-013 (with a correction note); one `figma-designer` wording in D-004, §11, CREDITS; T-004 size line dropped |
| 20–22 | Hardness, Holistic, A/B testing | unscored | – | | | |
| 23 | Verifiability | scored | 7.0 | 6.0 | +1.0 | planted fixture committed and asserted; ratchet file; reviewer's method adopted; still no `scripts/verify/*` and no re-verification |
| 24 | QA / output quality | scored | 6.0 | 5.5 | +0.5 | the 16 avoidable short near-copies listed in REVIEW-2 rewritten (builder scorer: short flagged 12 → 4, the 4 are facts: contrast thresholds, claim types, share tags, score bands; the reviewer's own scorer counted 22, so counts are scorer-dependent); §2.3 regrouped by where the problem shows, §4.3 a when-to-test table with taste's own examples, §9.3 grouped by cost; §4.2 "before the web"; Arabic-script table in §7. Tier B ≥ 0.70 rose 21 → 26 of 281 units, mostly meaning-preserving rewrites of facts and the new Arabic-script table. Not re-verified; no agent has used the file |
| 25 | Merge readiness | scored | 6.0 | 5.5 | +0.5 | the four REVIEW-2 merge blockers for phase 3 are addressed (copyright, short near-copies, §2.3/§4.3/§9.3 mirrors, §11 wording); needs re-verification and owner approval; stack order #1 → #2 → #3 → #4 |

Overall = lowest scored domain: **5.5** (11 Capabilities; §8 lands in Phase 4). Not at target.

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
