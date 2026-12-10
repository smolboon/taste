# AUDIT.md: taste multi-domain audit (snapshot)

<!--
Owner: agents. Rewritten nightly 22:00–05:15 (local Europe/Amsterdam time; PROGRAM.md §2.1) by the integration lane only
(TASKS.md §6), for the domains in that night's rotation. History lives in AUDIT-LOG.md. PRs re-score touched domains
in `changes/T-nnn.md`; the integration lane folds them in. Other lanes never edit this file.
-->

Audit date: 2026-12-10 (day 0, Phase 1 baseline) · Commit: PR #1 head `a3906ca` (no `main` yet) · Auditor: Taste executor (builder self-audit) · Verifier: none (not independently verified) · Profile: cli (ASSUMPTION)

## 1. Summary

| Field | Value |
|---|---|
| Overall (lowest scored domain) | 4.0 (25 Merge readiness) · unscored 12 · n/a 0 proposed (owner to approve n/a) |
| Trend | day 0 |
| Scored domains at target (≥ 9.5) | 0/13 |
| Merge blocked? | yes: base-branch question, open owner decisions, no independent verifier |
| CI | GitHub Actions `checks` on PR #1, run 48643522643, success (size, self-test, outline steps all success) |

| # | Top risk | Domain | Likelihood × impact | Mitigation task |
|---|---|---|---|---|
| 1 | PR base is `bootstrap/empty-base`, not `main`; repo default branch is `taste/phase-1-scaffold` | 25 | H × M | owner decision |
| 2 | Owner questions open (default look, license, appendices, detector hint) | 11 | H × M | D-002–D-004 |
| 3 | Loop docs are ~95 KB of the ~139 KB repo and still carry ~137 template slots | 10, 19 | M × L | trim / fill in a later task |

## 2. Scorecard

Builder scores only. No verifier has re-scored.

| # | Domain | State | Builder | Evidence |
|---|---|---|---|---|
| 1 | Architecture | scored | 7.0 | PROJECT-MAP.md lists every tracked path (checked with `git ls-files`); edges and cycles hand-checked only; `scripts/verify/project-map` missing; some module cards lack required fields |
| 2 | Memory (agent) | unscored | – | no session history yet |
| 3 | Swarm | unscored | – | single builder |
| 4 | Soundness | scored | 7.5 | CI log: size 6,583 bytes, self-test 7/7 ok, outline PASS. Pinned SHAs match local clones (`bd7958fb`, `456d9e0`) |
| 5 | Security | scored | 8.0 | no secrets; CI `permissions: contents: read`; no dependencies added |
| 6 | Safety | scored | 7.0 | nothing pushed to `main`, nothing merged. But the feature branch was force-pushed once (rebase onto the empty root) and an extra branch `bootstrap/empty-base` was created |
| 7 | Skills / tools | scored | 7.0 | two check scripts exist and run in CI; loop scripts (TASKS.md §6.1) missing |
| 8 | Ergonomics | scored | 7.5 | README has the three check commands; taste.md marks unwritten sections "(Phase n)" |
| 9 | RAM usage | n/a proposed | – | no runtime |
| 10 | Lightweightedness | scored | 6.5 | taste.md 6,583 B (fine); loop docs ~95 KB, AGENTS.md 27.8 KB; smort template version 2026-11-20.v2 while smolboon/smort ships 2026-12-03.v17 |
| 11 | Capabilities | scored | 3.0 | Phase 1 scope done; the product (design rules) is not written: sections 1–11 are placeholders |
| 12 | Features | scored | 4.0 | outline, rules-table format, credits, size ceiling present; content absent by design in Phase 1 |
| 13 | Functionality | scored | 8.0 | checks behave as specified incl. negative case (70,001 bytes → exit 1, CI self-test) |
| 14 | Wiring over allow | unscored | – | n/a-like; no permissions beyond CI read |
| 15 | Wiring Q&A | unscored | – | |
| 16 | E2E testing | unscored | – | Phase 5 eval |
| 17 | Review rigor | unscored | – | no independent review |
| 18 | Sanity | scored | 8.0 | CI job green on PR head `a3906ca` |
| 19 | Hygiene | scored | 6.5 | ~118 template slots left as `<…>` in loop docs; 4 empty `.gitkeep` folders; rule-ID prefix `T-` in taste.md §8 collides with task IDs `T-nnn` |
| 20 | Hardness | unscored | – | |
| 21 | Holistic | unscored | – | |
| 22 | A/B testing | unscored | – | |
| 23 | Verifiability | scored | 7.5 | size check seen failing (self-test); outline check not yet seen failing (no negative control); local re-run blocked by box load (load avg ~100–190) |
| 24 | QA / output quality | scored | 6.0 | 8-word-run overlap of taste.md with both upstreams: 0 hits (ad hoc script, not committed); docs otherwise unreviewed |
| 25 | Merge readiness | scored | 4.0 | draft PR against `bootstrap/empty-base`; owner decisions open; no verifier |

## 3. Findings (all domains)

| ID | Severity | Finding | Evidence | Recommendation | Task | Status |
|---|---|---|---|---|---|---|
| 25-01 | P1 | No `main` branch; PR base is `bootstrap/empty-base`; default branch is `taste/phase-1-scaffold` | `gh api repos/smolboon/taste` default_branch | Owner picks base; create `main` from empty root or rename default | – | open |
| 11-01 | P1 | Owner questions Q-01–Q-04 unanswered | PRD.md §11 | Queue for next gate | – | open |
| 19-01 | P2 | `T-` prefix used for both design rules (taste.md §8 `T-000`) and tasks (`tasks/T-001`) | taste.md §8, tasks/ | Use `R-nnn` for design rules | T-004 | open |
| 19-02 | P2 | Loop docs keep ~137 template slots and example rows | grep `<` counts | Fill or trim; consider upgrading to smort 2026-12-03.v17 templates | T-006 | open |
| 23-01 | P2 | Outline check never seen failing; loop verify scripts missing | scripts/ | Add negative control; build `scripts/verify/gate` | T-006 | open |
| 7-01 | P3 | Plan asked for a "tiny TS" size check; shipped plain Node `.mjs` (no TS toolchain needed) | scripts/check-size.mjs | Accept, or convert if owner wants TS | – | open |
| 24-01 | P2 | No committed verbatim-overlap check against upstream text | ad hoc python run | Commit the check (T-006) | T-006 | open |
| 1-01 | P3 | Plan says one draft PR per phase; loop default is one draft PR per project | PLAN.md §6, AGENTS.md 1.1 | Owner confirms per-phase PRs | – | open |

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
