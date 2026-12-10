# PRD.md: taste product requirements

<!--
Owner: smol 🛡️◎. Agents draft; the owner approves at a gate (Gate A for specs; PROGRAM.md §3). Dates are local Europe/Amsterdam time.
Agents MUST NOT edit approved content. They propose changes in the PR description or the decision queue,
and after approval record them in §12 (change log) with the decision ID.
-->

Status: draft v0.2 (back-filled from the owner's request and the plan in `docs/PLAN.md`; Q-01 to Q-04 resolved by the owner on 2026-12-10; PRD as a whole not yet approved at a gate)
Linked technical doc: `ARCHITECTURE-TDD.md`

## 1. Problem

Coding agents produce generic, templated UI ("AI slop"): overused fonts, gradient text, identical card grids, weak hierarchy. The best design guidance for agents is spread across separate projects. Impeccable's reference playbooks alone are about 371 KB, plus a compiled detector, and ai-design-skills is two ~22 KB skill files. An agent cannot be handed all of it in one prompt, and the two sources disagree on some defaults.

Evidence: owner's request, 2026-12-10 21:29 and 21:30 (Europe/Amsterdam): merge `smolboon/impeccable` and `smolboon/ai-design-skills` into `smolboon/taste`, "preferably it would result in a single taste.md file". Source sizes measured in Phase 1 (see PROJECT-MAP.md §3.2).

## 2. Personas

| ID | Persona | Context | Goals | Frustrations | Tech comfort | Share of users |
|---|---|---|---|---|---|---|
| P1 | The owner (smol 🛡️◎) | Asks a coding agent to build or improve UI | Consistent, distinctive design; one file to hand over | Generic agent output; conflicting guidance between sources | high | unknown |
| P2 | A coding agent or LLM given taste.md | Reads taste.md at the start of a UI task | Clear rules, clear precedence, checkable rules | Ambiguous or contradictory rules; oversized context | n/a | unknown |

## 3. Jobs to be done

| ID | Persona | When… | I want to… | So I can… | Frequency | Current workaround |
|---|---|---|---|---|---|---|
| J1 | P1 | I start an agent on a UI task | hand it one design-rules file | get good design without installing plugins | per UI task | install impeccable plugin / copy skill files |
| J2 | P2 | I build or review UI | check my output against concrete rules | catch slop before calling it done | per UI change | ad hoc judgement |

## 4. Success metrics

| ID | Metric | Definition (exact formula) | Baseline | Target | Deadline | Source / instrument |
|---|---|---|---|---|---|---|
| SM-1 | Size | bytes of `taste.md` (1 KB = 1000 bytes) | skeleton (Phase 1; see `check-size` output) | 45,000–60,000 at release; never > 70,000 | Phase 5 | `node scripts/check-size.mjs` |
| SM-2 | Check coverage (guardrail on quality) | detector findings on fixtures that an agent following only taste.md also reports / all detector findings | n/a | ≥ 80% (proposal; owner can change) | Phase 5 | Phase 5 eval fixtures vs upstream `impeccable detect` |
| SM-3 | Cold start | a fresh agent resumes from §1 START HERE alone | n/a | pass | Phase 5 | Phase 5 cold-start test |

## 5. Requirements

### 5.1 Functional requirements

| ID | Requirement | Persona / Job | Priority (MoSCoW) | Acceptance criteria (Given/When/Then) | Constituents (PROJECT-MAP.md) | Status |
|---|---|---|---|---|---|---|
| FR-001 | taste.md is a single self-contained file usable by any agent | P1 / J1 | Must | Given only taste.md, When an agent is told "Follow taste.md", Then no other file or install is needed | S1 | in-progress (skeleton) |
| FR-002 | Content is distilled from both upstreams, rewritten in taste's own words | P1 / J1 | Must | Given taste.md, When compared with upstream text, Then no sentence is copied verbatim beyond a short phrase | S1.C1–S1.C6 | proposed |
| FR-003 | A credits block names both sources, pinned commits and licenses, plus the taste-skill lineage | P1 | Must | Given the credits block, When read, Then it lists impeccable (Apache-2.0), ai-design-skills (MIT), taste-skill lineage (MIT) | S1.C6, S3 | built (Phase 1) |
| FR-004 | Design checks are numbered text rules with ID, look-for, check, method, severity, fix | P2 / J2 | Must | Given §8, When an agent reviews UI, Then each rule says how to check it (grep / measure / judge) | S1.C5 | proposed |
| FR-005 | Conflicts between sources are resolved in an explicit precedence section | P2 | Must | Given §2, When sources disagree, Then precedence brief > bans > defaults decides | S1.C2 | proposed |

### 5.2 Non-functional requirements

| ID | Category | Requirement | Measure | Target | Priority | Constituents (PROJECT-MAP.md) |
|---|---|---|---|---|---|---|
| NFR-001 | Size | taste.md stays small enough for one prompt | file bytes | target 45–60 KB, ceiling 70 KB | Must | S1, S2 |
| NFR-002 | Licensing | No AGPL, noncommercial or use-restricted text | license review of sources | 0 such sources used | Must | S3 |
| NFR-003 | Process | Work lands through draft PRs on the smort loop; only the owner merges | PR state | 0 agent merges | Must | S4 |

## 6. MoSCoW summary

| Must | Should | Could | Won't (this version) |
|---|---|---|---|
| FR-001, FR-002, FR-003, FR-004, FR-005, NFR-001, NFR-002, NFR-003 | Phase 5 eval | (none) | Companion check script (only if Phase 5 shows misses) |

## 7. Non-goals

| Non-goal | Why not now | Revisit when |
|---|---|---|
| Vendoring or depending on either upstream | Owner wants one self-contained file | never, unless owner changes goal |
| Porting impeccable's detector, hook or live mode | Code cannot be flattened into markdown | Phase 5, if eval shows repeated misses |
| Figma, iOS and Android guidance (D-004) | Owner decision 2026-12-10 | only if the owner asks |
| Copying upstream text verbatim | Licensing and originality; plan says rewrite | never |

## 8. Scope boundaries and assumptions

| ID | Assumption | Risk if wrong | How we will check | Owner |
|---|---|---|---|---|
| A1 | taste is a design-quality rule file for coding agents (plan default; confirmed when the owner approved all recommended defaults, 2026-12-10) | Wrong content focus | confirmed by D-002 to D-005 | owner |
| A2 | taste is released under MIT | none | approved (D-003) | owner |
| A3 | Distill from upstream originals, not the owner's stale forks | Missing upstream changes | Pinned SHAs in CREDITS.md | agent |
| A4 | An optional "run `npx impeccable detect` if installed" hint is acceptable | Names a third-party tool in the file | approved (D-005) | owner |

## 9. Competitor parity-and-surpass matrix

Not assessed. No competitor comparison was part of the plan. Leonxlnx/taste-skill is a separate project with a similar name and was not read.

## 10. Privacy and compliance

No personal data is processed. License compliance is covered by NFR-002 and CREDITS.md.

## 11. Open questions and change requests

| ID | Question or proposed change | Raised by / date | Affects (IDs) | Options | Recommended default | Status |
|---|---|---|---|---|---|---|
| Q-01 | Which default look wins for typography and motion? | plan, 2026-12-10 | FR-005, §6 | A: brief decides (impeccable) / B: fixed values (ai-design-skills) | A, with fallback defaults | decided D-002: the brief decides; fallback `default` values |
| Q-02 | Include Figma and iOS/Android appendices? | plan, 2026-12-10 | §11 | A: include / B: drop (saves ~4–8 KB) | B: drop | decided D-004: dropped |
| Q-03 | License for taste: MIT or Apache-2.0? | plan, 2026-12-10 | A2 | A: MIT / B: Apache-2.0 | A: MIT | decided D-003: MIT |
| Q-04 | Keep the optional `npx impeccable detect` hint? | plan, 2026-12-10 | §10 | A: keep / B: remove | A: keep | decided D-005: keep |

## 12. Approval and change log

| Version | Date | Change | Requirement IDs | Decision ID | Approved by |
|---|---|---|---|---|---|
| 0.1 | 2026-12-10 | Draft PRD back-filled from plan | all | none yet | pending |
| 0.2 | 2026-12-10 | Q-01 to Q-04 resolved (D-002 to D-005) | A1, A2, A4, §11 | D-002 to D-005 | smol 🛡️◎ (relayed) |
