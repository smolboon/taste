#!/usr/bin/env node
// Structure check for taste.md. Zero dependencies (Node >= 18).
//   node scripts/check-outline.mjs              check taste.md + CREDITS.md
//   node scripts/check-outline.mjs --self-test  negative controls: each mutation below must make the check fail
// Checks: sections 1-11 in order (11 = credits and license notices), rules-table header, credit needles,
// design-rule IDs use R-nnn (a T-nnn id in taste.md would clash with task IDs).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..");

const HEADINGS = [
  /^## 1\. START HERE/m, /^## 2\. Always-on rules and precedence/m, /^## 3\. Brief and project context/m,
  /^## 4\. Modes/m, /^## 5\. Build playbook/m, /^## 6\. Visual system defaults/m, /^## 7\. Refine moves/m,
  /^## 8\. Slop and quality rules/m, /^## 9\. Critique and audit protocol/m,
  /^## 10\. Verify before you call it done/m, /^## 11\. Credits and license notices/m,
];
const TABLE = /^\| ID \| Rule \| Look for \| Check \| Method \| Severity \| Fix \|$/m;
const NEEDLES = [
  ["taste", "pbakaus/impeccable"], ["taste", "Apache-2.0"], ["taste", "elayadesign/ai-design-skills"],
  ["taste", "MIT"], ["taste", "Leonxlnx/taste-skill"], ["taste", "No AGPL, noncommercial or use-restricted"],
  ["credits", "pbakaus/impeccable@bd7958fb"], ["credits", "elayadesign/ai-design-skills@456d9e0"],
  ["credits", "licenses/Apache-2.0.txt"],
];
const BAD_ID = /\bT-\d{3}\b/;                       // task-ID shape inside the deliverable
const BAD_ID_IN_TABLE = /^\| (?!R-\d{3} \|)(?!ID \|)(?!---)[A-Z]+-\d+ \|/m;

export function evaluate(taste, credits) {
  const fails = [];
  const order = HEADINGS.map((re) => taste.search(re));
  HEADINGS.forEach((re, i) => { if (order[i] < 0) fails.push(`missing heading ${re.source}`); });
  if (order.every((p) => p >= 0) && order.some((p, i) => i && p < order[i - 1])) fails.push("headings out of order");
  if (!TABLE.test(taste)) fails.push("missing rules-table header");
  for (const [where, needle] of NEEDLES) if (!(where === "taste" ? taste : credits).includes(needle)) fails.push(`${where} lacks: ${needle}`);
  if (BAD_ID.test(taste)) fails.push("taste.md contains a T-nnn id (rules must be R-nnn)");
  if (BAD_ID_IN_TABLE.test(taste)) fails.push("rules table has a row id that is not R-nnn");
  return fails;
}

function swap(text, a, b, c) {
  const ia = text.search(a), ib = text.search(b), ic = text.search(c);
  return text.slice(0, ia) + text.slice(ib, ic) + text.slice(ia, ib) + text.slice(ic);
}

function selfTest(taste, credits) {
  const mutations = {
    "drop section 8 heading": [taste.replace(/^## 8\. .*$/m, ""), credits],
    "swap sections 3 and 4": [swap(taste, /^## 3\. /m, /^## 4\. /m, /^## 5\. /m), credits],
    "drop rules-table header": [taste.replace(new RegExp(TABLE.source, "gm"), "| x |"), credits], // every §8.x table carries the header
    "remove MIT from taste.md": [taste.replaceAll("MIT", "M-I-T"), credits],
    "remove impeccable pin from credits": [taste, credits.replace("pbakaus/impeccable@bd7958fb", "x")],
    "add a T-007 rule id": [taste + "\n| T-007 | x | x | x | grep | P2 | x |\n", credits],
  };
  let ok = evaluate(taste, credits).length === 0;
  console.log(`self-test baseline: ${ok ? "passes (ok)" : "FAILS (unexpected)"}`);
  for (const [name, [t, c]] of Object.entries(mutations)) {
    const f = evaluate(t, c);
    const good = f.length > 0;
    ok &&= good;
    console.log(`self-test mutation "${name}": ${good ? "rejected (ok)" : "NOT rejected (bad)"}`);
  }
  return ok ? 0 : 1;
}

const taste = readFileSync(join(root, "taste.md"), "utf8");
const credits = readFileSync(join(root, "CREDITS.md"), "utf8");
if (process.argv[2] === "--self-test") process.exit(selfTest(taste, credits));
const fails = evaluate(taste, credits);
fails.forEach((f) => console.log(`MISS ${f}`));
console.log(fails.length ? `FAIL: ${fails.length} problem(s)` : "PASS: outline, credits and rule-ID format ok");
process.exit(fails.length ? 1 : 0);
