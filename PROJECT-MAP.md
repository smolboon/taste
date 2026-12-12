# PROJECT-MAP.md: taste project table of contents

<!--
Owner: agents; the owner approves the first version at the spec gate, together with PRD.md (Gate A by default).
Profile: cli (ASSUMPTION). All dates are local Europe/Amsterdam time.
-->

Status: draft · Last drift check: 2026-12-10, unverifiable (script missing); manual path check done

## 0. Levels and IDs

| Level | ID pattern | Meaning |
|---|---|---|
| System | `SYS` | The whole repo |
| Subsystem | `S<n>` | A group of components with one purpose |
| Component | `S<n>.C<n>` | A file or a group of sections with one responsibility |
| Module | `S<n>.C<n>.M<n>` | One section of `taste.md` |

- IDs are permanent: never renumbered or reused (§5).
- Every path in the repo belongs to exactly one constituent.

## 1. Table of contents

### 1.1 Nested list

- **SYS** taste — `.`
  - **S1** taste.md (the deliverable) — `taste.md`
    - **S1.C1** Orientation — `taste.md` §1
    - **S1.C2** Rules and precedence — `taste.md` §2
    - **S1.C3** Context and modes — `taste.md` §3–§4
    - **S1.C4** Playbooks — `taste.md` §5–§7
    - **S1.C5** Checks and verification — `taste.md` §8–§10
    - **S1.C6** Credits and license notices — `taste.md` §11 (changelog in `CHANGELOG.md`)
  - **S2** Checks (scripts and CI) — `scripts/`, `.github/workflows/`
    - **S2.C1** Size check — `scripts/check-size.mjs`
    - **S2.C2** Outline and credits check — `scripts/check-outline.mjs`
    - **S2.C3** CI workflow — `.github/workflows/checks.yml`
    - **S2.C4** Verbatim-overlap check and upstream fetch — `scripts/check-overlap.mjs`, `scripts/fetch-upstream.sh`
    - **S2.C6** Rules-table check (D-014) — `scripts/check-rules.mjs`, `scripts/rules-lib.mjs`, `verify/rule-fixtures.json`, `verify/rule-meta.json`; corpus sweep and tiers (D-016, D-017, D-018, D-019): `scripts/corpus-sweep.mjs`, `scripts/rule-quality.mjs`, `scripts/derive-review5-labels.mjs`, `scripts/derive-review6-labels.mjs`, `verify/corpus.json` (tuning, held-out, review5 and review6 sets), `verify/heldout-labels.json`, `verify/review5-labels.json`, `verify/review6-labels.json`, `verify/generated-fixtures.json`, `verify/tuning-labels.json`, `verify/recall-seeds.json`, `verify/recall-seeds-review4.json`, `verify/scope-fixtures.json`
    - **S2.C5** Close-paraphrase gate (D-012) — `scripts/check-paraphrase-gate.mjs`, `scripts/sentence-lcs.mjs`, `scripts/paraphrase-embed.py`, `verify/ratchet.json`, `verify/fact-lines.json`, `verify/planted-paraphrases.json`
    - **S2.C7** Agent eval (D-020) — `verify/eval/` (pre-registered design in `changes/T-018.md`, pages, prompt, packs builder, labels, detector output, 9 unedited agent runs, scorer, adjudication, pattern recheck); corpus set `eval` in `verify/corpus.json`
    - **S2.C8** Agent eval round 2 (D-021, prepared, not run) — `verify/eval/round2/` (pre-registration in `changes/T-020.md`, nine pinned pages, frozen labels, second-reader protocol and `agreement.mjs`, runbook, packet builder); corpus set `eval2` in `verify/corpus.json`
  - **S3** Licensing and attribution — `LICENSE`, `CREDITS.md`, `licenses/`
  - **S4** Loop docs and README — `AGENTS.md`, `PROGRAM.md`, `PRD.md`, `PROJECT-MAP.md`, `ARCHITECTURE-TDD.md`, `TASKS.md`, `AUDIT.md`, `AUDIT-LOG.md`, `DEVELOPMENT-WORKFLOW.md`, `README.md`, `CHANGELOG.md`, `tasks/`, `changes/`, `docs/`

### 1.2 Tree

```
SYS taste
├── S1 taste.md
│   ├── S1.C1 Orientation           §1
│   ├── S1.C2 Rules and precedence  §2
│   ├── S1.C3 Context and modes     §3–§4
│   ├── S1.C4 Playbooks             §5–§7
│   ├── S1.C5 Checks and verification §8–§10
│   └── S1.C6 Credits and license notices §11
├── S2 Checks
│   ├── S2.C1 Size check
│   ├── S2.C2 Outline and credits check
│   ├── S2.C3 CI workflow
│   └── S2.C4 Overlap check
├── S3 Licensing and attribution
└── S4 Loop docs and README
```

## 2. Spec cards

### SYS taste
| Field | Value |
|---|---|
| Purpose | Ship one self-contained design-rules file, taste.md, for coding agents |
| Responsibilities | Distill two upstreams in taste's own words; keep attribution |
| Non-responsibilities | Running or shipping a detector; vendoring upstream |
| Requirements traced | FR-001–FR-005, NFR-001–NFR-003 |
| Budgets / baselines | No size cap (D-011); size reported. Measured 6,583 bytes on 2026-12-10, box (Linux x86_64) |
| Status | in-progress |
| Source path | `.` |
| Risks | Upstream drift; verbatim copying (guarded by the overlap check from Phase 2) |

### S1 taste.md
| Field | Value |
|---|---|
| Level, parent | subsystem of SYS |
| Purpose | The single file handed to agents |
| Responsibilities | All design rules, playbooks, checks and credits |
| Non-responsibilities | Repo tooling (S2), license texts (S3) |
| Interfaces | Markdown read by an agent; section numbering stable |
| Inputs / outputs | upstream content (ideas only) / one markdown file |
| Requirements traced | FR-001, FR-002 |
| Budgets | none (size reported, D-011) |
| Status | in-progress (skeleton with all headings) |
| Source path | `taste.md` |
| Dependencies | X-001, X-002 (content sources, read-only, not linked) |
| Risks | Size creep in Phases 2–4 |

### S1.C1 Orientation (§1 START HERE)
| Field | Value |
|---|---|
| Purpose | Tell an agent how to read and apply the file |
| Status | planned (Phase 3) |
| Source path | `taste.md` §1 |

### S1.C2 Rules and precedence (§2)
| Field | Value |
|---|---|
| Purpose | Always-on rules and conflict resolution: brief > bans > defaults |
| Requirements traced | FR-005 |
| Status | planned (Phase 3) |
| Source path | `taste.md` §2 |
| Risks | none open (Q-01 decided: D-002) |

### S1.C3 Context and modes (§3–§4)
| Field | Value |
|---|---|
| Purpose | Brief intake and the four visitor modes (Persuade, Operate, Read, Experience) |
| Status | §3 built (Phase 2); §4 planned (Phase 3) |
| Source path | `taste.md` §3–§4 |

### S1.C4 Playbooks (§5–§7)
| Field | Value |
|---|---|
| Purpose | Build playbook, visual-system defaults, refine moves |
| Status | §5, §6 built (Phase 2); §7 planned (Phase 3) |
| Source path | `taste.md` §5–§7 |

### S1.C5 Checks and verification (§8–§10)
| Field | Value |
|---|---|
| Purpose | Numbered slop/quality rules (T-nnn), critique and audit protocol, done checklist |
| Requirements traced | FR-004 |
| Status | planned (Phases 3–4); table format fixed |
| Acceptance criteria | 40–60 rules, each with ID, severity, method, fix; section ≤ 10 KB |

### S1.C6 Credits and license notices (§11)
| Field | Value |
|---|---|
| Purpose | Provenance and attribution inside the single file |
| Requirements traced | FR-003 |
| Status | built (Phase 1) |

### S2 Checks
| Field | Value |
|---|---|
| Level, parent | subsystem of SYS |
| Purpose | Automated checks that report size and enforce the scaffold structure |
| Interfaces | exit code 0 pass / 1 fail; CI job `docs` |
| Requirements traced | NFR-001 |
| Status | built (Phase 1) |
| Source path | `scripts/`, `.github/workflows/checks.yml` |
| Tests | `node scripts/check-size.mjs --self-test` |
| Dependencies | X-003 Node |

### S2.C1 Size check / S2.C2 Outline check / S2.C3 CI
| Field | Value |
|---|---|
| Purpose | S2.C1: report taste.md bytes (no cap). S2.C2: require sections 1–11 in order, the credits heading, rules-table header, credit needles and `R-nnn` rule IDs (6 negative controls in `--self-test`). S2.C3: run both on PRs |
| Status | built (Phase 1) |

### S3 Licensing and attribution
| Field | Value |
|---|---|
| Purpose | Project license and upstream notices |
| Requirements traced | FR-003, NFR-002 |
| Status | built (Phase 1); MIT approved (D-003) |
| Source path | `LICENSE`, `CREDITS.md`, `licenses/` |

### S4 Loop docs and README
| Field | Value |
|---|---|
| Purpose | smort gated loop: rules, program, PRD, map, design, tasks, audits |
| Requirements traced | NFR-003 |
| Status | built (Phase 1, draft; templates partly unfilled, see AUDIT.md) |

## 3. Dependencies

### 3.1 Internal dependencies (edges)

| Edge | From | To | Type | Interface used | Failure behaviour | Required / optional |
|---|---|---|---|---|---|---|
| E-001 | S2.C1 | S1 | data | reads file bytes | exit 1 "cannot read" | required |
| E-002 | S2.C2 | S1 | data | reads headings and credits text | exit 1 listing MISS lines | required |
| E-003 | S2.C2 | S3 | data | reads CREDITS.md | exit 1 listing MISS lines | required |
| E-004 | S2.C3 | S2.C1, S2.C2, S2.C4 | runtime | runs node scripts | CI job fails | required |
| E-006 | S2.C4 | S1 | data | reads taste.md (Credits section excluded) | exit 1 listing runs | required |
| E-007 | S2.C4 | X-001, X-002 | data | pinned upstream markdown fetched by `fetch-upstream.sh` | exit 1 "clones not found" | required |
| E-005 | S1.C6 | S3 | contract | same sources, SHAs and licenses | credits drift | required |

### 3.2 External dependencies

License policy: Allowed: MIT, Apache-2.0, BSD-2/3-Clause, ISC. Not allowed without an owner decision: AGPL, GPL, noncommercial, use-restricted (e.g. Commons Clause), MPL-2.0, OFL.

| Ext | Name | Kind | Pin | License | Allowed? | Purpose | Used by |
|---|---|---|---|---|---|---|---|
| X-001 | pbakaus/impeccable | content source (read-only, not vendored) | `bd7958fb298fbef62e3810e09b40800268edbfde` | Apache-2.0 (NOTICE: MIT ios/android refs, OFL-1.1 fonts, MPL-2.0 consent rules; those excluded) | yes | distillation source | S1 |
| X-002 | elayadesign/ai-design-skills | content source (read-only, not vendored) | `456d9e0d3e2d84c748bb143c6ca3d90c45e16213` | MIT | yes | distillation source | S1 |
| X-003 | Node.js | toolchain | 24 (CI) | MIT | yes | run check scripts | S2 |
| X-004 | Leonxlnx/taste-skill | lineage credit only | not read | MIT (per ai-design-skills credits) | yes | credit | S3 |

Runtime/package dependencies: none. No `package.json`.

### 3.3 Per-constituent dependencies

`unverifiable (script missing)`: `scripts/verify/project-map` not built yet.

## 4. Dependency graph and order

```mermaid
flowchart BT
  S1["S1 taste.md"]
  S3["S3 Licensing"]
  S2["S2 Checks"]
  S2 --> S1
  S2 --> S3
  S1 -.->|credits contract| S3
```

No cycles observed (hand-checked from §3.1; not machine-verified).

Build order (from the plan's phases):
1. Phase 1: S2, S3, S4, S1 skeleton (PR #1).
2. Phase 2 (stacked PR): S1.C3 (§3), S1.C4 (§5, §6) from ai-design-skills, plus S2.C4 overlap check.
3. Phase 3: S1.C1, S1.C2, S1.C3 (§4), S1.C4 (§7), S1.C5 (§9, §10) from impeccable.
4. Phase 4: S1.C5 (§8 rules table).
5. Phase 5: eval, trim, release.

Critical path: Phase 1 → 2 → 3 → 4 → 5 (sequential; each builds on the same file).

## 5. Change rules

- Structural changes are integration-lane tasks and update §1, §3, §4 in the same commit.
- IDs are never renumbered or reused.

Deprecation log: none.

## 6. Drift check

`scripts/verify/project-map`: `unverifiable (script missing)`. Manual check on 2026-12-10: every path in §1.1 exists (`git ls-files`).
