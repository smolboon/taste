#!/usr/bin/env node
// Lists the §8.1 hits scanProject reports inside each eval page's pack files (input to make-labels.py). Needs the eval corpus.
//   node scripts/corpus-sweep.mjs --set eval --json .corpus/eval-sweep.json && node verify/eval/hits.mjs [--dir verify/eval/round2]   (round 2: set eval2, files .corpus/eval2-*.json)
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { packFiles } from "./build-packs.mjs";
const root = join(fileURLToPath(new URL(".", import.meta.url)), "..", "..");
const di = process.argv.indexOf("--dir");
const { pages, set = "eval" } = JSON.parse(readFileSync(join(root, di > 0 ? process.argv[di + 1] : "verify/eval", "pages.json"), "utf8"));
const d = JSON.parse(readFileSync(join(root, `.corpus/${set}-sweep.json`), "utf8"));
const out = [];
for (const p of pages) { const fs = new Set(packFiles(p).files); for (const h of d.hits) if (h.repo === p.repo && fs.has(h.file) && !h.cleared) out.push({ page: p.id, rule: h.rule, file: h.file, line: h.line, text: h.text }); }
writeFileSync(join(root, `.corpus/${set}-hits.json`), JSON.stringify(out, null, 1));
console.log(`${out.length} reported hits in pack files`);
