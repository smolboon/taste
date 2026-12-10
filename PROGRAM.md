# PROGRAM.md: the development loop for taste

<!--
Owner: smol 🛡️◎. Agents follow it; changes need owner approval. Same content across projects except §0.
All times are local Europe/Amsterdam time (default Europe/Amsterdam). Agents whose clock runs in UTC convert before scheduling.
-->

The owner is needed only at the enabled gates (A 07:00 and D 21:30 (ASSUMPTION: default)). Each gate takes about 10 minutes and is a merge window. Everything else runs without the owner; anything that needs them is queued for the next gate, never waited on.

## 0. Loop settings

| Field | Value |
|---|---|
| Owner, time zone | smol 🛡️◎, Europe/Amsterdam |
| Enabled gates | A 07:00 and D 21:30 (ASSUMPTION: default) (default A 07:00 and D 21:30; B 12:30 and C 17:30 optional) |
| Merger | owner: `owner` (default) or `integration agent` under a standing approval recorded as D-nnn, which always requires a passing gate (AGENTS.md rule 1.2) |
| Gate briefs delivered to | owner's chat with the Taste bot (ASSUMPTION) |
| Escalation channel | owner's chat with the Taste bot (ASSUMPTION) (quiet hours none set: production outages and security incidents only) |
| Usage cap | 70% (ASSUMPTION: default) of plan usage (default 70%; §6.7) |
| Weekly spend cap | 0 (no spending) (set at the week plan, §5) |
| Active projects | taste |
| Coding owner | Taste · Engineer (8d46f450) |
| Verifier | unknown (no independent verifier assigned yet) |
| Delivery mode | one draft PR per phase (plan); loop default is one draft PR per project; conflict noted in AUDIT.md (TASKS.md §7) |
| Release freeze | off (§6.6) |

## 1. The loop

```mermaid
flowchart TD
  A[Prompt / idea] --> B[Discovery]
  B --> C[PRD.md + ARCHITECTURE-TDD.md]
  C --> G0{Gate: approve specs}
  G0 --> D[Task derivation: touch-sets, DAG, acceptance checks first]
  D --> N[Next-task algorithm + claim]
  N --> E[Build lanes + integration lane]
  E --> F[Gate: CI or local gate, QA bar]
  F -->|fail| E
  F --> V[Independent verifier]
  V -->|failed / unverifiable| E
  V --> R[Reconcile T-45 to T-15, freeze T-15]
  R --> Q[Brief: ordered merge list + decisions]
  Q --> G{Enabled gate}
  G -->|merger merges in order| L[Release, behind flags where the profile has them]
  L --> M[Observe] --> D
  G -->|new direction| C
  G -->|last gate: overnight plan| J[Night: audit + approved build]
  J -->|draft tasks for scored domains below 9.5| D
  E -->|task done| N
```

- MUST: every arrow back to build creates or reopens a task; failures are never fixed "off task".
- MUST: when a task finishes or parks, the agent picks the next ready task (TASKS.md §5).
- MUST: scope-changing audit tasks stay `draft` until a gate approves them.
- MUST NOT: skip a gate check because it "looks fine". Gate checks are commands with exit codes.

## 2. Daily schedule

Every enabled gate has the same lead-in: **T-45 to T-15 reconciliation** (§4.2), **T-15 freeze** (nothing pushed; brief finalized), **T-10 brief ready**, **T-0 gate**. For a disabled gate, skip its reconciliation and freeze; the sprint before it runs on to the next enabled gate.

| Time | Block | Who | Output |
|---|---|---|---|
| 22:00–05:15 | Nightly audit (§2.1) | Audit agent, verifier, integration lane | AUDIT.md, AUDIT-LOG.md, draft tasks |
| 22:00–05:45 | Overnight build: only tasks the last gate approved; no new task after 05:15 | Agents | Commits |
| 05:45–06:15 | Quiet: push or park, no new work | Agents | Commits |
| 06:15–06:45 | Reconcile for Gate A | Agents + verifier | Reconciled PRs |
| 06:45–07:00 | Freeze; merge order (§4.3); brief by 06:50 | Agents | Brief (§7) |
| **07:00** | **Gate A**: merges, specs, scope, spend, keys, weekly items | Owner | Decisions |
| 07:15–11:45 | Sprint 1: apply decisions, build from the DAG | Agents | Commits, previews |
| 11:45–12:30 | Reconcile, freeze 12:15 | Agents + verifier | Brief |
| **12:30** | **Gate B** (optional): merges, blockers, production health | Owner | Decisions |
| 12:45–16:45 | Sprint 2 | Agents | Commits |
| 16:45–17:30 | Reconcile, freeze 17:15 | Agents + verifier | Brief |
| **17:30** | **Gate C** (optional): merges, blockers, flag ramps | Owner | Decisions |
| 17:45–20:45 | Sprint 3 + full verification: E2E, visual, performance, accessibility, security scan, dependency patch pass | Agents | Results on PRs |
| 20:45–21:30 | Reconcile, freeze 21:15; overnight plan | Agents + verifier | Brief + plan |
| **21:30** | **Gate D**: merges before the audit; approve the overnight plan (tasks, max PRs, spend) | Owner | Decisions |

MUST: each brief is ready at T-10 even if work failed (failures listed), unless the gate is a no-op (§6.7).
MUST: start no new task inside a reconciliation window; finish, push or park.
MUST NOT: push to any PR during a freeze, or message the owner between gates except for §6.3.

### 2.1 Nightly audit phases
Each night audits the domains in tonight's rotation (AUDIT.md §0 rule 9) on `main` at the last gate's SHA; Sunday audits all of them.

| Time | Phase | Who | Domains or work (AUDIT.md §4) |
|---|---|---|---|
| 22:00–23:30 | Measure | Audit agent | Sanity, Functionality, E2E, RAM, Lightweightedness, Security, Hardness |
| 23:30–01:30 | Analyze | Audit agent | Architecture, Memory, Swarm, Soundness, Safety, Skills/tools, Ergonomics, Capabilities, Features, Wiring (both), Hygiene, Verifiability, QA, Merge readiness |
| 01:30–03:00 | Review rigor | Audit agent | Self-reflection, steelman, scrutiny and brainstorm on tonight's conclusions |
| 03:00–04:00 | Synthesize | Audit agent | Holistic, A/B readouts with keep/revert proposals |
| 04:00–04:45 | Verify scores | Verifier | Recompute every score from linked evidence |
| 04:45–05:15 | Update docs | Integration lane | AUDIT.md, AUDIT-LOG.md, ARCHITECTURE-TDD.md §14, PROJECT-MAP.md §3.3 and §4.2 (regenerated), TASKS.md index, draft tasks (TASKS.md §8); committed to the open PR, never a separate docs PR |

## 3. The gates

| Gate | Time | Queue contains | Agents prepare |
|---|---|---|---|
| A | 07:00 | Ordered merge list; overnight summary; spec approvals (PRD.md, PROJECT-MAP.md, ARCHITECTURE-TDD.md); scope; spend; keys and billing; weekly items (§5) | Reconciled PRs, combined-result gate and verifier green, draft tasks needing approval |
| B (optional) | 12:30 | Merge list from sprint 1; blockers parked since A; production health | Same as A, plus a health check (gate, error rate, uptime, spend vs cap) |
| C (optional) | 17:30 | Merge list; blockers; flags ready to ramp | Same as B, plus the evening verification plan |
| D | 21:30 | Merge list (so the audit runs on fresh `main`); overnight plan | Same as B, plus the plan: task IDs, touch-sets, expected PRs, predicted conflicts |

- MUST: a PR is listed merge-ready only when the gate (CI or local, AGENTS.md §6.3), the QA bar (AGENTS.md §7) and the verifier pass on the PR rebased on current `main`.
- MUST: every PR is listed as `merge-ready`, `reconciled` (conflict resolved this window, re-verified), `conflicted-needs-decision` (with a decision item) or `deferred`.
- MUST: keep the queue answerable in about 10 minutes; move the rest to the next gate and say so.
- The owner can order a random re-verification of any PR at any gate (AGENTS.md §6.4).

## 4. Merge windows, reconciliation and rollback

A PR that misses a gate waits for the next one; it is not grown (AGENTS.md rule 1.10).

### 4.1 Predictive conflict analysis
- At claim time: the touch-set is compared with every in-flight task and every open PR's diff (TASKS.md §4).
- Hourly and after every merge, only while more than one PR is open: dry-run each PR against `main` and against each other PR, and record the matrix in `verify/conflicts/<YYYY-MM-DD>-<HHMM>.md` (format in AUDIT.md §4.25):
  ```bash
  git fetch origin
  git merge-tree --write-tree origin/main origin/<pr-branch>   # exit 0 clean, 1 conflict
  git merge-tree --write-tree origin/<pr-a> origin/<pr-b>      # pairwise
  ```
  (Older git: merge into a throwaway `test-merge/<a>-<b>` branch and delete it.)
- Severity: `none`, `textual`, or `semantic` (merges cleanly but the combined gate fails).
- A new textual conflict is resolved early by sequencing: the lower-priority PR stops editing the shared file and rebases after the other merges.

### 4.2 Reconciliation window (T-45 to T-15)
For every open PR, in merge order (§4.3):
1. `git fetch && git rebase origin/main`.
2. Resolve textual conflicts without dropping either side's behavior, in a separate commit titled `merge: reconcile T-aaa with T-bbb` whose body lists each file and how both behaviors were kept. If both cannot be kept, or the conflict changes behavior or scope, stop and make it a decision item with a default.
3. Never hand-merge generated files (bindings, lockfiles, the TASKS.md index): take `main`'s version and re-run the generator (e.g. `cargo test --workspace`, `spacetime generate …`, `npm install --package-lock-only`, `cargo update -w`, `uv lock`).
4. Re-run the full gate, the QA bar and the verifier on the rebased head.
5. Re-run the pairwise matrix for PRs merging in the same gate.
6. Label the PR `merge-ready`, `reconciled`, `conflicted-needs-decision` or `deferred`.

At T-15 the freeze starts. Anything unresolved is deferred: the later or lower-priority PR moves to the next gate and never blocks the others.

### 4.3 Merge order
1. Integration-lane and contract changes first.
2. Dependents in task-DAG order, which follows PROJECT-MAP.md §4.2 (TASKS.md §5).
3. Within a level, smallest blast radius, then smallest diff.
4. Deferred and conflicted PRs last, not for merging.

The merger (owner) merges the list top to bottom. After each merge the remaining PRs are rebased and re-gated before the next (GitHub merge queue if available; otherwise an agent does it while the merger moves on).

### 4.4 Semantic conflict detection
A textually clean merge is not proof. Before a PR is listed after another in the same gate, the combined result (`main` + every PR ahead of it) is built, type-checked, fully tested and verified, in the merge queue or a throwaway combined branch.

### 4.5 Re-scoring and defaults
- Each PR's change fragment carries re-scores of the domains it touched; the verifier checks them at reconciliation, and a verified drop of 0.3 or more blocks that PR (AUDIT.md §0 rule 5). The integration lane folds fragments in at the nightly docs step.
- Merge metrics per gate (conflict rate, reconciliation time, semantic conflicts caught, deferrals) go into the integration lane's fragment, then AUDIT-LOG.md.
- Every decision item has a recommended default. An unanswered reversible item takes its default 24 hours after it first appeared, recorded as `default-applied` in a decision file. An irreversible item (money, merge, public, destructive, secrets) never takes a default.

### 4.6 Rollback
- A merged PR that breaks `main` (gate red on `main`, or a failed spot check): the integration lane opens a `revert: <PR>` PR at once using `git revert`; it is pre-approved, goes through the gate, and the merger merges it at the next gate (or immediately if owner is the integration agent). The original task reopens.
- Web profile: turning a flag off is the first response; production rollbacks and redeploys are owner-only and an escalation (§6.3).
- Never rewrite `main` history to roll back.

## 5. Weekly milestones

| When | Milestone | Owner decides |
|---|---|---|
| Monday Gate A | Week plan | Goals, spend cap, priority across projects, delivery mode, enabled gates |
| Wednesday Gate A | Scope check | Cut or add tasks; confirm or pause projects |
| Friday last gate | Release decision + retro | Which flags go to 100%; what slowed the loop (becomes rules or known mistakes) |
| Sunday night (agents) | Deep pass | Competitor matrix refresh (PRD.md §9) and all audit domains, ready for Monday |

## 6. Who decides, escalation, freeze and limits

### 6.1 Pre-approved (agents do it without asking)
- Code, tests and docs on branches; open or update the PR(s) the delivery mode allows.
- Fix the gate, rebase, regenerate bindings and lockfiles; open `revert:` PRs (§4.6).
- Labelled preview and staging deploys; local database publishes; reverting their own broken preview.
- Patch-level dependency updates that pass all gates.
- Draft tasks inside approved scope; claim the next ready task; park blockers.
- Dry-runs of jobs that would otherwise need a key or spend.
- Overnight: only tasks the last gate approved, plus audit work.

### 6.2 Owner only (queued for the next gate; canonical list for AGENTS.md rule 1.4)
- Merging to `main`, unless owner is the integration agent under a standing approval; production deploys, releases and flag ramps to users.
- Switching delivery mode or max PR count; declaring or lifting a release freeze; changing enabled gates.
- Anything costing money: billing, paid APIs, domains, plans; real-money or real-order actions against third-party APIs.
- Secrets and keys; account sign-ins; legal or compliance sign-off.
- Scope changes, new projects, pivots, PRD changes.
- Anything public: posts, emails, app-store submissions, announcements, published releases.
- Destructive actions (deleting data, branches others use, resources, history rewrites); anything in `main` (never push); upstream clones are read-only.
- Web profile: production `npx void deploy`, any publish to a hosted SpacetimeDB, Vercel production promotion, moving an existing Vercel site to another host.

### 6.3 Escalation (the only messages between gates)
1. Production outage (error rate or uptime check failing for more than 5 minutes).
2. Data or security incident (leaked secret, data loss, auth bypass).
3. Spend-cap breach, or a projected breach within 24 hours.

Send to the escalation channel (§0), respecting quiet hours. Format: `[ESCALATION] <project>: <what> since <HH:MM>. Impact: <who/what>. Done so far: <actions>. Need: <one decision, with default>.`

### 6.4 Pause rule
If a project's lowest scored domain is flat for 2 consecutive days because of an outside blocker (billing, missing key, outage), pause it: one line per brief (`Paused: <blocker>; resumes when <condition>`) and no agent runs until the condition is met.

### 6.5 Verification in the loop
- The verifier runs on every PR in each reconciliation window and on demand after a push. The gate and QA bar run on every push.
- Only the verifier's verdict (`verified` / `failed` / `unverifiable`) makes a PR merge-ready. Briefs show verified scores, not builder scores.
- A failed spot check opens a P0 Verifiability task, listed first at the next gate.

### 6.6 Release freeze
Declared and lifted only by the owner. While on: only the integration lane pushes, and only fixes for the release; other lanes start no task, PR or rebase and stay parked; nightly build is off (the audit still runs); briefs show `Release freeze since <time>`.

### 6.7 Usage cap and no-op silence
- Above 70% (ASSUMPTION: default) plan usage: run only Gate A, pause the nightly audit, and say so once in the next brief. Restore when usage falls below the cap.
- A no-op gate (nothing to merge, nothing to decide, no failures) sends nothing. A wake that finds no work sends nothing.

## 7. Gate brief template

```markdown
# Gate <A/B/C/D> brief: <YYYY-MM-DD> <HH:MM> (ready <HH:MM>)

## 1. Ordered merge list (merge top to bottom; agents rebase the rest after each merge)
| Order | Project | PR | Tasks | Size (lines) | Status | Verifier | Gate (CI / local) | Lowest domain change |
|---|---|---|---|---|---|---|---|---|

## 2. Not merge-ready
| Project | PR | Status | Reason | Next step |
|---|---|---|---|---|

## 3. Decision queue
<items in §8 format, or "none">

## 4. Projects
| Project | Lowest scored domain | Unscored | Δ since last gate | At target | Tasks done / ready / parked | State (active / paused / freeze) |
|---|---|---|---|---|---|---|

## 5. Production health (since last gate; omit if the profile has no production service)
| Project | Uptime | Error rate | p95 latency | Key metric | Note |
|---|---|---|---|---|---|

## 6. Since last gate
- <one line per meaningful change, with evidence link>
- Failures: <list or "none"> · Defaults applied: <item: default (reason)>
- Merge metrics: conflict rate <x/y>, reconciliation <n> min, semantic conflicts <n>, deferred <n>
- Usage: <n>% of plan (cap 70% (ASSUMPTION: default))

## 7. Next block plan if everything is approved
- <project>: <task IDs in DAG order>
- (Last gate only) Overnight plan: <task IDs, touch-sets, max PRs, spend: none / amount>
```

MUST: fit on one screen per project; link evidence instead of pasting logs.
MUST NOT: include secrets, raw stack traces, or items needing no decision in §3.

## 8. Decision-queue item format

```markdown
<n>. [<project>] <question, one sentence>
   Type: yes/no | pick-one (<A> / <B> / <C>)
   Recommended default: <option> because <one-line reason>
   Reversible: yes/no (if yes, default applies <YYYY-MM-DD HH:MM>)
   Evidence: <link>
   If no answer: <what agents do meanwhile>
```

Example: `2. [<PROJECT>] Merge PR #34 (T-041, T-042; 210 lines; verifier: verified; Security 8.9 → 9.5)? Type: yes/no. Recommended default: yes because the gate is green and no domain dropped. Reversible: no (merge). Evidence: <verifier report link>. If no answer: the PR waits for the next gate; agents keep building other tasks.`

MUST: one question per item, answerable with one word or letter.
MUST NOT: bundle unrelated decisions or ask open-ended questions.
