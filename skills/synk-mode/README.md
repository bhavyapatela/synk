# /synk-mode

Turns on the Synk working style. The agent works on its own, tells you the truth, checks its own work, and spends few tokens.

## What it does

When on, the agent follows these rules:

1. **Autonomy:** goes ahead on things that can be undone, but stops before things that can't (force-push, deploys, deleting data).
2. **Candor:** gives its honest opinion and pushes back on weak ideas.
3. **Proof first:** checks results on the real thing instead of asking you to.
4. **Few tokens:** reads small files and diffs first, keeps helpers read-only, keeps replies short.
5. **Helpers:** tells spawned subagents to read `worker.md` first.
6. **Playbooks:** picks the right guide in `playbooks/` (`feature`, `bug-fix`, `shipping`, `security-audit`, `investigation`, `refactoring`, `perf`, `eval`) and the right Synk skill.

## When to use it

- At the start of a work session.
- When you want less back-and-forth and more finished work.

## How to use it

```
/synk-mode
```

Then describe your task as usual.

## Example

```
/synk-mode
Fix the bug where the cart total is wrong with coupons
```

The agent picks the bug-fix playbook, uses [`/red-green`](../red-green/README.md) to write a failing test, fixes it, runs the tests itself, and reports briefly. It stops and asks before anything risky like pushing.

## Skill routing it uses

- Design: `/blueprint-buddy` or `/royal-rumble`
- Parallel slices / sweeps: `/taskforce`
- Bug fix: `/red-green`. Impact: `/forecasting`
- Security: `/red-team` then `/blue-team`. Review: `/sherlock-holmes`
- Cleanup: `/unslop` then `/no-comments`. Learnings: `/calibrator`
