# /antidote

Stops AI agents from repeating the same mistakes in your repo. It changes the repo so the mistake becomes impossible, not just discouraged.

## What it does

1. Reads recent commits, reverts, review comments, and agent notes to find mistakes that happened at least twice.
2. Fixes each kind at the strongest level that works, in this order:
   1. **Architecture:** one owner per piece of data, one way to do each task, delete old code that gets copied.
   2. **Types and lint:** make bad code fail to build, with an error that names the right thing to use.
   3. **Tests:** test the behavior.
   4. **Docs:** only for judgment calls, because nothing fails when docs are ignored.
3. Proves each new check fails on a real past mistake.
4. Keeps a table of rules and what enforces each.

## When to use it

- You keep correcting the agent for the same thing.
- After a review where the same comment shows up again.

## How to use it

```
/antidote
```

Run it again whenever you correct the agent. A rule that exists but isn't enforced counts as a repeat.

## Example

Problem: agents keep calling `fetch()` directly instead of your `apiClient`.

Result: "Class: raw fetch calls (5 commits). Level: lint. A rule bans `fetch` outside `api/`, and its error says: use `apiClient.get`. A higher level didn't work: the old calls couldn't be removed yet. Proof: the rule fails on commit `abc123`."

## Works well with

- [`/calibrator`](../calibrator/README.md): learns from a chat session. `/antidote` learns from the repo.
