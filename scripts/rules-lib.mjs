// Shared §8 parsing and matching, used by check-rules.mjs and corpus-sweep.mjs. Zero dependencies.
// A grep rule's Check cell starts with the pattern as its first code span (`\|` inside a table cell means `|`).
// It may then declare a clearing pattern, which turns a raw hit into "cleared" (not reported):
//   cleared on the same line by `...`      the line itself also matches
//   cleared in the same file by `...`      any line of the same file matches
//   cleared anywhere in the project by `...` any frontend file of the repo matches
// and may declare a gate: "applies only when the project contains `...`" (skipped when no line of the project matches).
// Comment lines never open a gate and never clear at file or project scope (an example in a doc comment is not shipped code).
// Grep rules come in two tiers (D-017): `grep-finding` (blind false-positive rate <= 20% on the held-out corpus, measured by
// an independent labeller) and `grep-candidate` (every hit must be confirmed by judgment before it is reported).
export const METHODS = new Set(["grep-finding", "grep-candidate", "measure", "judge"]);
export const isGrep = (method) => method === "grep-finding" || method === "grep-candidate";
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

// A line that is only a comment: //, ///, /* ... , a " * " continuation, <!-- ... -->, {{! ... }}.
export const isComment = (line) => /^\s*(\/\/|\/\*|\*(\/|$|\s+(?![{,]))|<!--|\{\{!)/.test(line);

// Vendored or generated stylesheets and scripts are not the product's own code.
export function isGenerated(relPath, text) {
  if (/(^|\/)[^/]*\.min\.[a-z]+$|\.map$/i.test(relPath)) return true;
  if (/(^|\/)bootstrap[^/]*\.(css|js)$/i.test(relPath)) return true;
  return /\/\*!/.test(text.slice(0, 400));
}

// Run grep rules over one project. texts: [{ f, lines }]. rules: rows with method grep-*.
// Returns hits { rule, file, line, text, cleared, why } where why is "", "line", "file", "project" or "gate".
export function scanProject(rules, texts) {
  const hits = [];
  for (const rule of rules) {
    const re = compile(patternOf(rule.check));
    const clears = clearsOf(rule.check).map((c) => ({ ...c, re: compile(c.pattern) }));
    const gate = gateOf(rule.check), gateRe = gate ? compile(gate) : null;
    const code = (t) => t.lines.filter((l) => !isComment(l));
    const projectCleared = clears.filter((c) => c.scope === "project").some((c) => texts.some((t) => code(t).some((l) => c.re.test(l))));
    const gated = gateRe && !texts.some((t) => code(t).some((l) => gateRe.test(l)));
    for (const t of texts) {
      const fileCleared = clears.filter((c) => c.scope === "file").some((c) => code(t).some((l) => c.re.test(l)));
      t.lines.forEach((line, i) => {
        if (line.length > 2000 || !re.test(line)) return;
        const lineCleared = clears.filter((c) => c.scope === "line").some((c) => c.re.test(line));
        const why = gated ? "gate" : projectCleared ? "project" : fileCleared ? "file" : lineCleared ? "line" : "";
        hits.push({ rule: rule.id, file: t.f, line: i + 1, text: line.trim().slice(0, 220), cleared: why !== "", why });
      });
    }
  }
  return hits;
}
