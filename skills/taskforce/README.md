# /taskforce

Fan out parallel workers across partitioned slices, verification gauntlets, or measurement sweeps, then synthesize their `PASS` / `ISSUES` / `BLOCKED` reports into one concise verdict.

## When to use it

- A task splits cleanly across 3+ independent modules, files, or subsystems.
- You want a multi-angle verification gauntlet or benchmark sweep run in parallel.
- For rubric-judged design races on the *same* task, use [`/royal-rumble`](../royal-rumble/README.md) instead.

## How to use it

```
/taskforce <your goal>
```
