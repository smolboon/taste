# Owner decisions, 2026-12-10 (after the Phase 1 audit)

Source: the owner approved all recommended defaults (relayed to the Taste executor on 2026-12-10, about 22:00 Europe/Amsterdam). Items 1 to 6 are the approvals; D-006 and D-007 are agent decisions that need the owner's confirmation.

| ID | Decision | Status |
|---|---|---|
| D-002 | When the two sources disagree, the project brief decides. taste.md supplies sensible fallback `default` values; only a small set of hard prohibitions is tagged `ban`. Resolves Q-01. | approved |
| D-003 | License of taste: MIT. Apache-2.0 section 4 notices stay in `CREDITS.md` and `licenses/`. Resolves Q-03. | approved |
| D-004 | No Figma, iOS or Android appendices. `figma-designer` is not distilled. Resolves Q-02. | approved |
| D-005 | Keep the optional hint "if impeccable is installed, run `npx impeccable detect <path>`". Resolves Q-04. | approved |
| D-008 | One draft PR per phase. Phase PRs are stacked: each targets the previous phase branch and is retargeted to `main` after its base merges. Only the owner merges. | approved |
| D-009 | Branches: `main` was created from the empty root commit `365a9ca` (the repo had no commits) and made the default branch; PR #1 retargeted to `main`; `bootstrap/empty-base` deleted. After that, nothing is pushed to `main` directly. | approved, done 2026-12-10 |
| D-006 | The loop docs stay on the dev-loop-setup template 2026-11-20.v2 instead of upgrading to smolboon/smort template 2026-12-03.v17. Reason: v17 is a different system (`A0`/`A1` approval classes, a `smort/dev` staging branch, 8 audit domains instead of 25) driven by about 500 KB of Python scripts; adopting only its docs would leave every check "script missing", and its staging flow conflicts with decision D-008. Web-only template sections were trimmed instead (AGENTS.md 27.8 KB to 23.3 KB). Revisit when `scripts/verify/*` is built (T-006). | proposed (owner confirms) |
| D-007 | Design-rule IDs are `R-nnn` (task IDs stay `T-nnn`). | done |

## D-011 No size cap (owner, 2026-12-10)

There is no size cap on `taste.md`. Size is reported only (`scripts/check-size.mjs` always exits 0 for an existing file) and is never a reason to cut content. Supersedes the 45-60 KB target, the 70 KB ceiling and the per-phase budgets (25 KB, 45 KB, 10 KB for §8).
## D-006 (ASSUMED, pending owner confirmation, recorded 2026-12-10, Phase 3)

Stay on the current lighter loop template (dev-loop-setup v2); no upgrade to smort v17. Assumed at the parent's instruction while the owner has not confirmed. Revisit in T-006.

## D-010 Paraphrase report (Phase 3)

`scripts/check-paraphrase.mjs` measures per-passage 5-gram density (d5) and stemmed content-word overlap with the closest upstream passage (cw). Phase 3 numbers: document d5 1.3%, max passage d5 21.4%, max cw 85% (factual lists). Limits: document 3%, passage d5 35%, cw 85%. Known gap: a deliberate close paraphrase of an impeccable paragraph planted in a scratch copy PASSED both this and the 8-word check. CI therefore runs it as a report only (`continue-on-error`), not as a gate, until the method is improved.
