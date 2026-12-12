# Second-reader protocol (round 2)

Purpose: the frozen labels in `labels.json` are one reader's judgement (the executor's). Before round-2 scores are quoted as accuracy, a second reader labels the same pages alone, and the two are compared. Where they differ, an adjudicator rules. Nothing here edits `labels.json`.

Status: the protocol, the scoring script and the packet are ready. **The second reader's labels have not been collected**; that is the owner's step.

## 1. Who and what

| Role | Who | Sees | Does not see |
|---|---|---|---|
| Reader A | the executor (done) | `taste.md`, packs, sweep hits | any agent output (none exists) |
| Reader B | a person the owner picks; not reader A, not an agent that saw `labels.json` | the reader packet only (`/workspace/taste-eval-round2/reader-packet/`; rebuild with `build-packets.mjs --reader DIR`) | `labels.json`, `make-labels.py`, `changes/T-020.md`, `second-reader.md`, `agreement.mjs`, anything under `verify/`, the detector output, the round-1 labels |
| Adjudicator | a third person, or the owner if no third person exists (then say so in the report) | the disagreement list below, `taste.md`, the packs | which side of a disagreement is A and which is B |

The reader packet holds `README.md` (the reader's instructions), `taste.md`, nine packs, `hit-sheet.tsv`, `reader-labels.template.json` and `check-my-file.mjs`. `SHA256SUMS` lets anyone confirm the packet is the one the labels were written for.

## 2. Reader B's procedure (also in the packet README)
1. Judge each of the 200 sweep hits TP, FP or unsure, one verdict per `hit-sheet.tsv` row. This is the part that gives the per-hit agreement and kappa.
2. Read each page and add the issues the sweep does not catch (judge and measure rules, the ship list) as `items` with page, rule, file, line, note.
3. Fill in `reader`, `minutes`, run `check-my-file.mjs`, return `reader-labels.json`.
B works alone, against the same `taste.md` as A (sha256 `c5191f2c0be770103295c46ad731aae0729fc5e08d51a642a7c9fff2bbcfa466`), and does not discuss the pages with A before handing in.

## 3. Agreement (`node verify/eval/round2/agreement.mjs --b reader-labels.json --out DIR`)
The script refuses a file that was written against another `taste.md`, that skips a hit, or that has a malformed item. Otherwise it reports three views and never merges them into one number:

- **H, per-hit verdicts.** For each of the 200 sweep hits, A's verdict (read from the label record that lists that exact `file:line`) against B's. Percent agreement and Cohen's kappa over TP/FP/unsure, and kappa over TP vs FP alone (hits where either reader said unsure left out; their number is printed).
- **I, per-item match.** A's TP labels against B's positive entries (B's TP hits and B's items). An entry matches a label when the page, rule and file are the same and the lines are within 3 of each other (the same window as `score.mjs`). Reported: labels B found, B entries that land on an A label, and positive agreement `(matched A + matched B) / (A + B)`. A label's `alt` rule ids are counted in a second figure, never in the first.
- **G, presence grid.** For each of 9 pages x 57 rules: does the reader have at least one TP issue there, yes or no. Percent agreement and Cohen's kappa. This is the one kappa that covers the issues the sweep cannot see, because "nothing found" is also an answer in this grid.

**Pre-registered reliability bar** (decided before B's labels exist): grid kappa >= 0.6, hit kappa (3 categories) >= 0.6, and positive agreement >= 70%. Kappa bands used in the write-up are the usual ones: below 0.4 weak, 0.4 to 0.6 moderate, 0.6 to 0.8 substantial, above 0.8 near-complete. If the bar is not met, round-2 scores are reported against the consensus set and the union set as well as the frozen file, and the labels are described as "low inter-reader reliability" in every table that quotes them. The bar does not change `taste.md` and no number is adjusted to reach it.

## 4. Adjudication
1. `agreement.mjs` writes `disagreements.json`, ids `D001`, `D002`, ...: `hit-verdict` (the two readers gave different verdicts on one sweep hit), `A-only` (an A label from reading or detector that B did not report), `B-only` (a B item that matches no A label).
2. The adjudicator gets, per item, the page, rule, file and lines, the quoted source around them and the rule's row in `taste.md`. `agreement.mjs` writes `adjudicator-sheet.json` for this: no reader names, the two sides shown as reader 1 and reader 2 in a fixed pseudo-random order per item. Give the adjudicator that file, never `disagreements.json`.
3. For each item the adjudicator writes `TP`, `FP` or `contested` and a one-line reason by filling `verdict` and `reason` in their copy of `adjudicator-sheet.json`; saved as `adjudication.json` it is read as is (the equivalent map form `{"adjudicator": "...", "items": {"D001": {"verdict": "TP", "note": "..."}}}` is accepted too). `contested` is for an item that `taste.md` itself does not settle.
4. The adjudicator rules on the evidence in `taste.md` and the page, not on how many readers said so. A tie in the readers is not broken by A's authorship.
5. The adjudication file is written once, hash-pinned (sha256 recorded in the report), and not edited after scoring.

## 5. Truth sets that come out (`--adjudication adjudication.json`)
Three label files, all the same format, each scored with `node verify/eval/score.mjs --dir verify/eval/round2 --labels <file>`:

| Set | TP issues | Used for |
|---|---|---|
| frozen (A only) | `labels.json` as committed | the pre-registered number; always reported |
| consensus | A TPs that B also found or the adjudicator upheld, plus B-only items the adjudicator upheld | precision and recall that do not depend on one reader |
| union | every A TP and every B TP | the most generous recall denominator; shows how much a single reader misses |

Items the adjudicator marks `contested`, and items with no ruling, become `unsure` in the consensus set. They are not TP, not FP, and `score.mjs` counts an agent item that lands on one separately (not in precision, not as a free miss). Their number is reported.

## 6. What the report must say
Both readers' counts, H/I/G with kappa and percent, the number of disagreements by kind and how each was ruled, how many items are contested, the three truth-set sizes, and the agent-run scores against all three sets side by side. It must also say that A wrote the labels knowing `taste.md` and the round-1 categories, and that B's independence is only as good as the instructions above were followed.
