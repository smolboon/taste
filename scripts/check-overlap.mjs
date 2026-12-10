#!/usr/bin/env node
// Verbatim-overlap check: taste.md must not share a run of N or more consecutive words with any upstream markdown.
// Zero dependencies (Node >= 18).
//   node scripts/check-overlap.mjs [--upstream .upstream] [--n 8]   (run scripts/fetch-upstream.sh first)
//   node scripts/check-overlap.mjs --self-test                      (needs no upstream; plants copied text)
// Words = lowercase [a-z0-9]+ tokens, so punctuation, case and markdown syntax cannot hide a copy.
// The "## Credits" section is excluded: it must name the sources and may quote their names and licenses.
// Limits (honest): this catches verbatim runs, not close paraphrase; a run of N-1 words passes.
import { readFileSync, readdirSync, statSync, mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { join, relative } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const words = (t) => t.toLowerCase().match(/[a-z0-9]+/g) ?? [];
const INFO_K = 5; // runs of at least this many words are reported for information

export function stripCredits(text) {
  const i = text.search(/^## Credits\b/m);
  return i < 0 ? text : text.slice(0, i);
}

function mdFiles(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    if (name === ".git" || name === "node_modules") continue;
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) out.push(...mdFiles(p));
    else if (/\.(md|mdx)$/i.test(name)) out.push(p);
  }
  return out;
}

/** Longest shared runs between `tw` (taste words) and upstream docs. Returns [{file, start, len}] for runs >= minLen. */
export function sharedRuns(tw, docs, minLen) {
  const grams = new Map(); // k-gram -> first file
  for (const [file, text] of docs) {
    const w = words(text);
    for (let i = 0; i + minLen <= w.length; i++) {
      const g = w.slice(i, i + minLen).join(" ");
      if (!grams.has(g)) grams.set(g, file);
    }
  }
  const runs = [];
  let cur = null;
  for (let i = 0; i + minLen <= tw.length; i++) {
    const file = grams.get(tw.slice(i, i + minLen).join(" "));
    if (file) {
      if (cur && cur.end === i - 1 + 0) { cur.end = i; } else { cur = { file, start: i, end: i }; runs.push(cur); }
    } else cur = null;
  }
  return runs.map((r) => ({ file: r.file, start: r.start, len: r.end - r.start + minLen }));
}

const CREDITS_MAX_BYTES = 4000; // anything after "## Credits" is not compared, so keep that section small

function evaluate(tasteText, docs, n) {
  const tw = words(stripCredits(tasteText));
  const fails = sharedRuns(tw, docs, n);
  const info = sharedRuns(tw, docs, INFO_K);
  const longest = info.reduce((m, r) => Math.max(m, r.len), 0);
  return { fails, longest, tw };
}

function selfTest() {
  const dir = mkdtempSync(join(tmpdir(), "taste-overlap-"));
  const upstream = "Never place competing calls to action above the fold because visitors stall when they cannot tell which step comes first on the page.";
  const docs = [[join(dir, "up.md"), upstream]];
  const cases = [
    ["8-word verbatim run is rejected", "Intro. never place competing calls to action above the fold. Outro words here.", true],
    ["same run, different case and punctuation is rejected", "NEVER place competing calls-to-action: above the fold!", true],
    ["7-word run is allowed (threshold is 8)", "Intro words. never place competing calls to action above. Totally different ending.", false],
    ["unrelated text is allowed", "Pick one primary action and keep every other control visually quieter.", false],
    ["copy inside the Credits section is ignored", "Body is original.\n\n## Credits\nnever place competing calls to action above the fold because visitors stall", false],
  ];
  let ok = true;
  for (const [name, text, shouldFail] of cases) {
    const { fails } = evaluate(text, docs, 8);
    const good = (fails.length > 0) === shouldFail;
    ok &&= good;
    console.log(`self-test ${name}: ${good ? "ok" : "WRONG"}`);
  }
  rmSync(dir, { recursive: true, force: true });
  return ok ? 0 : 1;
}

const args = process.argv.slice(2);
if (args.includes("--self-test")) process.exit(selfTest());
const opt = (name, dflt) => (args.includes(name) ? args[args.indexOf(name) + 1] : dflt);
const upstreamDir = opt("--upstream", join(root, ".upstream"));
const n = Number(opt("--n", "8"));

let dirs;
try {
  dirs = ["ai-design-skills", "impeccable"].map((d) => join(upstreamDir, d));
  dirs.forEach((d) => statSync(d));
} catch {
  console.error(`FAIL: upstream clones not found under ${upstreamDir}. Run: scripts/fetch-upstream.sh`);
  process.exit(1);
}
const taste = readFileSync(join(root, "taste.md"), "utf8");
let bad = 0;
const creditsBytes = Buffer.byteLength(taste.slice(taste.search(/^## Credits\b/m) >= 0 ? taste.search(/^## Credits\b/m) : taste.length));
if (creditsBytes > CREDITS_MAX_BYTES) { console.log(`  CREDITS section is ${creditsBytes} bytes (> ${CREDITS_MAX_BYTES}); it is excluded from the comparison, so it must stay small`); bad++; }
for (const d of dirs) {
  const files = mdFiles(d);
  if (files.length === 0) { console.error(`FAIL: no markdown under ${d}`); process.exit(1); }
  const docs = files.map((f) => [relative(upstreamDir, f), readFileSync(f, "utf8")]);
  const { fails, longest, tw } = evaluate(taste, docs, n);
  console.log(`${relative(upstreamDir, d)}: ${files.length} upstream md files, ${tw.length} taste words checked, longest shared run ${longest >= INFO_K ? longest : `<${INFO_K}`} words, runs >= ${n}: ${fails.length}`);
  for (const f of fails) { console.log(`  OVERLAP ${f.len} words at taste word ${f.start}: "${tw.slice(f.start, f.start + Math.min(f.len, 14)).join(" ")}..." also in ${f.file}`); bad++; }
}
console.log(bad ? `FAIL: ${bad} verbatim run(s) of ${n}+ words` : `PASS: no shared run of ${n}+ words with either upstream`);
process.exit(bad ? 1 : 0);
