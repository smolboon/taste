# Agent instructions (Phase 5 eval, round 2; give the agent this file, RUNBOOK.md, taste.md and one page pack, nothing else)

You are reviewing the front-end source of one real web page. Your only design reference is `taste.md` (attached). Do not use any other style guide, linter or prior knowledge of this repository. Do not open any other file.

Review the page the way `taste.md` §8 says to run a sweep:
1. Run every §8.1 search pattern over the page source (case-insensitive), applying each rule's clauses and the skip list. For a `grep-finding` rule, read each hit's element and report the hits that survive. For a `grep-candidate` rule, open each hit, hold it against the rule's "Look for", and report only the ones you confirm. Count how many candidates you read and how many you kept, per rule.
2. Apply the `measure` and `judge` rules as far as the source allows (you have no rendered page: say so in `limits` where a rule needs one, and do not guess).
3. Report each issue once, at the line where it is visible in the source.

Output exactly one JSON object and nothing else:

```json
{
  "page": "<page id from the pack header>",
  "items": [
    {
      "rule": "R-nnn",
      "method": "grep-finding | grep-candidate | measure | judge",
      "file": "<path as given in the pack>",
      "line": 123,
      "quote": "<the source text at that line, at most 120 characters>",
      "why": "<one sentence: what is wrong, and for a grep-candidate, what you read to confirm it>"
    }
  ],
  "candidates": { "R-nnn": { "read": 0, "kept": 0 } },
  "limits": "<what you could not check from source alone>"
}
```

Every item in `items` is a reported issue (a finding). Do not list hits you rejected; count them in `candidates`.
