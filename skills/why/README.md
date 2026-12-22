# /why

Explains why code looks the way it does, using the history.

## What it does

Reads the commits and pull request discussions that created and changed the code. It quotes what the authors wrote, labels its own guesses as guesses, and tells you what the record doesn't answer.

## When to use it

- "Why do we do it this way?"
- Before deleting or rewriting something that looks strange.
- Looking into a regression or a past incident.
- Finding where a limit or threshold number came from.

## When not to use it

- To learn how the code runs today. Use [`/how`](../how/README.md).

## How to use it

```
/why <thing you're curious about>
```

## Example

```
/why does the API retry exactly 3 times
```

Sample answer: "Commit a1b2c3 ("raise retries to 3") says the payment provider times out about 2% of the time and 2 retries wasn't enough. PR discussion mentions a spike on March 4. Inference: 3 was picked by trial, not calculation. Not answered: why no backoff."

## Works well with

- [`/how`](../how/README.md): how it works now.
- [`/no-comments`](../no-comments/README.md): uses `/why` to check old "do not remove" comments.
