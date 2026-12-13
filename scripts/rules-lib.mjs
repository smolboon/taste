// Shared §8 parsing and matching, used by check-rules.mjs and corpus-sweep.mjs. Zero dependencies.
// A grep rule's Check cell starts with the pattern as its first code span (`\|` inside a table cell means `|`).
// It may then declare a clearing pattern, which turns a raw hit into "cleared" (not reported):
//   cleared on the same line by `...`      the line itself also matches
//   cleared in the same file by `...`      any line of the same file matches
//   cleared anywhere in the project by `...` any frontend file of the repo matches
//   cleared in the same tag by `...`       the markup tag around the hit (it may span lines: from its `<` to its `>`) matches
//   cleared in the same element by `...`   the element around the hit (its tag, its content up to the closing `</a>`, and the next
//                                          120 characters, so a submenu that follows an anchor is seen) matches
// and may declare a gate: "applies only when the project contains `...`" (skipped when no line of the project matches).
// Commented-out text never opens a gate and never clears at file or project scope (an example in a doc comment is not shipped
// code): codeLines() blanks block comments (/* */, <!-- -->) wherever they start and end and line comments. Gates also ignore
// the body of JS template literals (markup inside a JS string is not the page); file and project clears still read them,
// because CSS-in-JS and class strings in template literals are real code. Test and spec files are not shipped UI: their hits
// are kept but marked cleared with why "test".
// Grep rules come in two tiers (D-017): `grep-finding` (blind false-positive rate <= 20% on the held-out corpus, measured by
// an independent labeller) and `grep-candidate` (every hit must be confirmed by judgment before it is reported).
import { createHash } from "node:crypto";
export const METHODS = new Set(["grep-finding", "grep-candidate", "measure", "judge"]);
export const isGrep = (method) => method === "grep-finding" || method === "grep-candidate";
export const SEV = new Set(["P0", "P1", "P2", "P3"]);
export const SCOPES = { "on the same line": "line", "in the same tag": "tag", "in the same element": "element", "in the same file": "file", "anywhere in the project": "project" };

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
  return [...check.matchAll(/cleared (on the same line|in the same tag|in the same element|in the same file|anywhere in the project) by `([^`]+)`/g)].map((m) => ({ scope: SCOPES[m[1]], pattern: unesc(m[2]) }));
}
// "applies only when the project contains `...`": the rule is skipped for projects with no such line.
export function gateOf(check) {
  const m = check.match(/applies only when the project contains `([^`]+)`/);
  return m ? unesc(m[1]) : null;
}
export const compile = (p) => new RegExp(p, "iu");
// 16 hex digits of sha256 over the unescaped pattern: labels carry it ("ph"), so a label only counts for the pattern it was made on.
export const patternHash = (pattern) => createHash("sha256").update(pattern).digest("hex").slice(0, 16);

// A line that is only a comment: //, ///, /* ... , a " * " continuation, <!-- ... -->, {{! ... }}.
export const isComment = (line) => /^\s*(\/\/|\/\*|\*(\/|$|\s+(?![{,]))|<!--|\{\{!)/.test(line);

// Vendored or generated stylesheets and scripts are not the product's own code. A `/*!` banner alone does not make a file
// generated: authored theme stylesheets carry one too (a WordPress theme header, a project licence banner on Sass entry files,
// an rtlcss build such as style-rtl.css). A file is skipped only when it is minified or a source map, a vendored Bootstrap
// file, a file whose opening banner names a third-party library (VENDOR_BANNER), or a bundle that embeds a CSS framework's
// banner further down (FRAMEWORK_BANNER: compiled Bootstrap, Tailwind, Bulma or Foundation inside the file).
export const VENDOR_BANNER = /^\s*\/\*!\s*(?:\*\s*)?(?:normalize|modern-normalize|minireset|sanitize\.css|reset\.css|bootstrap|tailwindcss|bulma|foundation|font ?awesome|jquery|animate\.css|popper|swiper|slick|select2|chart\.js)\b/i;
export const FRAMEWORK_BANNER = /\/\*!\s*(?:\*\s*)?(?:bootstrap|tailwindcss|bulma|foundation)\b/i;
export function isGenerated(relPath, text) {
  if (/(^|\/)[^/]*\.min\.[a-z]+$|\.map$/i.test(relPath)) return true;
  if (/(^|\/)bootstrap[^/]*\.(css|js)$/i.test(relPath)) return true;
  const head = text.slice(0, 400);
  const at = head.indexOf("/*!");
  if (at < 0) return false;
  if (VENDOR_BANNER.test(head.slice(at))) return true;
  if (text.split("\n", 50).some((l) => l.length > 1000)) return true; // a banner on a minified file with no .min name
  return FRAMEWORK_BANNER.test(text.slice(at + 3));
}

// Test, spec, fixture, snapshot, mock and story files are not shipped UI. Paths only: a file under one of these directory
// names, or named *.spec.*, *.test.*, *.e2e.*, *.stories.*.
export const isTestFile = (relPath) => /(^|\/)(__tests__|__mocks__|__fixtures__|__snapshots__|__stories__|tests?|testing|e2e|cypress|fixtures?|mocks?|stories)\/|\.(spec|test|e2e|stories)\.[a-z]+$/i.test(relPath);

// A right-to-left mirror build (style-rtl.css, app.rtl.css) is generated from its left-to-right twin: its physical-direction
// rules are the flipped copy, so hits there repeat the twin's. Only a file whose twin is in the project counts as a mirror;
// a lone *-rtl.css is authored and is scanned.
export const rtlTwin = (relPath) => (/[-.]rtl\.(css|scss|sass|less)$/i.test(relPath) ? relPath.replace(/[-.]rtl(\.[a-z]+)$/i, "$1") : null);

const SCRIPT_EXT = /\.(m?[jt]sx?|cjs|vue|svelte|astro)$/i;
const SLASH_COMMENT_EXT = /\.(m?[jt]sx?|cjs|vue|svelte|astro|scss|sass|less)$/i;
// A template literal that is a whole HTML page (an <html lang=...> element closed by </html>, or opened by a doctype), such as
// a worker that returns the page as a string, is real markup. A one-line snippet quoted in a docs string is not.
export const isHtmlDocument = (body) => /<html\b[^>]*\b(lang|dir)\s*=/i.test(body) && (/<\/html\s*>/i.test(body) || /<!doctype\s+html/i.test(body));

// codeLines(path, lines, { templates }): the same lines with commented-out text and (in script files, unless templates is
// false) template-literal bodies blanked,
// so line numbers are kept. A small scanner, not a parser: in script files it tracks '...' and "..." strings so a "/*"
// inside a string (a glob, a URL) does not open a comment; in markup and stylesheets it only tracks comments.
export function codeLines(relPath, lines, { templates = true } = {}) {
  const script = SCRIPT_EXT.test(relPath), slash = SLASH_COMMENT_EXT.test(relPath);
  const src = lines.join("\n"); let out = ""; let i = 0; const n = src.length;
  const blank = (a, b) => { out += src.slice(a, b).replace(/[^\n]/g, " "); };
  while (i < n) {
    const c = src[i], two = src.slice(i, i + 2);
    if (two === "/*") { const e = src.indexOf("*/", i + 2); const j = e < 0 ? n : e + 2; blank(i, j); i = j; continue; }
    if (src.startsWith("<!--", i)) { const e = src.indexOf("-->", i + 4); const j = e < 0 ? n : e + 3; blank(i, j); i = j; continue; }
    if (slash && two === "//" && (i === 0 || /[\s;{}()]/.test(src[i - 1]))) { const e = src.indexOf("\n", i); const j = e < 0 ? n : e; blank(i, j); i = j; continue; }
    if (script && templates && c === "`") { // template literal, with nested ${ ... } holding further literals; a whole HTML document is kept
      let j = i + 1, depth = 0;
      while (j < n) { const d = src[j];
        if (d === "\\") { j += 2; continue; }
        if (depth === 0 && d === "`") { j++; break; }
        if (d === "$" && src[j + 1] === "{") { depth++; j += 2; continue; }
        if (depth > 0 && d === "}") { depth--; j++; continue; }
        j++; }
      const body = src.slice(i + 1, Math.max(i + 1, j - 1));
      out += "`"; if (isHtmlDocument(body)) out += body; else blank(i + 1, Math.max(i + 1, j - 1));
      if (j - 1 > i && src[j - 1] === "`") out += "`"; i = Math.min(j, n); continue; }
    if (script && (c === "'" || c === '"')) { let j = i + 1; while (j < n && src[j] !== c && src[j] !== "\n") { if (src[j] === "\\") j++; j++; } out += src.slice(i, Math.min(j + 1, n)); i = Math.min(j + 1, n); continue; }
    out += c; i++;
  }
  return out.split("\n");
}

// The markup around a hit on line i. kind "tag": from the nearest "<" before the match to the next ">" after it, across up
// to 12 lines either way ("=>" does not end it); outside a tag (no "<" since the last ">"), the line itself.
// kind "element": the same start, through the closing </a> (or the end of the tag when there is none) and the next 120
// characters, across up to 40 lines ahead.
export function tagAround(lines, i, re, kind = "tag") {
  const lo = Math.max(0, i - 12), hi = Math.min(lines.length, i + (kind === "element" ? 41 : 13));
  const before = lines.slice(lo, i).join("\n"), after = lines.slice(i + 1, hi).join("\n");
  const joined = (before ? before + "\n" : "") + lines[i] + (after ? "\n" + after : "");
  const off = before ? before.length + 1 : 0; const m = re.exec(lines[i]); const p = off + (m ? m.index : 0);
  const lt = joined.lastIndexOf("<", p), gt = joined.lastIndexOf(">", p - 1);
  if (lt < 0 || gt > lt) return lines[i];
  let end = joined.indexOf(">", p + (m ? m[0].length : 0));
  while (end > 0 && joined[end - 1] === "=") end = joined.indexOf(">", end + 1); // an arrow function in an attribute is not the tag's end
  if (kind === "element") { const close = end < 0 ? -1 : joined.indexOf("</a>", end); end = close < 0 ? end : close + 4; return joined.slice(lt, end < 0 ? joined.length : Math.min(joined.length, end + 120)); }
  return joined.slice(lt, end < 0 ? joined.length : end + 1);
}

// Run grep rules over one project. texts: [{ f, lines }]. rules: rows with method grep-*.
// Returns hits { rule, file, line, text, cleared, why } where why is "", "line", "tag" (also the element scope), "file", "project",
// "gate", "test" or "mirror" (a -rtl build whose left-to-right twin is in the project).
// opts (for the checker's self-test only): stripComments false = the old line-based comment test, skipTests false.
export function scanProject(rules, texts, { stripComments = true, skipTests = true } = {}) {
  const hits = [];
  const paths = new Set(texts.map((t) => t.f));
  const keep = (ls) => ls.filter((l) => l.trim() && !isComment(l));
  const code = new Map(texts.map((t) => [t, keep(stripComments ? codeLines(t.f, t.lines, { templates: false }) : t.lines)]));
  const gateCode = new Map(texts.map((t) => [t, keep(stripComments ? codeLines(t.f, t.lines) : t.lines)]));
  for (const rule of rules) {
    const re = compile(patternOf(rule.check));
    const clears = clearsOf(rule.check).map((c) => ({ ...c, re: compile(c.pattern) }));
    const gate = gateOf(rule.check), gateRe = gate ? compile(gate) : null;
    const projectCleared = clears.filter((c) => c.scope === "project").some((c) => texts.some((t) => code.get(t).some((l) => c.re.test(l))));
    const gated = gateRe && !texts.some((t) => gateCode.get(t).some((l) => gateRe.test(l)));
    for (const t of texts) {
      const fileCleared = clears.filter((c) => c.scope === "file").some((c) => code.get(t).some((l) => c.re.test(l)));
      const test = skipTests && isTestFile(t.f);
      const twin = rtlTwin(t.f), mirror = twin !== null && paths.has(twin);
      t.lines.forEach((line, i) => {
        if (line.length > 2000 || !re.test(line)) return;
        const lineCleared = clears.filter((c) => c.scope === "line").some((c) => c.re.test(line));
        const wide = (kind) => clears.filter((c) => c.scope === kind).some((c) => c.re.test(tagAround(t.lines, i, re, kind)));
        const tagCleared = wide("tag") || wide("element");
        const why = test ? "test" : mirror ? "mirror" : gated ? "gate" : projectCleared ? "project" : fileCleared ? "file" : lineCleared ? "line" : tagCleared ? "tag" : "";
        hits.push({ rule: rule.id, file: t.f, line: i + 1, text: line.trim().slice(0, 220), cleared: why !== "", why });
      });
    }
  }
  return hits;
}
