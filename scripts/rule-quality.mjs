#!/usr/bin/env node
// Per-rule precision and recall report for the §8 grep rules (D-017). Report only; never fails.
//   node scripts/rule-quality.mjs [--md]
// Precision, tuning set:   verify/tuning-labels.json  (executor's per-hit labels, REVIEW-4 labels where it gave them)
// Precision, held-out set: verify/heldout-labels.json (REVIEW-4 blind counts, at the e83d445 patterns; never relabelled here)
// Per-hit, current pattern: every per-hit label in verify/heldout-labels.json, review5-labels.json and review6-labels.json (REVIEW-4,
//                          REVIEW-5, REVIEW-6) made on the current pattern (`ph`) whose line it matches; this is the number the tier check uses (D-018).
// Recall:                  verify/recall-seeds.json (executor's seeds) and verify/recall-seeds-review4.json (reviewer's seeds),
//                          share of seeded positives reported at line level (a seed spanning lines counts only if one line is reported) (pattern hit, no same-line clear; gates assumed open).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { rows, isGrep, patternOf, patternHash, clearsOf, compile } from "./rules-lib.mjs";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const j = (...p) => JSON.parse(readFileSync(join(root, ...p), "utf8"));
const taste = readFileSync(join(root, "taste.md"), "utf8");
const r5 = j("verify", "review5-labels.json"), r6 = j("verify", "review6-labels.json");
const tuning = j("verify", "tuning-labels.json").hits, held = j("verify", "heldout-labels.json"), seedsA = j("verify", "recall-seeds.json").rules, seedsB = j("verify", "recall-seeds-review4.json").rules;
const pct = (a, b) => (b ? `${Math.round((100 * a) / b)}%` : "–");
const out = [];
for (const r of rows(taste).filter((x) => isGrep(x.method))) {
  const re = compile(patternOf(r.check)); const lc = clearsOf(r.check).filter((c) => c.scope === "line").map((c) => compile(c.pattern));
  const reported = (s) => re.test(s) && !lc.some((c) => c.test(s));
  const t = tuning.filter((h) => h.rule === r.id && h.label); const tfp = t.filter((h) => h.label === "FP").length;
  const h = held.rules[r.id];
  const ph = patternHash(patternOf(r.check));
  const per = [...(held.rules[r.id]?.hits ?? []), ...(r5.rules[r.id] ?? []), ...(r6.rules[r.id] ?? [])].filter((x) => x.label && x.ph === ph && re.test(x.text)); const pfp = per.filter((x) => x.label === "FP").length;
  const rec = (seeds) => { const s = seeds[r.id]; if (!s) return "–"; const n = s.filter((x) => x.split("\n").some(reported)).length; return `${n}/${s.length} (${pct(n, s.length)})`; };
  out.push([r.id, r.method.replace("grep-", ""), t.length ? `${t.length - tfp}/${t.length} (${pct(t.length - tfp, t.length)})` : "no hits",
    h && h.sample ? `${h.sample - h.fp}/${h.sample} (${pct(h.sample - h.fp, h.sample)})${h.pattern === patternOf(r.check) ? "" : " *"}` : "no hits",
    per.length ? `${per.length - pfp}/${per.length} (${pct(per.length - pfp, per.length)})` : "no labels", rec(seedsA), rec(seedsB)]);
}
const head = ["Rule", "Tier", "Precision, tuning (executor labels)", "Precision, held-out (REVIEW-4 blind sample)", "Precision, per-hit labels on current pattern (REVIEW-4 + REVIEW-5 + REVIEW-6)", "Recall, executor seeds", "Recall, REVIEW-4 seeds"];
if (process.argv.includes("--md")) { console.log(`| ${head.join(" | ")} |\n|${head.map(() => "---").join("|")}|`); out.forEach((r) => console.log(`| ${r.join(" | ")} |`)); }
else { console.log(head.join("\t")); out.forEach((r) => console.log(r.join("\t"))); }
console.log(`\n* pattern changed since REVIEW-4 labelled it at e83d445; the held-out figure describes the old pattern.`);
