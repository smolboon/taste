#!/usr/bin/env node
// §8 rules-table check. Zero dependencies (Node >= 18); uses ripgrep too when it is on PATH.
//   node scripts/check-rules.mjs                check taste.md §8 against verify/rule-fixtures.json and verify/rule-meta.json
//   node scripts/check-rules.mjs --require-rg   fail if ripgrep is missing (CI uses this)
//   node scripts/check-rules.mjs --self-test    negative controls: each mutation below must make the check fail
//   node scripts/check-rules.mjs --require-corpus  fail unless every labelled file:line was read from .corpus at its pinned commit (CI)
//   node scripts/check-rules.mjs --print-label-pins  print each label file's sha256 and per-rule [TP, FP] counts (to update LABEL_PINS with a label change)
// Checks:
//  - structure: 7 cells, IDs R-nnn unique and sequential from R-001, 40 to 60 rules, method grep/measure/judge, severity P0-P3,
//    no dangling R-nnn reference, every rule listed exactly once in the §2.3 index, the two bans cited in §2.1 are the "No exceptions" rows;
//  - method fits the check: a grep row's Check starts with its pattern as a code span; measure and judge rows do not, a measure row
//    names a number or a measuring verb and never says to read files or source, a judge row never tells you to run rg;
//  - severity and ban status agree with §9.6: verify/rule-meta.json gives each rule an impact class (blocks, difficulty, wcag-aa, workaround,
//    cosmetic) with a reason; P0 = blocks, P1 = difficulty or wcag-aa, P2 = workaround, P3 = cosmetic; "No exceptions" rules are `[ban]`;
//  - every grep pattern (and its clearing and gate patterns) is portable (no lookaround or backreference), compiles as a JS RegExp (flags iu)
//    and as `rg -i`, and behaves on its fixtures: pos reported, neg not reported, clearPos cleared, clearNeg still reported, gatePos/gateNeg;
//  - real-code fixtures (realNeg must not be reported, realPos must be) carry provenance "owner/repo@sha path:line" and never come
//    from the held-out corpus;
//  - gates ignore comment lines (a gate fixture that is a comment must not open it), and every \b in a gate is load-bearing:
//    the self-test strips them and expects a gateNeg fixture to open the gate;
//  - tiers (D-017, D-018): a `grep-finding` rule needs per-hit labels from an independent review (LABEL_FILES) with
//    n >= MIN_SAMPLE and FP share <= MAX_FP_RATE, both fixed in this file. Only labels with verifiable provenance count: a
//    listed reviewer, a repo in a held-out set that reviewer saw, the repo's pinned SHA, a file:line, and line text that the
//    rule's current pattern matches (clears added later do not remove a labelled line from the count). Each label file is
//    pinned by sha256 below together with the reviewer's TP/FP count per rule, so a label edit is a visible code change and a
//    script that flips labels and re-pins only the hash still fails. Each label carries `ph`, the hash of the pattern it was
//    made on, and counts only while the rule's pattern still hashes to it: narrowing or widening a pattern drops its labels.
//    One line, one label: a (rule, repo, sha, file:line) seen twice is rejected, whoever wrote it. RESIDUAL LIMIT, stated plainly:
//    labels, hash and counts changed together in one commit pass; see LABEL_PINS. With the corpus present (CI fetches it; --require-corpus
//    makes it mandatory) every labelled file:line is read at the pinned commit and must still hold the labelled text.
//    Aggregate fields (sample, fp, pattern, patternChange) and any threshold keys in the label files are ignored or rejected;
//  - end to end: every case in verify/scope-fixtures.json (tiny projects) yields the stated number of reported hits through
//    scanProject, the code the corpus sweep uses, so file-scope and project-scope clears and gates are exercised on whole projects.
import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { METHODS, SEV, isGrep, isComment, isGenerated, isTestFile, rtlTwin, patternHash, scanProject, section8, rows, patternOf, clearsOf, gateOf, compile } from "./rules-lib.mjs";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const hasRg = spawnSync("rg", ["--version"]).status === 0;
const IMPACT_SEV = { blocks: "P0", difficulty: "P1", "wcag-aa": "P1", workaround: "P2", cosmetic: "P3" };
const PROVENANCE = /^[\w.-]+\/[\w.-]+@[0-9a-f]{7,40} \S.*:\d+$/;
const readJson = (...p) => JSON.parse(readFileSync(join(root, ...p), "utf8"));
const SCOPE = readJson("verify", "scope-fixtures.json");
const GENERATED = readJson("verify", "generated-fixtures.json");
const CORPUS = readJson("verify", "corpus.json");
const HELD_SETS = ["heldout", "review5", "review6", "eval", "eval2"];
const HELDOUT_REPOS = HELD_SETS.flatMap((s) => CORPUS.sets[s].map((r) => r.name));
// The tier bar and the label sources are fixed here, in code (REVIEW-5 §4: data the check reads must not set its own bar).
const MIN_SAMPLE = 5, MAX_FP_RATE = 0.2;
// The labeller string says how a label came to be, so a derived label never reads as a hand label (REVIEW-6 §Ask 1).
const REVIEWERS = {
  "REVIEW-4 (derived from counts)": ["heldout"],
  "REVIEW-5 (derived from categories)": ["heldout", "review5"],
  "REVIEW-6 (reviewer's labeller)": ["review6"],
  "REVIEW-6 (derived from categories and counts)": ["review6"],
  "REVIEW-6 (correction of REVIEW-4)": ["heldout"],
};
const LABEL_FILES = ["verify/heldout-labels.json", "verify/review5-labels.json", "verify/review6-labels.json"];
// Per label file: sha256 of its labelled records (rule, labeller, ph, repo, sha, file:line, text, label) and the reviewer's
// TP/FP count per rule. A flipped label changes the hash and the counts, so a script that re-pins only the hash still fails.
// RESIDUAL LIMIT: someone who edits labels, hash and counts together in one commit passes every check here. The edit is a
// visible change to this file, and CI re-reads each labelled line at its pinned commit, but nothing in the code can tell a
// true label from a false one. Only review of the diff, or a required status check plus code owners on main, stops that.
const LABEL_PINS = {
  "verify/heldout-labels.json": { sha256: "71a1b9ea05f8618b409ff8a5277d244de118bc1be1f20de127204c9c3f83fb28", counts: {"R-001":[4,4],"R-003":[1,0],"R-004":[0,10],"R-005":[1,0],"R-006":[3,0],"R-007":[2,0],"R-009":[7,1],"R-012":[2,0],"R-013":[2,0],"R-016":[2,0],"R-019":[1,0],"R-022":[0,5],"R-024":[1,0],"R-026":[0,1],"R-029":[1,0]} },
  "verify/review5-labels.json": { sha256: "b7e1592f1bd0ada5c251d960d9addd8c8c5353f063c706cb95364db37e8b8430", counts: {"R-001":[222,98],"R-009":[13,3],"R-022":[29,0],"R-031":[1,6],"R-018":[3,5]} },
  "verify/review6-labels.json": { sha256: "47aabfe329dfa44781c618276972651f055a9e3da2e998004aac6ebc9693c81e", counts: {"R-001":[1417,87],"R-009":[162,45]} },
};
const LABELS = Object.fromEntries(LABEL_FILES.map((f) => [f, readJson(...f.split("/"))]));
const labelRecords = (doc) => Object.entries(doc.rules ?? {}).flatMap(([rule, v]) => (Array.isArray(v) ? v : v.hits ?? []).map((h) => ({ rule, ...h })));
export const labelDigest = (doc) => createHash("sha256").update(JSON.stringify(labelRecords(doc).filter((h) => h.label).map((h) => [h.rule, h.by, h.ph, h.repo, h.sha, h.at, h.text, h.label]).sort())).digest("hex");
export const labelCounts = (doc) => { const c = {}; for (const h of labelRecords(doc).filter((x) => x.label)) { c[h.rule] ??= [0, 0]; c[h.rule][h.label === "FP" ? 1 : 0]++; } return c; };
const pinOf = Object.fromEntries(Object.entries(CORPUS.sets).flatMap(([set, rs]) => rs.map((r) => [r.name, { set, commit: r.commit }])));
const corpusLines = new Map();
function corpusLine(repo, sha, file, line) { // undefined when the corpus checkout at that SHA is not present
  const d = join(root, ".corpus", repo.replace("/", "_"));
  if (!corpusLines.has(d)) { const h = spawnSync("git", ["rev-parse", "HEAD"], { cwd: d, encoding: "utf8" }); corpusLines.set(d, existsSync(join(d, ".git")) && h.status === 0 ? h.stdout.trim() : null); }
  if (corpusLines.get(d) !== sha) return undefined;
  const p = join(d, file); if (!existsSync(p)) return null;
  return readFileSync(p, "utf8").split("\n")[line - 1] ?? null;
}

function rgHit(pattern, line) {
  const r = spawnSync("rg", ["-i", "-q", "-e", pattern], { input: line + "\n" });
  return r.status === 2 ? { error: r.stderr.toString().trim().split("\n").pop() } : { hit: r.status === 0 };
}
const portable = (p) => !/\(\?[=!<]|\\[1-9]/.test(p);

export function evaluate(taste, fixtures, meta, { useRg = hasRg, labels = LABELS, pins = LABEL_PINS, scope = SCOPE, generated = GENERATED, isGen = isGenerated, scanOpts = {}, requireCorpus = false, readLine = corpusLine } = {}) {
  const fails = [];
  // label files: fixed bar, pinned content, provenance per labelled hit
  const evidence = [], seen = new Map();
  for (const [f, doc] of Object.entries(labels)) {
    for (const k of ["minSample", "maxFpRate", "minsample", "maxFP"]) if (k in doc) fails.push(`${f}: "${k}" is set in the label file; the tier bar is fixed in scripts/check-rules.mjs`);
    const dg = labelDigest(doc);
    if (pins[f]?.sha256 !== dg) fails.push(`${f}: labels changed (sha256 ${dg.slice(0, 12)}, pinned ${String(pins[f]?.sha256).slice(0, 12)}); a label change must update LABEL_PINS in scripts/check-rules.mjs and name its review`);
    const cnt = labelCounts(doc);
    for (const rule of new Set([...Object.keys(cnt), ...Object.keys(pins[f]?.counts ?? {})])) { const a = JSON.stringify(cnt[rule] ?? [0, 0]), b = JSON.stringify(pins[f]?.counts?.[rule] ?? [0, 0]); if (a !== b) fails.push(`${f}: ${rule} has [TP, FP] ${a} but the recorded reviewer count is ${b} (LABEL_PINS)`); }
    for (const h of labelRecords(doc).filter((x) => x.label)) {
      const key = [h.rule, h.repo, h.sha, h.at].join(" ");
      if (seen.has(key)) { fails.push(`label provenance: duplicate label for ${h.rule} ${h.repo}@${String(h.sha).slice(0, 7)} ${h.at} (${f} and ${seen.get(key)}); one line, one label`); continue; }
      seen.set(key, f);
      const where = `${f} ${h.rule} ${h.repo} ${h.at}`;
      const prob = !["TP", "FP"].includes(h.label) ? `label "${h.label}" is not TP/FP`
        : !(h.by in REVIEWERS) ? `labeller "${h.by}" is not a listed independent review`
        : !pinOf[h.repo] ? "repo is not in verify/corpus.json"
        : !REVIEWERS[h.by].includes(pinOf[h.repo].set) ? `repo is in set "${pinOf[h.repo].set}", which ${h.by} did not label blind`
        : h.sha !== pinOf[h.repo].commit ? `sha ${String(h.sha).slice(0, 7)} is not the pinned ${pinOf[h.repo].commit.slice(0, 7)}`
        : !/^[^\s:][^:]*:\d+$/.test(h.at ?? "") ? `at "${h.at}" is not file:line`
        : !h.text ? "no labelled line text"
        : !/^[0-9a-f]{16}$/.test(h.ph ?? "") ? "no pattern hash (ph): a label must say which pattern it was made on" : "";
      if (prob) { fails.push(`label provenance: ${where}: ${prob}`); continue; }
      const [file, ln] = [h.at.replace(/:\d+$/, ""), Number(h.at.match(/:(\d+)$/)[1])];
      const real = readLine(h.repo, h.sha, file, ln);
      if (real === undefined) { if (requireCorpus) fails.push(`label provenance: ${where}: corpus checkout at ${h.sha.slice(0, 7)} not present (--require-corpus)`); }
      else if (real === null || real.trim().slice(0, h.text.length) !== h.text) { fails.push(`label provenance: ${where}: the line at the pinned commit is not the labelled text`); continue; }
      evidence.push(h);
    }
  }
  const rs = rows(taste);
  if (!section8(taste)) return ["§8 section not found"];
  const metaIds = new Set(Object.keys(meta));
  rs.forEach((r, k) => {
    const want = `R-${String(k + 1).padStart(3, "0")}`;
    if (r.cells.length !== 7) fails.push(`${r.id}: ${r.cells.length} cells (want 7)`);
    if (r.cells.some((c) => c === "")) fails.push(`${r.id}: empty cell`);
    if (r.id !== want) fails.push(`${r.id}: out of sequence (expected ${want})`);
    if (!METHODS.has(r.method)) fails.push(`${r.id}: method "${r.method}" not grep-finding/grep-candidate/measure/judge`);
    if (!SEV.has(r.sev)) fails.push(`${r.id}: severity "${r.sev}" not P0-P3`);
    // method fits the check
    const startsWithPattern = patternOf(r.check) !== null;
    if (isGrep(r.method) && !startsWithPattern) fails.push(`${r.id}: grep rule without a pattern code span at the start of Check`);
    if (!isGrep(r.method) && startsWithPattern) fails.push(`${r.id}: ${r.method} rule whose Check starts with a search pattern (should be grep)`);
    if (r.method === "measure") {
      if (!/\d|measur|comput|count|ratio|compare|scrollWidth/i.test(r.look + " " + r.check)) fails.push(`${r.id}: measure rule names no number or measuring step`);
      if (/\b(files?|source|stylesheets?|code)\b/i.test(r.check)) fails.push(`${r.id}: measure rule tells you to read code or files (that is grep or judge)`);
    }
    if (r.method === "judge" && /\brg\b|\bgrep\b/i.test(r.check)) fails.push(`${r.id}: judge rule tells you to run a search (make it grep)`);
    // severity and ban status
    const m = meta[r.id];
    if (!m) fails.push(`${r.id}: no entry in rule-meta.json`);
    else {
      if (!(m.impact in IMPACT_SEV)) fails.push(`${r.id}: impact "${m.impact}" unknown`);
      else if (IMPACT_SEV[m.impact] !== r.sev) fails.push(`${r.id}: severity ${r.sev} but impact "${m.impact}" means ${IMPACT_SEV[m.impact]} (§9.6)`);
      if (!m.why || m.why.length < 10) fails.push(`${r.id}: meta needs a reason`);
    }
    if (r.never && !r.ban) fails.push(`${r.id}: "No exceptions" rule must be [ban]`);
  });
  for (const id of metaIds) if (!rs.some((r) => r.id === id)) fails.push(`rule-meta.json has ${id}, which is not a rule`);
  const ids = rs.map((r) => r.id);
  const dup = ids.filter((x, k) => ids.indexOf(x) !== k);
  if (dup.length) fails.push(`duplicate IDs: ${[...new Set(dup)].join(", ")}`);
  if (rs.length < 40 || rs.length > 60) fails.push(`${rs.length} rules (want 40 to 60)`);
  const known = new Set(ids);
  for (const ref of new Set(taste.match(/\bR-\d{3}\b/g) ?? [])) if (!known.has(ref)) fails.push(`dangling reference ${ref}`);
  // §2.3 index lists every rule exactly once
  const a = taste.search(/^### 2\.3 /m), b = taste.search(/^### 2\.4 /m);
  if (a < 0 || b < 0) fails.push("§2.3 index not found");
  else {
    const idx = taste.slice(a, b).match(/\bR-\d{3}\b/g) ?? [];
    for (const id of ids) { const n = idx.filter((x) => x === id).length; if (n !== 1) fails.push(`${id}: listed ${n} times in the §2.3 index (want 1)`); }
  }
  // §2.1 names the two unliftable bans
  const m21 = taste.match(/^2\. \*\*Two bans that nothing lifts\.\*\*.*$/m);
  const never = rs.filter((r) => r.never).map((r) => r.id).sort().join(",");
  if (!m21) fails.push("§2.1 line on the two unliftable bans not found");
  else { const cited = (m21[0].match(/R-\d{3}/g) ?? []).sort().join(","); if (cited !== never) fails.push(`§2.1 cites ${cited} but the "No exceptions" rules are ${never}`); }
  // grep patterns and fixtures
  const grepIds = new Set();
  for (const r of rs.filter((x) => isGrep(x.method))) {
    grepIds.add(r.id);
    const p = patternOf(r.check);
    if (!p) continue;
    const clears = clearsOf(r.check), gate = gateOf(r.check);
    const allPats = [p, ...clears.map((c) => c.pattern), ...(gate ? [gate] : [])];
    if (allPats.some((x) => !portable(x))) { fails.push(`${r.id}: a pattern uses lookaround or backreference (not portable)`); continue; }
    let re, cres, gre;
    try { re = compile(p); cres = clears.map((c) => compile(c.pattern)); gre = gate ? compile(gate) : null; } catch (e) { fails.push(`${r.id}: pattern does not compile: ${e.message}`); continue; }
    const fx = fixtures[r.id];
    if (!fx || !fx.pos?.length || !fx.neg?.length) { fails.push(`${r.id}: needs at least one positive and one negative fixture`); continue; }
    const lineClear = (line) => clears.some((c, i) => c.scope !== "project" && c.scope !== "file" && cres[i].test(line)); // a one-line fixture is its own tag
    const anyClear = (line) => cres.some((c) => c.test(line));
    const reported = (line) => re.test(line) && !lineClear(line);
    const rgReported = (line) => { const h = rgHit(p, line); if (h.error) return { error: h.error }; if (!h.hit) return { hit: false };
      for (const c of clears.filter((c) => c.scope === "line")) { const k = rgHit(c.pattern, line); if (k.error) return { error: k.error }; if (k.hit) return { hit: false }; } return { hit: true }; };
    const need = (cond, msg) => { if (!cond) fails.push(`${r.id}: ${msg}`); };
    for (const s of fx.pos) need(reported(s), `misses positive fixture ${JSON.stringify(s)}`);
    for (const s of fx.neg) need(!reported(s), `reports negative fixture ${JSON.stringify(s)}`);
    // tier evidence: counted from per-hit labels only, against the bar fixed in this file
    if (r.method === "grep-finding") {
      const ph = patternHash(p);
      const mine = evidence.filter((h) => h.rule === r.id), bound = mine.filter((h) => h.ph === ph);
      const ev = bound.filter((h) => re.test(h.text)); // a label counts only if it was made on this very pattern and the pattern still matches its line
      const n = ev.length, fp = ev.filter((h) => h.label === "FP").length, stale = mine.length - bound.length;
      need(n >= MIN_SAMPLE, `grep-finding with ${n} labelled held-out lines made on its current pattern (hash ${ph}; need >= ${MIN_SAMPLE}; ${stale} labelled line(s) were made on a different pattern, so a pattern change invalidates them)`);
      need(n > 0 && fp / n <= MAX_FP_RATE, `grep-finding with held-out false positives ${fp}/${n} (> ${MAX_FP_RATE})`);
    }
    for (const e of [...(fx.realNeg ?? []), ...(fx.realPos ?? [])]) need(!HELDOUT_REPOS.some((n) => (e.from ?? "").startsWith(n + "@")), `real-code fixture taken from the held-out corpus ${JSON.stringify(e.from)}`);
    for (const e of fx.realNeg ?? []) { need(PROVENANCE.test(e.from ?? ""), `realNeg needs provenance owner/repo@sha path:line, got ${JSON.stringify(e.from)}`); need(!reported(e.line), `reports real-code negative ${JSON.stringify(e.line.slice(0, 80))}`); }
    for (const e of fx.realPos ?? []) { need(PROVENANCE.test(e.from ?? ""), `realPos needs provenance owner/repo@sha path:line, got ${JSON.stringify(e.from)}`); need(reported(e.line), `misses real-code positive ${JSON.stringify(e.line.slice(0, 80))}`); }
    if (clears.length) {
      need(fx.clearPos?.length && fx.clearNeg?.length, "a clearing clause needs clearPos and clearNeg fixtures");
      for (const s of fx.clearPos ?? []) need(anyClear(s), `clearPos line not matched by a clearing pattern ${JSON.stringify(s)}`);
      if (clears.some((c) => c.scope === "line" || c.scope === "tag")) need((fx.clearPos ?? []).some((s) => re.test(s) && !reported(s)), "no clearPos line shows a hit being cleared (it must match the pattern and a line- or tag-scope clearing pattern)");
      for (const s of fx.clearNeg ?? []) need(re.test(s) && !anyClear(s) && reported(s), `clearNeg line should match the pattern, escape the clearing patterns and be reported ${JSON.stringify(s)}`);
    } else need(!fx.clearPos && !fx.clearNeg, "clearPos/clearNeg given but the Check has no clearing clause");
    if (gate) {
      need(fx.gatePos?.length && fx.gateNeg?.length, "a gate needs gatePos and gateNeg fixtures");
      const opens = (s) => !isComment(s) && gre.test(s);
      for (const s of fx.gatePos ?? []) need(opens(s), `gatePos does not open the gate ${JSON.stringify(s)}`);
      for (const s of fx.gateNeg ?? []) need(!opens(s), `gateNeg opens the gate ${JSON.stringify(s)}`);
    } else need(!fx.gatePos && !fx.gateNeg, "gatePos/gateNeg given but the Check has no gate");
    if (useRg) {
      const bad = (x) => x.error && fails.push(`${r.id}: rg rejects a pattern: ${x.error}`);
      for (const s of [...fx.pos, ...(fx.realPos ?? []).map((e) => e.line)]) { const x = rgReported(s); if (bad(x)) break; need(x.hit, `rg misses positive ${JSON.stringify(s.slice(0, 80))}`); }
      for (const s of [...fx.neg, ...(fx.realNeg ?? []).map((e) => e.line)]) { const x = rgReported(s); if (bad(x)) break; need(!x.hit, `rg reports negative ${JSON.stringify(s.slice(0, 80))}`); }
      for (const c of clears) for (const s of fx.clearPos ?? []) { const x = rgHit(c.pattern, s); if (x.error) { bad(x); break; } }
      if (gate) for (const s of fx.gateNeg ?? []) { if (isComment(s)) continue; const x = rgHit(gate, s); if (x.error) { bad(x); break; } need(!x.hit, `rg: gate opens on ${JSON.stringify(s)}`); }
      if (gate) for (const s of fx.gatePos ?? []) { const x = rgHit(gate, s); if (x.error) { bad(x); break; } need(x.hit, `rg: gate misses ${JSON.stringify(s)}`); }
    }
  }
  for (const id of Object.keys(fixtures)) if (!grepIds.has(id)) fails.push(`fixture for ${id}, which is not a grep rule`);
  // end-to-end scope cases
  const byId = Object.fromEntries(rs.map((r) => [r.id, r]));
  for (const c of scope.cases ?? []) {
    const r = byId[c.rule];
    if (!r || !isGrep(r.method)) { fails.push(`scope case "${c.name}": ${c.rule} is not a grep rule`); continue; }
    let got;
    try { got = scanProject([r], Object.entries(c.files).map(([f, t]) => ({ f, lines: t.split("\n") })), scanOpts).filter((h) => !h.cleared).length; } catch (e) { fails.push(`scope case "${c.name}": ${e.message}`); continue; }
    if (got !== c.reported) fails.push(`${c.rule}: scope case "${c.name}" reported ${got} (want ${c.reported})`);
  }
  // vendored/generated detection on its fixtures (a /*! banner alone must not hide authored CSS)
  for (const c of generated.cases ?? []) { const got = isGen(c.path, c.text); if (got !== c.generated) fails.push(`generated-fixtures "${c.name}": isGenerated says ${got} (want ${c.generated})`); }
  for (const c of generated.testFiles ?? []) { const got = isTestFile(c.path); if (got !== c.test) fails.push(`generated-fixtures test path ${c.path}: isTestFile says ${got} (want ${c.test})`); }
  for (const r of rs.filter((x) => isGrep(x.method) && (clearsOf(x.check).some((c) => c.scope !== "line") || gateOf(x.check)))) {
    const cs = (scope.cases ?? []).filter((c) => c.rule === r.id);
    if (!cs.some((c) => c.reported > 0) || !cs.some((c) => c.reported === 0)) fails.push(`${r.id}: file/project clear or gate needs end-to-end scope cases that report and that clear`);
  }
  return fails;
}

function summary(taste) {
  const rs = rows(taste); const c = (k, v) => rs.filter((r) => r[k] === v).length;
  return `${rs.length} rules · grep-finding ${c("method", "grep-finding")}, grep-candidate ${c("method", "grep-candidate")}, measure ${c("method", "measure")}, judge ${c("method", "judge")} · P0 ${c("sev", "P0")}, P1 ${c("sev", "P1")}, P2 ${c("sev", "P2")}, P3 ${c("sev", "P3")} · bans ${rs.filter((r) => r.ban).length}`;
}

function selfTest(taste, fixtures, meta) {
  const rs = rows(taste);
  const g = rs.find((r) => isGrep(r.method) && clearsOf(r.check).some((c) => c.scope === "line"));
  const gGate = rs.find((r) => isGrep(r.method) && gateOf(r.check));
  const gFile = rs.find((r) => isGrep(r.method) && clearsOf(r.check).some((c) => c.scope === "file"));
  const gProj = rs.find((r) => isGrep(r.method) && clearsOf(r.check).some((c) => c.scope === "project"));
  const H = "verify/heldout-labels.json";
  const labelled = new Set(Object.values(LABELS).flatMap((d) => labelRecords(d).filter((h) => h.label).map((h) => h.rule)));
  const cand = rs.find((r) => r.method === "grep-candidate" && !labelled.has(r.id));
  const finding = rs.find((r) => r.method === "grep-finding");
  const m = rs.find((r) => r.method === "measure"), j = rs.find((r) => r.method === "judge");
  const swapId = (t, from, to) => t.replace(`| ${from} |`, `| ${to} |`);
  const rep = (t, from, to) => t.replace(from, () => to);
  const fxWith = (id, patch) => ({ ...fixtures, [id]: { ...fixtures[id], ...patch } });
  const metaWith = (id, patch) => ({ ...meta, [id]: { ...meta[id], ...patch } });
  const ban = rs.find((r) => r.never);
  const sevOf = (r) => { const to = r.sev === "P2" ? "P3" : "P2"; return rep(taste, r.line, r.line.replace(` | ${r.sev} | `, ` | ${to} | `)); };
  const clone = (x) => JSON.parse(JSON.stringify(x));
  // withLabels(file, edit, repin): a copy of the label files with one edited; repin recomputes that file's pinned sha256 (the reviewer counts stay)
  const withLabels = (file, edit, repin) => { const labels = clone(LABELS); edit(labels[file]); const pins = clone(LABEL_PINS);
    if (repin) pins[file].sha256 = labelDigest(labels[file]); return { labels, pins, readLine: () => undefined }; };
  const recs = (file, rule) => { const v = LABELS[file].rules[rule]; return Array.isArray(v) ? v : v.hits; };
  const fileOf = (r) => LABEL_FILES.find((f) => labelRecords(LABELS[f]).some((h) => h.rule === r.id && h.label && h.ph === patternHash(patternOf(r.check))));
  const mut = (file, rule, fn) => (d) => fn(Array.isArray(d.rules[rule]) ? d.rules[rule] : d.rules[rule].hits);
  const FF = fileOf(finding), R6 = "verify/review6-labels.json";
  const r001 = rs.find((r) => r.id === "R-001");
  const rep2 = (t, from, to) => t.replace(from, () => to);
  const promote = (r) => rep2(taste, r.line, r.line.replace("`grep-candidate`", "`grep-finding`"));
  const patOf = (r) => patternOf(r.check);
  const codeSpan = (r) => r.check.match(/^`([^`]+)`/)[1];
  // the rule's row with its pattern replaced (and, with promoted, its method set to grep-finding): the labels stay as they were
  const editPattern = (r, to, promoted = false) => rep2(taste, r.line, r.line.replace(codeSpan(r), () => to.replaceAll("|", "\\|")).replace("`grep-candidate`", promoted ? "`grep-finding`" : "`grep-candidate`"));
  const m1 = rs.find((r) => r.id === "R-017"), m2 = rs.find((r) => r.id === "R-002"), m3 = rs.find((r) => r.id === "R-004");
  const TUNING_REPO = CORPUS.sets.tuning[0].name;
  const gTag = rs.find((r) => isGrep(r.method) && clearsOf(r.check).some((c) => c.scope === "tag"));
  const mutations = {
    "duplicate ID": [swapId(taste, "R-002", "R-001"), fixtures, meta],
    "gap in sequence": [swapId(taste, rs.at(-1).id, "R-099"), fixtures, meta],
    "unknown method": [rep(taste, rs[0].line, rs[0].line.replace(`\`${rs[0].method}\``, "`eyeball`")), fixtures, meta],
    "bad severity": [rep(taste, rs[0].line, rs[0].line.replace(` ${rs[0].sev} `, " P7 ")), fixtures, meta],
    "pattern that does not compile": [rep(taste, g.line, g.line.replace(g.check, "`(unclosed` then look")), fixtures, meta],
    "pattern with lookahead": [rep(taste, g.line, g.line.replace(g.check, "`foo(?=bar)`")), fixtures, meta],
    "pattern misses its positive fixture": [rep(taste, g.line, g.line.replace(g.check, "`zzqqxx-never`")), fixtures, meta],
    "grep rule with no fixture": [taste, Object.fromEntries(Object.entries(fixtures).filter(([k]) => k !== g.id)), meta],
    "negative fixture matched": [taste, fxWith(g.id, { neg: [...fixtures[g.id].neg, fixtures[g.id].pos[0]] }), meta],
    "dangling R-id reference": [taste + "\nSee R-999.\n", fixtures, meta],
    "too few rules": [taste.replace(/^\| R-0[2-9]\d .*$/gm, ""), fixtures, meta],
    "severity disagrees with impact": [sevOf(rs.find((r) => r.sev === "P2")), fixtures, meta],
    "impact class changed under a fixed severity": [taste, fixtures, metaWith(j.id, { impact: j.sev === "P3" ? "blocks" : "cosmetic" })],
    "rule missing from rule-meta": [taste, fixtures, Object.fromEntries(Object.entries(meta).filter(([k]) => k !== j.id))],
    "no-exceptions rule that is not a ban": [rep(taste, ban.line, ban.line.replace("`[ban]` ", "")), fixtures, meta],
    "grep rule whose Check is not a pattern": [rep(taste, g.line, g.line.replace(g.check, "Open the stylesheet and read it")), fixtures, meta],
    "judge rule that starts with a pattern": [rep(taste, j.line, j.line.replace(j.check, "`foo|bar` then look")), fixtures, meta],
    "measure rule that reads files": [rep(taste, m.line, m.line.replace(m.check, "Read each file for the value and measure it")), fixtures, meta],
    "clearing pattern clears a true positive": [taste, fxWith(g.id, { clearNeg: [...fixtures[g.id].clearNeg, fixtures[g.id].clearPos[0]] }), meta],
    "gate that matches its negative": [taste, fxWith(gGate.id, { gateNeg: [...fixtures[gGate.id].gateNeg, fixtures[gGate.id].gatePos[0]] }), meta],
    "real-code fixture without provenance": [taste, fxWith(g.id, { realNeg: [{ line: fixtures[g.id].neg[0], from: "somewhere" }] }), meta],
    "real-code negative that is reported": [taste, fxWith(g.id, { realNeg: [{ line: fixtures[g.id].pos[0], from: "a/b@abcdef1 x.tsx:1" }] }), meta],
    "gate with its \\b boundaries removed": [rep(taste, gGate.line, gGate.line.replace(gGate.check, gGate.check.replaceAll("\\b", ""))), fixtures, meta],
    "a doc comment expected to open a gate": [taste, fxWith(gGate.id, { gatePos: [...fixtures[gGate.id].gatePos, "/// " + fixtures[gGate.id].gatePos[0]] }), meta],
    "candidate promoted to finding without held-out labels": [rep(taste, cand.line, cand.line.replace("`grep-candidate`", "`grep-finding`")), fixtures, meta],
    // tier evidence (REVIEW-5 §4 exploits M1-M3 and REVIEW-6 G1-G3, G6); withLabels(..., true) recomputes the hash so the other check is isolated
    "finding whose labelled lines are flipped to FP (hash re-pinned)": [taste, fixtures, meta, withLabels(FF, mut(FF, finding.id, (a) => a.forEach((h) => { if (h.label) h.label = "FP"; })), true)],
    "finding whose labelled text no longer matches the pattern (hash re-pinned)": [taste, fixtures, meta, withLabels(FF, mut(FF, finding.id, (a) => a.forEach((h) => { h.text = "zzqq"; })), true)],
    "REVIEW-5 M1: candidate promoted, aggregate rewritten to 9/0, stored pattern changed, 60-char patternChange": [promote(m1), fixtures, meta, withLabels(H, (d) => { Object.assign(d.rules[m1.id], { sample: 9, fp: 0, pattern: "something-else", patternChange: "x".repeat(60) }); }, true)],
    "REVIEW-5 M2: candidate promoted, minSample 0 and maxFpRate 1 written into the label file": [promote(m2), fixtures, meta, withLabels(H, (d) => { d.minSample = 0; d.maxFpRate = 1; }, true)],
    "REVIEW-5 M3: candidate promoted, its fp rewritten to 0": [promote(m2), fixtures, meta, withLabels(H, (d) => { d.rules[m2.id].fp = 0; }, true)],
    "REVIEW-5 M3 per hit: candidate promoted, its per-hit FP labels flipped to TP (hash not re-pinned)": [promote(m2), fixtures, meta, withLabels(H, (d) => { d.rules[m2.id].hits.forEach((h) => { h.label = "TP"; }); }, false)],
    "M3 on a rule with per-hit FP labels: promoted, fp rewritten to 0 (aggregate ignored)": [promote(m3), fixtures, meta, withLabels(H, (d) => { d.rules[m3.id].fp = 0; }, true)],
    "REVIEW-6 G1: R-001 promoted and its pattern narrowed to the one alternative with TP labels, labels untouched": [editPattern(r001, `href=['"]#?['"]`, true), fixtures, meta, { expect: /different pattern/ }],
    "REVIEW-6 G1 on a finding: the finding's pattern narrowed, labels untouched": [editPattern(finding, patOf(finding).replace(/\(-\?translate-\[xy\]\|scale\)/, "scale")), fixtures, meta, { expect: /different pattern/ }],
    "REVIEW-6 G6: the finding's pattern widened with a never-labelled alternative, labels untouched": [editPattern(finding, patOf(finding) + "|zzqq-never"), fixtures, meta, { expect: /different pattern/ }],
    "REVIEW-6 G2: R-001 promoted, its FP labels flipped to TP, hash re-pinned": [promote(r001), fixtures, meta, { ...withLabels(R6, mut(R6, "R-001", (a) => a.forEach((h) => { if (h.label === "FP") h.label = "TP"; })), true), expect: /recorded reviewer count/ }],
    "REVIEW-6 G3: TP labels copied five times, hash re-pinned": [taste, fixtures, meta, { ...withLabels(R6, mut(R6, "R-001", (a) => { const tp = a.filter((h) => h.label === "TP").slice(0, 6); for (const h of tp) for (let k = 0; k < 5; k++) a.push({ ...h }); }), true), expect: /duplicate label/ }],
    "REVIEW-6 G3b: a label copied under a different labeller string (hash re-pinned)": [taste, fixtures, meta, { ...withLabels(R6, mut(R6, "R-001", (a) => { a.push({ ...a[0], by: "REVIEW-6 (derived from categories and counts)" }); }), true), expect: /duplicate label/ }],
    "label from a labeller that is not a listed review (hash re-pinned)": [taste, fixtures, meta, withLabels(FF, mut(FF, finding.id, (a) => { a[0].by = "executor"; }), true)],
    "label with no pattern hash (hash re-pinned)": [taste, fixtures, meta, withLabels(FF, mut(FF, finding.id, (a) => a.forEach((h) => { delete h.ph; })), true)],
    "label at a commit other than the pinned one (hash re-pinned)": [taste, fixtures, meta, withLabels(FF, mut(FF, finding.id, (a) => { a[0].sha = "0".repeat(40); }), true)],
    "label from a tuning-set repo (hash re-pinned)": [taste, fixtures, meta, withLabels(FF, mut(FF, finding.id, (a) => { a[0].repo = TUNING_REPO; a[0].sha = pinOf[TUNING_REPO].commit; }), true)],
    "label whose file:line no longer holds its text": [taste, fixtures, meta, { readLine: () => "something else entirely" }],
    "labels required from the corpus but the corpus is absent": [taste, fixtures, meta, { requireCorpus: true, readLine: () => undefined }],
    "a /*! banner alone treated as generated (REVIEW-5 §5)": [taste, fixtures, meta, { isGen: (p, t) => isGenerated(p, t) || /\/\*!/.test(t.slice(0, 400)) }],
    "test and spec files scanned as shipped UI": [taste, fixtures, meta, { scanOpts: { skipTests: false } }],
    "line-based comment test before gating (REVIEW-5 §6)": [taste, fixtures, meta, { scanOpts: { stripComments: false } }],
    "tag-scope clear read as same-line (end to end)": [rep(taste, gTag.line, gTag.line.replace("cleared in the same tag by", "cleared on the same line by")), fixtures, meta],
    "real-code fixture from the held-out corpus": [taste, fxWith(g.id, { realNeg: [{ line: fixtures[g.id].neg[0], from: `${HELDOUT_REPOS[0]}@abcdef1 x.vue:1` }] }), meta],
    "file-scope clear treated as line scope (end to end)": [rep(taste, gFile.line, gFile.line.replace("cleared in the same file by", "cleared on the same line by")), fixtures, meta],
    "project-scope clear treated as file scope (end to end)": [rep(taste, gProj.line, gProj.line.replace("cleared anywhere in the project by", "cleared in the same file by")), fixtures, meta],
    "rule missing from the §2.3 index": [rep(taste, new RegExp(`\\b${rs[3].id}, ?`).exec(taste)?.[0] ?? "zz", ""), fixtures, meta],
  };
  let ok = evaluate(taste, fixtures, meta).length === 0;
  console.log(`self-test baseline: ${ok ? "passes (ok)" : "FAILS (unexpected)"}`);
  for (const [name, [t, f, mt, extra]] of Object.entries(mutations)) {
    const { expect, ...opts } = extra ?? {};
    const why = evaluate(t, f, mt, { useRg: false, ...opts }); const bad = why.length > 0 && (!expect || why.some((w) => expect.test(w))); ok &&= bad;
    console.log(`self-test mutation "${name}": ${bad ? "rejected (ok)" : "ACCEPTED (wrong)"}${why.length ? ` · ${(expect ? why.find((w) => expect.test(w)) ?? why[0] : why[0]).slice(0, 150)}` : ""}`);
  }
  console.log(`${Object.keys(mutations).length} mutations`);
  console.log("not detectable by this check (residual limit): labels, their sha256 and the recorded counts changed together in one commit; only review of that diff, or a required label-provenance check with code owners on main, stops it");
  return ok ? 0 : 1;
}

const taste = readFileSync(join(root, "taste.md"), "utf8");
const fixtures = JSON.parse(readFileSync(join(root, "verify", "rule-fixtures.json"), "utf8"));
const meta = JSON.parse(readFileSync(join(root, "verify", "rule-meta.json"), "utf8"));
if (process.argv.includes("--self-test")) process.exit(selfTest(taste, fixtures, meta));
if (process.argv.includes("--print-label-pins")) { for (const [f, d] of Object.entries(LABELS)) console.log(`${f}\n  sha256: "${labelDigest(d)}", counts: ${JSON.stringify(labelCounts(d))}`); process.exit(0); }
if (process.argv.includes("--require-rg") && !hasRg) { console.log("FAIL: --require-rg given but ripgrep is not on PATH"); process.exit(1); }
let read = 0, absent = 0;
const counting = (...a) => { const v = corpusLine(...a); if (v === undefined) absent++; else read++; return v; };
const fails = evaluate(taste, fixtures, meta, { requireCorpus: process.argv.includes("--require-corpus"), readLine: counting });
console.log(summary(taste));
console.log(`tier bar (fixed in code): n >= ${MIN_SAMPLE}, FP <= ${MAX_FP_RATE * 100}% · labelled lines read at their pinned commit: ${read}, corpus absent: ${absent}${absent ? " (run corpus-sweep --fetch --set all to verify them)" : ""}`);
for (const r of rows(taste).filter((x) => x.method === "grep-finding")) {
  const re = compile(patternOf(r.check)); const ev = Object.values(LABELS).flatMap(labelRecords).filter((h) => h.rule === r.id && h.label && h.ph === patternHash(patternOf(r.check)) && re.test(h.text ?? ""));
  const fp = ev.filter((h) => h.label === "FP").length; console.log(`  ${r.id} grep-finding: ${ev.length} labelled held-out lines made on the current pattern, ${fp} FP (${ev.length ? Math.round((100 * fp) / ev.length) : 0}%) · by ${[...new Set(ev.map((h) => h.by))].join(", ")}`);
}
console.log(`patterns checked with: JS RegExp (iu)${hasRg ? " and ripgrep -i" : "; ripgrep not installed, skipped"}`);
fails.forEach((f) => console.log(`  FAIL ${f}`));
console.log(fails.length ? `FAIL: ${fails.length} problem(s) in §8` : "PASS: §8 IDs sequential, methods fit their checks, severity matches impact, grep tiers backed by held-out labels, every grep pattern works on its fixtures and scope cases");
process.exit(fails.length ? 1 : 0);
