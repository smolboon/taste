# taste

**taste.md** is one self-contained file of design rules that any coding agent or LLM can be given, the way `smort.md` works for the dev loop.

It is distilled, in taste's own words, from two open projects:
- [Impeccable](https://github.com/pbakaus/impeccable) (Apache-2.0)
- [AI Design Skills](https://github.com/elayadesign/ai-design-skills) (MIT)

Nothing is vendored and there are no dependencies. See [CREDITS.md](./CREDITS.md).

## Use
Give an agent `taste.md` with: `Follow taste.md for this UI.`

## Checks
No size cap (owner decision D-011, 2026-12-10): size is reported only and is never a reason to cut content.

```bash
node scripts/check-size.mjs             # reports taste.md bytes (never fails on size)
node scripts/check-size.mjs --self-test # proves a large file still passes
node scripts/check-outline.mjs          # sections 1-11 in order, credits, R-nnn rule IDs
node scripts/check-outline.mjs --self-test   # 6 mutations that must be rejected
node scripts/check-rules.mjs --require-rg  # §8 rules: sequential IDs, methods fit checks, severity matches impact, every grep pattern passes its fixtures (JS and ripgrep)
node scripts/check-rules.mjs --self-test   # 52 mutations that must be rejected
node scripts/corpus-sweep.mjs --fetch --set all && node scripts/corpus-sweep.mjs --set heldout   # report only: hits per rule per repo (tuning, held-out, review5 and review6 sets); --fetch re-clones a broken checkout and fails on 0 files
node scripts/rule-quality.mjs           # report only: per-rule precision (tuning vs held-out) and seeded recall
scripts/fetch-upstream.sh               # read-only pinned clones into .upstream/ (gitignored); REQUIRED before check-overlap and check-paraphrase-gate, which compare taste.md against those clones; without them both exit 1 with "Run scripts/fetch-upstream.sh"
node scripts/check-overlap.mjs          # no shared 8-word run with either upstream; license blocks in §11 must equal licenses/*
node scripts/check-paraphrase-gate.mjs  # sentence-level close-paraphrase gate (Tier A) + ratchet + section structure (D-012) + short-unit (5-7 words) count ratchet (D-015)
node scripts/check-paraphrase-gate.mjs --self-test         # planted fixture: >= 5/16 caught, 0/14 false positives
node scripts/check-paraphrase-gate.mjs --negative-control  # planted paraphrases in a copy must fail
python3 scripts/paraphrase-embed.py --top 20               # Tier B embedding report (needs `pip install fastembed==0.9.1 numpy==2.5.5`; non-blocking)
```

Note: `check-overlap`, `check-paraphrase-gate` (and the Tier B embedding report) read the upstream files in `.upstream/`. A fresh clone does not have them, so run `scripts/fetch-upstream.sh` first. `check-rules --require-corpus` and `corpus-sweep` likewise need `node scripts/corpus-sweep.mjs --fetch --set all` (pinned clones in `.corpus/`, gitignored).

## Status
Owner decisions (2026-12-10): the brief decides when sources disagree; MIT; no Figma/iOS/Android; keep the optional `npx impeccable detect` hint; one stacked draft PR per phase. See `docs/decisions/` and `docs/PLAN.md`.

The content is written in phases (one draft PR each):

| Phase | Scope |
|---|---|
| 1 | Scaffold, credits, size report, smort loop docs |
| 2 | Distill ai-design-skills (§3, §5, §6) |
| 3 | Distill impeccable (§2, §4, §7, §9, §10) |
| 4 | Design checks as numbered text rules (§8) |
| 5 | Eval on fixtures, release v0.1 |

## Repo layout
- `taste.md`: the deliverable
- `CREDITS.md`, `licenses/`: attribution and upstream license texts
- `scripts/`: size report, outline, overlap and paraphrase checks (Node, no dependencies; the optional Tier B report needs Python + fastembed)
- `verify/`: paraphrase-gate ratchet, fact-line exemptions, planted-paraphrase fixture; `verify/eval/` holds the Phase 5 blind-agent eval (pages, labels, unedited agent outputs, scorer: `node verify/eval/score.mjs`); `verify/eval/round2/` is round 2, prepared and frozen but not run (nine new pages, frozen labels, second-reader protocol, agent runbook)
- `CHANGELOG.md`: version history (kept out of `taste.md`)
- `docs/`: condensed plan and owner decision records
- Loop docs (smort, template 2026-11-20.v2): `AGENTS.md`, `PROGRAM.md`, `PRD.md`, `PROJECT-MAP.md`, `ARCHITECTURE-TDD.md`, `TASKS.md`, `AUDIT.md`, `AUDIT-LOG.md`, `DEVELOPMENT-WORKFLOW.md`

## License
MIT (approved by the owner, 2026-12-10). Upstream notices are kept in `CREDITS.md` and `licenses/`.
