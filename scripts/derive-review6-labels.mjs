#!/usr/bin/env node
// Writes verify/review6-labels.json from REVIEW-6 (independent blind review of 6bdc51e, 2026-12-12).
//   node scripts/derive-review6-labels.mjs --r001 /workspace/taste-review/r6/labels-all.json
// Needs the corpus: node scripts/corpus-sweep.mjs --fetch --set review6
// R-001: REVIEW-6 gave a per-line file (labels-all.json, its labeller label6.mjs plus manual reading of every group), 1,504 lines:
//        1,417 TP, 87 FP. Each line is joined to a sweep hit by (repo, file, line); the script fails unless the totals match.
// R-009: REVIEW-6 gave counts, not lines: 207 hits over 12 sources, 45 rejected in its strict reading (30 `placeholder=` hints
//        that say "your text here", 15 lines in fixture/snapshot files) and 15 in its lenient reading (hints counted as real
//        copy). The two causes it named are applied as written, and the script fails unless they give 207, 45 and 15 exactly.
//        The strict reading is the one the tier uses. No line is labelled by the executor's judgement.
// R-022: REVIEW-6 reported "0 hard false positives in 41 fresh hits" and gave no lines; 12 of them are in this corpus. They are
//        not labelled here (a count is not a label). R-022's evidence is REVIEW-5's per-line labels.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { rows, patternOf, patternHash, tagAround, compile } from "./rules-lib.mjs";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const arg = (k) => { const i = process.argv.indexOf(k); return i >= 0 ? process.argv[i + 1] : null; };
const r001Path = arg("--r001"); if (!r001Path) { console.error("usage: derive-review6-labels.mjs --r001 <REVIEW-6 labels-all.json>"); process.exit(2); }
const cfg = JSON.parse(readFileSync(join(root, "verify", "corpus.json"), "utf8"));
const pin = Object.fromEntries(cfg.sets.review6.map((r) => [r.name, r.commit]));
const ALIAS = { AdminLTE: "colorlibhq/AdminLTE", adminlte: "colorlibhq/AdminLTE", "ngx-admin": "Akveo/ngx-admin", ngx: "Akveo/ngx-admin", tabler: "tabler/tabler",
  "coreui-react": "coreui/coreui-free-react-admin-template", coreui: "coreui/coreui-free-react-admin-template", "argon-react": "creativetimofficial/argon-dashboard-react",
  muimat: "mui/material-ui", gentelella: "colorlibhq/gentelella", volt: "themesberg/volt-bootstrap-5-dashboard", flowbite: "themesberg/flowbite-admin-dashboard",
  "vue-el": "PanJiaChen/vue-element-admin", gatsby: "gatsbyjs/gatsby", tiptap: "ueberdosis/tiptap", blocknote: "TypeCellOS/BlockNote", ArabicHTML: "ArabicHTML/Arabic-Onepage", shadcn: "shadcn-ui/ui" };
const R009_REPOS = new Set(["muimat", "blocknote", "tabler", "gatsby", "coreui", "ngx", "adminlte", "ArabicHTML", "shadcn", "gentelella", "tiptap", "vue-el"].map((a) => ALIAS[a]));

const out = join(root, ".corpus", "review6-derive.json");
const sw = spawnSync("node", [join(root, "scripts", "corpus-sweep.mjs"), "--set", "review6", "--json", out], { encoding: "utf8" });
if (sw.status !== 0) { console.error(sw.stderr || sw.stdout); process.exit(1); }
const hits = JSON.parse(readFileSync(out, "utf8")).hits;
const taste = readFileSync(join(root, "taste.md"), "utf8");
const PH = Object.fromEntries(rows(taste).filter((r) => patternOf(r.check)).map((r) => [r.id, patternHash(patternOf(r.check))]));
const lineCache = new Map();
const linesOf = (repo, file) => { const k = repo + "\0" + file; if (!lineCache.has(k)) lineCache.set(k, readFileSync(join(root, ".corpus", repo.replace("/", "_"), file), "utf8").split("\n")); return lineCache.get(k); };
const by = new Map(hits.map((h) => [[h.rule, h.repo, h.file, h.line].join("\0"), h]));
const rules = { "R-001": [], "R-009": [] }; let bad = 0;
const expect = (what, got, want) => { const ok = got === want; if (!ok) bad++; console.log(`${ok ? "ok  " : "FAIL"} ${what}: ${got} (REVIEW-6: ${want})`); };
const rec = (rule, h, label, by, clause) => ({ by, ph: PH[rule], repo: h.repo, sha: pin[h.repo], at: `${h.file}:${h.line}`, text: h.text, label, clause });

// R-001 from the reviewer's per-line file.
const L = JSON.parse(readFileSync(r001Path, "utf8"));
let miss = 0;
for (const l of L) {
  const repo = ALIAS[l.repo]; const h = by.get(["R-001", repo, l.file, l.line].join("\0"));
  if (!h) { miss++; continue; }
  rules["R-001"].push(rec("R-001", h, l.label, "REVIEW-6 (reviewer's labeller)", `REVIEW-6 class: ${l.cls}${l.cls.startsWith("disabled") ? " (FP in its strict reading: R-001 says to disable a link visibly, so a disabled link is the fix)" : ""}`));
}
expect("R-001 lines joined to a sweep hit (missing)", miss, 0);
expect("R-001 labelled lines", rules["R-001"].length, 1504);
expect("R-001 TP", rules["R-001"].filter((x) => x.label === "TP").length, 1417);
expect("R-001 FP", rules["R-001"].filter((x) => x.label === "FP").length, 87);

// R-009 from REVIEW-6's two named causes. Test files by the sweep as it was at 6bdc51e (REVIEW-6 did not count those).
const oldTest = (p) => /(^|\/)(__tests__|__mocks__|tests?|testing|e2e|cypress)\/|\.(spec|test|e2e)\.[a-z]+$/i.test(p);
const PLACEHOLDER = /\bplaceholder=['"][^'"]*your (text|title) here/i, FIXTURE_PATH = /(^|\/)(__snapshots__|__fixtures__|fixtures?|stories)\//i;
const re9 = compile(patternOf(rows(taste).find((r) => r.id === "R-009").check));
let n9 = 0, strict = 0, lenient = 0, hint = 0;
for (const h of hits.filter((x) => x.rule === "R-009" && R009_REPOS.has(x.repo) && !oldTest(x.file))) {
  n9++;
  const isHint = PLACEHOLDER.test(tagAround(linesOf(h.repo, h.file), h.line - 1, re9)), isFix = FIXTURE_PATH.test(h.file);
  if (isHint) hint++; if (isFix) lenient++; if (isHint || isFix) strict++;
  const clause = isFix ? "fixture or snapshot file (REVIEW-6 cause 2)" : isHint ? "`placeholder=` hint saying 'your text here' (REVIEW-6 cause 1): FP in its strict reading, real copy in its lenient reading" : "reader found real filler (REVIEW-6)";
  rules["R-009"].push(rec("R-009", h, isHint || isFix ? "FP" : "TP", "REVIEW-6 (derived from categories and counts)", clause));
}
expect("R-009 hits", n9, 207); expect("R-009 strict FP (hints + fixture paths)", strict, 45); expect("R-009 lenient FP (fixture paths only)", lenient, 15); expect("R-009 hints", hint, 30);

const sha = createHash("sha256").update(readFileSync(r001Path)).digest("hex");
const doc = { _note: "Labels from REVIEW-6 (independent blind review of 6bdc51e). R-001: the reviewer's own per-line labels (its labeller label6.mjs plus manual reading of every group). R-009: derived by scripts/derive-review6-labels.mjs from the two causes REVIEW-6 named; the script fails unless they reproduce its counts (207 hits, 45 strict FP, 15 lenient FP). The strict reading is the one the tier uses. `by` says which. Edits change the pinned hash and counts in scripts/check-rules.mjs.", source: "REVIEW-6 at 6bdc51e", r001SourceSha256: sha, rules };
if (bad) { console.log(`FAIL: ${bad} derived count(s) differ from REVIEW-6; nothing written`); process.exit(1); }
writeFileSync(join(root, "verify", "review6-labels.json"), JSON.stringify(doc, null, 1) + "\n");
console.log(`wrote verify/review6-labels.json: ${Object.entries(rules).map(([r, l]) => `${r} ${l.length}`).join(", ")}`);
