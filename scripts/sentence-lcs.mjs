#!/usr/bin/env node
// Sentence-aligned content-word LCS scorer. Written by the independent reviewer of PRs #1-#3 (2026-12-10,
// /workspace/taste-review/gate/check-sentence-lcs.mjs) and adopted unchanged as a library by scripts/check-paraphrase-gate.mjs.
// Zero deps, Node >= 18.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const STOP = new Set("a an and are as at be been but by can do does each for from has have if in into is it its itself just may more most must no not of on one only or other our out over own same so such than that the their them then there these they this those to too under up use used very was we were what when where which while who why will with without would you your yours also any all both few some how about per via".split(" "));
// light canonicalisation of common design-doc synonyms; the gate stays lexical, so this only narrows the obvious gaps
const SYN = { colour: "color", colours: "colors", grey: "gray", behaviour: "behavior", centred: "centered", neighbours: "neighbors", neighbour: "neighbor", recognise: "recognize", stylised: "stylized", optimise: "optimize", prioritise: "prioritize", organisation: "organization", utilise: "use", employ: "use", begin: "start", demonstrate: "show", display: "show", assist: "help", locate: "find", remove: "delete", eliminate: "delete", strip: "delete", cut: "delete", drop: "delete", reduce: "lower", decrease: "lower", increase: "raise", amplify: "raise", big: "large", huge: "large", tiny: "small", little: "small", quick: "fast", quickly: "fast", rapid: "fast", mistake: "error", bug: "defect", flaw: "defect", fault: "defect" };
const stem = (x) => { x = SYN[x] ?? x; x = x.replace(/(ations?|ness|ments?|ities|ity|ings?|ed|ly|es|s|e)$/, "").replace(/(.)\1$/, "$1"); return SYN[x] ?? x; };
const toks = (s) => (s.toLowerCase().match(/[a-z0-9]+(?:[-'][a-z0-9]+)*/g) ?? []).flatMap((w) => w.split(/[-']/));
const content = (s) => toks(s).filter((w) => !STOP.has(w) && w.length > 2 && !/^\d+$/.test(w)).map(stem);

export function units(text) {
  text = text.replace(/```[\s\S]*?```/g, " ").replace(/<!--[\s\S]*?-->/g, " ").replace(/<[^>]+>/g, " ");
  const out = [];
  for (const line of text.split("\n")) {
    let l = line.replace(/^\s*(?:[-*]|\d+\.)\s+(?:\[[ x]\]\s*)?/, "").replace(/\*\*|__|`/g, "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1");
    if (/^\s*\|?\s*:?-{3,}/.test(l) || /^#+\s/.test(l)) continue;
    const cells = l.includes("|") ? l.split("|") : [l];
    for (const c of cells) for (const s of c.split(/(?<=[.!?])\s+|;\s+|:\s+(?=[A-Z("])|\s—\s/)) {
      const t = s.trim(); if (!t) continue;
      const w = content(t); if (w.length >= 5) out.push({ text: t, w });
    }
  }
  return out;
}

function lcs(a, b) {
  const n = a.length, m = b.length; let prev = new Uint16Array(m + 1), cur = new Uint16Array(m + 1);
  for (let i = 1; i <= n; i++) { for (let j = 1; j <= m; j++) cur[j] = a[i - 1] === b[j - 1] ? prev[j - 1] + 1 : Math.max(prev[j], cur[j - 1]); [prev, cur] = [cur, prev]; }
  return prev[m];
}
// 2-way score: ordered (LCS) and unordered (bag) coverage of the shorter side, plus dice
export function pair(a, b) {
  const l = lcs(a, b); const sa = new Set(a), sb = new Set(b); let inter = 0; sa.forEach((x) => sb.has(x) && inter++);
  const short = Math.min(a.length, b.length);
  return { lcs: l, cov: l / short, dice: (2 * l) / (a.length + b.length), bag: inter / Math.min(sa.size, sb.size) };
}

export function scan(tasteText, upDocs, { minLcs = 5, cov = 0.6, dice = 0.45 } = {}) {
  const up = []; for (const [file, t] of upDocs) for (const u of units(t)) up.push({ file, ...u });
  const idx = new Map(); up.forEach((u, i) => new Set(u.w).forEach((x) => { if (!idx.has(x)) idx.set(x, []); idx.get(x).push(i); }));
  const res = [];
  for (const t of units(tasteText)) {
    const cnt = new Map(); new Set(t.w).forEach((x) => (idx.get(x) ?? []).forEach((i) => cnt.set(i, (cnt.get(i) ?? 0) + 1)));
    let best = null;
    for (const [i, c] of cnt) { if (c < 3) continue; const s = pair(t.w, up[i].w); if (!best || s.lcs + s.dice > best.s.lcs + best.s.dice) best = { s, u: up[i] }; }
    const flagged = !!best && best.s.lcs >= minLcs && best.s.cov >= cov && best.s.dice >= dice;
    res.push({ text: t.text, n: t.w.length, best, flagged });
  }
  return { res, flagged: res.filter((r) => r.flagged), nUp: up.length };
}

function mdFiles(dir) { const o = []; for (const n of readdirSync(dir)) { if (n === ".git" || n === "node_modules") continue; const p = join(dir, n); const st = statSync(p); if (st.isDirectory()) o.push(...mdFiles(p)); else if (/\.mdx?$/i.test(n)) o.push(p); } return o; }

if (import.meta.url === `file://${process.argv[1]}`) {
  const a = process.argv.slice(2); const opt = (n, d) => (a.includes(n) ? a[a.indexOf(n) + 1] : d);
  if (a.includes("--score")) { const s = pair(content(opt("--score")), content(opt("--against"))); console.log(JSON.stringify(s)); process.exit(0); }
  const dirs = []; a.forEach((x, i) => x === "--upstream" && dirs.push(a[i + 1]));
  const docs = []; for (const d of dirs) for (const f of mdFiles(d)) docs.push([f, readFileSync(f, "utf8")]);
  const r = scan(readFileSync(opt("--taste", "taste.md"), "utf8"), docs, { minLcs: +opt("--min-lcs", 5), cov: +opt("--cov", 0.6), dice: +opt("--dice", 0.45) });
  const top = +opt("--top", 40);
  console.log(`units ${r.res.length} · flagged ${r.flagged.length} (${(100 * r.flagged.length / r.res.length).toFixed(1)}%) · upstream units ${r.nUp}`);
  [...r.flagged].sort((x, y) => y.best.s.dice - x.best.s.dice).slice(0, top).forEach((f, i) => {
    console.log(`${i + 1}. lcs ${f.best.s.lcs} cov ${f.best.s.cov.toFixed(2)} dice ${f.best.s.dice.toFixed(2)} bag ${f.best.s.bag.toFixed(2)} · ${f.best.u.file.split("/").slice(-3).join("/")}\n   T: ${f.text.slice(0, 200)}\n   U: ${f.best.u.text.slice(0, 200)}`);
  });
  process.exit(r.flagged.length ? 1 : 0);
}
