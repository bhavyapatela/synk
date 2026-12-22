# /forecasting

Finds what a change could break somewhere else, before you ship it. Then it proves its main claim by running real code.

## What it does

- Reads your change and works out what it really does, including parts the diff doesn't show.
- Finds the one fact that makes the change safe (for example, "this call only removes entries nobody uses").
- Checks places a simple search misses: library code, timing, database columns, API responses, feature flags.
- Proves that key fact with a small script or test, not just words.
- Gives you: risks, things it cleared, and the cheapest test to run before merging.

## When to use it

- "What could this break?"
- A small diff that looks too easy to be safe.
- A change near money, auth, data, or a shared library.

## How to use it

```
/forecasting of <the change, PR, or commit>
```

For a big change, it may use [`/royal-rumble`](../royal-rumble/README.md) to ask more than one model.

## Example

```
/forecasting of PR 42, switching the cache cleanup to the new library function
```

Sample answer: "The change is safe because `purge()` only deletes expired entries. Proof: I ran a script on the real library, 100 live entries stayed, 40 expired ones were removed. Risk: `jobs/report.ts:88` reads the cache during cleanup. Likelihood: low. Check: add one test that reads while purging."

## Works well with

- [`/how`](../how/README.md) and [`/why`](../why/README.md): the other two "understand the code" skills.
- [`/sherlock-holmes`](../sherlock-holmes/README.md): attacks the change directly.
