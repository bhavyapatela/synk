# /no-comments

Cleans up code comments. It deletes the useless ones, fixes the problems that "workaround" comments hide, and keeps the ones that really help.

## What it does

It sorts each comment in your changed files into a bucket:

- **Delete:** comments that just repeat the code, section banners, commented-out code, old TODOs and changelogs.
- **Fix:** hacks and lint or type suppressions (`eslint-disable`, `@ts-ignore`) that hide real problems. It fixes the root cause and removes the workaround.
- **Verify:** "do not remove" or "IMPORTANT" notes. It checks they're true (using git history). If not, they go.
- **Keep:** non-obvious reasons about things you can't change, like a library quirk or an outside API rule.

It audits first without editing, then fixes. For rules that belong in code, it suggests a type, lint, or test and waits for your OK.

## When to use it

- Before opening a pull request.
- When a file is full of noisy or outdated comments.

## How to use it

```
/no-comments
```

By default it looks at `git diff main...HEAD` plus your working changes. You can also give it files.

## Example

Before:

```js
// loop through users
for (const u of users) { /* ... */ }
// @ts-ignore
const id = user.id.toString();
```

Result: the first comment is deleted. The `@ts-ignore` is flagged and the real type bug (`id` can be undefined) is fixed.

Final report: "Deleted 12, kept 2 (with reasons), 1 root-cause fix, 0 open."

## Works well with

- [`/why`](../why/README.md): checks old constraints.
- [`/blueprint-buddy`](../blueprint-buddy/README.md): for bigger fixes.
