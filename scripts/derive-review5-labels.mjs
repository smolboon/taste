#!/usr/bin/env node
// Writes verify/review5-labels.json: per-hit labels that follow mechanically from REVIEW-5's own labelling rules and counts.
// REVIEW-5 (independent, blind, at b40f65f) gave per-category counts, not a list of lines. Each label below comes from a
// category the reviewer named, and the script fails unless the derived TP/FP counts equal the reviewer's counts exactly,
// so no line gets a label the reviewer's numbers do not force. Lines the reviewer left aggregate-only are not written.
// Needs the corpus: node scripts/corpus-sweep.mjs --fetch --set all
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { rows, patternOf, patternHash, tagAround } from "./rules-lib.mjs";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const cfg = JSON.parse(readFileSync(join(root, "verify", "corpus.json"), "utf8"));
const pin = Object.fromEntries(Object.values(cfg.sets).flat().map((r) => [r.name, r.commit]));
const sweep = (set) => { const out = join(root, ".corpus", `review5-derive-${set}.json`);
  const r = spawnSync("node", [join(root, "scripts", "corpus-sweep.mjs"), "--set", set, "--json", out], { encoding: "utf8" });
  if (r.status !== 0) { console.error(r.stderr || r.stdout); process.exit(1); }
  return JSON.parse(readFileSync(out, "utf8")).hits; };
const hits = [...sweep("review5"), ...sweep("heldout")];
// REVIEW-5's own definition of a test file (spec/test files and testing harnesses). Frozen here, so later changes to the
// sweep's isTestFile (fixtures, snapshots, stories, mocks) cannot move these labels.
const isTestFile = (p) => /(^|\/)(__tests__|__mocks__|tests?|testing|e2e|cypress)\/|\.(spec|test|e2e)\.[a-z]+$/i.test(p);
const PH = Object.fromEntries(rows(readFileSync(join(root, "taste.md"), "utf8")).filter((r) => patternOf(r.check)).map((r) => [r.id, patternHash(patternOf(r.check))]));
const lineOf = (h) => readFileSync(join(root, ".corpus", h.repo.replace("/", "_"), h.file), "utf8").split("\n");
const rules = {}; let bad = 0;
const add = (rule, h, label, clause) => (rules[rule] ??= []).push({ by: "REVIEW-5 (derived from categories)", ph: PH[rule], repo: h.repo, sha: pin[h.repo], at: `${h.file}:${h.line}`, text: h.text, label, clause });
const expect = (what, got, want) => { const ok = got === want; if (!ok) bad++; console.log(`${ok ? "ok  " : "FAIL"} ${what}: ${got} (REVIEW-5: ${want})`); };
const of = (rule, repo) => hits.filter((h) => h.rule === rule && h.repo === repo);

// R-001, REVIEW-5 §1: FP = a control wired up in JS (Bootstrap data-toggle collapse/dropdown/modal and dropdown toggles,
// a click handler calling preventDefault()) or a line in a test/spec file; TP = anchor to # or nowhere that does nothing.
const TOGGLE = /\bdata-toggle=|\bdropdown-toggle\b/i, R001 = /href=['"]#?['"]|\bto=['"]#['"]|href=['"]javascript:(void|;)/i;
for (const [repo, tp, fp] of [["Abdelrahman968/Portfolio-Route", 34, 0], ["angular/components", 5, 5], ["StartBootstrap/startbootstrap-sb-admin-2", 182, 93]]) {
  let t = 0, f = 0;
  for (const h of of("R-001", repo)) {
    let why = "";
    if (isTestFile(h.file)) why = "test or spec file, not shipped UI (REVIEW-5 §1)";
    else if (repo.startsWith("angular/") && /bottom-sheet-demo\.ts$/.test(h.file)) why = "bottom-sheet demo whose click handler calls preventDefault() (REVIEW-5 §1)";
    else if (repo.startsWith("StartBootstrap/") && TOGGLE.test(tagAround(lineOf(h), h.line - 1, R001))) why = "Bootstrap JS toggle (REVIEW-5 §1)";
    if (why) { f++; add("R-001", h, "FP", why); } else { t++; add("R-001", h, "TP", "placeholder link that does nothing (REVIEW-5 §1)"); }
  }
  expect(`R-001 ${repo} TP`, t, tp); expect(`R-001 ${repo} FP`, f, fp);
}
{ const h = of("R-001", "jgthms/bulma").find((x) => x.file === "docs/library/debug/debug.html" && x.line === 1989);
  expect("R-001 Bulma debug.html:1989 present", Boolean(h), true); if (h) add("R-001", h, "TP", "empty href, a real dead link (REVIEW-5 §2)"); }
// R-009, REVIEW-5 §1: the 3 spec-file lines are FP (test fixtures), the 13 demo lines TP.
{ let t = 0, f = 0; for (const h of of("R-009", "angular/components")) { if (isTestFile(h.file)) { f++; add("R-009", h, "FP", "test fixture (REVIEW-5 §1)"); } else { t++; add("R-009", h, "TP", "demo filler shipped in docs (REVIEW-5 §1)"); } }
  expect("R-009 angular TP", t, 13); expect("R-009 angular FP", f, 3); }
// R-022, REVIEW-5 §2 and the new-source table: every line is TP.
{ const p = of("R-022", "Abdelrahman968/Portfolio-Route").filter((h) => !h.cleared); p.forEach((h) => add("R-022", h, "TP", "hover effect on the hovered element itself (REVIEW-5 new sources)")); expect("R-022 Portfolio TP", p.length, 27);
  const n = of("R-022", "nuxt/ui").filter((h) => !h.cleared && /(blog-post|input-rating)\.ts$/.test(h.file)); n.forEach((h) => add("R-022", h, "TP", "hover effect on the hovered element itself (REVIEW-5 §2)")); expect("R-022 nuxt/ui TP", n.length, 2); }
// R-031, REVIEW-5 §2 and new sources: per-line table; the borderline line gets no label.
{ const p = of("R-031", "Abdelrahman968/Portfolio-Route").filter((h) => !h.cleared); p.forEach((h) => add("R-031", h, "FP", "a section heading, not an eyebrow (REVIEW-5 new sources)")); expect("R-031 Portfolio FP", p.length, 2);
  const table = [["PageSectionHeading.vue", 19, "FP"], ["PageStats.vue", 27, "FP"], ["PlaygroundSavingsTargets.vue", 21, "FP"], ["ThemeStudioViewLanding.vue", 11, "TP"], ["ThemeStudioViewLanding.vue", 296, "FP"]];
  let k = 0; for (const [f, l, lab] of table) { const h = of("R-031", "nuxt/ui").find((x) => x.file.endsWith("/" + f) && x.line === l); if (h) { k++; add("R-031", h, lab, "REVIEW-5 §2 per-line table"); } }
  expect("R-031 nuxt/ui labelled lines found", k, 5); }
// R-018, REVIEW-5 §2 per-line table on the held-out RTL sites.
{ const table = [["fadyehabamer/RTL-simple-CV", "css/style.css", 77, "TP"], ["fadyehabamer/RTL-simple-CV", "css/style.css", 96, "FP"], ["fadyehabamer/RTL-simple-CV", "css/style.css", 114, "TP"], ["fadyehabamer/RTL-simple-CV", "index.html", 23, "TP"],
    ["AliOsm/alirator", "style.css", 401, "FP"], ["AliOsm/alirator", "style.css", 402, "FP"], ["AliOsm/alirator", "style.css", 620, "FP"], ["AliOsm/alirator", "style.css", 654, "FP"]];
  let k = 0; for (const [repo, f, l, lab] of table) { const h = of("R-018", repo).find((x) => x.file === f && x.line === l); if (h) { k++; add("R-018", h, lab, "REVIEW-5 §2 per-line table"); } }
  expect("R-018 held-out labelled lines found", k, 8); }

const out = { _note: "Per-hit labels derived mechanically from REVIEW-5 (independent blind review of b40f65f, 2026-12-11) by scripts/derive-review5-labels.mjs. Each label follows from a category or per-line table the reviewer gave, and the script checks the derived counts equal the reviewer's. The executor added no judgement. Edits change the pinned hash in scripts/check-rules.mjs. These are REVIEW-5 category counts turned into per-line labels, not per-line labels the reviewer wrote; `by` says so.", source: "REVIEW-5 at b40f65f", rules };
if (bad) { console.log(`FAIL: ${bad} derived count(s) differ from REVIEW-5; nothing written`); process.exit(1); }
writeFileSync(join(root, "verify", "review5-labels.json"), JSON.stringify(out, null, 1) + "\n");
console.log(`wrote verify/review5-labels.json: ${Object.entries(rules).map(([r, l]) => `${r} ${l.length}`).join(", ")}`);
