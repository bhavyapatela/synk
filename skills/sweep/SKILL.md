---
name: sweep
description: "Use for /sweep or 'free the disk space my AI coding tools used'. Scans local leftovers (Claude temp sessions, Antigravity recordings and browser cache, git worktrees), then hands the user a command that deletes only the items they pick. Never touches conversations, memory, settings or credentials."
disable-model-invocation: true
---

# Sweep

Find disk space left behind by AI coding tools. You scan; the user deletes.

## Workflow

1. Run the scan. It changes nothing and can take a minute or two. Use the absolute path of `scripts/sweep.mjs` in the folder holding this file:
   `node "<skill-folder>/scripts/sweep.mjs" scan`
   Add `--repo <path>` to check that repo's git worktrees too.
2. Show the user what is cleanable, held (with the reason) and report-only, largest first. Say what each cleanable item is: temp sessions can contain scripts and screenshots, and recordings cannot be recreated.
3. Leave out the id of your own scratchpad session. Tell the user to close other AI sessions they still need, because the script only knows that a folder has been idle for 48 hours.
4. When the user picks items, fill their ids into the command the scan printed. Give it to them to run in their own PowerShell window.
5. After they run it, scan again and report the space freed and anything skipped.

## Rules

- Never run `clean` yourself, including through a terminal tool, and never type the confirmation. The script refuses agent sessions; do not work around that.
- Never delete a held or report-only item by other means. Explain the reason and let the user decide.
- Do not open the files found. Names and sizes are enough.
- For package caches, pass on the official command the scan prints.
