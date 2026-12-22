# /calibrator

Learns from your current chat. It finds lessons worth keeping and proposes edits to your skills.

## What it does

- Reads the whole conversation for corrections you made, quirks the agent had to discover, info you gave that the agent could have found itself, skipped checks, and skills that should have started but didn't.
- Keeps only lessons that will still be true in 6 months and would change what a future agent does.
- Shows three lists: **Accepted** (problem, proposal, skill), **Rejected** (with reason), and **Backlog** (things better enforced by a script or lint).
- Waits for your approval before editing any skill.

It never edits skills inside plugin caches, never opens a PR, and never pushes.

## When to use it

- At the end of a long session where you corrected the agent several times.
- When a skill didn't fire and should have.

## How to use it

```
/calibrator
```

Before you approve, it shows the exact file path it would edit, for example `~/.claude/skills/red-green/`.

## Example

During a session you told the agent three times "run the tests with `pnpm test`, not `npm test`".

Result: Accepted: add "use `pnpm test`" to the `red-green` skill (`~/.claude/skills/red-green/`). Rejected: "the build took 3 minutes" (one-off). Backlog: add a check that blocks `npm` in a pnpm repo.

## Works well with

- [`/antidote`](../antidote/README.md): fixes repeated mistakes at the repo level.
