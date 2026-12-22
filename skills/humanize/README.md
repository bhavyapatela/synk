# /humanize

Makes the last answer easier to read. It says the same thing again in plain words, with no jargon.

## What it does

Takes Claude's last message and rewrites it shorter and simpler, like one person talking to another.

## When to use it

- The answer was full of technical terms you didn't follow.
- You need to explain a result to a teammate who isn't technical.
- A long answer needs a short version.

## How to use it

```
/humanize
```

No extra input needed. It works on the message right above.

## Example

Claude said: "The race condition arises because two async handlers mutate shared state without a mutex."

You type `/humanize`. Claude answers: "Two parts of the code try to change the same data at the same moment, and they step on each other. We need to make them take turns."

## Tip

To clean up writing that isn't a chat answer (docs, PR text), use [`/unslop`](../unslop/README.md).
