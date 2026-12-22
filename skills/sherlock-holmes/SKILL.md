---
name: sherlock-holmes
description: "Use for \"sherlock-holmes\", \"adversarial review\", \"multi-model review\", \"challenge this\", \"stress test this code\", \"find blind spots\", or \"tear this apart\". Adversaries try to break a change or design, and only findings proven by a run survive."
disable-model-invocation: true
---

# Sherlock Holmes

Adversaries try to break a change or a design. Only findings proven by an actual run survive. Report findings; do not apply fixes.

## Frame

State the intent in 1–2 sentences from the user's message, commits, and PR description (ask only if unclear).
Pre-compute the scope once: write the diff (merge-base → `HEAD` + uncommitted changes) and changed file list to `/tmp/sherlock-<slug>.diff`.

## Fan out

Use **2** distinct models available in the host agent (3+ only if requested; omit `model` to inherit the parent model if no distinct models are specified, keep ≥2).
Run adversaries read-only against `/tmp/sherlock-<slug>.diff` and the current tree by default; only create an isolated worktree (copying uncommitted changes if dirty) when an adversary needs to write/run a repro script.

Give each adversary the diff path, intent, and this brief:
> Attack the scoped behavior first. Report only findings proven by a command you ran. Emit `no findings` if none.
> Max 5 findings, ranked by severity. Per finding: `Title | Exact command | Failing output tail (≤15 lines) | Expected output per intent`.
> Omit style, naming, and unverified hunches.

## Verify

1. Group findings by root cause/location *first*, then rerun 1 representative command per unique failure.
2. Keep a finding only if the output fails and breaks the stated intent. Drop the rest.

## Output

- **Intent:** 1–2 sentences
- **Findings:** verified findings with command + failing tail + intent violation
- **Dropped:** 1-line summary (e.g., `Dropped: A=1 (not run), B=0`)
