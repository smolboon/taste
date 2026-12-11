# Credits and third-party notices

taste distills design guidance from two upstream projects. Their text is rewritten, not copied, but their attribution notices are kept here as their licenses ask. Full license texts are in `licenses/`.

| Source | Pinned commit | License | Used for | License text |
|---|---|---|---|---|
| [Impeccable](https://github.com/pbakaus/impeccable), Copyright 2025 Paul Bakaus (per the appendix of its `LICENSE`, line 179 at the pinned commit) | `pbakaus/impeccable@bd7958fb298fbef62e3810e09b40800268edbfde` (2026-12-10) | Apache-2.0 | Phase 3 (`taste.md` §1, §2, §4, §7, §9, §10 and the reconciliations in §2.4 and §6): modes, precedence, direction-finding, craft floor, refine moves, critique and audit. Distilled from `skill/SKILL.src.md` and `skill/reference/*.md`, excluding `ios.md`, `android.md`, `*.native.md`, `live*.md`, `hooks.md`, `doctor.md`; no extension code or fonts. Phase 4 adds the §8 rules | `licenses/Apache-2.0.txt` |
| [AI Design Skills](https://github.com/elayadesign/ai-design-skills), © 2026 Elaya | `elayadesign/ai-design-skills@456d9e0d3e2d84c748bb143c6ca3d90c45e16213` (2026-11-02) | MIT | Phase 2 (`taste.md` §3, §5, §6): intake, landing-page structure, conversion and copy rules, the visual-system defaults. Mainly `skills/landing-page-design/SKILL.md`. `figma-designer` is not distilled (D-004): no Figma workflow, no appendix. The only overlap is a few general facts that it shares with `landing-page-design` (type scale, named text styles, the WCAG large-text contrast threshold), used in §6.1. Rules about not inventing facts and reduced motion trace to a contribution by @allen-baler in that project | `licenses/MIT-ai-design-skills.txt` |
| [taste-skill](https://github.com/Leonxlnx/taste-skill), © 2026 Leonxlnx (Leon Lin) | not read directly | MIT | Indirect lineage: ai-design-skills says `landing-page-design` adapts content-realism and motion ideas from it | `licenses/MIT-taste-skill.txt` |

## Why the credits are needed
- **Apache-2.0 (Impeccable), §4:** a derivative work must (a) give recipients a copy of the license, (b) mark modified files as changed, (c) keep the copyright and attribution notices of the source, and (d) carry the attribution notices from the source's NOTICE file if it has one. taste satisfies (a) with `licenses/Apache-2.0.txt` and a full copy inside `taste.md` §11 (so the file can travel alone), (b) with the change notice below and its copy in `taste.md` §11, (c) with the attribution above, which repeats Impeccable's own notice "Copyright 2025 Paul Bakaus" from the appendix of its `LICENSE` (the full text in §11 carries the same line), and (d) with the NOTICE section below.
- **MIT (AI Design Skills):** the copyright notice and permission notice must be included in copies or substantial portions. taste rewrites the content, but keeps the notice anyway, both here and in full inside `taste.md` §11.

## Impeccable NOTICE.md, as it applies to taste
Impeccable's `NOTICE.md` lists three third-party parts:
- `skill/reference/ios.md` and `skill/reference/android.md`, distilled from ehmo's `platform-design-skills` (MIT). **Not used.** There is no iOS/Android appendix (D-004).
- Browser-extension fonts (SIL OFL-1.1). **Not used.**
- `extension/walks/consent-rules.js` (Mozilla Public License 2.0, DuckDuckGo autoconsent). **Not used.**

## Excluded material
No AGPL, noncommercial or use-restricted material is used. Do not copy from Impeccable's `extension/` folder (MPL-2.0 consent rules, OFL-1.1 fonts) or from `ios.md` / `android.md`.

## License of taste
taste itself is MIT (see `LICENSE`), approved by the owner on 2026-12-10 (D-003). MIT is compatible with both upstream licenses for a rewritten work, as long as the notices above are kept.

## Name note
Leonxlnx/taste-skill is a separate project also called "taste". It is credited for lineage only and is not a direct source.

## Apache-2.0 §4(b) change notice (Impeccable)

taste.md does not contain Impeccable's files. Its Impeccable-derived sections are a rewritten distillation, reorganised around taste's own structure (decision tables, a symptom-first refine table, a method-grouped verify list) and merged with AI Design Skills material. Changes relative to the source: all text rewritten in new wording; tool-specific steps (the `impeccable` CLI, subagent orchestration, live mode, snapshot storage, comp generation, decision pages) removed; personas renamed by role; conflicts with AI Design Skills resolved by taste (gradient hero text off unless the brief asks; tagline reveal optional; typefaces by mode; one authored motion moment; agent-specific rules kept only as defaults). Changes made 2026-12-10 by the taste project. Impeccable is not responsible for these changes.
