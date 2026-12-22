# /test-gardener

Keeps a project's verify skill honest. As your app changes, this finds what went out of date and fixes it.

## What it does

- Reads the verify skill (made by `/test-kitchen`) and its feature map.
- Compares the map to the real source code and recent git changes.
- Runs the app and tries every feature once to confirm the map is true.
- Fixes only the verify skill folder, never your product code, and never weakens a check to make it pass.

Possible outcomes:

- **clean**: nothing to fix. No PR.
- **changed**: one pull request with proven fixes.
- **blocked**: stopped, with the reason (for example the health check fails).

## When to use it

- Every few weeks, or after big app changes.
- When the verify skill starts failing for no clear reason.

## How to use it

```
/test-gardener
```

## Example

You renamed the "Create note" button to "New note".

```
/test-gardener
```

Result: "changed. `features/create-note.md` was out of date (selector `#create-btn` is now `#new-note-btn`, `Notes.tsx:41`). Live run confirmed. Opened 1 PR touching `verify-notes/` only."

## Works well with

- [`/test-kitchen`](../test-kitchen/README.md): creates the skill this one maintains.
