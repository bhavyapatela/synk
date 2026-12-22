# /blue-team

The fix-it partner of `/red-team`. It takes security problems and tells you exactly how to fix them. By default it only reads and plans. It does not change your files.

## What it does

- Uses the findings from `/red-team` (or does its own quick read of your project).
- For each problem, gives a small fix at the exact `file:line` and a way to check the fix worked.
- Suggests longer-term protections, ranked by how much they help and how hard they are.
- With `--cure`, it applies the fixes for you, one at a time, and checks each one.

## When to use it

- Right after `/red-team` reports problems.
- When you want a security to-do list that matches your own code and tools.
- When you want fixes applied safely with checks (`--cure`).

## When not to use it

- Don't run `--cure` on a messy working folder or straight on `main`. Use a separate branch.

## How to use it

```
/blue-team          # read-only plan. Changes nothing.
/blue-team --cure   # applies the fixes and verifies each one
```

What `--cure` does for safety:

1. Checks `git status` and your branch. If your folder has uncommitted changes, or you're on `main`/`master`, it stops and asks. It suggests a branch like `fix/blue-team-cure`.
2. Asks before risky changes (things that could break clients, database changes, package installs).
3. Runs the check after every fix. If a fix fails, it undoes it and marks it `REVERTED`.
4. Never touches `.env` files. Never commits or pushes unless you ask.

## Example

After `/red-team` found "no rate limit on login":

```
/blue-team
```

Sample result:

```
[HIGH] No rate limit on login — routes/auth.js:14
  fix: add the existing limiter middleware: router.post('/login', limiter, login)
  verify: send 20 quick POSTs to /login, expect 429 after the limit
  risk: none

Hardening roadmap
[HIGH/LOW] Shared security middleware — server.js | prevents: routes missing limits | sketch: apply limiter and auth once at the router level
```

Then run `/blue-team --cure` on a new branch to apply it.

## Works well with

- [`/red-team`](../red-team/README.md): finds the problems first.
