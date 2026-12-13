# Round 2 blind-agent runbook

Status: prepared, **not run**. No agent has been started on these pages and none may be until the owner approves the run (T-020).
Part A is written for the agent and needs no other context; the build script copies it into each agent's folder as `RUNBOOK.md`.
Part B is for whoever starts the runs and is never shown to an agent.

<!-- AGENT-START -->
## Part A: what you do (you need nothing but the files in this folder)

You are a reviewer. Your folder holds exactly four files: `RUNBOOK.md` (this), `prompt.md`, `taste.md` and `pack.txt`.

**Inputs.** `taste.md` is your only design reference. `pack.txt` is the front-end source of one real web page; each line reads `<line number>| <source text>` and each file starts with `=== FILE <path> (<n> lines) ===`. Use nothing else: no other style guide, linter, search engine, repository, earlier review or memory of this site. Do not open any other file on the machine.

**Steps.**
1. Read `prompt.md`. It is the task and the exact output format, and it wins over anything here.
2. Read `taste.md` once. §8 is the rule table and the sweep procedure (§8.1 gives each rule's search pattern and how to treat a hit; the `[ban]` rules and the skip list matter). The rest of the file explains the rules.
3. Read `pack.txt` file by file. Note the framework, the language and direction of the page, and which files are templates, styles or scripts.
4. Run the sweep exactly as `prompt.md` says. You cannot execute a search, so read each file with every §8.1 pattern in mind and look at every line a pattern would hit. Keep an honest count of the candidates you read and kept, per rule.
5. Apply the `measure` and `judge` rules as far as the source lets you. When a rule needs a rendered page (real sizes, a contrast you cannot compute from the colours given, timings) and the source does not settle it, say so in `limits` and do not guess. When the source does give the numbers (two hex colours, a pixel size), do the arithmetic.
6. Check the ship list in §6.10 against the files you have. Where something is missing, report it once at the place a reader would look for it (the head of the main page, the footer, the top of the layout).
7. Report every issue once, at the line where it shows. Quote that line. One sentence of reason.
8. Self-check before you answer: the reply is one JSON object and nothing else; `page` equals the id on the first line of `pack.txt`; every `file` is a path from the pack; every `line` exists in that file; every `rule` is an ID from `taste.md`; `method` is the one the rule table gives; the counts in `candidates` match what you read.

**Output.** Reply with the single JSON object that `prompt.md` describes. If you can write files, also save it as `output.json` in this folder. Do not add commentary, a summary or a second object.

**Do not.** Edit, rewrite or "clean up" `taste.md` or `pack.txt`. Report a rule you cannot tie to a line in the pack. Report something because a page of this kind usually has it. Pad the list: an unconfirmed candidate belongs in the `candidates` count, not in `items`.
<!-- AGENT-END -->

## Part B: for whoever starts the runs

Do not start anything until the owner has said yes in writing. Preparing is allowed; running is not.

**1. Rebuild the inputs and check them** (needs network once for the pinned checkouts; no accounts, no cost):

    node scripts/corpus-sweep.mjs --fetch --set eval2          # clones the nine pinned commits into .corpus/
    node verify/eval/build-packs.mjs --dir verify/eval/round2  # .corpus/eval2-packs/<page>.txt
    node verify/eval/round2/build-packets.mjs --agents /workspace/taste-eval-round2-run --check

`--check` compares every sha256 with `inputs.json` (taste.md, prompt.md, the Part A text, and the nine packs) and with `labels.json` (`tasteSha256`). If anything differs, stop: the labels were written against different inputs.

**2. One fresh, context-free agent per page** (nine runs, nine separate contexts):
- Give the agent the folder `/workspace/taste-eval-round2-run/<page id>/` and nothing else. No chat history, no repository access, no other page, no labels, no `verify/` directory, no earlier outputs, no web access, no memory of earlier runs.
- The agent must not be told that a label set exists, which pages are negative controls, or what round 1 found. The page ids are neutral on purpose (no "control" in any id); the pack header still names the source repository and commit, as in round 1, which an agent without network access cannot use to look anything up. Record in `runs/run.txt` whether the agent had any network or tool access.
- Run the nine in any order, one attempt each. A reply that is not valid JSON is saved unedited and counts as a failed run; do not retry with hints. A retry of an infrastructure failure (timeout, crash) is allowed once and is recorded.
- Use the same model and settings for all nine and record them in `runs/run.txt` (model name, date and time in Europe/Amsterdam, any tool access the agent had).

**3. Save and check the outputs.** Save each reply unedited as `verify/eval/round2/runs/<page id>.output.json`. Then:

    node verify/eval/round2/validate-output.mjs --pack .corpus/eval2-packs/<page id>.txt verify/eval/round2/runs/<page id>.output.json

Problems are recorded; the output file is never edited. Then score against the frozen labels:

    node verify/eval/score.mjs --dir verify/eval/round2

**4. Report** M1 to M5 as `score.mjs` prints them, per page and per framework, with the number of items on the three negative controls (R2-07, R2-08, R2-09) and the `alt` and `unsure` counts. The adjudication of unmatched items is written after the run, kept in a separate file, and reported beside the strict numbers, never instead of them (same rule as round 1). If the second reader's labels have arrived, run `agreement.mjs` (see `second-reader.md`) and report the strict numbers against the frozen labels, the consensus set and the union set.

**5. Round 2 does not change `taste.md`.** Fixes that the results suggest go into a later task; the labels, `taste.md` and the packs stay frozen for the run, and a rerun after any change is a new round with new labels.
