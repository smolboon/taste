#!/usr/bin/env node
// Second-reader agreement (T-020, D-021): compares the frozen labels (reader A) with an independent reader's file (reader B).
//   node verify/eval/round2/agreement.mjs --b reader-labels.json [--a labels.json] [--adjudication adjudication.json] [--out DIR]
//   node verify/eval/round2/agreement.mjs --self-test
// Reader B file:  { "reader": "...", "tasteSha256": "<sha256 of the taste.md given to B>",
//                   "hits":  { "<page>|<rule>|<file>:<line>": "TP" | "FP" | "unsure", ... },     every key of hits.json, no others
//                   "items": [ { "page", "rule", "file", "line", "note" } ] }                    every issue B found that is not a sweep hit
// Reports (protocol: second-reader.md):
//   H  per-hit verdicts on the sweep hits: percent agreement and Cohen's kappa (3 categories; and TP-vs-FP with `unsure` pairs left out)
//   I  per-item match (same page, rule, file, line within 3; the label's `alt` rule ids counted separately): matched both ways, positive agreement
//   G  presence grid page x rule: percent agreement and Cohen's kappa
// It also writes the disagreement list (D001..) that an adjudicator rules on, and, with --adjudication, the three truth sets
// (A-only = the frozen file, consensus, union) as label files that `score.mjs --labels` can score against.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
const here = fileURLToPath(new URL(".", import.meta.url));
const WINDOW = 3;
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const parseAt = (a) => { const m = String(a).match(/^(.*):(\d+)$/); return m ? { file: m[1].replace(/^\.?\//, ""), line: Number(m[2]) } : { file: String(a), line: 0 }; };
export const hitKey = (h) => `${h.page}|${h.rule}|${h.file}:${h.line}`;

// Cohen's kappa from a list of [x, y] category pairs. Returns { n, po, pe, kappa } (kappa is null when chance agreement is 1).
export function kappa(pairs) {
  const n = pairs.length; if (!n) return { n: 0, po: null, pe: null, kappa: null };
  const cats = [...new Set(pairs.flat())], cnt = (f) => cats.map((c) => pairs.filter((p) => f(p) === c).length);
  const rowA = cnt((p) => p[0]), rowB = cnt((p) => p[1]);
  const po = pairs.filter((p) => p[0] === p[1]).length / n;
  const pe = cats.reduce((s, _, i) => s + (rowA[i] / n) * (rowB[i] / n), 0);
  return { n, po, pe, kappa: pe === 1 ? null : (po - pe) / (1 - pe) };
}
const f2 = (x) => (x == null ? "n/a" : x.toFixed(3));
const pc = (a, b) => (b ? `${((100 * a) / b).toFixed(1)}%` : "n/a");

// Reader A's verdict on a sweep hit: the verdict of the label record that lists the hit's exact file:line under the same page and rule.
export function verdictOnHit(labels, h) {
  const at = `${h.file}:${h.line}`, v = labels.filter((l) => l.page === h.page && l.rule === h.rule && l.at.includes(at)).map((l) => l.verdict);
  return v.includes("TP") ? "TP" : v[0] ?? null;
}
const near = (l, e, rule) => (rule ?? l.rule) === e.rule && l.at.some((a) => { const p = parseAt(a); return p.line > 0 && p.file === e.file.replace(/^\.?\//, "") && Math.abs(p.line - Number(e.line)) <= WINDOW; });

export function compare(A, hits, B) {
  const errs = [];
  if (A.tasteSha256 && B.tasteSha256 !== A.tasteSha256) errs.push(`reader B read taste.md ${B.tasteSha256}, the labels are against ${A.tasteSha256}`);
  const keys = hits.map(hitKey), bh = B.hits ?? {};
  const missing = keys.filter((k) => !(k in bh)), extra = Object.keys(bh).filter((k) => !keys.includes(k)), bad = Object.entries(bh).filter(([, v]) => !["TP", "FP", "unsure"].includes(v));
  if (missing.length) errs.push(`${missing.length} sweep hits not judged by B, e.g. ${missing[0]}`);
  if (extra.length) errs.push(`${extra.length} unknown hit keys in B, e.g. ${extra[0]}`);
  if (bad.length) errs.push(`${bad.length} hit verdicts that are not TP/FP/unsure, e.g. ${bad[0][0]}`);
  for (const [i, it] of (B.items ?? []).entries()) if (!(it.page && /^R-\d{3}$/.test(it.rule ?? "") && it.file && Number(it.line) > 0)) errs.push(`items[${i}] needs page, rule R-nnn, file, line`);
  if (errs.length) return { errors: errs };
  const L = A.labels, TP = L.filter((l) => l.verdict === "TP" && l.rule !== "none");
  const out = { errors: [] };
  // H: sweep hits
  const hp = hits.map((h) => [verdictOnHit(L, h) ?? "?", bh[hitKey(h)]]);
  const hbin = hp.filter((p) => p[0] !== "unsure" && p[1] !== "unsure");
  out.H = { n: hp.length, agree: hp.filter((p) => p[0] === p[1]).length, k3: kappa(hp), kBinary: kappa(hbin), nBinary: hbin.length,
    matrix: Object.fromEntries(["TP", "FP", "unsure"].map((a) => [a, Object.fromEntries(["TP", "FP", "unsure"].map((b) => [b, hp.filter((p) => p[0] === a && p[1] === b).length]))])) };
  // B's positive entries: its TP hits and its items
  const bEntries = [...hits.filter((h) => bh[hitKey(h)] === "TP").map((h) => ({ page: h.page, rule: h.rule, file: h.file, line: h.line, hit: true })), ...(B.items ?? []).map((it) => ({ ...it, line: Number(it.line), hit: false }))];
  const hitKeys = new Set(keys);
  // I: per-item match
  const aMatchedStrict = TP.filter((l) => bEntries.some((e) => e.page === l.page && near(l, e))), aMatchedAlt = TP.filter((l) => aMatchedStrict.includes(l) || bEntries.some((e) => e.page === l.page && (l.alt ?? []).some((r) => near(l, e, r))));
  const bMatched = bEntries.filter((e) => TP.some((l) => l.page === e.page && (near(l, e) || (l.alt ?? []).some((r) => near(l, e, r)))));
  out.I = { A: TP.length, B: bEntries.length, aMatched: aMatchedStrict.length, aMatchedWithAlt: aMatchedAlt.length, bMatched: bMatched.length,
    positiveAgreement: (aMatchedStrict.length + bEntries.filter((e) => TP.some((l) => l.page === e.page && near(l, e))).length) / (TP.length + bEntries.length) };
  // G: presence grid (page x rule): present = at least one TP label (A) / one positive entry (B)
  const pages = [...new Set(L.map((l) => l.page))], rules = Array.from({ length: 57 }, (_, i) => `R-${String(i + 1).padStart(3, "0")}`);
  const gp = []; for (const p of pages) for (const r of rules) gp.push([TP.some((l) => l.page === p && l.rule === r) ? 1 : 0, bEntries.some((e) => e.page === p && e.rule === r) ? 1 : 0]);
  out.G = { cells: gp.length, agree: gp.filter((p) => p[0] === p[1]).length, bothPresent: gp.filter((p) => p[0] && p[1]).length, onlyA: gp.filter((p) => p[0] && !p[1]).length, onlyB: gp.filter((p) => !p[0] && p[1]).length, k: kappa(gp) };
  // disagreements for the adjudicator
  const D = []; const add = (d) => D.push({ id: `D${String(D.length + 1).padStart(3, "0")}`, ...d });
  hits.forEach((h, i) => { const [a, b] = hp[i]; if (a !== b) add({ kind: "hit-verdict", page: h.page, rule: h.rule, at: [`${h.file}:${h.line}`], text: String(h.text).slice(0, 110), A: a, B: b }); });
  for (const l of TP.filter((l) => l.source !== "grep" && !aMatchedAlt.includes(l))) add({ kind: "A-only", page: l.page, rule: l.rule, at: l.at, labelId: l.id, note: l.note, A: "TP", B: "not reported" });
  for (const e of bEntries.filter((e) => !e.hit && !bMatched.includes(e) && !hitKeys.has(hitKey(e)))) add({ kind: "B-only", page: e.page, rule: e.rule, at: [`${e.file}:${e.line}`], note: e.note ?? "", A: "no label", B: "TP" });
  out.disagreements = D;
  return out;
}

// Truth sets. adjudication = { adjudicator, items: { D001: { verdict: "TP"|"FP"|"contested", note } } }
export function truthSets(A, cmp, adj) {
  const ruling = (d) => adj?.items?.[d.id]?.verdict;
  const L = A.labels.map((l) => ({ ...l })), D = cmp.disagreements;
  const contested = D.filter((d) => ruling(d) === "contested");
  const unresolved = D.filter((d) => !ruling(d));
  const mk = (mode) => {
    const labels = [];
    for (const l of L) {
      if (l.verdict !== "TP") { labels.push({ ...l }); continue; }
      const dA = D.filter((d) => d.kind === "A-only" && d.labelId === l.id), dH = D.filter((d) => d.kind === "hit-verdict" && d.page === l.page && d.rule === l.rule && l.at.includes(d.at[0]));
      const rulings = [...dA, ...dH].map(ruling);
      let v = "TP";
      if (mode === "consensus") { if (dA.length && ruling(dA[0]) !== "TP") v = ruling(dA[0]) === "contested" ? "unsure" : "FP"; if (dH.length && dH.every((d) => ruling(d) !== "TP")) v = rulings.every((r) => r === "contested") ? "unsure" : "FP"; if (rulings.some((r) => !r) && (dA.length || dH.length)) v = "unsure"; }
      labels.push({ ...l, verdict: v });
    }
    for (const d of D.filter((d) => d.kind === "B-only")) if (mode === "union" || ruling(d) === "TP") labels.push({ page: d.page, rule: d.rule, verdict: "TP", source: "reader-B", at: d.at, note: d.note, id: `B-${d.id}` });
    return labels;
  };
  return { consensus: mk("consensus"), union: mk("union"), contested: contested.length, unresolved: unresolved.length };
}

function report(cmp) {
  const o = [], { H, I, G } = cmp;
  o.push(`H sweep-hit verdicts: ${H.agree}/${H.n} = ${pc(H.agree, H.n)} agree; Cohen's kappa ${f2(H.k3.kappa)} (3 categories TP/FP/unsure), ${f2(H.kBinary.kappa)} (TP vs FP, ${H.nBinary} hits with no unsure)`);
  o.push(`   matrix rows = A, columns = B: ${JSON.stringify(H.matrix)}`);
  o.push(`I per-item match: A has ${I.A} TP labels, B has ${I.B} positive entries; labels B found ${I.aMatched} (${pc(I.aMatched, I.A)}; ${I.aMatchedWithAlt} counting an alt rule id), B entries on an A label ${I.bMatched} (${pc(I.bMatched, I.B)}); positive agreement ${pc(Math.round(I.positiveAgreement * (I.A + I.B)), I.A + I.B)}`);
  o.push(`G page x rule grid: ${G.agree}/${G.cells} cells agree = ${pc(G.agree, G.cells)}; both present ${G.bothPresent}, only A ${G.onlyA}, only B ${G.onlyB}; Cohen's kappa ${f2(G.k.kappa)}`);
  const c = {}; for (const d of cmp.disagreements) c[d.kind] = (c[d.kind] ?? 0) + 1;
  o.push(`disagreements for the adjudicator: ${cmp.disagreements.length} ${JSON.stringify(c)}`);
  const bar = G.k.kappa != null && G.k.kappa >= 0.6 && I.positiveAgreement >= 0.7 && H.k3.kappa != null && H.k3.kappa >= 0.6;
  o.push(`pre-registered reliability bar (grid kappa >= 0.6, hit kappa >= 0.6, positive agreement >= 70%): ${bar ? "MET" : "NOT MET: the frozen labels are reported beside the consensus truth set, not alone"}`);
  return o.join("\n");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.includes("--self-test")) {
    let ok = true; const t = (name, cond, extra = "") => { ok &&= cond; console.log(`self-test ${name}: ${cond ? "ok" : "WRONG"} ${extra}`); };
    const k = kappa([...Array(20).fill(["x", "x"]), ...Array(5).fill(["x", "y"]), ...Array(10).fill(["y", "x"]), ...Array(15).fill(["y", "y"])]);
    t("kappa on a known table (20/5/10/15 -> po 0.70, pe 0.50, kappa 0.40)", Math.abs(k.kappa - 0.4) < 1e-9 && Math.abs(k.po - 0.7) < 1e-9 && Math.abs(k.pe - 0.5) < 1e-9);
    t("kappa of identical raters is 1 and of opposite raters is -1", kappa([["a", "a"], ["b", "b"]]).kappa === 1 && Math.abs(kappa([["a", "b"], ["b", "a"]]).kappa + 1) < 1e-9);
    const A = JSON.parse(readFileSync(resolve(arg("--a", join(here, "labels.json"))), "utf8")), hits = JSON.parse(readFileSync(join(here, "hits.json"), "utf8"));
    const same = { reader: "synthetic", tasteSha256: A.tasteSha256, hits: Object.fromEntries(hits.map((h) => [hitKey(h), verdictOnHit(A.labels, h)])), items: A.labels.filter((l) => l.verdict === "TP" && l.source !== "grep").map((l) => { const p = parseAt(l.at.find((a) => parseAt(a).line > 0)); return { page: l.page, rule: l.rule, file: p.file, line: p.line + 1, note: "synthetic" }; }) };
    const c1 = compare(A, hits, same);
    t("a reader who repeats the labels agrees completely", !c1.errors.length && c1.H.k3.kappa === 1 && c1.I.aMatched === c1.I.A && c1.disagreements.length === 0 && c1.G.k.kappa === 1, c1.errors.join(";"));
    const none = { reader: "synthetic", tasteSha256: A.tasteSha256, hits: Object.fromEntries(hits.map((h) => [hitKey(h), "FP"])), items: [] };
    const c2 = compare(A, hits, none);
    const nTP = A.labels.filter((l) => l.verdict === "TP" && l.source !== "grep").length;
    t("a reader who rejects every hit and reports nothing disagrees on every TP hit and every non-hit label", c2.H.matrix.TP.FP === hits.filter((h) => verdictOnHit(A.labels, h) === "TP").length && c2.disagreements.filter((d) => d.kind === "A-only").length === nTP && c2.I.aMatched === 0);
    const extra = { ...same, items: [...same.items, { page: A.labels[0].page, rule: "R-050", file: "nowhere.html", line: 5, note: "invented" }] };
    const c3 = compare(A, hits, extra); t("an issue only B reports becomes a B-only disagreement", c3.disagreements.length === 1 && c3.disagreements[0].kind === "B-only");
    t("a reader on another taste.md, or with a hit missing, is refused", compare(A, hits, { ...same, tasteSha256: "0" }).errors.length > 0 && compare(A, hits, { ...same, hits: Object.fromEntries(Object.entries(same.hits).slice(1)) }).errors.length > 0);
    const adj = { adjudicator: "synthetic", items: Object.fromEntries(c2.disagreements.map((d, i) => [d.id, { verdict: i % 3 === 0 ? "FP" : i % 3 === 1 ? "contested" : "TP" }])) };
    const ts = truthSets(A, c2, adj);
    t("truth sets: consensus never has more TP than the frozen file, union never fewer", ts.consensus.filter((l) => l.verdict === "TP").length <= A.labels.filter((l) => l.verdict === "TP").length && ts.union.filter((l) => l.verdict === "TP").length >= A.labels.filter((l) => l.verdict === "TP").length, `consensus TP ${ts.consensus.filter((l) => l.verdict === "TP").length}, frozen TP ${A.labels.filter((l) => l.verdict === "TP").length}, contested ${ts.contested}`);
    process.exit(ok ? 0 : 1);
  }
  const A = JSON.parse(readFileSync(resolve(arg("--a", join(here, "labels.json"))), "utf8")), hits = JSON.parse(readFileSync(join(here, "hits.json"), "utf8"));
  const bf = arg("--b"); if (!bf) { console.log("usage: node verify/eval/round2/agreement.mjs --b reader-labels.json [--a labels.json] [--adjudication adjudication.json] [--out DIR] | --self-test"); process.exit(2); }
  const cmp = compare(A, hits, JSON.parse(readFileSync(resolve(bf), "utf8")));
  if (cmp.errors.length) { console.error("reader file refused:\n  " + cmp.errors.join("\n  ")); process.exit(1); }
  console.log(report(cmp));
  const out = resolve(arg("--out", ".")); mkdirSync(out, { recursive: true });
  writeFileSync(join(out, "disagreements.json"), JSON.stringify({ a: "labels.json", reader: JSON.parse(readFileSync(resolve(bf), "utf8")).reader, items: cmp.disagreements }, null, 1) + "\n");
  // the adjudicator's copy: no A/B identity, the two sides in a fixed pseudo-random order per item
  const flip = (id) => parseInt(createHash("sha256").update(id).digest("hex").slice(0, 2), 16) % 2 === 1;
  const sheet = cmp.disagreements.map((d) => { const a = d.kind === "hit-verdict" ? d.A : d.A === "TP" ? `reports it: ${d.note ?? ""}` : "reports nothing there", b = d.kind === "hit-verdict" ? d.B : d.B === "TP" ? `reports it: ${d.note ?? ""}` : "reports nothing there", f = flip(d.id);
    return { id: d.id, kind: d.kind === "hit-verdict" ? "the two readers gave different verdicts on one sweep hit" : "only one reader reports this issue", page: d.page, rule: d.rule, at: d.at, text: d.text, reader1: f ? b : a, reader2: f ? a : b, verdict: "", reason: "" }; });
  writeFileSync(join(out, "adjudicator-sheet.json"), JSON.stringify({ _note: "Fill verdict (TP, FP or contested) and reason per item, then convert to adjudication.json { adjudicator, items: { D001: { verdict, note } } }.", items: sheet }, null, 1) + "\n");
  console.log(`wrote ${join(out, "disagreements.json")} and ${join(out, "adjudicator-sheet.json")} (the sheet hides which reader is A)`);
  const af = arg("--adjudication");
  if (af) { const raw = JSON.parse(readFileSync(resolve(af), "utf8")), adj = Array.isArray(raw.items) ? { adjudicator: raw.adjudicator, items: Object.fromEntries(raw.items.filter((i) => i.verdict).map((i) => [i.id, { verdict: i.verdict, note: i.reason }])) } : raw; // a filled adjudicator-sheet.json is accepted as is
    const ts = truthSets(A, cmp, adj);
    for (const m of ["consensus", "union"]) writeFileSync(join(out, `labels.${m}.json`), JSON.stringify({ _note: `${m} truth set from the second-reader protocol; see second-reader.md`, tasteSha256: A.tasteSha256, labels: ts[m] }, null, 1) + "\n");
    console.log(`truth sets written (consensus TP ${ts.consensus.filter((l) => l.verdict === "TP").length}, union TP ${ts.union.filter((l) => l.verdict === "TP").length}, frozen TP ${A.labels.filter((l) => l.verdict === "TP").length}); contested ${ts.contested}, no ruling ${ts.unresolved}`); }
}
