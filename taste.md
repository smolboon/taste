# taste.md

taste v0.0 (skeleton, Phase 1) · 2026-12-10 · License: MIT (see `LICENSE`; source credits at the end of this file)

> **What this is.** One self-contained file of design rules for building and reviewing interfaces. Hand it to any coding agent or LLM ("Follow taste.md for this UI.") and it applies without installing anything else.
>
> **Status.** This is the Phase 1 skeleton. Headings and the rules-table format are fixed; the content of each section is written in Phases 2–4. A section marked _(Phase n)_ is not written yet. Do not treat an empty section as "no rules".

**Size budget:** target 45–60 KB, hard ceiling 70 KB (70,000 bytes). Checked by `scripts/check-size.mjs`. Design rules are numbered `R-nnn` (task IDs in the repo use `T-nnn`).

**Provenance (pinned upstream commits this file is distilled from):**
- Impeccable: `pbakaus/impeccable@bd7958fb298fbef62e3810e09b40800268edbfde` (2026-12-10), Apache-2.0.
- AI Design Skills: `elayadesign/ai-design-skills@456d9e0d3e2d84c748bb143c6ca3d90c45e16213` (2026-11-02), MIT.
- Format reference: `smolboon/smort` `smort.md` (single-file edition).

All content is rewritten in taste's own words. Nothing is vendored, and taste has no dependency on either source.

---

## 1. START HERE: how to use this file

_(Phase 3)_
1. Read §2 (always-on rules and precedence) before touching any UI.
2. Find or write the brief (§3). If none exists, ask the intake questions there, then record the answers.
3. Pick the mode (§4) that matches the visitor's intent. It decides which playbooks apply.
4. Building something new: follow §5, using the §6 defaults. Improving something that exists: pick a refine move (§7).
5. Before you call it done: run the §8 rules table, then §9 (critique) and §10 (verify).

## 2. Always-on rules and precedence

_(Phase 3; distilled from impeccable `skill/SKILL.src.md` and `skill/reference/craft-floor.md`)_

Precedence, highest first:
1. **The brief.** An explicit instruction in the project's brief or from the user wins.
2. **taste bans.** Rules tagged `ban` in this file. Only the brief can override them.
3. **taste defaults.** Rules tagged `default`. Use them when the brief is silent.

> **Decision (owner, 2026-12-10): the brief decides.** Where the two upstream projects disagree (impeccable leaves fonts and motion to each project's brief; ai-design-skills pins fixed values), taste.md follows the brief and supplies sensible fallback values. A fixed value from ai-design-skills is therefore tagged `default` (used only when the brief is silent), and only a small set of hard prohibitions is tagged `ban`.

## 3. Brief and project context

_(Phase 2 base: ai-design-skills intake A1; Phase 3: impeccable `init` / `document`)_

## 4. Modes: Persuade, Operate, Read, Experience

_(Phase 3; distilled from impeccable mode references)_

| Mode | Visitor intent | Sections that apply |
|---|---|---|
| Persuade | Decide, sign up, buy | §5 (landing-page build playbook), §6 |
| Operate | Complete a task in a tool | §6, §7 |
| Read | Understand content | §6 (type, measure) |
| Experience | Explore, enjoy | §6, §7 |

## 5. Build playbook: structure, layout, conversion copy, build order

_(Phase 2; ai-design-skills `landing-page-design` Part A as base, plus impeccable `new-work`, condensed. SEO/AEO kept short.)_

## 6. Visual system defaults: type, spacing, radius, color, surfaces, icons, motion, states

_(Phase 2 base: ai-design-skills Part B1–B10; Phase 3: impeccable `typeset`, `layout`, `colorize`, `animate`. Every value tagged `default` or `ban`.)_

## 7. Refine moves

_(Phase 3; impeccable playbooks, 5–8 lines each)_

Moves: bolder · quieter · distill · polish · harden · clarify · adapt · onboard.

## 8. Slop and quality rules

_(Phase 4; target 40–60 rules, section ≤ 10 KB. Sources: impeccable `craft-floor` Refuse list and detector rule names, ai-design-skills pitfalls.)_

Each rule is one row. **Method** is one of:
- `grep`: find it by searching code (class names, CSS properties, copy patterns).
- `measure`: compute a number and compare it with a threshold (contrast ratio, line length, tracking, tap-target size).
- `judge`: look at the rendered result and decide (identical card grids, template hero metrics).

**Severity:** `P0` blocks shipping · `P1` fix before done · `P2` fix if cheap · `P3` nice to have.

| ID | Rule | Look for | Check | Method | Severity | Fix |
|---|---|---|---|---|---|---|
| R-000 | _(example row: format only, not a rule)_ | | | | | |

## 9. Critique and audit protocol

_(Phase 3; impeccable `critique-rubric` and `audit`, condensed)_

Report template: findings grouped by severity P0–P3, each with the rule ID from §8, where it is, and the fix.

## 10. Verify before you call it done

_(Phase 3; both sources)_
- [ ] Screenshots at the set widths (mobile, tablet, desktop).
- [ ] States checked: default, hover, focus, active, disabled, loading, empty, error.
- [ ] Contrast meets the §8 thresholds.
- [ ] `prefers-reduced-motion` respected.
- [ ] §8 rules table run; every P0 and P1 resolved or justified by the brief.

Optional: if impeccable is installed, run `npx impeccable detect <path>` and treat its findings as authoritative for the mechanical checks.

## 11. Handoff log and changelog

| Date | Version | Change | Phase |
|---|---|---|---|
| 2026-12-10 | v0.0 | Skeleton: section outline, rules-table format, credits | 1 |
| 2026-12-10 | v0.0 | Owner decisions recorded: brief decides, no Figma/iOS/Android appendices, MIT, rule IDs renamed `R-nnn` | 1 |

---

## Credits

taste.md is an original rewrite. It distills ideas, rules and thresholds from the projects below and does not reproduce their text. The full notices are in `CREDITS.md`.

- **Impeccable** by Paul Bakaus (Renaissance Geek, Inc.), https://github.com/pbakaus/impeccable, Apache-2.0, pinned at `bd7958fb`. Source for the modes, precedence, craft floor, refine moves, critique rubric, audit severities and the design-check rules.
- **AI Design Skills** by Elaya, https://github.com/elayadesign/ai-design-skills, MIT, © 2026 Elaya, pinned at `456d9e0`. Source for the landing-page build playbook and the visual-system defaults.
- **taste-skill** by Leon Lin (Leonxlnx), https://github.com/Leonxlnx/taste-skill, MIT. Indirect lineage only: ai-design-skills' `landing-page-design` says it adapts content-realism and motion ideas from it.
- **Format:** `smolboon/smort` `smort.md`, the single-file layout this file follows. Not a design source.

No AGPL, noncommercial or use-restricted material is used. Impeccable's browser-extension assets (MPL-2.0 consent rules, OFL-1.1 fonts) and its iOS/Android references are excluded.
