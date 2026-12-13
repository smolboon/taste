#!/usr/bin/env node
// Builds, from the pinned checkouts and the committed round-2 files, (1) the second-reader packet and (2) the nine blind-agent folders,
// and checks them against inputs.json. It never starts an agent.
//   node verify/eval/round2/build-packets.mjs --manifest                  write inputs.json (sha256 of every input)
//   node verify/eval/round2/build-packets.mjs --reader DIR                the second-reader packet (no labels in it)
//   node verify/eval/round2/build-packets.mjs --agents DIR [--check]      one folder per page: RUNBOOK.md, prompt.md, taste.md, pack.txt
import { readFileSync, writeFileSync, mkdirSync, existsSync, copyFileSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
const here = fileURLToPath(new URL(".", import.meta.url)), root = join(here, "..", "..", "..");
const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : undefined; };
const sha = (b) => createHash("sha256").update(b).digest("hex");
const { pages, set } = JSON.parse(readFileSync(join(here, "pages.json"), "utf8"));
const labels = JSON.parse(readFileSync(join(here, "labels.json"), "utf8")), hits = JSON.parse(readFileSync(join(here, "hits.json"), "utf8"));
const packPath = (p) => join(root, ".corpus", `${set}-packs`, `${p.id}.txt`);
const partA = () => { const t = readFileSync(join(here, "runbook.md"), "utf8"); return t.slice(t.indexOf("<!-- AGENT-START -->") + 21, t.indexOf("<!-- AGENT-END -->")).trim() + "\n"; };
const fixed = () => ({ "taste.md": sha(readFileSync(join(root, "taste.md"))), "prompt.md": sha(readFileSync(join(here, "prompt.md"))), "RUNBOOK.md (Part A)": sha(partA()), "hits.json": sha(readFileSync(join(here, "hits.json"))), "reader-instructions.md": sha(readFileSync(join(here, "reader-instructions.md"))) });
const key = (h) => `${h.page}|${h.rule}|${h.file}:${h.line}`;
const needPacks = () => { for (const p of pages) if (!existsSync(packPath(p))) { console.error(`missing ${packPath(p)}: run corpus-sweep --fetch --set ${set} and build-packs.mjs --dir verify/eval/round2 first`); process.exit(1); } };

if (process.argv.includes("--manifest")) {
  needPacks();
  const m = { _note: "sha256 of every input a round-2 run or the second reader gets. Regenerate with build-packets.mjs --manifest; `--agents DIR --check` compares against it.", labelsTasteSha256: labels.tasteSha256, files: fixed(), packs: Object.fromEntries(pages.map((p) => [p.id, sha(readFileSync(packPath(p)))])) };
  writeFileSync(join(here, "inputs.json"), JSON.stringify(m, null, 1) + "\n"); console.log("wrote inputs.json");
}
const man = existsSync(join(here, "inputs.json")) ? JSON.parse(readFileSync(join(here, "inputs.json"), "utf8")) : null;
function checkInputs() {
  const bad = []; if (!man) return ["inputs.json missing"];
  if (man.labelsTasteSha256 !== labels.tasteSha256) bad.push("inputs.json and labels.json record different taste.md hashes");
  if (sha(readFileSync(join(root, "taste.md"))) !== labels.tasteSha256) bad.push(`taste.md is ${sha(readFileSync(join(root, "taste.md")))}, the labels were written against ${labels.tasteSha256}`);
  for (const [k, v] of Object.entries(fixed())) if (man.files[k] !== v) bad.push(`${k} differs from inputs.json`);
  for (const p of pages) if (existsSync(packPath(p)) && sha(readFileSync(packPath(p))) !== man.packs[p.id]) bad.push(`pack ${p.id} differs from inputs.json`);
  return bad;
}
const rd = arg("--reader");
if (rd) {
  needPacks(); const out = resolve(rd); rmSync(out, { recursive: true, force: true }); mkdirSync(join(out, "packs"), { recursive: true });
  copyFileSync(join(root, "taste.md"), join(out, "taste.md")); copyFileSync(join(here, "reader-instructions.md"), join(out, "README.md"));
  for (const p of pages) copyFileSync(packPath(p), join(out, "packs", `${p.id}.txt`));
  writeFileSync(join(out, "hit-sheet.tsv"), "key\tpage\trule\tfile\tline\ttext\n" + hits.map((h) => [key(h), h.page, h.rule, h.file, h.line, String(h.text).replace(/[\t\n\r]+/g, " ").trim()].join("\t")).join("\n") + "\n");
  writeFileSync(join(out, "reader-labels.template.json"), JSON.stringify({ reader: "", minutes: null, tasteSha256: labels.tasteSha256, hits: Object.fromEntries(hits.map((h) => [key(h), ""])), items: [], notes: "" }, null, 1) + "\n");
  writeFileSync(join(out, "check-my-file.mjs"), `// Checks reader-labels.json for completeness. Usage: node check-my-file.mjs reader-labels.json
import { readFileSync } from "node:fs";
const f = JSON.parse(readFileSync(process.argv[2] ?? "reader-labels.json", "utf8")), sheet = readFileSync(new URL("./hit-sheet.tsv", import.meta.url), "utf8").trim().split("\\n").slice(1).map((l) => l.split("\\t")[0]);
const sha = ${JSON.stringify(labels.tasteSha256)}; const bad = [];
if (f.tasteSha256 !== sha) bad.push("tasteSha256 was changed; it must stay " + sha);
if (!String(f.reader ?? "").trim()) bad.push("reader is empty"); if (!Number(f.minutes) > 0) bad.push("minutes is empty");
const empty = sheet.filter((k) => !["TP", "FP", "unsure"].includes(f.hits?.[k])); if (empty.length) bad.push(empty.length + " hits have no verdict (TP, FP or unsure), first: " + empty[0]);
const extra = Object.keys(f.hits ?? {}).filter((k) => !sheet.includes(k)); if (extra.length) bad.push(extra.length + " unknown hit keys, first: " + extra[0]);
(f.items ?? []).forEach((it, i) => { if (!(it.page && /^R-\\d{3}$/.test(it.rule ?? "") && it.file && Number(it.line) > 0)) bad.push("items[" + i + "] needs page, rule (R-nnn), file and a line number"); });
console.log(bad.length ? "NOT READY:\\n  " + bad.join("\\n  ") : "ready: " + sheet.length + " hits judged, " + (f.items ?? []).length + " extra items");
process.exit(bad.length ? 1 : 0);
`);
  const files = ["README.md", "taste.md", "hit-sheet.tsv", "reader-labels.template.json", "check-my-file.mjs", ...pages.map((p) => `packs/${p.id}.txt`)];
  writeFileSync(join(out, "SHA256SUMS"), files.map((f) => `${sha(readFileSync(join(out, f)))}  ${f}`).join("\n") + "\n");
  console.log(`reader packet: ${out} (${files.length} files; no labels, no verify/ directory, no detector output)`);
}
const ag = arg("--agents");
if (ag) {
  const out = resolve(ag);
  if (!process.argv.includes("--check")) {
    needPacks(); mkdirSync(out, { recursive: true });
    for (const p of pages) { const d = join(out, p.id); mkdirSync(d, { recursive: true });
      copyFileSync(join(root, "taste.md"), join(d, "taste.md")); copyFileSync(join(here, "prompt.md"), join(d, "prompt.md")); copyFileSync(packPath(p), join(d, "pack.txt")); writeFileSync(join(d, "RUNBOOK.md"), partA()); }
    console.log(`agent folders built under ${out}: ${pages.map((p) => p.id).join(", ")} (nothing was started)`);
  }
  const bad = checkInputs(); for (const p of pages) { const d = join(out, p.id); for (const [f, want] of [["taste.md", man?.files["taste.md"]], ["prompt.md", man?.files["prompt.md"]], ["pack.txt", man?.packs[p.id]], ["RUNBOOK.md", man?.files["RUNBOOK.md (Part A)"]]]) if (!existsSync(join(d, f)) || sha(readFileSync(join(d, f))) !== want) bad.push(`${p.id}/${f} is missing or differs from inputs.json`); }
  if (bad.length) { console.error("input check FAILED:\n  " + bad.join("\n  ")); process.exit(1); } console.log("input check passed: every folder matches inputs.json and taste.md matches the labels");
}
