# /sweep

Finds disk space left behind by AI coding tools and lets you delete the parts you choose.

## What it does

- **Cleanable:** old Claude temp sessions, Antigravity browser recordings and browser cache, and finished git worktrees that AI tools created (`.claude`, `.codex` or `.cursor` worktree folders).
- **Report only:** conversations, Claude projects, Codex, Cursor, and the npm and pip caches. For package caches it prints the official command where there is one.
- **Held:** anything changed in the last 48 hours, temp folders with a git repo or `.env`, and worktrees that are locked, detached or have work that is not pushed.

## How to use it

```
/sweep
```

Claude runs the scan and gives you a command. Run it in your own PowerShell window:

```powershell
node skills/sweep/scripts/sweep.mjs scan --repo C:\path\to\repo
node skills/sweep/scripts/sweep.mjs clean <id> <id> --repo C:\path\to\repo
```

`clean` lists the items and waits for you to type the code it shows, such as `delete 4821`. Deletion is permanent and skips the Recycle Bin.

## Notes

- Needs Node 22, and git 2.36 or newer for worktrees.
- An id stops working if the folder changes. Scan again to get a new one.
- Files in use are skipped and listed.
- Close Antigravity's browser before you clean its cache.
- The scan does not list folders under 1 MB.

## Tests

```powershell
node --test skills/sweep/scripts/sweep.test.mjs
```
