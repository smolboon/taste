# Second reader: your instructions

You are the second human reader for round 2 of the taste.md evaluation. Your labels are compared with another reader's labels that you will not see. Please label alone, do not look anything up about these pages, and do not talk to the first reader about them until the file is handed in.

## What is in this folder
- `taste.md`: the only design reference. §8 is the rule table (R-001 to R-057) and the sweep procedure.
- `packs/`: nine page sources, one file each. Each line is `<line number>| <source text>`; each file starts with `=== FILE <path> (<n> lines) ===`.
- `hit-sheet.tsv`: every line that the §8.1 search patterns hit in those sources, 200 of them. Columns: `key`, `page`, `rule`, `file`, `line`, `text`.
- `reader-labels.template.json`: the file you fill in.
- `check-my-file.mjs`: a small script that tells you if your file is complete (`node check-my-file.mjs reader-labels.json`). It needs only Node.js.

## What to do
**Part 1: judge every sweep hit.** For each row of `hit-sheet.tsv`, open that line in its pack and read around it. Hold it against the rule's "Look for" text and its skip list in `taste.md` §8.1. Write one verdict in `hits` under the row's `key`:
- `TP`: the line is a real instance of what the rule bans or flags on this page.
- `FP`: the line matches the pattern but the rule does not apply (for example a navigation bar that blurs, an outline removed where a visible replacement is drawn on the same state, a scroll handler that is throttled, code that is never rendered on the page).
- `unsure`: you cannot settle it from the source. Use this sparingly and say why in your own notes; it is a verdict, not a way to skip.

**Part 2: find what the sweep did not.** Read each page and apply the rules that have no search pattern or whose pattern did not hit (the `measure` and `judge` rules, and the ship list in §6.10). Add each issue you find to `items` once, at the line where it shows: `{"page": "...", "rule": "R-nnn", "file": "<path as in the pack>", "line": 123, "note": "<one sentence>"}`. Do not repeat sweep hits there. If a rule needs a rendered page you do not have, do not guess. Where the source gives numbers (two colours, a pixel size) work out the result.

**Part 3: finish.** Fill in `reader` (your name or initials) and `minutes` (how long Part 1 and Part 2 took you, roughly). Leave `tasteSha256` as it is. Run `node check-my-file.mjs reader-labels.json`. Return the one file `reader-labels.json`.

## Ground rules
- Label against this `taste.md` as written, even where you would have written the rule differently. Disagreement with a rule goes in `notes`, not into your verdicts.
- One issue is one item. Several lines that show the same issue are one item at the clearest line.
- Do not open the repositories, run a linter or use any other style guide. Do not ask another person or a model to label for you.
- You will not be shown the first reader's labels. Where you differ, an adjudicator decides later (`second-reader.md`); a difference is data, not an error.
