# verify/eval/round2: prepared blind evaluation, round 2 (T-020, D-021). Not run.

| File | What it is |
|---|---|
| `pages.json` | the nine pages: repo, URL, commit, commit date, licence (SPDX, file, sha256), framework, RTL and negative-control flags, the files that go into each pack |
| `make-labels.py` → `labels.json` | the frozen ground truth (159 records), written before any agent ran, against the `taste.md` whose sha256 is in the file |
| `hits.json` | the 200 lines the §8.1 patterns hit in the pack files (`hits.mjs --dir verify/eval/round2`), the sheet both readers judge |
| `inputs.json` | sha256 of `taste.md`, `prompt.md`, the runbook's agent text, `hits.json`, the reader README and the nine packs |
| `prompt.md` | agent task and output format: round-1 text verbatim, new first line only |
| `runbook.md` | Part A (the context-free agent's procedure) and Part B (launch checklist for the owner or parent) |
| `validate-output.mjs` | checks a raw agent output against its pack and `taste.md`; never edits it (`--self-test`) |
| `second-reader.md`, `reader-instructions.md` | the second-reader protocol and the reader's own instructions |
| `agreement.mjs` | per-hit, per-item and page-by-rule agreement with Cohen's kappa, the disagreement list, the adjudicator's sheet, consensus and union truth sets (`--self-test`) |
| `build-packets.mjs` | builds the reader packet and the nine agent folders from the pinned checkouts and checks them against `inputs.json` |
| `detector/` | impeccable output, see its README |
| `check-labels.mjs` | hash pins and provenance check for the round-2 labels, hits, pages and inputs, run in CI (`--require-corpus`); `--self-test` tampers with copies and expects each tamper to be caught |
| `runs/` | empty on purpose: raw agent outputs go here after the owner approves the run |

Score a run with `node verify/eval/score.mjs --dir verify/eval/round2` (self-test: add `--self-test`).
