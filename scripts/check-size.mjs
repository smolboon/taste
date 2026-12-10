#!/usr/bin/env node
// Size check for taste.md. Zero dependencies (Node >= 18).
// Usage: node scripts/check-size.mjs [file]      exit 1 if file > hard ceiling
//        node scripts/check-size.mjs --self-test  proves the check fails above the ceiling
import { statSync, mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

// 1 KB = 1000 bytes (decimal, stricter than KiB).
export const TARGET_MIN = 45_000;
export const TARGET_MAX = 60_000;
export const CEILING = 70_000;

export function classify(bytes) {
  if (bytes > CEILING) return "fail";
  if (bytes < TARGET_MIN) return "under-target";
  if (bytes > TARGET_MAX) return "over-target";
  return "in-target";
}

function check(file) {
  const bytes = statSync(file).size;
  const state = classify(bytes);
  const kb = (bytes / 1000).toFixed(2);
  console.log(`${file}: ${bytes} bytes (${kb} KB) · target ${TARGET_MIN / 1000}-${TARGET_MAX / 1000} KB · ceiling ${CEILING / 1000} KB · ${state}`);
  if (state === "fail") {
    console.error(`FAIL: ${file} is ${bytes - CEILING} bytes over the ${CEILING / 1000} KB hard ceiling.`);
    return 1;
  }
  if (state !== "in-target") console.log(`note: ${state} (informational in Phases 1-4; must be in-target at release, Phase 5).`);
  return 0;
}

function selfTest() {
  const dir = mkdtempSync(join(tmpdir(), "taste-size-"));
  const self = fileURLToPath(import.meta.url);
  const cases = [
    ["at-ceiling", CEILING, 0],
    ["over-ceiling", CEILING + 1, 1],
  ];
  let ok = true;
  for (const [name, size, want] of cases) {
    const f = join(dir, `${name}.md`);
    writeFileSync(f, "x".repeat(size));
    const r = spawnSync(process.execPath, [self, f], { encoding: "utf8" });
    const pass = r.status === want;
    ok &&= pass;
    console.log(`self-test ${name}: ${size} bytes -> exit ${r.status} (want ${want}) ${pass ? "ok" : "MISMATCH"}`);
  }
  for (const [bytes, want] of [[1000, "under-target"], [TARGET_MIN, "in-target"], [TARGET_MAX, "in-target"], [TARGET_MAX + 1, "over-target"], [CEILING + 1, "fail"]]) {
    const got = classify(bytes);
    const pass = got === want;
    ok &&= pass;
    console.log(`self-test classify(${bytes}) = ${got} (want ${want}) ${pass ? "ok" : "MISMATCH"}`);
  }
  rmSync(dir, { recursive: true, force: true });
  return ok ? 0 : 1;
}

const args = process.argv.slice(2);
if (args[0] === "--self-test") process.exit(selfTest());
const file = args[0] ?? join(fileURLToPath(new URL(".", import.meta.url)), "..", "taste.md");
try {
  process.exit(check(file));
} catch (e) {
  console.error(`FAIL: cannot read ${file}: ${e.message}`);
  process.exit(1);
}
