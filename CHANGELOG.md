# Changelog

Moved out of `taste.md` §11 in the Phase 3 fix pass (D-013); `taste.md` carries no repo meta.

| Date | Version | Change | Phase |
|---|---|---|---|
| 2026-12-10 | v0.0 | Skeleton: section outline, rules-table format, credits | 1 |
| 2026-12-10 | v0.0 | Owner decisions recorded: brief decides, no Figma/iOS/Android appendices, MIT, rule IDs renamed `R-nnn` | 1 |
| 2026-12-10 | v0.1-draft | Phase 2: §3, §5, §6 distilled from ai-design-skills `landing-page-design` | 2 |
| 2026-12-10 | v0.2-draft | Phase 3: §1, §2, §4, §7, §9, §10 from impeccable; §6.1, §6.5, §6.7 reconciled | 3 |
| 2026-12-10 | v0.3-draft | Phase 3 fix pass after independent review: no size cap (D-011); sections 2-10 restructured and rewritten; review contradictions fixed; dropped ideas restored (craft floor in §2.3, direction contract, composition tests, scoring anchors, personas, refine depth); repo meta out, license notices in (§11, D-013); sentence-level paraphrase gate with ratchet and planted fixture (D-012) | 3 |
| 2026-12-10 | v0.3.1-draft | Phase 3 re-review fixes (D-015): copyright line restored, short near-copies rewritten and gated by a count ratchet, §2.3/§4.3/§9.3 regrouped, §11 wording softened, §4.2 and §7 accuracy, figma-designer wording, fastembed pinned | 3 |
| 2026-12-10 | v0.4-draft | Phase 4: §8 written (58 rules: 30 grep, 10 measure, 18 judge; grouped by method, then severity); §2.3 folded into an ID index; interim note removed and references moved to rule IDs; `check-rules.mjs` with pattern fixtures (D-014) | 4 |
| 2026-12-10 | v0.4.1-draft | Phase 4 fixes after REVIEW-3 (D-016): noisy patterns gated or cleared, Tailwind v4 and video misses added, severity tied to impact, overlapping rules merged or cross-referenced (57 rules, IDs renumbered), pinned corpus sweep with real-code fixtures | 4 |
| 2026-12-11 | v0.4.2-draft | Phase 4 after REVIEW-4 (D-017): grep rules split into `grep-finding` (2) and `grep-candidate` (29) by blind held-out precision; RTL gate needs a real RTL locale and ignores comments; R-018 widened; R-022 bounded; R-031 arbitrary tracking; R-001 empty href; sweep scans scripts and Sass and skips vendored builds; held-out set, per-hit labels, seeded recall, end-to-end scope tests | 4 |
| 2026-12-12 | v0.4.3-draft | REVIEW-5 fixes (D-018): R-001 back to `grep-candidate` with a same-tag JS-control exemption and a test-file skip; §8 finding wording says to read the element, its handler and the path; tier bar fixed in code, per-hit labels with verified provenance, label files pinned by hash; `/*!` banner alone no longer hides authored CSS; block comments and template literals no longer open gates; `--fetch` recovers half-done clones and fails on 0 files | 4 |
| 2026-12-12 | v0.4.4-draft | REVIEW-6 fixes (D-019): labels bound to the pattern they were made on, pinned TP/FP counts, one line one label, four REVIEW-6 exploits rejected in the self-test; R-009 demoted to `grep-candidate` (21.7% FP pooled) after exempting placeholder hints and fixture paths; R-001 exemption no longer clears tooltip toggles or `return false` and adds Livewire, htmx, AngularJS, `data-action` and AdminLTE forms; R-018 skips `-rtl` mirror files and reads whole-document template literals; R-022 promoted to `grep-finding` (Tailwind-only); mislabelled REVIEW-4 lines corrected | 4 |
