#!/usr/bin/env python3
"""Tier B close-paraphrase REPORT (non-blocking). Embeds every taste.md unit (>= 8 content words, credits excluded) and
every upstream unit with sentence-transformers/all-MiniLM-L6-v2 (fastembed, CPU) and lists taste units whose closest
upstream unit has cosine >= 0.70. Method and threshold from the independent review (2026-12-10): on the planted fixture
MiniLM >= 0.70 caught 8/16 positives with 0/14 false positives; A or B together 10/16.
Units come from scripts/sentence-lcs.mjs via `node scripts/check-paraphrase-gate.mjs --dump-units`.
  pip install fastembed numpy && python3 scripts/paraphrase-embed.py [--top 20] [--self-test]
"""
import json, subprocess, sys, os
import numpy as np
from fastembed import TextEmbedding

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
args = sys.argv[1:]
top = int(args[args.index("--top") + 1]) if "--top" in args else 20
TH = 0.70
d = json.loads(subprocess.check_output(["node", os.path.join(root, "scripts/check-paraphrase-gate.mjs"), "--dump-units"], cwd=root))
m = TextEmbedding("sentence-transformers/all-MiniLM-L6-v2")
emb = lambda xs: np.array(list(m.embed(xs, batch_size=64)))
U = emb([u["text"] for u in d["up"]])

if "--self-test" in args:
    fx = json.load(open(os.path.join(root, "verify/planted-paraphrases.json")))
    s = (emb([x["t"] for x in fx]) @ U.T).max(1)
    tp = sum(1 for x, v in zip(fx, s) if x["label"] and v >= TH); fp = sum(1 for x, v in zip(fx, s) if not x["label"] and v >= TH)
    pos = sum(1 for x in fx if x["label"]); print(f"Tier B planted fixture: caught {tp}/{pos}, false positives {fp}/{len(fx) - pos}")
    sys.exit(0)

T = emb([t["text"] for t in d["taste"]])
S = T @ U.T; best = S.argmax(1); sc = S.max(1)
hits = sorted([i for i in range(len(sc)) if sc[i] >= TH], key=lambda i: -sc[i])
print(f"Tier B (MiniLM cosine >= {TH}): {len(hits)} of {len(sc)} taste units; median {np.median(sc):.2f}, p90 {np.percentile(sc, 90):.2f}")
for n, i in enumerate(hits[:top], 1):
    print(f"{n}. {sc[i]:.3f} · {d['up'][best[i]]['file']}\n   T: {d['taste'][i]['text'][:170]}\n   U: {d['up'][best[i]]['text'][:170]}")
