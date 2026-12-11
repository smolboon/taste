#!/usr/bin/env bash
# Fetch the pinned upstream sources read-only into .upstream/ (gitignored). Used by check-overlap.mjs and CI.
# Needs git >= 2.25 (partial clone + sparse checkout). Nothing fetched here is ever committed.
set -euo pipefail
dest="${1:-.upstream}"
IMPECCABLE_SHA="bd7958fb298fbef62e3810e09b40800268edbfde"
AIDS_SHA="456d9e0d3e2d84c748bb143c6ca3d90c45e16213"

fetch() { # name url sha sparse-dir-or-empty
  local d="$dest/$1"
  rm -rf "$d"; mkdir -p "$d"
  git -C "$d" init -q
  git -C "$d" remote add origin "$2"
  git -C "$d" fetch -q --depth 1 --filter=blob:none origin "$3"
  if [ -n "$4" ]; then git -C "$d" sparse-checkout set --cone "$4"; fi
  git -C "$d" checkout -q FETCH_HEAD
  echo "fetched $1 @ $(git -C "$d" rev-parse HEAD)"
}

fetch ai-design-skills https://github.com/elayadesign/ai-design-skills.git "$AIDS_SHA" ""
fetch impeccable https://github.com/pbakaus/impeccable.git "$IMPECCABLE_SHA" "skill"
