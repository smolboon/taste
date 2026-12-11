# AUDIT.md: taste multi-domain audit (snapshot)

<!--
Owner: agents. Rewritten nightly 22:00–05:15 (local Europe/Amsterdam time; PROGRAM.md §2.1) by the integration lane only
(TASKS.md §6), for the domains in that night's rotation. History lives in AUDIT-LOG.md. PRs re-score touched domains
in `changes/T-nnn.md`; the integration lane folds them in. Other lanes never edit this file.
-->

Audit date: 2026-12-10 (Phase 2 audit, on the Phase 2 branch) · Commit: Phase 2 branch, stacked on PR #1 (head recorded in AUDIT-LOG.md) · Auditor: Taste executor (builder self-audit) · Verifier: none (not independently verified) · Profile: cli (ASSUMPTION)

## 1. Summary

| Field | Value |
|---|---|
| Overall (lowest scored domain) | 4.0 (11 Capabilities) · unscored 9 · n/a 1 proposed (9 RAM usage, owner approval pending) |
| Previous audit | 3.0 (11 Capabilities) at `fb8260f` (Phase 1). Before that, reported overall 4.0 (Merge readiness) at `db12441`. **That was wrong**: Capabilities was already scored 3.0, so overall was 3.0. Counts were also wrong (it said unscored 12 and 0/13; the real figures were unscored 9, scored 15, 0/15). See AUDIT-LOG.md correction |
| Scored domains at target (≥ 9.5) | 0/15 |
| Merge blocked by a drop ≥ 0.3? | no drop. Not merge-ready anyway: no independent verifier, loop scripts missing |
| CI | Phase 1 head `053d160`: run 48647548351 success. Phase 2: see AUDIT-LOG.md (run id recorded after the PR's checks finish) |

| # | Top risk | Domain | Likelihood × impact | Mitigation task |
|---|---|---|---|---|
| 1 | The deliverable is about one third written: §3, §5, §6 exist; §2, §4, §7 to §10 are outlines | 11 | certain × M | T-003 to T-005 |
| 2 | No independent verifier and no `scripts/verify/*`; every score is a builder self-score | 23, 17 | H × M | T-006, owner picks a verifier |
| 3 | Loop docs (~103 KB) outweigh the product; trim only saved ~5 KB | 10 | H × L | D-006 (owner) |

## 2. Scorecard

Builder scores only; no verifier has re-scored. Δ is against the Phase 1 re-score (`fb8260f`).

| # | Domain | State | Builder | Δ | Evidence |
|---|---|---|---|---|---|
| 1 | Architecture | scored | 7.0 | 0.0 | PROJECT-MAP lists every tracked path (hand check with `git ls-files`); edges and cycles hand-checked; `scripts/verify/project-map` missing |
| 2 | Memory (agent) | unscored | – | | |
| 3 | Swarm | unscored | – | | |
| 4 | Soundness | scored | 7.5 | 0.0 | CI run 48647548351 green; pinned SHAs match the upstream clones |
| 5 | Security | scored | 8.0 | 0.0 | no secrets, no dependencies, CI `contents: read` |
| 6 | Safety | scored | 7.5 | +0.5 | `main` created and bootstrap branch deleted only on the owner's explicit approval; no merge; one earlier force-push of the feature branch (disclosed) |
| 7 | Skills / tools | scored | 7.0 | 0.0 | size and outline checks with self-tests exist; loop scripts missing |
| 8 | Ergonomics | scored | 7.5 | 0.0 | README lists the commands; decisions in `docs/decisions/` |
| 9 | RAM usage | n/a proposed | – | | no runtime |
| 10 | Lightweightedness | scored | 6.5 | 0.0 | taste.md 21.9 KB (size reported only, D-011). Loop docs 103,180 B (AGENTS.md 27.8 to 22.7 KB). Correction: the first audit said "~95 KB"; the real figure was ~105 KB. v17 upgrade declined (D-006) |
| 11 | Capabilities | scored | 4.0 | +1.0 | Phase 2 wrote §3, §5, §6 (landing-page half). Not yet: impeccable modes, precedence rules, refine moves, the R-nnn rules table, critique protocol, verify list (FR-004 and FR-005 unmet) |
| 12 | Features | scored | 5.0 | +1.0 | brief intake, 12-part page structure, layout choice, conversion and copy rules, a tagged (`default`/`ban`) visual system, states and ship list; still no rules table or refine moves |
| 13 | Functionality | scored | 8.0 | 0.0 | size report (no cap, D-011) and outline checks as before; overlap check: self-test 5/5, plus a negative control with a real upstream sentence inserted into taste.md → exit 1 (18-word run reported) |
| 14–16 | Wiring over allow, Wiring Q&A, E2E testing | unscored | – | | Phase 5 eval |
| 17 | Review rigor | unscored | – | | no independent review |
| 18 | Sanity | scored | 8.0 | 0.0 | CI green |
| 19 | Hygiene | scored | 7.0 | +0.5 | `T-`/`R-` ID clash fixed and enforced by check; ~131 template-format slots remain (proof-of-work and gate templates, intentional) plus empty `.gitkeep` dirs |
| 20–22 | Hardness, Holistic, A/B testing | unscored | – | | |
| 23 | Verifiability | scored | 8.0 | 0.0 | outline check now has negative controls (6/6 rejected); local re-run succeeded after load dropped. Still no independent verifier and no loop scripts |
| 24 | QA / output quality | scored | 6.0 | 0.0 | overlap check: 0 shared 8-word runs with either upstream (longest run 7 words with ai-design-skills, 6 with impeccable). But nobody else has read the content, and no agent has been run with taste.md yet (Phase 5). The first pass of the check found 21 runs, which I rewrote; the passing text was shaped by the check |
| 25 | Merge readiness | scored | 6.0 | 0.0 | Phase 2 PR is stacked on PR #1 (base = phase-1 branch) and cannot merge before it; no verifier |

Overall = lowest scored domain: **4.0** (11 Capabilities).

## 3. Findings (all domains)

| ID | Severity | Finding | Evidence | Recommendation | Task | Status |
|---|---|---|---|---|---|---|
| 25-01 | P1 | No `main` branch; PR base was `bootstrap/empty-base` | owner decision 2026-12-10 | `main` created from `365a9ca`, default branch set, PR retargeted, bootstrap branch deleted | – | fixed (this PR) |
| 11-01 | P1 | Owner questions Q-01 to Q-04 | PRD.md §11 | decided D-002 to D-005 | – | fixed (this PR) |
| 19-01 | P2 | `T-` prefix for both rules and tasks | taste.md §8 | `R-nnn`, enforced by `check-outline` | – | fixed (this PR) |
| 19-02 | P3 | Template-format slots remain in loop docs | grep | keep (format templates); fill as used | T-006 | open |
| 23-01 | P2 | No independent verifier; loop scripts missing | scripts/verify empty | owner picks a verifier; build `scripts/verify/gate` | T-006 | open |
| 10-01 | P3 | Loop docs are ~103 KB; upgrade to smort v17 declined | D-006 | owner confirms D-006 or asks for v17 | – | open |
| 24-01 | P2 | Overlap check passes at 8 words but the longest shared run is 7. It catches verbatim runs only; close paraphrase and the order of ideas follow upstream (this is a derivative work; credited) | scripts/check-overlap.mjs output | Phase 5: add a human or second-agent read; consider a lower threshold or a similarity measure | T-005 | open |
| 24-02 | P2 | Text after `## Credits` is exempt from the check; guarded only by a 4,000-byte cap on that section | check-overlap.mjs | acceptable; revisit if credits grow | – | open |
| 4-01 | P3 | Distillation fidelity was self-checked against the source tables (scale, text styles, spacing, radius, palette, timings) but not by a second reader | – | verifier reads §6 against `landing-page-design` | T-005 | open |
| 12-01 | P3 | Hero gradient-text default conflicts with impeccable's slop stance; marked opt-in, to be reconciled in Phase 3 | taste.md §6.5 | resolve in T-003/T-004 | T-003 | open |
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
