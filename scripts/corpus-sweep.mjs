#!/usr/bin/env node
// Corpus sweep for the §8 grep rules: shallow-clones the pinned sources, runs every grep rule on their frontend
// files, and reports hits per rule per repo (after clearing patterns are applied). Report only; it never fails on hit counts.
//   node scripts/corpus-sweep.mjs --fetch                clone or verify the pinned sources into .corpus/
//   node scripts/corpus-sweep.mjs [--taste FILE]         table of files hit / reported hits per rule per repo
//   node scripts/corpus-sweep.mjs --samples 8            also print up to 8 reported hits per rule
//   node scripts/corpus-sweep.mjs --rule R-019 --samples 50   one rule, many hits
//   node scripts/corpus-sweep.mjs --json out.json        write every hit (rule, repo, file, line, text, cleared)
//   node scripts/corpus-sweep.mjs --md                   Markdown table (for CI step summaries)
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync, mkdirSync } from "node:fs";
import { join, relative, extname } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { rows, patternOf, clearsOf, gateOf, compile } from "./rules-lib.mjs";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 && args[i + 1] ? args[i + 1] : d; };
const cfg = JSON.parse(readFileSync(join(root, "verify", "corpus.json"), "utf8"));
const corpusDir = join(root, ".corpus");
const dirOf = (r) => join(corpusDir, r.name.replace("/", "_"));
const git = (cwd, ...a) => spawnSync("git", a, { cwd, encoding: "utf8" });

function fetchAll() {
  mkdirSync(corpusDir, { recursive: true });
  let bad = 0;
  for (const r of cfg.repos) {
    const d = dirOf(r);
    if (!existsSync(join(d, ".git"))) {
      mkdirSync(d, { recursive: true });
      git(d, "init", "-q"); git(d, "remote", "add", "origin", r.url);
      const sparse = !(r.paths.length === 1 && r.paths[0] === ".");
      const f = git(d, "fetch", "-q", "--depth", "1", ...(sparse ? ["--filter=blob:none"] : []), "origin", r.commit);
      if (f.status !== 0) { console.log(`FAIL fetch ${r.name}: ${f.stderr.trim()}`); bad++; continue; }
      if (sparse) git(d, "sparse-checkout", "set", "--cone", ...r.paths);
      const c = git(d, "checkout", "-q", "FETCH_HEAD");
      if (c.status !== 0) { console.log(`FAIL checkout ${r.name}: ${c.stderr.trim()}`); bad++; continue; }
    }
    const head = git(d, "rev-parse", "HEAD").stdout.trim();
    const ok = head === r.commit;
    if (!ok) bad++;
    console.log(`${ok ? "ok  " : "FAIL"} ${r.name} @ ${head.slice(0, 7)} (pinned ${r.commit.slice(0, 7)})`);
  }
  return bad ? 1 : 0;
}

function frontendFiles(r) {
  const out = []; const ext = new Set(cfg.extensions.map((e) => "." + e)); const skip = new Set(cfg.skipDirs);
  const walk = (d) => { for (const n of readdirSync(d)) { if (skip.has(n)) continue; const p = join(d, n); const s = statSync(p); if (s.isDirectory()) walk(p); else if (ext.has(extname(n))) out.push(p); } };
  for (const p of r.paths) { const d = join(dirOf(r), p); if (existsSync(d)) walk(d); }
  return out;
}

if (args.includes("--fetch")) process.exit(fetchAll());
const tasteFile = opt("--taste", join(root, "taste.md"));
const taste = readFileSync(tasteFile, "utf8");
const only = opt("--rule", null);
const rules = rows(taste).filter((r) => r.method === "grep" && (!only || r.id === only)).map((r) => ({ ...r, re: compile(patternOf(r.check)), clears: clearsOf(r.check).map((c) => ({ ...c, re: compile(c.pattern) })), gate: gateOf(r.check) })).map((r) => ({ ...r, gateRe: r.gate ? compile(r.gate) : null }));
for (const r of cfg.repos) if (!existsSync(join(dirOf(r), ".git"))) { console.error(`missing ${r.name}; run: node scripts/corpus-sweep.mjs --fetch`); process.exit(2); }

const hits = []; const fileCount = {};
for (const repo of cfg.repos) {
  const files = frontendFiles(repo); fileCount[repo.name] = files.length;
  const texts = files.map((f) => ({ f: relative(dirOf(repo), f), lines: readFileSync(f, "utf8").split("\n") }));
  for (const rule of rules) {
    const projectCleared = rule.clears.filter((c) => c.scope === "project").some((c) => texts.some((t) => t.lines.some((l) => c.re.test(l))));
    const gated = rule.gateRe && !texts.some((t) => t.lines.some((l) => rule.gateRe.test(l)));
    for (const t of texts) {
      const fileCleared = rule.clears.filter((c) => c.scope === "file").some((c) => t.lines.some((l) => c.re.test(l)));
      t.lines.forEach((line, i) => {
        if (line.length > 2000 || !rule.re.test(line)) return;
        const cleared = gated || projectCleared || fileCleared || rule.clears.filter((c) => c.scope === "line").some((c) => c.re.test(line));
        hits.push({ rule: rule.id, repo: repo.name, file: t.f, line: i + 1, text: line.trim().slice(0, 220), cleared });
      });
    }
  }
}
const outJson = opt("--json", null);
if (outJson) writeFileSync(outJson, JSON.stringify({ taste: tasteFile, commits: cfg.repos.map((r) => [r.name, r.commit]), hits }, null, 1));

const short = (n) => n.split("/")[1].replace("open-react-template", "cruip").replace("Astro-boilerplate", "astro-bp").replace("tailwindcss.com", "tw-site").replace("taxonomy", "taxon");
const md = args.includes("--md");
const head = ["Rule", ...cfg.repos.map((r) => short(r.name)), "Files", "Reported", "Cleared"];
const table = [];
for (const rule of rules) {
  const mine = hits.filter((h) => h.rule === rule.id);
  const rep = mine.filter((h) => !h.cleared);
  const cells = cfg.repos.map((r) => { const m = rep.filter((h) => h.repo === r.name); return m.length ? `${new Set(m.map((h) => h.file)).size}f/${m.length}` : "-"; });
  table.push([rule.id, ...cells, String(new Set(rep.map((h) => h.repo + h.file)).size), String(rep.length), String(mine.length - rep.length)]);
}
console.log(`corpus: ${cfg.repos.map((r) => `${r.name}@${r.commit.slice(0, 7)} (${fileCount[r.name]} files)`).join(", ")}`);
console.log(`rules from: ${tasteFile}`);
if (md) { console.log(`| ${head.join(" | ")} |\n|${head.map(() => "---").join("|")}|`); table.forEach((r) => console.log(`| ${r.join(" | ")} |`)); }
else { console.log(head.join("\t")); table.forEach((r) => console.log(r.join("\t"))); }
const samples = Number(opt("--samples", "0"));
if (samples) for (const rule of rules) {
  const rep = hits.filter((h) => h.rule === rule.id && !h.cleared);
  if (!rep.length) continue;
  console.log(`\n${rule.id} ${rule.rule.slice(0, 60)} (${rep.length} reported)`);
  const step = Math.max(1, Math.floor(rep.length / samples));
  rep.filter((_, i) => i % step === 0).slice(0, samples).forEach((h) => console.log(`  ${short(h.repo)} ${h.file}:${h.line}: ${h.text.slice(0, 160)}`));
}
