# taste.md plan (condensed, with owner decisions)

Full research plan by dr eggbot v2: `/workspace/taste-plan/PLAN.md` on the owner's box (not in this repo). This file keeps what the build needs.

**Goal.** One self-contained `taste.md`, a design-rules file any coding agent or LLM can be given (modelled on `smolboon/smort` `smort.md`), distilled in taste's own words from `pbakaus/impeccable` (Apache-2.0) and `elayadesign/ai-design-skills` (MIT). Credits block names both. Target 45 to 60 KB, hard ceiling 70 KB. No vendoring, no dependency.

**Sources and pins.** impeccable `bd7958fb298fbef62e3810e09b40800268edbfde`, ai-design-skills `456d9e0d3e2d84c748bb143c6ca3d90c45e16213`. Never copy AGPL, noncommercial or use-restricted text; do not use impeccable `extension/` (MPL-2.0, OFL-1.1) or its `ios.md` / `android.md`.

**Precedence in taste.md.** The brief decides (D-002). Then `ban` rules. Then `default` values.

**Phases (one draft PR each, stacked; D-008).**
1. Scaffold, credits, size check, loop docs. (PR #1)
2. Distill ai-design-skills `landing-page-design` into sections 3, 5, 6. Cumulative taste.md at most 25 KB. Verbatim-overlap check in CI.
3. Distill impeccable into sections 2, 4, 7, 9, 10. Cumulative at most 45 KB.
4. Design checks as numbered `R-nnn` text rules in section 8 (40 to 60 rules, at most 10 KB), each tagged grep, measure or judge.
5. Eval on 6 to 8 fixture prompts, trim to 45 to 60 KB, release v0.1. Proposed bar: an agent following only taste.md reports at least 80% of the findings the upstream detector reports.
6. Optional companion check script, only if Phase 5 shows repeated misses.

**Known loss from flattening.** Impeccable's deterministic detector, hooks, live mode and browser extension cannot live in a markdown file. taste.md only says: if impeccable is installed, run `npx impeccable detect <path>` (D-005).
