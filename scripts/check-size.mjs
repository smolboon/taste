#!/usr/bin/env node
// Size report for taste.md. Report only: the owner removed every size cap (2026-12-10, D-011).
// Size is never a reason to fail CI or to cut content. Zero dependencies (Node >= 18).
// Usage: node scripts/check-size.mjs [file]      prints bytes; always exits 0 when the file exists
//        node scripts/check-size.mjs --self-test  proves a very large file still exits 0
import { statSync, mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

export function report(bytes) {
  return `${bytes} bytes (${(bytes / 1000).toFixed(2)} KB, 1 KB = 1000 bytes) · report only, no cap`;
}

function check(file) {
  console.log(`${file}: ${report(statSync(file).size)}`);
  return 0;
}

function selfTest() {
  const dir = mkdtempSync(join(tmpdir(), "taste-size-"));
  const self = fileURLToPath(import.meta.url);
  let ok = true;
  for (const size of [10, 70_001, 250_000]) {
    const f = join(dir, `s${size}.md`);
    writeFileSync(f, "x".repeat(size));
    const r = spawnSync(process.execPath, [self, f], { encoding: "utf8" });
    const pass = r.status === 0 && r.stdout.includes(`${size} bytes`);
    ok &&= pass;
    console.log(`self-test ${size} bytes -> exit ${r.status}, reported ${pass ? "ok" : "MISMATCH"}`);
  }
  const missing = spawnSync(process.execPath, [self, join(dir, "nope.md")], { encoding: "utf8" });
  ok &&= missing.status !== 0;
  console.log(`self-test missing file -> exit ${missing.status} (want non-zero) ${missing.status !== 0 ? "ok" : "MISMATCH"}`);
  rmSync(dir, { recursive: true, force: true });
  return ok ? 0 : 1;
}

const args = process.argv.slice(2);
if (args.includes("--self-test")) process.exit(selfTest());
const file = args[0] ?? join(fileURLToPath(new URL(".", import.meta.url)), "..", "taste.md");
try { process.exit(check(file)); } catch (e) { console.error(`FAIL: cannot read ${file}: ${e.message}`); process.exit(1); }
