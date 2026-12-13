# Detector output (round 2, T-020)

`impeccable@4.13.11` (Apache-2.0), same version as round 1, run offline in each pinned checkout on 2026-12-12 with telemetry off and no account:

    cd .corpus/<owner>_<repo> && npx impeccable detect --json --no-config .

Exit 2 means findings were reported, exit 0 none. Findings came back for four of the nine checkouts (see the file sizes: mosque template, the RTL landing page, AstroWind, VitePress); the VitePress ones are all `overused-font` (Inter) and map to no §8 rule, the AstroWind ones (`gray-on-color` on a 28px icon, `broken-image` on a gallery `<img>` that script fills) were read and not labelled. Bootstrap 5, React/Gatsby, SvelteKit and the two Nunjucks design systems gave `[]`, which means "not checked" for the framework sources, not "clean". The detector ran over the whole checkout, not only the pack files; absolute box paths are shortened to `<owner>_<repo>/…`.
Used for: two labels with `source: detector` (R2-06 R-026 `side-tab`, R2-06 R-005 `pulsing-dot`) and as a cross-check of the contrast arithmetic (its 2.3, 3.2 and 3.4:1 for the mosque template against the 2.35, 3.24 and 3.44 computed in `make-labels.py`). Nothing else was added to the labels from the detector alone.
