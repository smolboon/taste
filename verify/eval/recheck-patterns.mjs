#!/usr/bin/env node
// Mechanical, NOT blind, NOT an agent run (T-019). Does the §8.1 search alone, without any agent, surface each labelled true positive?
//   node verify/eval/recheck-patterns.mjs [--before-rev REV]      REV defaults to the taste.md the blind agents were given (836b898)
// For every TP label that has a rule ID, a label is "covered" when a reported (uncleared) sweep hit has the same rule, the same file and
// a line within 3 of a label line. Labels written from reading (no pattern can find them) stay uncovered; the point is the before/after change.
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
const here = fileURLToPath(new URL(".", import.meta.url)), root = join(here, "..", "..");
const rev = process.argv.includes("--before-rev") ? process.argv[process.argv.indexOf("--before-rev") + 1] : "836b898";
const tmp = mkdtempSync(join(tmpdir(), "recheck-"));
const sweep = (tasteArgs, out) => { const r = spawnSync("node", [join(root, "scripts/corpus-sweep.mjs"), "--set", "eval", ...tasteArgs, "--json", out], { cwd: root, encoding: "utf8" }); if (r.status !== 0) { console.error(r.stderr); process.exit(1); } return JSON.parse(readFileSync(out, "utf8")).hits.filter((h) => !h.cleared); };
const old = join(tmp, "taste.before.md"); writeFileSync(old, spawnSync("git", ["show", `${rev}:taste.md`], { cwd: root, encoding: "utf8" }).stdout);
const before = sweep(["--taste", old], join(tmp, "b.json")), after = sweep([], join(tmp, "a.json"));
const labels = JSON.parse(readFileSync(join(here, "labels.json"), "utf8")).labels.filter((l) => l.verdict === "TP" && l.rule !== "none");
const pages = Object.fromEntries(JSON.parse(readFileSync(join(here, "pages.json"), "utf8")).pages.map((p) => [p.id, p.repo]));
const cov = (hits, l) => hits.some((h) => h.rule === l.rule && h.repo === pages[l.page] && l.at.some((a) => { const m = a.match(/^(.*):(\d+)$/); return m[1] === h.file && Math.abs(h.line - Number(m[2])) <= 3; }));
const rows = labels.map((l) => ({ id: l.id, page: l.page, rule: l.rule, source: l.source, before: cov(before, l), after: cov(after, l) }));
const n = (f) => rows.filter(f).length;
console.log(`TP labels with a rule ID: ${rows.length}`);
console.log(`covered by the search alone: before ${n((r) => r.before)} (${rev}), after ${n((r) => r.after)}`);
console.log(`newly covered: ${rows.filter((r) => !r.before && r.after).map((r) => `${r.id} ${r.rule} ${r.page.slice(0, 2)}`).join(", ") || "none"}`);
console.log(`no longer covered: ${rows.filter((r) => r.before && !r.after).map((r) => r.id).join(", ") || "none"}`);
console.log(`reported (uncleared) hits on the 9 pages, before ${before.length}, after ${after.length}`);
const byRule = (h) => h.reduce((a, x) => ((a[x.rule] = (a[x.rule] ?? 0) + 1), a), {});
const b = byRule(before), a = byRule(after);
console.log(`rules whose reported-hit count changed: ${Object.keys({ ...b, ...a }).filter((r) => (b[r] ?? 0) !== (a[r] ?? 0)).map((r) => `${r} ${b[r] ?? 0}->${a[r] ?? 0}`).join(", ") || "none"}`);
