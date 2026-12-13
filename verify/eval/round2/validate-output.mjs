#!/usr/bin/env node
// Checks one raw agent output against its pack and taste.md. Reports problems; it never edits the output (score.mjs reads the unedited file).
//   node verify/eval/round2/validate-output.mjs --pack .corpus/eval2-packs/<page>.txt <output.json>
//   node verify/eval/round2/validate-output.mjs --self-test
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { rows } from "../../../scripts/rules-lib.mjs";
const root = join(fileURLToPath(new URL(".", import.meta.url)), "..", "..", "..");
const RULES = Object.fromEntries(rows(readFileSync(join(root, "taste.md"), "utf8")).map((r) => [r.id, r.method]));
export function packIndex(text) {
  const files = {}; let cur = null;
  for (const line of text.split("\n")) { const m = line.match(/^=== FILE (.+?) \((\d+) lines\) ===$/); if (m) { cur = m[1]; files[cur] = { lines: Number(m[2]), text: {} }; continue; } const n = line.match(/^(\d+)\| ?(.*)$/); if (cur && n) files[cur].text[Number(n[1])] = n[2]; }
  return { page: (text.match(/^# Page pack (\S+)/) ?? [])[1], files };
}
export function validate(out, pack) {
  const problems = [], warnings = [];
  if (!out || typeof out !== "object" || !Array.isArray(out.items)) return { problems: ["not an object with an items array"], warnings };
  if (out.page !== pack.page) problems.push(`page is ${JSON.stringify(out.page)}, the pack is ${pack.page}`);
  for (const k of ["candidates", "limits"]) if (!(k in out)) warnings.push(`no ${k} field`);
  out.items.forEach((it, i) => {
    const w = (m) => problems.push(`items[${i}] ${m}`);
    if (!(it.rule in RULES)) return w(`rule ${JSON.stringify(it.rule)} is not a rule in taste.md`);
    if (it.method !== RULES[it.rule]) warnings.push(`items[${i}] ${it.rule} says method ${it.method}, taste.md says ${RULES[it.rule]}`);
    const f = pack.files[it.file]; if (!f) return w(`file ${JSON.stringify(it.file)} is not in the pack`);
    if (!Number.isInteger(it.line) || it.line < 1 || it.line > f.lines) return w(`line ${it.line} is outside ${it.file} (1..${f.lines})`);
    const q = String(it.quote ?? "").trim().slice(0, 40).toLowerCase(), src = (f.text[it.line] ?? "").toLowerCase();
    if (q && !src.includes(q.slice(0, 20))) warnings.push(`items[${i}] quote does not appear at ${it.file}:${it.line}`);
    if (!it.why) warnings.push(`items[${i}] has no why`);
  });
  return { problems, warnings };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.includes("--self-test")) {
    const pack = packIndex("# Page pack T\n\n=== FILE a.css (2 lines) ===\n1| .a { outline: none; }\n2| .b { color: red; }\n"); let ok = true;
    const t = (n, c) => { ok &&= c; console.log(`self-test ${n}: ${c ? "ok" : "WRONG"}`); };
    const good = { page: "T", items: [{ rule: "R-002", method: RULES["R-002"], file: "a.css", line: 1, quote: ".a { outline: none; }", why: "x" }], candidates: {}, limits: "" };
    t("a well-formed output has no problems", validate(good, pack).problems.length === 0 && validate(good, pack).warnings.length === 0);
    t("a wrong page, unknown rule, foreign file and out-of-range line are all problems", validate({ ...good, page: "U", items: [{ ...good.items[0], rule: "R-999" }, { ...good.items[0], file: "b.css" }, { ...good.items[0], line: 3 }] }, pack).problems.length === 4);
    t("a quote that is not at the line is a warning, not a problem", validate({ ...good, items: [{ ...good.items[0], quote: "something else entirely here" }] }, pack).warnings.length === 1);
    process.exit(ok ? 0 : 1);
  }
  const pi = process.argv.indexOf("--pack"), pack = packIndex(readFileSync(process.argv[pi + 1], "utf8")), file = process.argv.filter((a, i) => i > 1 && i !== pi && i !== pi + 1 && !a.startsWith("--")).at(-1);
  let out; try { out = JSON.parse(readFileSync(file, "utf8")); } catch (e) { console.error(`${file}: not valid JSON (${e.message}); save the agent's reply unedited and note it`); process.exit(1); }
  const r = validate(out, pack); console.log(`${file}: ${out.items?.length ?? 0} items, ${r.problems.length} problems, ${r.warnings.length} warnings`);
  for (const p of r.problems) console.log("  PROBLEM " + p); for (const w of r.warnings.slice(0, 20)) console.log("  warning " + w);
  process.exit(r.problems.length ? 1 : 0);
}
