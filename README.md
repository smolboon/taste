# taste

**taste.md** is one self-contained file of design rules that any coding agent or LLM can be given, the way `smort.md` works for the dev loop.

It is distilled, in taste's own words, from two open projects:
- [Impeccable](https://github.com/pbakaus/impeccable) (Apache-2.0)
- [AI Design Skills](https://github.com/elayadesign/ai-design-skills) (MIT)

Nothing is vendored and there are no dependencies. See [CREDITS.md](./CREDITS.md).

## Use
Give an agent `taste.md` with: `Follow taste.md for this UI.`

## Size budget
Target 45–60 KB, hard ceiling 70 KB (1 KB = 1000 bytes).

```bash
node scripts/check-size.mjs             # fails (exit 1) above 70 KB
node scripts/check-size.mjs --self-test # proves the ceiling check fails when it should
node scripts/check-outline.mjs          # sections 1-11 in order, credits, R-nnn rule IDs
node scripts/check-outline.mjs --self-test   # 6 mutations that must be rejected
```

## Status
Owner decisions (2026-12-10): the brief decides when sources disagree; MIT; no Figma/iOS/Android; keep the optional `npx impeccable detect` hint; one stacked draft PR per phase. See `docs/decisions/` and `docs/PLAN.md`.

The content is written in phases (one draft PR each):

| Phase | Scope | Size budget (cumulative) |
|---|---|---|
| 1 | Scaffold, credits, size check, smort loop docs | skeleton |
| 2 | Distill ai-design-skills (§3, §5, §6) | ≤ 25 KB |
| 3 | Distill impeccable (§2, §4, §7, §9, §10) | ≤ 45 KB |
| 4 | Design checks as numbered text rules (§8) | section ≤ 10 KB |
| 5 | Eval on fixtures, trim, release v0.1 | 45–60 KB |

## Repo layout
- `taste.md`: the deliverable
- `CREDITS.md`, `licenses/`: attribution and upstream license texts
- `scripts/`: size and outline checks (Node, no dependencies)
- `docs/`: condensed plan and owner decision records
- Loop docs (smort, template 2026-11-20.v2): `AGENTS.md`, `PROGRAM.md`, `PRD.md`, `PROJECT-MAP.md`, `ARCHITECTURE-TDD.md`, `TASKS.md`, `AUDIT.md`, `AUDIT-LOG.md`, `DEVELOPMENT-WORKFLOW.md`

## License
MIT (approved by the owner, 2026-12-10). Upstream notices are kept in `CREDITS.md` and `licenses/`.
