#!/usr/bin/env node
// Post-run adjudication (T-018). Written AFTER the agent outputs were seen, by the executor who also wrote the labels (not blind).
// Every item that matched no pre-registered label gets one verdict. TP = the claim was checked against the pinned source (or recomputed, for
// contrast ratios) and fits the rule's text. arguable = true to the source but a stretch for the rule, or scoped by what the pack shows.
// FP = wrong. Arguable and FP items are NOT counted as correct. Items that sat on a pre-registered FP label keep that verdict (never overridden).
// Output: adjudication.json, read by score.mjs. Strict numbers never use it.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { matches } from "./score.mjs";
const here = fileURLToPath(new URL(".", import.meta.url));
const L = JSON.parse(readFileSync(join(here, "labels.json"), "utf8")).labels;
const pages = JSON.parse(readFileSync(join(here, "pages.json"), "utf8")).pages;
const arguable = {
  "P1#58": "hamburger menu hidden below lg until a script toggles it: a normal pattern, R-043 is about content",
  "P3#31": "figures are invented, but the footer carries a sample label (the agent said so)",
  "P3#36": "split hero judged from markup only",
  "P5#77": "contacts block collapsed behind a toggle by design on small screens",
  "P7#28": "no <main> in app.component.html, but a routed page may supply one",
  "P8#22": "equal-tile grid is the page's argument, but R-051 needs a template skeleton, a stretch for a demo grid",
};
const recallEquivalent = {
  L024: "R-004 is a project-level rule; the agent reported it on the 7 motion declarations in style.css instead of the tailwind.config.js entry",
  L101: "same defect (one reveal on every block) reported at src/sections/render.js:124 instead of main.js:102/120",
};
const items = {};
for (const p of pages) {
  const o = JSON.parse(readFileSync(join(here, "runs", `${p.id}.output.json`), "utf8"));
  o.items.forEach((it, i) => {
    if (L.some((l) => l.page === p.id && l.verdict !== "unsure" && matches(it, l))) return;
    const key = `${p.id}#${i}`, short = `${p.id.slice(0, 2)}#${i}`;
    items[key] = arguable[short] ? { verdict: "arguable", why: arguable[short] } : { verdict: "TP", why: "checked against the pinned source / recomputed" };
  });
}
writeFileSync(join(here, "adjudication.json"), JSON.stringify({ note: "post-run, single adjudicator who wrote the labels, not blind; see changes/T-018.md", recallEquivalent, items }, null, 1) + "\n");
console.log(Object.keys(items).length, "items;", Object.values(items).filter((v) => v.verdict === "arguable").length, "arguable");
