#!/usr/bin/env node
// Corpus sweep for the §8 grep rules: shallow-clones pinned sources, runs every grep rule on their frontend files
// (markup, components, scripts and stylesheets; vendored and generated files skipped), and reports hits per rule per repo.
// Report only; it never fails on hit counts. Two sets live in verify/corpus.json: "tuning" and "heldout" (D-017).
//   node scripts/corpus-sweep.mjs --fetch [--set S]       clone or verify the pinned sources into .corpus/ (S: tuning, heldout, all)
//   node scripts/corpus-sweep.mjs [--set S] [--taste F]   table of files hit / reported hits per rule per repo (default set: tuning)
//   node scripts/corpus-sweep.mjs --samples 8             also print up to 8 reported hits per rule
//   node scripts/corpus-sweep.mjs --rule R-019 --samples 50
//   node scripts/corpus-sweep.mjs --json out.json         write every hit (set, rule, repo, file, line, text, cleared, why)
//   node scripts/corpus-sweep.mjs --md                    Markdown table (for CI step summaries)
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync, mkdirSync } from "node:fs";
import { join, relative, extname } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { rows, isGrep, isGenerated, scanProject } from "./rules-lib.mjs";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 && args[i + 1] ? args[i + 1] : d; };
const cfg = JSON.parse(readFileSync(join(root, "verify", "corpus.json"), "utf8"));
const setName = opt("--set", "tuning");
if (!["tuning", "heldout", "all"].includes(setName)) { console.error(`unknown set ${setName}`); process.exit(2); }
const repos = (setName === "all" ? ["tuning", "heldout"] : [setName]).flatMap((s) => cfg.sets[s].map((r) => ({ ...r, set: s })));
const corpusDir = join(root, ".corpus");
export const dirOf = (r) => join(corpusDir, r.name.replace("/", "_"));
const git = (cwd, ...a) => spawnSync("git", a, { cwd, encoding: "utf8" });

function fetchAll() {
  mkdirSync(corpusDir, { recursive: true });
  let bad = 0;
  for (const r of repos) {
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
    console.log(`${ok ? "ok  " : "FAIL"} ${r.set.padEnd(7)} ${r.name} @ ${head.slice(0, 7)} (pinned ${r.commit.slice(0, 7)})`);
  }
  return bad ? 1 : 0;
}

function projectTexts(r) {
  const out = []; const ext = new Set(cfg.extensions.map((e) => "." + e)); const skip = new Set(cfg.skipDirs); let generated = 0;
  const base = dirOf(r);
  const walk = (d) => { for (const n of readdirSync(d)) { if (skip.has(n)) continue; const p = join(d, n); const s = statSync(p);
    if (s.isDirectory()) walk(p);
    else if (ext.has(extname(n))) {
      const rel = relative(base, p);
      if ((r.exclude ?? []).some((x) => rel.startsWith(x))) { generated++; continue; }
      const text = readFileSync(p, "utf8");
      if (isGenerated(rel, text)) { generated++; continue; }
      out.push({ f: rel, lines: text.split("\n") });
    } } };
  for (const p of r.paths) { const d = join(base, p); if (existsSync(d)) walk(d); }
  return { texts: out, generated };
}

if (args.includes("--fetch")) process.exit(fetchAll());
const tasteFile = opt("--taste", join(root, "taste.md"));
const taste = readFileSync(tasteFile, "utf8");
const only = opt("--rule", null);
const rules = rows(taste).filter((r) => isGrep(r.method) && (!only || r.id === only));
for (const r of repos) if (!existsSync(join(dirOf(r), ".git"))) { console.error(`missing ${r.name}; run: node scripts/corpus-sweep.mjs --fetch --set ${setName}`); process.exit(2); }

const hits = []; const fileCount = {}; const genCount = {};
for (const repo of repos) {
  const { texts, generated } = projectTexts(repo); fileCount[repo.name] = texts.length; genCount[repo.name] = generated;
  for (const h of scanProject(rules, texts)) hits.push({ set: repo.set, repo: repo.name, ...h });
}
const outJson = opt("--json", null);
if (outJson) writeFileSync(outJson, JSON.stringify({ taste: tasteFile, set: setName, commits: repos.map((r) => [r.name, r.commit]), files: fileCount, hits }, null, 1));

const short = (n) => n.split("/")[1].replace("open-react-template", "cruip").replace("Astro-boilerplate", "astro-bp").replace("tailwindcss.com", "tw-site").replace("taxonomy", "taxon").replace("svelte-material-ui", "smui").replace("RTL-simple-CV", "rtl-cv");
const md = args.includes("--md");
const head = ["Rule", "Tier", ...repos.map((r) => short(r.name)), "Files", "Reported", "Cleared"];
const table = [];
for (const rule of rules) {
  const mine = hits.filter((h) => h.rule === rule.id);
  const rep = mine.filter((h) => !h.cleared);
  const cells = repos.map((r) => { const m = rep.filter((h) => h.repo === r.name); return m.length ? `${new Set(m.map((h) => h.file)).size}f/${m.length}` : "-"; });
  table.push([rule.id, rule.method.replace("grep-", ""), ...cells, String(new Set(rep.map((h) => h.repo + h.file)).size), String(rep.length), String(mine.length - rep.length)]);
}
console.log(`set: ${setName} · ${repos.map((r) => `${r.name}@${r.commit.slice(0, 7)} (${fileCount[r.name]} files, ${genCount[r.name]} vendored/generated skipped)`).join(", ")}`);
console.log(`rules from: ${relative(process.cwd(), tasteFile) || tasteFile}`);
if (md) { console.log(`\n| ${head.join(" | ")} |\n|${head.map(() => "---").join("|")}|`); table.forEach((r) => console.log(`| ${r.join(" | ")} |`)); }
else { console.log(head.join("\t")); table.forEach((r) => console.log(r.join("\t"))); }
const samples = Number(opt("--samples", "0"));
if (samples) for (const rule of rules) {
  const rep = hits.filter((h) => h.rule === rule.id && !h.cleared);
  if (!rep.length) continue;
  console.log(`\n${rule.id} ${rule.rule.slice(0, 60)} (${rep.length} reported)`);
  const step = Math.max(1, Math.floor(rep.length / samples));
  rep.filter((_, i) => i % step === 0).slice(0, samples).forEach((h) => console.log(`  ${short(h.repo)} ${h.file}:${h.line}: ${h.text.slice(0, 160)}`));
}
