#!/usr/bin/env node
// §8 rules-table check. Zero dependencies (Node >= 18); uses ripgrep too when it is on PATH.
//   node scripts/check-rules.mjs              check taste.md §8 against verify/rule-fixtures.json
//   node scripts/check-rules.mjs --require-rg fail if ripgrep is missing (CI uses this)
//   node scripts/check-rules.mjs --self-test  negative controls: each mutation below must make the check fail
// Checks:
//  - every row in §8 has 7 cells, an ID R-nnn, a method (grep, measure, judge), a severity (P0-P3), no empty cell;
//  - IDs are unique and sequential from R-001 with no gaps; 40 to 60 rules;
//  - every R-nnn mentioned anywhere in taste.md exists in §8;
//  - every grep rule's Check cell starts with a code span holding its pattern (`\|` in a table cell means `|`);
//    the pattern is portable (no lookaround, no backreferences), compiles as a JS RegExp (flags iu), and when ripgrep
//    is installed also as `rg -i`; it must match every positive and no negative line in its fixture;
//  - fixtures exist for every grep rule and for nothing else.
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const METHODS = new Set(["grep", "measure", "judge"]);
const SEV = new Set(["P0", "P1", "P2", "P3"]);
const hasRg = spawnSync("rg", ["--version"]).status === 0;

export function section8(taste) {
  const i = taste.search(/^## 8\. /m), j = taste.search(/^## 9\. /m);
  return i < 0 || j < 0 ? "" : taste.slice(i, j);
}
const splitCells = (row) => row.replace(/^\|/, "").replace(/\|\s*$/, "").split(/(?<!\\)\|/).map((c) => c.trim());
export function rows(taste) {
  return section8(taste).split("\n").filter((l) => /^\| R-\d+ \|/.test(l)).map((l) => {
    const c = splitCells(l);
    return { line: l, cells: c, id: c[0], method: (c[4] ?? "").replace(/`/g, ""), sev: c[5], check: c[3] ?? "" };
  });
}
export function patternOf(check) {
  const m = check.match(/^`((?:[^`])+)`/);
  return m ? m[1].replace(/\\\|/g, "|") : null;
}
function rgMatches(pattern, line) {
  const r = spawnSync("rg", ["-i", "-q", "-e", pattern], { input: line + "\n" });
  if (r.status === 2) return { error: r.stderr.toString().trim().split("\n").pop() };
  return { hit: r.status === 0 };
}

export function evaluate(taste, fixtures, { useRg = hasRg } = {}) {
  const fails = [];
  const rs = rows(taste);
  if (!section8(taste)) return ["§8 section not found"];
  rs.forEach((r, k) => {
    const want = `R-${String(k + 1).padStart(3, "0")}`;
    if (r.cells.length !== 7) fails.push(`${r.id}: ${r.cells.length} cells (want 7)`);
    if (r.cells.some((c) => c === "")) fails.push(`${r.id}: empty cell`);
    if (r.id !== want) fails.push(`${r.id}: out of sequence (expected ${want})`);
    if (!METHODS.has(r.method)) fails.push(`${r.id}: method "${r.method}" not grep/measure/judge`);
    if (!SEV.has(r.sev)) fails.push(`${r.id}: severity "${r.sev}" not P0-P3`);
  });
  const ids = rs.map((r) => r.id);
  const dup = ids.filter((x, k) => ids.indexOf(x) !== k);
  if (dup.length) fails.push(`duplicate IDs: ${[...new Set(dup)].join(", ")}`);
  if (rs.length < 40 || rs.length > 60) fails.push(`${rs.length} rules (want 40 to 60)`);
  const known = new Set(ids);
  for (const ref of new Set(taste.match(/\bR-\d{3}\b/g) ?? [])) if (!known.has(ref)) fails.push(`dangling reference ${ref}`);
  const grepIds = new Set();
  for (const r of rs.filter((x) => x.method === "grep")) {
    grepIds.add(r.id);
    const p = patternOf(r.check);
    if (!p) { fails.push(`${r.id}: grep rule without a pattern code span at the start of Check`); continue; }
    if (/\(\?[=!<]|\\[1-9]/.test(p)) { fails.push(`${r.id}: pattern uses lookaround or backreference (not portable)`); continue; }
    let re; try { re = new RegExp(p, "iu"); } catch (e) { fails.push(`${r.id}: pattern does not compile: ${e.message}`); continue; }
    const fx = fixtures[r.id];
    if (!fx || !fx.pos?.length || !fx.neg?.length) { fails.push(`${r.id}: needs at least one positive and one negative fixture`); continue; }
    for (const s of fx.pos) if (!re.test(s)) fails.push(`${r.id}: misses positive fixture ${JSON.stringify(s)}`);
    for (const s of fx.neg) if (re.test(s)) fails.push(`${r.id}: matches negative fixture ${JSON.stringify(s)}`);
    if (useRg) {
      for (const s of fx.pos) { const m = rgMatches(p, s); if (m.error) { fails.push(`${r.id}: rg rejects pattern: ${m.error}`); break; } if (!m.hit) fails.push(`${r.id}: rg misses positive ${JSON.stringify(s)}`); }
      for (const s of fx.neg) { const m = rgMatches(p, s); if (!m.error && m.hit) fails.push(`${r.id}: rg matches negative ${JSON.stringify(s)}`); }
    }
  }
  for (const id of Object.keys(fixtures)) if (!grepIds.has(id)) fails.push(`fixture for ${id}, which is not a grep rule`);
  return fails;
}

function summary(taste) {
  const rs = rows(taste); const c = (k, v) => rs.filter((r) => r[k] === v).length;
  return `${rs.length} rules · grep ${c("method", "grep")}, measure ${c("method", "measure")}, judge ${c("method", "judge")} · P0 ${c("sev", "P0")}, P1 ${c("sev", "P1")}, P2 ${c("sev", "P2")}, P3 ${c("sev", "P3")}`;
}

function selfTest(taste, fixtures) {
  const rs = rows(taste); const g = rs.find((r) => r.method === "grep");
  const swapId = (t, from, to) => t.replace(`| ${from} |`, `| ${to} |`);
  const mutations = {
    "duplicate ID": [swapId(taste, "R-002", "R-001"), fixtures],
    "gap in sequence": [swapId(taste, rs.at(-1).id, "R-099"), fixtures],
    "unknown method": [taste.replace(rs[0].line, rs[0].line.replace(`\`${rs[0].method}\``, "`eyeball`")), fixtures],
    "bad severity": [taste.replace(rs[0].line, rs[0].line.replace(` ${rs[0].sev} `, " P7 ")), fixtures],
    "pattern that does not compile": [taste.replace(g.line, g.line.replace(g.check, "`(unclosed` then look")), fixtures],
    "pattern with lookahead": [taste.replace(g.line, g.line.replace(g.check, "`foo(?=bar)`")), fixtures],
    "pattern misses its positive fixture": [taste.replace(g.line, g.line.replace(g.check, "`zzqqxx-never`")), fixtures],
    "grep rule with no fixture": [taste, Object.fromEntries(Object.entries(fixtures).filter(([k]) => k !== g.id))],
    "negative fixture matched": [taste, { ...fixtures, [g.id]: { ...fixtures[g.id], neg: [...fixtures[g.id].neg, fixtures[g.id].pos[0]] } }],
    "dangling R-id reference": [taste + "\nSee R-999.\n", fixtures],
    "too few rules": [taste.replace(/^\| R-0[2-9]\d .*$/gm, ""), fixtures],
  };
  let ok = evaluate(taste, fixtures).length === 0;
  console.log(`self-test baseline: ${ok ? "passes (ok)" : "FAILS (unexpected)"}`);
  for (const [name, [t, f]] of Object.entries(mutations)) {
    const bad = evaluate(t, f, { useRg: false }).length > 0; ok &&= bad;
    console.log(`self-test mutation "${name}": ${bad ? "rejected (ok)" : "ACCEPTED (wrong)"}`);
  }
  return ok ? 0 : 1;
}

const taste = readFileSync(join(root, "taste.md"), "utf8");
const fixtures = JSON.parse(readFileSync(join(root, "verify", "rule-fixtures.json"), "utf8"));
if (process.argv.includes("--self-test")) process.exit(selfTest(taste, fixtures));
if (process.argv.includes("--require-rg") && !hasRg) { console.log("FAIL: --require-rg given but ripgrep is not on PATH"); process.exit(1); }
const fails = evaluate(taste, fixtures);
console.log(summary(taste));
console.log(`patterns checked with: JS RegExp (iu)${hasRg ? " and ripgrep -i" : "; ripgrep not installed, skipped"}`);
fails.forEach((f) => console.log(`  FAIL ${f}`));
console.log(fails.length ? `FAIL: ${fails.length} problem(s) in §8` : "PASS: §8 rule IDs unique and sequential, every grep pattern works on its fixtures");
process.exit(fails.length ? 1 : 0);
