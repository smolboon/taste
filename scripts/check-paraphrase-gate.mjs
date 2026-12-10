#!/usr/bin/env node
// Close-paraphrase GATE (Tier A, deterministic). Replaces the informational check-paraphrase.mjs report as the CI gate.
// Method (proposed by the independent review, 2026-12-10): split taste.md and the pinned upstream skill text into
// sentence / clause / bullet / table-cell units; for each taste unit with >= 8 content words, find the upstream unit with
// the best content-word LCS (stopwords out, crude stemming, a few synonym folds). A unit is FLAGGED when
//   lcs >= 5  and  cov (lcs / shorter side) >= 0.5  and  dice (2*lcs / (|a|+|b|)) >= 0.40.
// Gate: fails on any flagged unit that is not on the ratchet list (verify/ratchet.json), and when the ratchet list is
// longer than its recorded maximum. The ratchet may only shrink. Fact lines (numeric tables, word lists) are exempted
// by exact substring in verify/fact-lines.json, each with a reason.
// Also a section STRUCTURE check: per taste section, share of units that match an upstream unit on a softer line
// (lcs >= 4, cov >= 0.45, dice >= 0.30) and whether those matches walk through one upstream file in order.
// A section fails when > 35% of its units match AND >= 60% of the matches are a monotone run through a single file.
//
//   node scripts/check-paraphrase-gate.mjs [--top 20]            (needs scripts/fetch-upstream.sh)
//   node scripts/check-paraphrase-gate.mjs --self-test           (planted fixture verify/planted-paraphrases.json)
//   node scripts/check-paraphrase-gate.mjs --negative-control    (plants caught positives into a copy; must fail)
//   node scripts/check-paraphrase-gate.mjs --write-ratchet       (records the current flagged list; only allowed to shrink)
// Limits (honest): lexical only. On the planted fixture it catches the light paraphrases and misses heavy ones;
// the embedding report (scripts/paraphrase-embed.py, non-blocking) and a human read cover the rest.
import { readFileSync, readdirSync, statSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { scan, units } from "./sentence-lcs.mjs";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const A = { minLcs: 5, cov: 0.5, dice: 0.4, minN: 8 };
const SOFT = { minLcs: 4, cov: 0.45, dice: 0.3 };
const args = process.argv.slice(2);
const opt = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const upstreamDir = opt("--upstream", join(root, ".upstream"));
const SRC = [["ai-design-skills", "skills"], ["impeccable", "skill"]];

function mdFiles(dir) { const o = []; for (const n of readdirSync(dir)) { if (n === ".git") continue; const p = join(dir, n); if (statSync(p).isDirectory()) o.push(...mdFiles(p)); else if (/\.mdx?$/i.test(n)) o.push(p); } return o; }
function loadDocs() {
  const docs = [];
  for (const [repo, sub] of SRC) {
    const d = join(upstreamDir, repo, sub);
    if (!existsSync(d)) { console.error(`FAIL: ${d} missing. Run scripts/fetch-upstream.sh`); process.exit(1); }
    for (const f of mdFiles(d)) docs.push([f.slice(upstreamDir.length + 1), readFileSync(f, "utf8")]);
  }
  return docs;
}
// Body only: everything from the first "## Credits" heading on (credits and license notices) is excluded.
export const body = (t) => { const i = t.search(/^## (?:11\. )?Credits\b/m); return i < 0 ? t : t.slice(0, i); };
const flagA = (r) => r.n >= A.minN && r.best && r.best.s.lcs >= A.minLcs && r.best.s.cov >= A.cov && r.best.s.dice >= A.dice;
// Short units (5-7 content words) sit below Tier A's minN. Same thresholds; reported, and blocking only above the
// count ratchet in verify/ratchet.json (shortA.max, may only shrink). Added after the Phase 3 re-review (REVIEW-2 §6.2).
const SHORT_MIN = 5;
const flagShort = (r) => r.n >= SHORT_MIN && r.n < A.minN && r.best && r.best.s.lcs >= Math.min(A.minLcs, r.n) && r.best.s.cov >= A.cov && r.best.s.dice >= A.dice;
const flagSoft = (r) => r.n >= A.minN && r.best && r.best.s.lcs >= SOFT.minLcs && r.best.s.cov >= SOFT.cov && r.best.s.dice >= SOFT.dice;
const readJson = (p, d) => (existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : d);

function sections(text) {
  // map each unit text to the "## n." / "### n.n" section it sits in
  const out = []; let cur = "preamble";
  for (const line of text.split("\n")) { const m = line.match(/^#{2,3}\s+([0-9.]+|[A-Z][^\n]{0,30})/); if (m) { cur = m[1].replace(/\.$/, ""); continue; } out.push([cur, line]); }
  const by = new Map(); for (const [s, l] of out) by.set(s, (by.get(s) ?? "") + l + "\n");
  return by;
}

export function evaluate(tasteText, docs) {
  const facts = readJson(join(root, "verify", "fact-lines.json"), []).map((f) => f.text);
  const isFact = (t) => facts.some((f) => t.includes(f) || f.includes(t));
  const r = scan(body(tasteText), docs, { minLcs: 0, cov: 0, dice: 0 });
  const flagged = r.res.filter((x) => flagA(x) && !isFact(x.text));
  const short = r.res.filter((x) => flagShort(x) && !isFact(x.text));
  // structure check per section
  const struct = [];
  for (const [sec, txt] of sections(body(tasteText))) {
    const rs = scan(txt, docs, { minLcs: 0, cov: 0, dice: 0 }).res.filter((x) => x.n >= A.minN);
    if (rs.length < 4) continue;
    const m = rs.filter((x) => flagSoft(x) && !isFact(x.text));
    const share = m.length / rs.length;
    // monotone: longest run of consecutive matches pointing at one file in non-decreasing upstream order
    const docUnits = new Map(); for (const [f, t] of docs) docUnits.set(f, units(t).map((u) => u.text));
    let bestRun = 0;
    const seq = m.map((x) => ({ f: x.best.u.file, i: (docUnits.get(x.best.u.file) ?? []).indexOf(x.best.u.text) }));
    for (let a = 0; a < seq.length; a++) { let run = 1, last = seq[a].i; for (let b = a + 1; b < seq.length; b++) if (seq[b].f === seq[a].f && seq[b].i >= last) { run++; last = seq[b].i; } bestRun = Math.max(bestRun, run); }
    const mono = m.length ? bestRun / m.length : 0;
    struct.push({ sec, units: rs.length, matched: m.length, share, mono, fail: share > 0.35 && mono >= 0.6 && m.length >= 3 });
  }
  return { r, flagged, short, struct };
}

function selfTest() {
  const docs = loadDocs();
  const fx = readJson(join(root, "verify", "planted-paraphrases.json"), []);
  let tp = 0, fp = 0; const caught = [];
  for (const x of fx) {
    const r = scan(x.t, docs, { minLcs: 0, cov: 0, dice: 0 }).res;
    const hit = r.some((u) => flagA({ ...u, n: Math.max(u.n, A.minN) }) || flagA(u));
    if (hit && x.label) { tp++; caught.push(x.id); } if (hit && !x.label) fp++;
    console.log(`fixture ${x.id.padEnd(14)} label ${x.label} -> ${hit ? "FLAGGED" : "pass"}`);
  }
  const pos = fx.filter((x) => x.label).length, neg = fx.length - pos;
  const exp = readJson(join(root, "verify", "ratchet.json"), {}).fixture ?? { minCaught: 5, maxFalsePositives: 0 };
  const ok = tp >= exp.minCaught && fp <= exp.maxFalsePositives;
  console.log(`planted fixture: caught ${tp}/${pos} positives, ${fp}/${neg} false positives (required: >= ${exp.minCaught} caught, <= ${exp.maxFalsePositives} FP) ${ok ? "ok" : "WRONG"}`);
  console.log(`caught ids: ${caught.join(", ")}`);
  return ok ? 0 : 1;
}

function report(text, docs, top) {
  const { r, flagged, short, struct } = evaluate(text, docs);
  const ratchet = readJson(join(root, "verify", "ratchet.json"), { tierA: { max: 0, units: [] } });
  const known = new Set(ratchet.tierA.units);
  const fresh = flagged.filter((x) => !known.has(x.text));
  const units8 = r.res.filter((x) => x.n >= A.minN).length;
  console.log(`taste units >= ${A.minN} content words: ${units8} · Tier A flagged: ${flagged.length} · on ratchet: ${flagged.length - fresh.length} · new: ${fresh.length} · ratchet max: ${ratchet.tierA.max}`);
  [...flagged].sort((a, b) => b.best.s.dice - a.best.s.dice).slice(0, top).forEach((f, i) =>
    console.log(`${i + 1}. lcs ${f.best.s.lcs} cov ${f.best.s.cov.toFixed(2)} dice ${f.best.s.dice.toFixed(2)} · ${f.best.u.file}\n   T: ${f.text.slice(0, 180)}\n   U: ${f.best.u.text.slice(0, 180)}`));
  const shortMax = ratchet.shortA?.max ?? Infinity;
  const units57 = r.res.filter((x) => x.n >= SHORT_MIN && x.n < A.minN).length;
  console.log(`short units (${SHORT_MIN}-${A.minN - 1} content words): ${units57} · flagged at Tier A thresholds: ${short.length} · ratchet max: ${shortMax}`);
  [...short].sort((a, b) => b.best.s.dice - a.best.s.dice).slice(0, top).forEach((f, i) =>
    console.log(`  s${i + 1}. lcs ${f.best.s.lcs}/${f.n} dice ${f.best.s.dice.toFixed(2)} · ${f.best.u.file}\n     T: ${f.text.slice(0, 160)}\n     U: ${f.best.u.text.slice(0, 160)}`));
  const shortOver = short.length > shortMax;
  if (shortOver) console.log(`  SHORT FAIL: ${short.length} short flagged > ratchet ${shortMax}`);
  const sf = struct.filter((s) => s.fail);
  console.log(`structure: ${struct.length} sections checked; worst: ${[...struct].sort((a, b) => b.share - a.share).slice(0, 5).map((s) => `§${s.sec} ${(s.share * 100).toFixed(0)}% matched, ${(s.mono * 100).toFixed(0)}% monotone`).join("; ")}`);
  sf.forEach((s) => console.log(`  STRUCTURE FAIL §${s.sec}: ${s.matched}/${s.units} units match upstream, ${(s.mono * 100).toFixed(0)}% in one file's order`));
  const bad = fresh.length + sf.length + (flagged.length > ratchet.tierA.max ? 1 : 0) + (shortOver ? 1 : 0);
  fresh.forEach((f) => console.log(`  NEW FLAG: "${f.text.slice(0, 120)}"`));
  console.log(bad ? `FAIL: paraphrase gate` : `PASS: paraphrase gate (Tier A ${flagged.length} <= ratchet ${ratchet.tierA.max}, short ${short.length} <= ${shortMax}, no new flags, no mirrored section)`);
  return { bad, flagged, short };
}

if (args.includes("--self-test")) process.exit(selfTest());
if (args.includes("--dump-units")) {
  const t = readFileSync(opt("--file", join(root, "taste.md")), "utf8");
  const taste = scan(body(t), [], { minLcs: 0, cov: 0, dice: 0 }).res.filter((x) => x.n >= A.minN).map((x) => ({ text: x.text }));
  const up = []; for (const [file, txt] of loadDocs()) for (const u of units(txt)) up.push({ file, text: u.text });
  process.stdout.write(JSON.stringify({ taste, up }), () => process.exit(0));
} else {
const docs = loadDocs();
const taste = readFileSync(opt("--file", join(root, "taste.md")), "utf8");
if (args.includes("--negative-control")) {
  const fx = readJson(join(root, "verify", "planted-paraphrases.json"), []).filter((x) => x.label);
  const caught = fx.filter((x) => scan(x.t, docs, { minLcs: 0, cov: 0, dice: 0 }).res.some(flagA));
  const i = taste.search(/^## 7\./m);
  const planted = taste.slice(0, i) + caught.map((x) => `- ${x.t}`).join("\n") + "\n\n" + taste.slice(i);
  const { bad } = report(planted, docs, 5);
  console.log(`negative control: planted ${caught.length} fixture paraphrases -> gate ${bad ? "FAILED as required (ok)" : "PASSED (WRONG)"}`);
  process.exit(bad && caught.length ? 0 : 1);
}
const { bad, flagged, short } = report(taste, docs, Number(opt("--top", "20")));
if (args.includes("--write-ratchet")) {
  const p = join(root, "verify", "ratchet.json"); const old = readJson(p, { tierA: { max: Infinity, units: [] } });
  if (flagged.length > old.tierA.max) { console.error(`refusing: ${flagged.length} flagged > ratchet max ${old.tierA.max}`); process.exit(1); }
  const oldShort = old.shortA?.max ?? Infinity;
  if (short.length > oldShort) { console.error(`refusing: ${short.length} short flagged > ratchet max ${oldShort}`); process.exit(1); }
  writeFileSync(p, JSON.stringify({ ...old, tierA: { max: flagged.length, units: flagged.map((f) => f.text) }, shortA: { max: short.length, units: short.map((f) => f.text) } }, null, 2) + "\n");
  console.log(`ratchet written: Tier A max ${flagged.length}, short max ${short.length}`); process.exit(0);
}
process.exit(bad ? 1 : 0);
}
