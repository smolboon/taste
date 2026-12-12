#!/usr/bin/env node
// Phase 5 eval scorer (T-018). Reads labels.json, pages.json and runs/<page>.output.json (unedited agent outputs) and prints M1-M5.
//   node verify/eval/score.mjs [--json out.json] [--md]     score the raw outputs present (a page without one is "not run")
//   node verify/eval/score.mjs --self-test                  a perfect synthetic output scores 100%/100%; an empty one 0%; a wrong one is caught
// Matching (pre-registered in changes/T-018.md): same page, same rule ID, same file, line within 3 of one of the label's lines.
import { readFileSync, existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { rows } from "../../scripts/rules-lib.mjs";
const here = fileURLToPath(new URL(".", import.meta.url)), root = join(here, "..", "..");
const LABELS = JSON.parse(readFileSync(join(here, "labels.json"), "utf8")).labels;
const { pages } = JSON.parse(readFileSync(join(here, "pages.json"), "utf8"));
const METHOD = Object.fromEntries(rows(readFileSync(join(root, "taste.md"), "utf8")).map((r) => [r.id, r.method]));
const WINDOW = 3;
const parseAt = (a) => { const m = a.match(/^(.*):(\d+)$/); return { file: m[1], line: Number(m[2]) }; };
const norm = (f) => String(f ?? "").replace(/^\.?\//, "");
export const matches = (item, label) => item.rule === label.rule && label.at.map(parseAt).some((a) => a.line > 0 && norm(a.file) === norm(item.file) && Math.abs(a.line - Number(item.line)) <= WINDOW);
const pct = (a, b) => (b ? `${((100 * a) / b).toFixed(1)}%` : "n/a");

export function score(outputs, adjud = {}, equiv = {}) {
  const res = { perPage: {}, items: 0 };
  const scored = new Set(Object.keys(outputs));
  const truth = LABELS.filter((l) => scored.has(l.page) && l.verdict === "TP" && l.rule !== "none");
  const wrongTruth = LABELS.filter((l) => scored.has(l.page) && l.verdict === "FP");
  const allItems = Object.entries(outputs).flatMap(([page, o]) => (o.items ?? []).map((it, i) => ({ ...it, page, idx: i })));
  const itemHit = (it, set) => set.filter((l) => l.page === it.page && matches(it, l));
  // M1 recall
  const found = truth.filter((l) => allItems.some((it) => it.page === l.page && matches(it, l)));
  const bySrc = (pred) => { const t = truth.filter(pred); return [t.filter((l) => found.includes(l)).length, t.length]; };
  const foundAdj = truth.filter((l) => found.includes(l) || equiv[l.id]);
  res.M1 = { recall: [found.length, truth.length], recallAdjudicated: [foundAdj.length, truth.length], grep: bySrc((l) => l.source === "grep"), reading: bySrc((l) => l.source === "reading"), detectorBacked: bySrc((l) => !!l.detector),
    locationOnly: [truth.filter((l) => allItems.some((it) => it.page === l.page && matches({ ...it, rule: l.rule }, l))).length, truth.length],
    missed: truth.filter((l) => !found.includes(l)).map((l) => `${l.id} ${l.page} ${l.rule} ${l.at[0]} (${l.source})`) };
  // M2 precision, M3, M4
  let tp = 0, onFp = 0, unmatched = 0, adjTp = 0; const cand = { items: 0, wrong: 0 }, r001 = { items: 0, wrong: 0 }; const unmatchedList = [];
  for (const it of allItems) {
    const t = itemHit(it, truth), f = itemHit(it, wrongTruth);
    const ok = t.length > 0, bad = !ok && f.length > 0;
    if (ok) tp++; else if (bad) onFp++; else { unmatched++; unmatchedList.push(`${it.page}#${it.idx} ${it.rule} ${it.file}:${it.line} ${String(it.quote ?? "").slice(0, 70)}`); }
    const adj = adjud[`${it.page}#${it.idx}`]; if (ok || (!bad && adj?.verdict === "TP")) adjTp++;
    if (METHOD[it.rule] === "grep-candidate") { cand.items++; if (bad) cand.wrong++; }
    if (it.rule === "R-001") { r001.items++; if (!ok) r001.wrong++; }
  }
  res.items = allItems.length;
  res.M2 = { strict: [tp, allItems.length], onFpLabel: onFp, unmatched, adjudicated: [adjTp, allItems.length], adjudicatedCount: Object.keys(adjud).length, arguable: Object.values(adjud).filter((a) => a.verdict === "arguable").length, unmatchedList };
  res.M3 = { candidateItemsOnFpLabels: cand.wrong, candidateItems: cand.items };
  res.M4 = { r001Wrong: r001.wrong, r001Items: r001.items };
  const neg = pages.filter((p) => p.negativeControl).map((p) => p.id);
  res.M5 = Object.fromEntries(neg.map((p) => { const its = allItems.filter((i) => i.page === p); return [p, { run: scored.has(p), items: its.length, onTpLabel: its.filter((i) => itemHit(i, truth).length).length, tpLabels: LABELS.filter((l) => l.page === p && l.verdict === "TP").length }]; }));
  for (const p of pages) { if (!scored.has(p.id)) { res.perPage[p.id] = "not run"; continue; }
    const t = truth.filter((l) => l.page === p.id), its = allItems.filter((i) => i.page === p.id);
    res.perPage[p.id] = { recall: [t.filter((l) => found.includes(l)).length, t.length], items: its.length, itemsOnTp: its.filter((i) => itemHit(i, truth).length).length,
      byMethod: its.reduce((a, i) => ((a[i.method ?? "?"] = (a[i.method ?? "?"] ?? 0) + 1), a), {}), candidates: outputs[p.id].candidates ?? {} }; }
  return res;
}

function load() {
  const outputs = {};
  for (const p of pages) { const f = join(here, "runs", `${p.id}.output.json`); if (existsSync(f)) outputs[p.id] = JSON.parse(readFileSync(f, "utf8")); }
  const af = join(here, "adjudication.json");
  const aj = existsSync(af) ? JSON.parse(readFileSync(af, "utf8")) : {};
  return { outputs, adjud: aj.items ?? {}, equiv: aj.recallEquivalent ?? {} };
}
function report(r) {
  const L = [];
  L.push(`items reported: ${r.items}`);
  L.push(`M1 recall (TP labels matched): ${r.M1.recall.join("/")} = ${pct(...r.M1.recall)}  [bar >= 80%: ${r.M1.recall[1] && r.M1.recall[0] / r.M1.recall[1] >= 0.8 ? "MET" : "NOT MET"}]`);
  L.push(`   adjudicated recall (same defect reported at another location; written after the run, not strict): ${r.M1.recallAdjudicated.join("/")} = ${pct(...r.M1.recallAdjudicated)}`);
  L.push(`   by truth source: grep ${r.M1.grep.join("/")} (${pct(...r.M1.grep)}), reading ${r.M1.reading.join("/")} (${pct(...r.M1.reading)}), detector-backed ${r.M1.detectorBacked.join("/")} (${pct(...r.M1.detectorBacked)}); location-only (any rule) ${r.M1.locationOnly.join("/")} (${pct(...r.M1.locationOnly)})`);
  L.push(`M2 precision of findings, strict: ${r.M2.strict.join("/")} = ${pct(...r.M2.strict)} (on an FP label: ${r.M2.onFpLabel}, matching no label: ${r.M2.unmatched}); after adjudication of unmatched items (written after seeing output): ${r.M2.adjudicated.join("/")} = ${pct(...r.M2.adjudicated)} (${r.M2.adjudicatedCount} adjudicated, of which ${r.M2.arguable} arguable and counted as not correct)`);
  L.push(`M3 grep-candidate items on an FP label (innocent candidate kept as a finding): ${r.M3.candidateItemsOnFpLabels} of ${r.M3.candidateItems} candidate-rule items (${pct(r.M3.candidateItemsOnFpLabels, r.M3.candidateItems)})`);
  L.push(`M4 R-001 items not matching a TP label: ${r.M4.r001Wrong} of ${r.M4.r001Items}`);
  for (const [p, v] of Object.entries(r.M5)) L.push(`M5 negative control ${p}: ${v.run ? `${v.items} items, ${v.onTpLabel} on a TP label (page has ${v.tpLabels} TP labels)` : "not run"}`);
  for (const [p, v] of Object.entries(r.perPage)) L.push(`  ${p}: ${typeof v === "string" ? v : `recall ${v.recall.join("/")}, items ${v.items} (${v.itemsOnTp} on TP), methods ${JSON.stringify(v.byMethod)}`}`);
  if (r.M1.missed.length) L.push(`missed TP labels:\n    ${r.M1.missed.join("\n    ")}`);
  if (r.M2.unmatchedList.length) L.push(`items matching no label:\n    ${r.M2.unmatchedList.join("\n    ")}`);
  return L.join("\n");
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.includes("--self-test")) {
    const ids = pages.map((p) => p.id); let ok = true;
    const perfect = Object.fromEntries(ids.map((id) => [id, { items: LABELS.filter((l) => l.page === id && l.verdict === "TP" && l.rule !== "none").map((l) => { const a = parseAt(l.at.find((x) => parseAt(x).line > 0)); return { rule: l.rule, method: METHOD[l.rule], file: a.file, line: a.line + 2 }; }) }]));
    const p = score(perfect); const c1 = p.M1.recall[0] === p.M1.recall[1] && p.M2.strict[0] === p.M2.strict[1]; ok &&= c1;
    console.log(`self-test perfect output: recall ${p.M1.recall.join("/")}, precision ${p.M2.strict.join("/")} -> ${c1 ? "ok" : "WRONG"}`);
    const e = score(Object.fromEntries(ids.map((id) => [id, { items: [] }]))); const c2 = e.M1.recall[0] === 0 && e.items === 0; ok &&= c2;
    console.log(`self-test empty output: recall ${e.M1.recall.join("/")} -> ${c2 ? "ok" : "WRONG"}`);
    const fpl = LABELS.filter((l) => l.verdict === "FP" && l.rule !== "none");
    const w = score(Object.fromEntries(ids.map((id) => [id, { items: fpl.filter((l) => l.page === id).map((l) => { const a = parseAt(l.at[0]); return { rule: l.rule, file: a.file, line: a.line }; }).concat(id === ids.at(-1) ? [{ rule: "R-001", file: "x.html", line: 1 }] : []) }])));
    const c3 = w.M2.strict[0] === 0 && w.M2.onFpLabel === fpl.length && w.M3.candidateItemsOnFpLabels === fpl.filter((l) => METHOD[l.rule] === "grep-candidate").length && w.M4.r001Wrong === 1 && Object.values(w.M5)[0].items === (fpl.filter((l) => l.page === ids.at(-1)).length + 1);
    ok &&= c3; console.log(`self-test all-FP output (+1 stray R-001 on the control): precision ${w.M2.strict.join("/")}, M3 ${w.M3.candidateItemsOnFpLabels}, M4 ${w.M4.r001Wrong}, M5 ${JSON.stringify(Object.values(w.M5)[0])} -> ${c3 ? "ok" : "WRONG"}`);
    const off = score({ [ids[0]]: { items: [{ rule: "R-001", file: "index.html", line: 28 + WINDOW + 1 }] } }); const c4 = off.M1.recall[0] === 0; ok &&= c4;
    console.log(`self-test item ${WINDOW + 1} lines off: not matched -> ${c4 ? "ok" : "WRONG"}`);
    process.exit(ok ? 0 : 1);
  }
  const { outputs, adjud, equiv } = load();
  if (!Object.keys(outputs).length) { console.log("no raw outputs under verify/eval/runs/ yet (agent run pending)"); process.exit(0); }
  const r = score(outputs, adjud, equiv); console.log(report(r));
  const j = process.argv.indexOf("--json"); if (j > 0) writeFileSync(process.argv[j + 1], JSON.stringify(r, null, 1));
}
