#!/usr/bin/env node
// Round-2 label provenance check (T-020 follow-up). Runs in the CI label-provenance job after the eval2 corpus is fetched.
//   node verify/eval/round2/check-labels.mjs [--require-corpus]   check; --require-corpus fails when the pinned checkouts are absent
//   node verify/eval/round2/check-labels.mjs --self-test          tamper with copies of the round-2 files and expect every tamper to be caught
//   node verify/eval/round2/check-labels.mjs --print-pins         print the sha256 of each pinned file (to update PINS with a deliberate change)
// What it checks (the round-1 labels are hash-pinned only in the prose of changes/T-018.md; this is the same idea enforced by code, as scripts/check-rules.mjs does for the tier labels):
//  1. hash pins: labels.json, hits.json, pages.json, inputs.json, prompt.md, reader-instructions.md and taste.md each hash to the sha256 fixed in PINS below,
//     so an edit to any of them is a visible change to this file. RESIDUAL LIMIT: files, PINS and the counts edited together in one commit pass this step.
//  2. counts: the record counts by verdict and by source, the number of sweep hits and the number of pages equal the counts fixed in PINS.
//  3. pages: each page's repo is in corpus set eval2 at the same pinned commit, is in no other set (tuning, heldout, review5, review6, eval), and its URL is the GitHub URL of the repo.
//  4. labels: ids unique, page known, rule R-nnn present in taste.md, verdict in TP/FP/unsure, source in grep/reading/detector, `at` non-empty and well formed;
//     labels.tasteSha256 and inputs.labelsTasteSha256 equal the pinned taste.md hash; inputs.json agrees with the pinned files.
//  5. with the corpus: every checkout is at its pinned commit; each licence file hashes to the recorded sha256 and is MIT; the nine packs rebuilt from the
//     checkouts hash to inputs.json; the sweep hits regenerated from the checkouts equal the committed hits.json; every hit's text is still the source line;
//     every sweep hit is labelled exactly once (same page, rule, file:line); every `at` anchor is inside its pack file.
import { readFileSync, existsSync, mkdtempSync, cpSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { packFiles } from "../build-packs.mjs";

const here = fileURLToPath(new URL(".", import.meta.url)), REPO = resolve(here, "..", "..", "..");
const sha = (b) => createHash("sha256").update(b).digest("hex");
// Fixed here, in code. A deliberate change to a round-2 file is made together with its pin (see --print-pins).
const PINS = {
  files: {
    "verify/eval/round2/labels.json": "adfc1084cf4d19a12c97231aa96dee7fa3d0d995555fb695e2b7a75b356f59a7",
    "verify/eval/round2/hits.json": "2f929a5125116afae3d22e64941a7e35171731a23b07d56b9d4107deb2547fe9",
    "verify/eval/round2/pages.json": null,
    "verify/eval/round2/inputs.json": null,
    "verify/eval/round2/prompt.md": "fad90301fc15ecb920b78148578d5aea76bad5a068c7c107825a9c7b24169a4e",
    "verify/eval/round2/reader-instructions.md": "b44ab44b3a20017056848cbdab505c339f12584625fae045d1367952beb82f1f",
    "taste.md": "c5191f2c0be770103295c46ad731aae0729fc5e08d51a642a7c9fff2bbcfa466",
  },
  verdicts: { TP: 125, FP: 28, unsure: 6 }, sources: { grep: 85, reading: 72, detector: 2 }, hits: 200, pages: 9,
};
PINS.files["verify/eval/round2/pages.json"] = "9e35e417b48f5a36a3c48bac00a077612cdcc45240322e8a9210cd0fb56bf71a";
PINS.files["verify/eval/round2/inputs.json"] = "f481c28a617b1aad28d6e87fc8842437354b82d939b3a90ad4aa2d1bf205750e";

const readJ = (root, p) => JSON.parse(readFileSync(join(root, p), "utf8"));
const count = (xs, k) => xs.reduce((a, x) => ((a[x[k]] = (a[x[k]] ?? 0) + 1), a), {});
const sameCounts = (a, b) => JSON.stringify(Object.entries(a).sort()) === JSON.stringify(Object.entries(b).sort());
const parseAt = (a) => { const m = String(a).match(/^(.*):(\d+)$/); return m ? { file: m[1], line: Number(m[2]) } : null; };

export function check(root, { requireCorpus = false, pins = PINS } = {}) {
  const bad = [], notes = [];
  const F = (m) => bad.push(m);
  // 1. pins
  for (const [p, want] of Object.entries(pins.files)) {
    if (!existsSync(join(root, p))) { F(`${p} is missing`); continue; }
    const got = sha(readFileSync(join(root, p)));
    if (got !== want) F(`${p} sha256 ${got.slice(0, 16)} is not the pinned ${String(want).slice(0, 16)} (a deliberate change also updates PINS in check-labels.mjs)`);
  }
  if (bad.length) return { bad, notes, corpus: false };
  const L = readJ(root, "verify/eval/round2/labels.json"), hits = readJ(root, "verify/eval/round2/hits.json"), pagesDoc = readJ(root, "verify/eval/round2/pages.json"), inputs = readJ(root, "verify/eval/round2/inputs.json");
  const corpus = readJ(root, "verify/corpus.json"), pages = pagesDoc.pages, recs = L.labels;
  // 2. counts
  if (!sameCounts(count(recs, "verdict"), pins.verdicts)) F(`label verdict counts ${JSON.stringify(count(recs, "verdict"))} are not the pinned ${JSON.stringify(pins.verdicts)}`);
  if (!sameCounts(count(recs, "source"), pins.sources)) F(`label source counts ${JSON.stringify(count(recs, "source"))} are not the pinned ${JSON.stringify(pins.sources)}`);
  if (hits.length !== pins.hits) F(`hits.json has ${hits.length} hits, pinned ${pins.hits}`);
  if (pages.length !== pins.pages) F(`pages.json has ${pages.length} pages, pinned ${pins.pages}`);
  // 3. pages
  const set = pagesDoc.set ?? "eval2", e2 = Object.fromEntries((corpus.sets[set] ?? []).map((r) => [r.name, r.commit]));
  const others = new Set(Object.entries(corpus.sets).filter(([s]) => s !== set).flatMap(([, rs]) => rs.map((r) => r.name)));
  const pageIds = new Set(pages.map((p) => p.id));
  for (const p of pages) {
    if (e2[p.repo] !== p.commit) F(`${p.id}: ${p.repo} @ ${String(p.commit).slice(0, 12)} is not the commit pinned for it in corpus set ${set}`);
    if (others.has(p.repo)) F(`${p.id}: ${p.repo} is also in another corpus set`);
    if (p.url !== `https://github.com/${p.repo}`) F(`${p.id}: url ${p.url} is not the GitHub URL of ${p.repo}`);
  }
  for (const name of Object.keys(e2)) if (!pages.some((p) => p.repo === name)) F(`corpus set ${set} has ${name}, which is not a round-2 page`);
  // 4. label structure and cross-file consistency
  const tasteSha = sha(readFileSync(join(root, "taste.md"))), taste = readFileSync(join(root, "taste.md"), "utf8");
  const ruleIds = new Set([...taste.matchAll(/^\|\s*(R-\d{3})\s*\|/gm)].map((m) => m[1]));
  if (L.tasteSha256 !== tasteSha) F(`labels.json was written against taste.md ${String(L.tasteSha256).slice(0, 16)}, the tree has ${tasteSha.slice(0, 16)}`);
  if (inputs.labelsTasteSha256 !== tasteSha) F(`inputs.json records taste.md ${String(inputs.labelsTasteSha256).slice(0, 16)}, the tree has ${tasteSha.slice(0, 16)}`);
  for (const [k, p] of [["taste.md", "taste.md"], ["prompt.md", "verify/eval/round2/prompt.md"], ["hits.json", "verify/eval/round2/hits.json"], ["reader-instructions.md", "verify/eval/round2/reader-instructions.md"]]) if (inputs.files?.[k] !== sha(readFileSync(join(root, p)))) F(`inputs.json hash for ${k} does not match the file`);
  const ids = new Set();
  for (const r of recs) {
    const w = (m) => F(`${r.id ?? "?"} ${m}`);
    if (!r.id || ids.has(r.id)) w("id missing or repeated"); ids.add(r.id);
    if (!pageIds.has(r.page)) w(`page ${r.page} is not a round-2 page`);
    if (!ruleIds.has(r.rule) && r.rule !== "none") w(`rule ${r.rule} is not in taste.md`);
    if (!["TP", "FP", "unsure", "unlocated"].includes(r.verdict)) w(`verdict ${r.verdict} unknown`);
    if (!["grep", "reading", "detector"].includes(r.source)) w(`source ${r.source} unknown`);
    if (!Array.isArray(r.at) || !r.at.length) w("no `at` anchor");
    else for (const a of r.at) if (!parseAt(a)) w(`anchor ${a} is not file:line`);
  }
  for (const h of hits) if (!pageIds.has(h.page) || !ruleIds.has(h.rule)) F(`hit ${h.page} ${h.rule} ${h.file}:${h.line}: unknown page or rule`);
  // 5. corpus
  const dirOf = (repo) => join(root, ".corpus", repo.replace("/", "_"));
  const present = pages.every((p) => existsSync(join(dirOf(p.repo), ".git")));
  if (!present) { if (requireCorpus) F("the eval2 corpus is not present under .corpus (run: node scripts/corpus-sweep.mjs --fetch --set eval2)"); else notes.push("corpus absent: provenance against the pinned sources not checked"); return { bad, notes, corpus: false }; }
  for (const p of pages) {
    const d = dirOf(p.repo), head = spawnSync("git", ["rev-parse", "HEAD"], { cwd: d, encoding: "utf8" }).stdout.trim();
    if (head !== p.commit) { F(`${p.id}: checkout HEAD ${head.slice(0, 12)} is not the pinned ${p.commit.slice(0, 12)}`); continue; }
    const lf = join(d, p.licence.file);
    if (!existsSync(lf)) { F(`${p.id}: licence file ${p.licence.file} is missing`); continue; }
    const lt = readFileSync(lf, "utf8");
    if (sha(lt) !== p.licence.sha256) F(`${p.id}: licence file sha256 differs from pages.json`);
    if (p.licence.spdx !== "MIT" || !/Permission is hereby granted, free of charge/i.test(lt)) F(`${p.id}: licence is not recorded and read as MIT`);
  }
  if (bad.some((b) => /checkout HEAD/.test(b))) return { bad, notes, corpus: true };
  // packs and sweep hits, rebuilt in a scratch directory
  const tmp = mkdtempSync(join(tmpdir(), "r2check-"));
  try {
    const packs = join(tmp, "packs");
    const bp = spawnSync(process.execPath, [join(root, "verify/eval/build-packs.mjs"), "--dir", "verify/eval/round2", "--out", packs], { cwd: root, encoding: "utf8" });
    if (bp.status !== 0) F(`build-packs failed: ${(bp.stderr || bp.stdout).trim().slice(0, 200)}`);
    else for (const p of pages) { const f = join(packs, `${p.id}.txt`); if (!existsSync(f)) F(`pack ${p.id} was not built`); else if (sha(readFileSync(f)) !== inputs.packs?.[p.id]) F(`pack ${p.id} rebuilt from the pinned sources differs from inputs.json`); }
    const sweep = join(tmp, "sweep.json");
    const cs = spawnSync(process.execPath, [join(root, "scripts/corpus-sweep.mjs"), "--set", set, "--json", sweep], { cwd: root, encoding: "utf8" });
    if (cs.status !== 0) F(`corpus-sweep failed: ${(cs.stderr || cs.stdout).trim().slice(0, 200)}`);
    else {
      mkdirSync(join(root, ".corpus"), { recursive: true });
      const keep = join(root, `.corpus/${set}-sweep.json`), had = existsSync(keep) ? readFileSync(keep) : null;
      cpSync(sweep, keep);
      const hh = spawnSync(process.execPath, [join(root, "verify/eval/hits.mjs"), "--dir", "verify/eval/round2"], { cwd: root, encoding: "utf8" });
      const fresh = hh.status === 0 && existsSync(join(root, `.corpus/${set}-hits.json`)) ? JSON.parse(readFileSync(join(root, `.corpus/${set}-hits.json`), "utf8")) : null;
      if (had) writeFileSync(keep, had);
      if (!fresh) F(`hits.mjs failed: ${(hh.stderr || hh.stdout).trim().slice(0, 200)}`);
      else if (JSON.stringify(fresh) !== JSON.stringify(hits)) F(`hits.json differs from the sweep hits regenerated from the pinned sources (${fresh.length} regenerated, ${hits.length} committed)`);
    }
  } finally { rmSync(tmp, { recursive: true, force: true }); }
  // hit text still at the source line; every hit labelled once; anchors inside the packs
  const repoOf = Object.fromEntries(pages.map((p) => [p.id, p.repo]));
  const lineOf = (page, file, line) => { const f = join(dirOf(repoOf[page] ?? ""), file); if (!repoOf[page] || !existsSync(f)) return undefined; return readFileSync(f, "utf8").split("\n")[line - 1]; };
  for (const h of hits) { const src = lineOf(h.page, h.file, h.line); if (src === undefined) F(`hit ${h.page} ${h.file}:${h.line}: file or line not in the pinned source`); else if (!src.trim().startsWith(String(h.text).trim())) F(`hit ${h.page} ${h.rule} ${h.file}:${h.line}: the source line no longer starts with the recorded text`); }
  const cover = new Map();
  for (const r of recs) for (const a of r.at) { const k = `${r.page}|${r.rule}|${a}`; cover.set(k, [...(cover.get(k) ?? []), r]); }
  for (const h of hits) { const c = cover.get(`${h.page}|${h.rule}|${h.file}:${h.line}`) ?? []; if (c.length !== 1) F(`sweep hit ${h.page} ${h.rule} ${h.file}:${h.line} is labelled ${c.length} times (want once)`); }
  const packSet = {};
  for (const p of pages) { try { packSet[p.id] = Object.fromEntries(packFiles(p).files.map((f) => [f, readFileSync(join(dirOf(p.repo), f), "utf8").split("\n").length])); } catch (e) { F(`${p.id}: ${e.message}`); } }
  for (const r of recs) for (const a of r.at ?? []) { const q = parseAt(a); if (!q) continue; const n = packSet[r.page]?.[q.file]; if (n === undefined) F(`${r.id} anchor ${a}: file is not in the pack of ${r.page}`); else if (q.line < 1 || q.line > n) F(`${r.id} anchor ${a}: line outside the file (1..${n})`); }
  return { bad, notes, corpus: true };
}

// ---- pins for pages.json and inputs.json are filled in below by hand; the printed values come from --print-pins
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv;
  if (args.includes("--print-pins")) { for (const p of Object.keys(PINS.files)) console.log(p, sha(readFileSync(join(REPO, p)))); process.exit(0); }
  if (args.includes("--self-test")) {
    const need = args.includes("--require-corpus");
    let ok = true; const results = [];
    const base = check(REPO, { requireCorpus: need });
    const c0 = base.bad.length === 0; ok &&= c0; results.push([`untampered tree passes${base.corpus ? " (with the corpus)" : " (no corpus)"}`, c0, base.bad.join("; ")]);
    const mk = () => { const t = mkdtempSync(join(tmpdir(), "r2mut-")); for (const d of ["taste.md", "verify", "scripts"]) cpSync(join(REPO, d), join(t, d), { recursive: true }); if (existsSync(join(REPO, ".corpus"))) { mkdirSync(join(t, ".corpus")); for (const e of readFileSync(join(REPO, "verify/corpus.json"), "utf8").length ? JSON.parse(readFileSync(join(REPO, "verify/corpus.json"), "utf8")).sets.eval2 : []) { const s = join(REPO, ".corpus", e.name.replace("/", "_")); if (existsSync(s)) cpSync(s, join(t, ".corpus", e.name.replace("/", "_")), { recursive: true }); } } return t; };
    const edit = (t, p, f) => { const j = readJ(t, p); f(j); writeFileSync(join(t, p), JSON.stringify(j, null, 1) + "\n"); };
    const R2 = "verify/eval/round2/";
    const muts = [
      ["labels: a verdict flipped (TP -> FP)", false, (t) => edit(t, R2 + "labels.json", (j) => { j.labels.find((l) => l.verdict === "TP").verdict = "FP"; })],
      ["labels: a record deleted", false, (t) => edit(t, R2 + "labels.json", (j) => { j.labels.splice(3, 1); })],
      ["labels: an anchor moved to another line", false, (t) => edit(t, R2 + "labels.json", (j) => { const l = j.labels.find((x) => x.verdict === "TP"); l.at[0] = l.at[0].replace(/:(\d+)$/, (_, n) => `:${Number(n) + 40}`); })],
      ["labels: tasteSha256 changed", false, (t) => edit(t, R2 + "labels.json", (j) => { j.tasteSha256 = "0".repeat(64); })],
      ["labels: a record added", false, (t) => edit(t, R2 + "labels.json", (j) => { j.labels.push({ ...j.labels[0], id: "M999" }); })],
      ["hits: a hit deleted", false, (t) => edit(t, R2 + "hits.json", (j) => { j.splice(5, 1); })],
      ["hits: a hit's text changed", false, (t) => edit(t, R2 + "hits.json", (j) => { j[0].text = "tampered"; })],
      ["hits: a hit's line changed", false, (t) => edit(t, R2 + "hits.json", (j) => { j[2].line += 1; })],
      ["pages: a pinned commit changed", false, (t) => edit(t, R2 + "pages.json", (j) => { j.pages[0].commit = "1".repeat(40); })],
      ["pages: a licence hash changed", false, (t) => edit(t, R2 + "pages.json", (j) => { j.pages[1].licence.sha256 = "2".repeat(64); })],
      ["inputs: a pack hash changed", false, (t) => edit(t, R2 + "inputs.json", (j) => { j.packs[Object.keys(j.packs)[0]] = "3".repeat(64); })],
      ["taste.md: one byte appended", false, (t) => writeFileSync(join(t, "taste.md"), readFileSync(join(t, "taste.md"), "utf8") + " ")],
      ["prompt.md: one line appended", false, (t) => writeFileSync(join(t, R2 + "prompt.md"), readFileSync(join(t, R2 + "prompt.md"), "utf8") + "\nextra\n")],
      ["corpus.json: an eval2 pin changed", false, (t) => edit(t, "verify/corpus.json", (j) => { j.sets.eval2[2].commit = "4".repeat(40); })],
      ["corpus.json: a round-2 repo added to the eval set (overlap)", false, (t) => edit(t, "verify/corpus.json", (j) => { j.sets.eval.push({ ...j.sets.eval2[0] }); })],
      ["labels: verdict flipped AND the file re-pinned in PINS (counts still catch it)", true, (t) => edit(t, R2 + "labels.json", (j) => { j.labels.find((l) => l.verdict === "TP").verdict = "FP"; })],
      ["hits: text changed AND re-pinned in PINS and inputs.json (the corpus catches it)", true, (t) => { edit(t, R2 + "hits.json", (j) => { j[0].text = "tampered"; }); edit(t, R2 + "inputs.json", (j) => { j.files["hits.json"] = sha(readFileSync(join(t, R2 + "hits.json"))); }); }],
    ];
    for (const [name, repin, fn] of muts) {
      const t = mk();
      try {
        fn(t);
        const pins = JSON.parse(JSON.stringify(PINS));
        if (repin) for (const p of Object.keys(pins.files)) pins.files[p] = sha(readFileSync(join(t, p)));
        const r = check(t, { requireCorpus: need, pins });
        const needsCorpus = /corpus catches/.test(name);
        const caught = r.bad.length > 0;
        const pass = needsCorpus && !r.corpus ? true : caught;
        ok &&= pass; results.push([`mutation "${name}"`, pass, `${caught ? "caught: " + r.bad[0].slice(0, 120) : needsCorpus && !r.corpus ? "NOT RUN: needs the corpus" : "NOT CAUGHT"}`]);
      } finally { rmSync(t, { recursive: true, force: true }); }
    }
    // semantic mutations: every pinned file hash refreshed (as if the tamperer re-pinned everything), so only the content checks can catch it
    const refresh = (t) => { const pins = JSON.parse(JSON.stringify(PINS)); for (const p of Object.keys(pins.files)) pins.files[p] = sha(readFileSync(join(t, p))); return pins; };
    const fixInputs = (t) => edit(t, R2 + "inputs.json", (j) => { j.files["hits.json"] = sha(readFileSync(join(t, R2 + "hits.json"))); });
    const sem = [
      ["labels: a verdict flipped", false, (t) => edit(t, R2 + "labels.json", (j) => { j.labels.find((l) => l.verdict === "TP").verdict = "FP"; })],
      ["labels: a TP record deleted and an FP record duplicated (record count kept)", false, (t) => edit(t, R2 + "labels.json", (j) => { const i = j.labels.findIndex((l) => l.verdict === "TP"); j.labels.splice(i, 1); j.labels.push({ ...j.labels.find((l) => l.verdict === "FP"), id: "M998" }); })],
      ["labels: an anchor moved 40 lines", true, (t) => edit(t, R2 + "labels.json", (j) => { const l = j.labels.find((x) => x.verdict === "TP" && x.source === "reading"); l.at[0] = l.at[0].replace(/:(\d+)$/, (_, n) => `:${Number(n) + 4000}`); })],
      ["labels: a sweep hit left unlabelled (its anchor removed from the label)", true, (t) => edit(t, R2 + "labels.json", (j) => { const h = readJ(t, R2 + "hits.json")[0]; const l = j.labels.find((x) => x.page === h.page && x.rule === h.rule && x.at.includes(`${h.file}:${h.line}`)); l.at = l.at.filter((a) => a !== `${h.file}:${h.line}`); if (!l.at.length) l.at = ["index.html:1"]; })],
      ["labels: tasteSha256 changed", false, (t) => edit(t, R2 + "labels.json", (j) => { j.tasteSha256 = "0".repeat(64); })],
      ["hits: a hit's text changed", true, (t) => { edit(t, R2 + "hits.json", (j) => { j[0].text = "tampered"; }); fixInputs(t); }],
      ["hits: a hit's line changed", true, (t) => { edit(t, R2 + "hits.json", (j) => { j[2].line += 1; }); fixInputs(t); }],
      ["hits: a hit deleted and another duplicated (hit count kept)", true, (t) => { edit(t, R2 + "hits.json", (j) => { j.splice(5, 1); j.push({ ...j[6] }); }); fixInputs(t); }],
      ["pages: a licence hash changed", true, (t) => edit(t, R2 + "pages.json", (j) => { j.pages[1].licence.sha256 = "2".repeat(64); })],
      ["inputs: a pack hash changed", true, (t) => edit(t, R2 + "inputs.json", (j) => { j.packs[Object.keys(j.packs)[0]] = "3".repeat(64); })],
      ["corpus checkout: one source line edited in the pinned tree", true, (t) => { const f = join(t, ".corpus/sonoa-agency_rtl-landing-template/css/style.css"); const L = readFileSync(f, "utf8").split("\n"); L[286] = L[286] + " /* x */"; writeFileSync(f, L.join("\n")); }],
    ];
    for (const [name, needsCorpus, fn] of sem) {
      const t = mk();
      try {
        fn(t); const pins = refresh(t);
        const r = check(t, { requireCorpus: need, pins });
        const pass = needsCorpus && !r.corpus ? false : r.bad.length > 0 && !r.bad.some((b) => /is not the pinned [0-9a-f]{16} \(a deliberate/.test(b));
        ok &&= pass; results.push([`re-pinned mutation "${name}"`, pass, r.bad.length ? "caught: " + r.bad[0].slice(0, 130) : needsCorpus && !r.corpus ? "NOT RUN: needs the corpus" : "NOT CAUGHT"]);
      } finally { rmSync(t, { recursive: true, force: true }); }
    }
    for (const [n, p, d] of results) console.log(`self-test ${n}: ${p ? "ok" : "WRONG"} (${d || "clean"})`);
    console.log(`${results.length - 1} mutations, ${ok ? "all caught" : "SOME NOT CAUGHT"}`);
    process.exit(ok ? 0 : 1);
  }
  const r = check(REPO, { requireCorpus: args.includes("--require-corpus") });
  for (const n of r.notes) console.log("note: " + n);
  if (r.bad.length) { console.error(`FAIL: ${r.bad.length} problem(s) in the round-2 labels\n  ` + r.bad.join("\n  ")); process.exit(1); }
  console.log(`PASS: round-2 labels, hits, pages and inputs match their pins${r.corpus ? "; provenance verified against the pinned eval2 sources (licences, packs, sweep hits, anchors)" : ""}`);
}
