# DEVELOPMENT-WORKFLOW.md: the loop on one page

<!--
Owner: smol 🛡️◎. A map only: it links to the canonical file for every rule and restates none. If it disagrees with a
linked file, the linked file wins; fix this file in the same PR. All times are local Europe/Amsterdam time.
-->

## 1. Where everything lives

| Topic | Canonical home |
|---|---|
| Owner hard rules, do-not-touch list | AGENTS.md §1.0 |
| Agent hard rules | AGENTS.md §1 |
| Profile, stack, budgets, toolchain, security | AGENTS.md §2–§4 |
| Proof of work, verifier, CI-unavailable local gate | AGENTS.md §6 |
| QA bar, definition of done, PR checklist, known mistakes | AGENTS.md §7–§10 |
| Loop settings (gates, merger, channels, usage cap, freeze) | PROGRAM.md §0 |
| Loop diagram, daily schedule, nightly audit phases | PROGRAM.md §1–§2 |
| Gates, reconciliation, merge order, rollback | PROGRAM.md §3–§4 |
| Who decides, escalation, pause, release freeze, usage cap, no-op silence | PROGRAM.md §6 |
| Briefs and decision items | PROGRAM.md §7–§8 |
| Requirements, competitors, compliance | PRD.md |
| Project table of contents: constituents, spec cards, internal and external dependencies, dependency graph, build order, map drift check | PROJECT-MAP.md |
| Design, contracts, testing, measured budgets, decisions, task derivation | ARCHITECTURE-TDD.md |
| Task format, statuses, claims, next task, hot files, verify scripts, delivery modes | TASKS.md |
| Scoring rules and the 25 domains | AUDIT.md §0, §2 |
| Score and gate history | AUDIT-LOG.md |

## 2. Phases

| # | Phase | Updates | Exit check | Rules |
|---|---|---|---|---|
| 1 | Prompt | PRD.md §11 | Request logged | — |
| 2 | Discovery | PRD.md §1–§10 | Every metric has a formula and target | PRD.md |
| 3 | Requirements | PRD.md §5–§7 | Every FR/NFR testable | PRD.md §5 |
| 4 | Project map | PROJECT-MAP.md §1–§5 | Every requirement traces to a constituent; required card fields filled; no cycles | PROJECT-MAP.md §2, §4 |
| 5 | Design | ARCHITECTURE-TDD.md §1–§13 | Every constituent's interfaces and data have design rows | ARCHITECTURE-TDD.md §1 |
| 6 | Spec gate | `docs/decisions/D-001-*.md`, PRD.md §12 | PRD, project map and design approved | PROGRAM.md §3 |
| 7 | Task derivation | `tasks/T-nnn-*.md` | Each task ≤ M, one constituent, in map order, with touch-set and failing checks | ARCHITECTURE-TDD.md §16 |
| 8 | Build | Code, tests, `changes/T-nnn.md`, card fields | Checks red → green | AGENTS.md §6.1 |
| 9 | Gate and QA bar | PR | Gate green (CI, or local when CI is unavailable), incl. map drift | AGENTS.md §6.3, §7 |
| 10 | Preview (web profile) | PR | Labelled preview live | AGENTS.md rule 1.9 |
| 11 | Verifier | Task file | Verdict `verified` | AGENTS.md §6.4 |
| 12 | Reconciliation | PR labels, `verify/conflicts/` | Merge-ready, reconciled or deferred | PROGRAM.md §4.2 |
| 13 | Gate | `docs/decisions/`, AUDIT-LOG.md | Queue answered or defaulted | PROGRAM.md §3, §8 |
| 14 | Release | Flags, release channel | Ramp decided at a gate | ARCHITECTURE-TDD.md §10 |
| 15 | Observe | Draft tasks, brief | Signals reach the next brief | ARCHITECTURE-TDD.md §11 |
| 16 | Nightly audit | AUDIT.md, AUDIT-LOG.md, PROJECT-MAP.md §3.3 and §4.2, draft tasks | Every scored domain has evidence | AUDIT.md §0 |

## 3. Day at a glance

Enabled gates: A 07:00 and D 21:30 (ASSUMPTION: default) (default A 07:00 and D 21:30; B 12:30 and C 17:30 optional). Each gate: reconcile T-45 to T-15, freeze T-15, brief at T-10, about 10 minutes with the owner. Full table: PROGRAM.md §2.

| Time | Block |
|---|---|
| 22:00–05:15 | Nightly audit (rotating domains; all on Sunday) |
| 22:00–05:45 | Overnight build on tasks approved at the last gate |
| 05:45–06:15 | Quiet: push or park |
| 07:00 | Gate A |
| 12:30 | Gate B (optional) |
| 17:30 | Gate C (optional) |
| 21:30 | Gate D: merges, overnight plan |

Weekly milestones: PROGRAM.md §5.
