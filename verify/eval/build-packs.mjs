#!/usr/bin/env node
// Builds one input pack per eval page: the page source with line numbers, nothing else. taste.md and prompt.md are given beside it.
//   node verify/eval/build-packs.mjs [--out DIR]   (default .corpus/eval-packs; needs corpus-sweep --fetch --set eval)
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
const root = join(fileURLToPath(new URL(".", import.meta.url)), "..", "..");
const i = process.argv.indexOf("--out"); const out = i > 0 ? process.argv[i + 1] : join(root, ".corpus", "eval-packs");
const { pages } = JSON.parse(readFileSync(join(root, "verify", "eval", "pages.json"), "utf8"));
const glob = (g) => new RegExp("^" + g.split("**/").map((s) => s.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, "[^/]*")).join("(?:.*/)?") + "$");
const walk = (d, acc = []) => { for (const f of readdirSync(d)) { if (f === ".git" || f === "node_modules") continue; const p = join(d, f); statSync(p).isDirectory() ? walk(p, acc) : acc.push(p); } return acc; };
export function packFiles(page) {
  const base = join(root, ".corpus", page.repo.replace("/", "_"));
  const all = walk(base).map((p) => relative(base, p)).sort();
  const seen = new Set(), files = [];
  for (const g of page.files) { const re = glob(g); const m = all.filter((f) => re.test(f) && !/\.(spec|test)\./.test(f)); if (!m.length) throw new Error(`${page.id}: no file matches ${g}`); for (const f of m) if (!seen.has(f)) { seen.add(f); files.push(f); } }
  return { base, files };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  mkdirSync(out, { recursive: true });
  const cfg = JSON.parse(readFileSync(join(root, "verify", "corpus.json"), "utf8"));
  const pin = Object.fromEntries(cfg.sets.eval.map((r) => [r.name, r.commit]));
  for (const page of pages) {
    const { base, files } = packFiles(page);
    let s = `# Page pack ${page.id}\n# Source: ${page.repo} @ ${pin[page.repo]}. ${files.length} files. Each line is "<line number>| <source>".\n`;
    for (const f of files) { const lines = readFileSync(join(base, f), "utf8").split("\n"); s += `\n=== FILE ${f} (${lines.length} lines) ===\n` + lines.map((l, k) => `${k + 1}| ${l}`).join("\n") + "\n"; }
    writeFileSync(join(out, `${page.id}.txt`), s);
    console.log(`${page.id}: ${files.length} files, ${s.length} chars`);
  }
}
