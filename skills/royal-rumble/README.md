# /royal-rumble

Several AI attempts compete on the same task. You keep the best one and steal the best parts of the others.

## What it does

1. Writes the task and a short scoring list (3 to 5 points).
2. Starts at least 2 attempts in parallel, using different models, each in its own folder or branch.
3. Optionally asks an outside judge to score them.
4. Picks the best as the base, and adds up to 2 good ideas from the losers.
5. Runs the final result to check it works.

## When to use it

- A big or important piece of work where the first idea could lock in a bad shape.
- A design with more than one reasonable answer.

## When not to use it

- Small or obvious tasks. It costs more tokens.

## How to use it

```
/royal-rumble <the task>
```

## Example

```
/royal-rumble design the notification system for our app
```

Sample answer:

```
Base: Candidate A (queue-based), simpler boundaries
Judge: skipped (2 candidates, clear scores)
Grafts: B -> added per-user mute setting
Rejected: B's websocket-only delivery (fails on offline users)
Verify: npm test, 24 passed
```

## Works well with

- [`/blueprint-buddy`](../blueprint-buddy/README.md): it calls this for large designs.
