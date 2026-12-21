---
name: royal-rumble
description: "Spawn parallel candidates at the same task, pick a base, graft the strongest parts of the losers into it. Use for /royal-rumble, 'royal-rumble this', 'throw it in the royal-rumble', or when one attempt at a non-trivial artifact would lock in the wrong shape."
disable-model-invocation: true
---

# Royal Rumble

## Phase A: Frame

Every candidate gets the same prompt, so the prompt is the contract.

1. State the artifact each candidate is producing.
2. Write the grading rubric (3–5 concrete criteria).
3. **Model resolution:** Pick the first **2** runners from `royal-rumble runners` in `~/.cursor/rules/pstack-models.mdc` (use 3+ only when requested or when multiple design directions are needed). `auto` or `inherit-parent` means omit `model`. If a slug is rejected, fall back to the nearest valid same-family slug or drop the seat (keep ≥2).
4. Isolate each candidate's output (git worktree where possible, otherwise `/tmp/royal-rumble-<slug>/candidate-<n>/`).

## Phase B: Fan out

Spawn all candidates in parallel in the background. Give each only the task, output location, and a strict return cap:
- Output path/branch
- ≤10-line summary of the architecture/diff
- ≤3-bullet rationale (key rejected tradeoffs only; no pasted code)

## Phase C: Cross-judge (conditional)

Skip when `N = 2` and the rubric clearly separates candidates. Otherwise, spawn 1 readonly cross-vendor judge from `royal-rumble cross-judge pool` in `~/.cursor/rules/pstack-models.mdc` (same fallback rules). Cap judge output to a `criterion × candidate` score table, 1-sentence base pick, and ≤2 graft suggestions.

## Phase D+E: Pick & Graft (single pass)

1. Compare candidate summaries/diffs against the rubric and read the chosen base end-to-end (on ties, prefer the cleaner boundary/smaller API).
2. Inspect only the differing parts of losing candidates once; fold ≤2 concrete improvements into the base by hand under one mental model. If candidates converge structurally, ship the cleaner one with no graft.

## Phase F: Verify

Verify the synthesized artifact by running it. If verification fails, re-run or fix the base rather than papering over it.

## Outputs

- **Base:** chosen candidate + 1-line why
- **Judge:** verdict or `skipped`
- **Grafts:** source → 1-line change (or `none`)
- **Rejected:** 1 line per dropped idea
- **Verify:** command + result
