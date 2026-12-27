---
name: taskforce
description: "Fan out parallel workers across partitioned slices, verification gauntlets, or measurement sweeps, then synthesize results. Use for /taskforce, 'taskforce this', or large splittable tasks. For rubric-judged design races, use /royal-rumble."
disable-model-invocation: true
---

# Taskforce

## Start

Open a todolist with one entry per phase before launching anything.

1. Frame
2. Fan out
3. Aggregate
4. Report

## Phase 1: Frame
1. State the **done predicate** (exact observable outcome) and the **shape**: `partition` (split disjoint slices), `sweep` (run independent checks/benchmarks), or `race` (with upfront rule: `first pass` | `rank all` | `best-of`).
2. Default workers to **read-only** (`skills/synk-mode/worker.md`). If edits are needed, assign **disjoint write paths** or isolated git worktrees so workers never collide.

## Phase 2: Fan out
Spawn all workers in parallel in the background (inherit parent model unless the task calls for a specific tier). Every brief must be standalone and include:
- Exact slice/scope and write boundary (or `read-only`)
- Instruction to read `skills/synk-mode/worker.md` first
- Strict return cap: status (`PASS` | `ISSUES` | `BLOCKED`), exact SHAs/commands/measurement method, and ≤10-line summary (no raw dumps)

## Phase 3: Aggregate
- Wait for all workers (tolerate N-1 dropouts only if the remaining slices still satisfy the done predicate; otherwise respawn once, and if it fails again, record an explicit gap—never fake a pass).
- Never accept a `PASS` without the exact command/SHA/measurement method.

## Phase 4: Report
Synthesize one concise table (`Worker | Scope | Status | Evidence/Gap`) plus the final verdict and any remaining blockers.
