# /sherlock-holmes

A tough code review. Two AI "adversaries" try to break your change. Only problems they prove by running a command are kept.

## What it does

- Writes down what your change is supposed to do.
- Sends two different models to attack it, read-only.
- Each must show the exact command, the failing output, and what should have happened.
- Re-runs one command per unique failure to confirm. Anything unproven is dropped.
- Reports findings. It does not fix them.

## When to use it

- Before merging something important.
- "Tear this apart" or "find my blind spots".
- You want fewer false alarms than a normal review.

## How to use it

```
/sherlock-holmes
```

It reviews your branch against the main branch plus uncommitted changes. Say what you want attacked if you care about one area.

## Example

```
/sherlock-holmes the new discount code logic
```

Sample answer:

```
Intent: Apply a percent discount once per order.
Findings:
- Discount applies twice on retry | curl -X POST /checkout (twice, same cart) | total: 80 instead of 90 | should charge once
Dropped: A=2 (not run), B=1 (passed on rerun)
```

## Works well with

- [`/red-green`](../red-green/README.md): turn a finding into a regression test and fix.
- [`/forecasting`](../forecasting/README.md): predicts breakage without attacking.
