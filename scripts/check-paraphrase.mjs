#!/usr/bin/env node
// Close-paraphrase report: complements check-overlap.mjs (which only catches verbatim runs of 8+ words).
// Zero dependencies (Node >= 18). Run scripts/fetch-upstream.sh first.
//   node scripts/check-paraphrase.mjs [--upstream .upstream] [--top 10] [--show]   (--show prints taste passage beside its closest upstream passage)
//   node scripts/check-paraphrase.mjs --grep "text"   (metrics for the taste passages containing text)
//   node scripts/check-paraphrase.mjs --self-test
// Method, per taste passage (paragraph, list item or table row with >= 12 words; Credits excluded):
//   d5   = share of the passage's 5-word sequences that occur anywhere upstream (verbatim fragments).
//   cw   = share of the passage's distinct content words (stopwords removed) found in its single closest upstream passage.
//          Close paraphrase keeps content words while changing order and glue words, so a high cw is the paraphrase signal.
//   run  = longest run of words shared with any upstream file.
// Fails when document d5 > 3%, any passage d5 > 35%, or any passage cw > 85% (passages with >= 10 content words).
// Limits were set after measuring Phase 3 (doc 1.3%, max d5 21.4%, max cw 80% on factual lists); see docs/decisions.
// Limits (honest): cw also rises for shared domain vocabulary (contrast, focus, hover); it flags passages for a human look, it does not prove copying.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const words = (t) => t.toLowerCase().match(/[a-z0-9]+/g) ?? [];
const STOP = new Set("a an and are as at be been but by can do does each for from has have if in into is it its itself just may more most must no not of on one only or other our out over own same so such than that the their them then there these they this those to too under up use used very was we were what when where which while who why will with without would you your yours also any all both few some how about".split(" "));
const LIMITS = { docD5: 0.03, passageD5: 0.35, passageCw: 0.85, minCw: 10 };

function stripCredits(text) { const i = text.search(/^## Credits\b/m); return i < 0 ? text : text.slice(0, i); }

function passages(text) {
  const out = [];
  for (const block of text.replace(/```[\s\S]*?```/g, "").split(/\n\s*\n/)) {
    const lines = block.split("\n");
    const itemish = lines.filter((l) => /^\s*([-*]|\d+\.|\|)\s/.test(l)).length > 1;
    for (const p of itemish ? lines : [block]) { const w = words(p); if (w.length >= 12) out.push({ text: p.trim(), w }); }
  }
  return out;
}

function mdFiles(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    if (name === ".git" || name === "node_modules") continue;
    const p = join(dir, name); const st = statSync(p);
    if (st.isDirectory()) out.push(...mdFiles(p)); else if (/\.(md|mdx)$/i.test(name)) out.push(p);
  }
  return out;
}

function grams(w, k) { const s = []; for (let i = 0; i + k <= w.length; i++) s.push(w.slice(i, i + k).join(" ")); return s; }
// Crude stemmer so "strange/strangeness", "decorated/decoration", "tasks/task" count as the same content word.
const stem = (x) => x.replace(/(ations?|ness|ments?|ities|ity|ings?|ed|ly|es|s|e)$/, "").replace(/(.)\1$/, "$1");
const content = (w) => new Set(w.filter((x) => !STOP.has(x) && x.length > 2 && !/^\d+$/.test(x)).map(stem));

export function analyse(tasteText, upDocs) {
  const up = []; const g5 = new Set(); const runGrams = new Set();
  for (const [file, text] of upDocs) {
    const fw = words(text); grams(fw, 5).forEach((g) => g5.add(g));
    for (const p of passages(text)) up.push({ file, text: p.text, cw: content(p.w) });
  }
  const index = new Map();
  up.forEach((p, i) => p.cw.forEach((x) => { if (!index.has(x)) index.set(x, []); index.get(x).push(i); }));
  const tps = passages(stripCredits(tasteText));
  let tot = 0, hit = 0;
  for (const p of tps) {
    const gs = grams(p.w, 5); const h = gs.filter((g) => g5.has(g)).length; tot += gs.length; hit += h;
    p.d5 = gs.length ? h / gs.length : 0;
    let run = 0, cur = 0; for (const g of gs) { if (g5.has(g)) { cur = cur ? cur + 1 : 5; run = Math.max(run, cur); } else cur = 0; } p.run = run;
    const cw = content(p.w); p.ncw = cw.size;
    const counts = new Map(); cw.forEach((x) => (index.get(x) ?? []).forEach((i) => counts.set(i, (counts.get(i) ?? 0) + 1)));
    let best = -1, bc = 0; for (const [i, c] of counts) if (c > bc) { bc = c; best = i; }
    p.cw = cw.size ? bc / cw.size : 0; p.best = best >= 0 ? up[best] : null;
  }
  return { tps, docD5: tot ? hit / tot : 0, nUp: up.length };
}

function verdict(r) {
  const bad = [];
  if (r.docD5 > LIMITS.docD5) bad.push(`document 5-gram density ${(r.docD5 * 100).toFixed(1)}% > ${LIMITS.docD5 * 100}%`);
  for (const p of r.tps) {
    if (p.d5 > LIMITS.passageD5) bad.push(`passage d5 ${(p.d5 * 100).toFixed(0)}%: "${p.text.slice(0, 70)}..."`);
    if (p.ncw >= LIMITS.minCw && p.cw > LIMITS.passageCw) bad.push(`passage cw ${(p.cw * 100).toFixed(0)}% (${p.ncw} content words): "${p.text.slice(0, 70)}..."`);
  }
  return bad;
}

function selfTest() {
  const up = [["up.md", "Keep the primary action obvious and remove competing buttons from the first screen so visitors know exactly what to do next.\n\nShadows should carry an offset and a soft blur; a colored halo without offset is only decoration."]];
  const cases = [
    ["close paraphrase (same content words, new order) is flagged", "Visitors should know what to do next: so remove competing buttons from the first screen and keep the primary action obvious.", true],
    ["original sentence on the same topic passes", "Give the page one clear next step and let every other control step back visually, quieter than the main button.", false],
  ];
  let ok = true;
  for (const [name, text, flag] of cases) { const r = analyse(text, up); const got = verdict(r).length > 0; ok &&= got === flag; console.log(`self-test ${name}: ${got === flag ? "ok" : "WRONG"}`); }
  return ok ? 0 : 1;
}

const args = process.argv.slice(2);
if (args.includes("--self-test")) process.exit(selfTest());
const opt = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const upstreamDir = opt("--upstream", join(root, ".upstream"));
const top = Number(opt("--top", "10"));
const docs = [];
for (const d of ["ai-design-skills", "impeccable"]) {
  const dir = join(upstreamDir, d);
  try { statSync(dir); } catch { console.error(`FAIL: ${dir} missing. Run scripts/fetch-upstream.sh`); process.exit(1); }
  for (const f of mdFiles(dir)) docs.push([relative(upstreamDir, f), readFileSync(f, "utf8")]);
}
const r = analyse(readFileSync(join(root, "taste.md"), "utf8"), docs);
const pct = (x) => `${(x * 100).toFixed(1)}%`;
const sorted = [...r.tps].sort((a, b) => b.run - a.run || b.d5 - a.d5);
console.log(`taste passages: ${r.tps.length} · upstream passages: ${r.nUp} · document 5-gram density: ${pct(r.docD5)}`);
console.log(`passages with any shared 5-gram: ${r.tps.filter((p) => p.d5 > 0).length} · max passage d5: ${pct(Math.max(...r.tps.map((p) => p.d5)))} · max cw (>= ${LIMITS.minCw} content words): ${pct(Math.max(...r.tps.filter((p) => p.ncw >= LIMITS.minCw).map((p) => p.cw)))}`);
console.log(`top ${top} passages by longest shared run:`);
sorted.slice(0, top).forEach((p, i) => {
  console.log(`${String(i + 1).padStart(2)}. run ${p.run || "<5"} · d5 ${pct(p.d5)} · cw ${pct(p.cw)} (${p.ncw}) · closest ${p.best?.file ?? "-"}`);
  console.log(`    taste: ${p.text.slice(0, 160)}`);
  if (args.includes("--show") && p.best) console.log(`    upstr: ${p.best.text.slice(0, 160)}`);
});
const topCw = [...r.tps].filter((p) => p.ncw >= LIMITS.minCw).sort((a, b) => b.cw - a.cw).slice(0, 5);
console.log(`top 5 by content-word overlap (cw):`);
topCw.forEach((p) => { console.log(`  cw ${pct(p.cw)} (${p.ncw}) d5 ${pct(p.d5)} · ${p.best?.file}\n    taste: ${p.text.slice(0, 150)}`); if (args.includes("--show")) console.log(`    upstr: ${p.best?.text.slice(0, 150)}`); });
if (args.includes("--grep")) { const q = opt("--grep", ""); r.tps.filter((p) => p.text.includes(q)).forEach((p) => console.log(`grep: run ${p.run} d5 ${pct(p.d5)} cw ${pct(p.cw)} (${p.ncw}) closest ${p.best?.file}\n  taste: ${p.text.slice(0, 200)}\n  upstr: ${p.best?.text.slice(0, 200)}`)); }
const bad = verdict(r);
bad.forEach((b) => console.log(`  LIMIT ${b}`));
console.log(bad.length ? `FAIL: ${bad.length} paraphrase limit(s) exceeded` : `PASS: within paraphrase limits (doc d5 <= ${pct(LIMITS.docD5)}, passage d5 <= ${pct(LIMITS.passageD5)}, passage cw <= ${pct(LIMITS.passageCw)})`);
process.exit(bad.length ? 1 : 0);
