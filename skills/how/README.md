# /how

Explains how a part of your code works, so you can understand it before you change it.

## What it does

Starts a read-only helper that explores your code and writes a clear explanation for a senior engineer who is new to that area. It covers the structure, how things run, and who owns what. It does not change files.

## When to use it

- You're new to a codebase or a feature.
- You're about to edit something and want to know how it fits together.
- You're asking "where should this live?" or "which package owns this?"

## When not to use it

- To learn why something was built that way. Use [`/why`](../why/README.md).

## How to use it

```
/how does <thing> work
```

If your question is vague, Claude says how it understood it and goes ahead. You can redirect.

## Example

```
/how does login work
```

You get a walkthrough like: the login form calls `POST /login`, which checks the password in `auth/service.ts`, creates a session in Redis, and sets a cookie. Middleware in `middleware/session.ts` reads that cookie on every later request.

## Works well with

- [`/why`](../why/README.md): the history and reasons.
- [`/forecasting`](../forecasting/README.md): what a change might break.
