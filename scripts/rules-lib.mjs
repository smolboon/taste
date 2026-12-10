// Shared §8 parsing and matching, used by check-rules.mjs and corpus-sweep.mjs. Zero dependencies.
// A grep rule's Check cell starts with the pattern as its first code span (`\|` inside a table cell means `|`).
// It may then declare a clearing pattern, which turns a raw hit into "cleared" (not reported):
//   cleared on the same line by `...`      the line itself also matches
//   cleared in the same file by `...`      any line of the same file matches
//   cleared anywhere in the project by `...` any frontend file of the repo matches
// and may declare a gate: "applies only when the project contains `...`" (skipped when no line of the project matches).
export const METHODS = new Set(["grep", "measure", "judge"]);
export const SEV = new Set(["P0", "P1", "P2", "P3"]);
export const SCOPES = { "on the same line": "line", "in the same file": "file", "anywhere in the project": "project" };

export function section8(taste) {
  const i = taste.search(/^## 8\. /m), j = taste.search(/^## 9\. /m);
  return i < 0 || j < 0 ? "" : taste.slice(i, j);
}
const splitCells = (row) => row.replace(/^\|/, "").replace(/\|\s*$/, "").split(/(?<!\\)\|/).map((c) => c.trim());
export function rows(taste) {
  return section8(taste).split("\n").filter((l) => /^\| R-\d+ \|/.test(l)).map((l) => {
    const c = splitCells(l);
    return { line: l, cells: c, id: c[0], rule: c[1] ?? "", look: c[2] ?? "", check: c[3] ?? "", method: (c[4] ?? "").replace(/`/g, ""), sev: c[5], fix: c[6] ?? "", ban: /^`\[ban\]`/.test(c[1] ?? ""), never: /No exceptions/.test(c[1] ?? "") };
  });
}
const unesc = (s) => s.replace(/\\\|/g, "|");
export function patternOf(check) {
  const m = check.match(/^`([^`]+)`/);
  return m ? unesc(m[1]) : null;
}
export function clearsOf(check) {
  return [...check.matchAll(/cleared (on the same line|in the same file|anywhere in the project) by `([^`]+)`/g)].map((m) => ({ scope: SCOPES[m[1]], pattern: unesc(m[2]) }));
}
// "applies only when the project contains `...`": the rule is skipped for projects with no such line.
export function gateOf(check) {
  const m = check.match(/applies only when the project contains `([^`]+)`/);
  return m ? unesc(m[1]) : null;
}
export const compile = (p) => new RegExp(p, "iu");
