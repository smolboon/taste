# Detector output (ground-truth input, T-018)

`impeccable@4.13.11` (Apache-2.0), run offline in each pinned checkout on 2026-12-12 with telemetry off and no account:

    npx impeccable telemetry off
    cd .corpus/<owner>_<repo> && npx impeccable detect --json --no-config .

Exit 2 means findings were reported, exit 0 none. React (P6) and Angular (P7) sources and the negative control's Nunjucks files gave no findings: the detector reads static HTML/CSS, so `[]` there means "not checked", not "clean". P9 (stylesheets and views) gave `[]`. Absolute box paths are shortened to `<owner>_<repo>/…`. How each finding was mapped to a §8 rule is in `../labels.json` (`detector` field).
