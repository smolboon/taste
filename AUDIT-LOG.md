# AUDIT-LOG.md: taste audit history (append-only)

<!--
Owner: agents. Written only by the integration lane (TASKS.md §6), which folds `changes/T-nnn.md` fragments in at the
nightly docs step (04:45–05:15) and after each enabled gate. All times are local Europe/Amsterdam time.
-->

AUDIT.md shows the current state; this file shows how it got there.

## Rules
- MUST: append only. A correction is a new entry: `Correction to <date>: <what> (<evidence>)`.
- MUST: newest entry at the bottom; one `## <YYYY-MM-DD>` heading per day.
- MUST: every delta has a cause (PR, task or "measurement change") and evidence; deltas are verified scores (AUDIT.md §0 rule 4).
- MUST: list every gate decision with its ID, merge metrics per gate and verifier outcomes per PR.
- MUST NOT: paste raw logs, secrets or personal data (link artifacts), or cite anything not observed (AGENTS.md §6.5).

## Entry template

```markdown
## <YYYY-MM-DD>

Audit run: <22:00–05:15> · main SHA: <sha> · Auditor: <full ID> · Verifier: <full ID>
Domains audited: <list> · Overall (lowest scored): <x.x> (<domain>), Δ <±x.x> · Unscored: <n> · At target: <n>/<scored>

### Domain deltas (changed only)
| # | Domain | Before | After (verified) | Builder claimed | Δ | Cause (PR / task) | Evidence |
|---|---|---|---|---|---|---|---|

### Merge blocks
| PR | Domain | Drop | Cause | Decision item |
|---|---|---|---|---|

### Gates
#### <A 07:00 / B 12:30 / C 17:30 / D 21:30>
- Merged (in order, by owner): <#41 (T-041)> · Reverts: <none>
- Decisions: <D-017 …>; defaults applied: <none>
- Merge metrics: PRs open <n> · conflict rate <x/y> · reconciliation <n> min · semantic conflicts <n> · deferred <n>
- Spot checks: <none / PR #n → result> · Usage: <n>% · Freeze: <off / on>

### Verifier outcomes
| PR | Tasks | Verdict | Gate run (CI / local) | Failed checks or fake-work findings | QA bar | Report |
|---|---|---|---|---|---|---|

### A/B outcomes
| ID | Result (with CI) | Decision (keep / revert) | Decision ID |
|---|---|---|---|

### Ratchets
| Metric | Before | After | Held? |
|---|---|---|---|
| Test count | | | |
| Coverage (lines, critical paths) | | | |
| Mutation score (critical modules) | | | |

### Tasks
- Created: <T-nnn …> · Ready: <…> · Merged: <…> · Parked: <T-nnn (reason)>

### Known mistakes promoted to AGENTS.md §10
| # | Symptom | Root cause | Prevention | Source |
|---|---|---|---|---|

### Notes
- ASSUMPTIONS: <list or "none"> · Unknowns: <list or "none">
```

## Example entry

```markdown
## 2026-11-21

Audit run: 22:00–05:15 · main SHA: <sha> · Auditor: <full ID> · Verifier: <full ID>
Domains audited: 1, 5, 9, 12, 17, 23, 25 · Overall (lowest scored): 7.9 (RAM usage), Δ +0.2 · Unscored: 4 · At target: 11/21

### Domain deltas (changed only)
| # | Domain | Before | After (verified) | Builder claimed | Δ | Cause (PR / task) | Evidence |
|---|---|---|---|---|---|---|---|
| 5 | Security | 8.2 | 8.7 | 9.0 | +0.5 | PR #12 / T-019 authz tests | <gate log> |

### Gates
#### D 21:30
- Merged (in order, by owner): #12 (T-019), #14 (T-022) · Reverts: none
- Decisions: D-016 overnight plan T-023, T-024; defaults applied: none
- Merge metrics: PRs open 3 · conflict rate 1/3 · reconciliation 18 min · semantic conflicts 0 · deferred 1 (#15 → A)
```

## Log

<!-- Append entries below this line. -->
