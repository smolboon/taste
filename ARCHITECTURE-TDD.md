# ARCHITECTURE-TDD.md: taste architecture and technical development

<!--
Owner: agents. The owner approves the initial design at a gate (Gate A by default).
Profile: cli (ASSUMPTION: a docs/markdown project with Node check scripts). All dates are local Europe/Amsterdam time.
-->

Status: draft
Toolchain versions (observed 2026-12-10 on the box): Node v24.22.1, Python 3.13.5, git, gh CLI.

## 1. Overview

| Field | Value |
|---|---|
| Summary | taste is a repository whose product is one markdown file, `taste.md`. Supporting parts: size and outline checks (Node, no dependencies), attribution files, and the smort loop docs. |
| PRD version | 0.1 draft (`PRD.md`) |
| Requirements covered / not yet | Covered in Phase 1: FR-003 (credits), NFR-001 (size reported), NFR-002 (license review), NFR-003 (draft PR). Not yet: FR-001/FR-002 (content), FR-004, FR-005. |
| Out of scope | PRD.md §7 |
| Project map | PROJECT-MAP.md (draft) |

## 2. Runtime topology

No runtime service. `taste.md` is read by an agent. Checks run locally or in GitHub Actions (`ubuntu-latest`, Node 24) on pull requests.

## 3. Constituents

See PROJECT-MAP.md §1–§2 (S1 taste.md, S2 checks, S3 licensing, S4 loop docs).

## 4. Backend
n/a: no backend.

## 5. Data model
n/a: no stored data. The only "data" is markdown text and the size thresholds in `scripts/check-size.mjs`.

## 6. API contracts

| Contract | Producer | Consumer | Shape |
|---|---|---|---|
| Check exit code | S2.C1, S2.C2 | CI, agents | 0 = pass, 1 = fail, with a one-line reason |
| Rules-table row (`taste.md` §8) | S1.C5 | agent | `ID (R-nnn) \| Rule \| Look for \| Check \| Method (grep/measure/judge) \| Severity (P0–P3) \| Fix` |
| Section numbering | S1 | agent, S2.C2 | `## 1.` … `## 11.` plus `## Credits`, in order; S2.C2 fails if a heading is missing, out of order, or a `T-nnn` id appears |

## 7. Frontend / UI
n/a.

## 8. Auth
n/a.

## 9. Security
No secrets used. CI has `permissions: contents: read`. License risk is handled by CREDITS.md and the exclusion list (no `extension/`, `ios.md`, `android.md` content).

## 10. Infra and release
GitHub repo `smolboon/taste` (public). Default branch `main`; the owner is the only merger. Release = tag v0.1 in Phase 5, owner-approved. No deploy.

## 11. Observability
Check output in CI logs. CI on PR #1 is the evidence source (see AUDIT-LOG.md).

## 12. Testing (TDD)
- Size report: built-in `--self-test` runs the CLI on 10, 70,001 and 250,000-byte files (all must exit 0) and on a missing file (must fail). There is no cap (D-011).
- Outline check: required headings in order, credit needles, no `T-nnn` ids in taste.md; `--self-test` applies 6 mutations that must each be rejected.
- Overlap check: `scripts/check-overlap.mjs` compares word runs (case, punctuation and markdown ignored) of taste.md, Credits section excluded, with every markdown file in the pinned upstream trees (ai-design-skills: 3 files; impeccable `skill/` plus root docs: 57 files). Fails at 8 or more consecutive shared words. `--self-test` plants 8-word, 7-word, case/punctuation-changed and credits-section copies. Limit: catches verbatim runs only, not close paraphrase.
- Content quality (Phase 5): fixture prompts; compare agent findings with upstream `impeccable detect`.

## 13. Performance and RAM budgets (measured)

| Metric | Budget | Measured | Measured on |
|---|---|---|---|
| taste.md size | reported only, no cap (D-011) | 6,583 bytes | box, Linux x86_64, 2026-12-10 |

## 14. Development progress (hot: integration lane only)
Phase 1 in review (draft PR #1). Phase 2 stacked on it.

## 15. Decision records

| ID | Decision | Status |
|---|---|---|
| D-001 | Approve PRD, project map and design together | pending (next gate) |
| D-002 | The brief decides when sources disagree; fallback defaults | approved 2026-12-10 |
| D-003 | License MIT | approved 2026-12-10 |
| D-004 | No Figma, iOS or Android appendices | approved 2026-12-10 |
| D-005 | Keep the optional `npx impeccable detect` hint | approved 2026-12-10 |
| D-006 | Stay on loop template v2; do not upgrade to smort v17 | proposed |
| D-007 | Rule IDs `R-nnn` | done |
| D-008 | One stacked draft PR per phase | approved 2026-12-10 |
| D-009 | `main` created from the empty root commit | approved, done |

Details: `docs/decisions/2026-12-10-owner-decisions.md`.

## 16. Task derivation

Tasks follow the plan phases (one draft PR per phase). See `tasks/`.
