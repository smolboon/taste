#!/usr/bin/env node
// Phase 1 scaffold check: taste.md has every planned section heading, the rules-table header,
// and a credits block naming both sources and their licenses. Zero dependencies.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const taste = readFileSync(join(root, "taste.md"), "utf8");
const credits = readFileSync(join(root, "CREDITS.md"), "utf8");

const required = [
  /^## 1\. START HERE/m,
  /^## 2\. Always-on rules and precedence/m,
  /^## 3\. Brief and project context/m,
  /^## 4\. Modes/m,
  /^## 5\. Build playbook/m,
  /^## 6\. Visual system defaults/m,
  /^## 7\. Refine moves/m,
  /^## 8\. Slop and quality rules/m,
  /^## 9\. Critique and audit protocol/m,
  /^## 10\. Verify before you call it done/m,
  /^## 11\. Optional appendices/m,
  /^## 12\. Handoff log and changelog/m,
  /^## Credits/m,
  /^\| ID \| Rule \| Look for \| Check \| Method \| Severity \| Fix \|$/m,
];
const creditNeedles = [
  ["taste.md", taste, "pbakaus/impeccable"],
  ["taste.md", taste, "Apache-2.0"],
  ["taste.md", taste, "elayadesign/ai-design-skills"],
  ["taste.md", taste, "MIT"],
  ["taste.md", taste, "Leonxlnx/taste-skill"],
  ["taste.md", taste, "No AGPL, noncommercial or use-restricted"],
  ["CREDITS.md", credits, "pbakaus/impeccable@bd7958fb"],
  ["CREDITS.md", credits, "elayadesign/ai-design-skills@456d9e0"],
  ["CREDITS.md", credits, "licenses/Apache-2.0.txt"],
];

let fails = 0;
for (const re of required) {
  const ok = re.test(taste);
  if (!ok) fails++;
  console.log(`${ok ? "ok  " : "MISS"} taste.md heading/table: ${re.source}`);
}
for (const [file, text, needle] of creditNeedles) {
  const ok = text.includes(needle);
  if (!ok) fails++;
  console.log(`${ok ? "ok  " : "MISS"} ${file} contains: ${needle}`);
}
console.log(fails ? `FAIL: ${fails} missing` : "PASS: outline and credits complete");
process.exit(fails ? 1 : 0);
