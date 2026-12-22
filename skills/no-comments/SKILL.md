---
name: no-comments
description: "Strip redundant or workaround comments, fix root causes they hide, and encode real constraints while preserving non-obvious why comments."
disable-model-invocation: true
---

# No comments

Audit comments in scope, fix root causes behind workaround comments, and encode enforceable constraints.

## Scope

Use the caller's files or diff. Otherwise use `git diff main...HEAD` plus the working tree. Inspect only touched files and surrounding context.

## Rubric

- **Delete:** "What" narration, section banners, commented-out code, changelogs/TODOs, and workaround comments explaining *our* code (flag the underlying hack to fix).
- **Flag to fix:** Scoped lint/type suppressions (`eslint-disable`, `@ts-expect-error`, `@ts-ignore`, etc.) hiding correctness or safety issues.
- **Verify constraints:** For `IMPORTANT`, `do not remove`, `do not change wording`, or `talk to X`, trace the symbol or check git history (`/why`). If unverified or refuted, delete.
- **Keep:** Only non-obvious *why* about external facts we cannot change (library/OS/wire quirks, external API contracts) or narrowly scoped directives with an explicit reason.

## Steps

1. **Audit (read-only).** List every comment and suppression in scope with its bucket (`Delete`, `Fix`, `Constraint`, or `Keep` + proof). If the diff is large and the runtime supports a read-only subagent, run this audit there for a fresh pass; otherwise run it directly. Do not edit code yet.
2. **Fix accepted flags.** Apply trivial deletes/cleanups directly. For workaround comments or correctness suppressions needing structural change, sketch the smallest shape first (or use `/blueprint-buddy`), then implement the smallest in-scope root-cause fix and remove the workaround. Never bolt on symptom guards or widen scope; report out-of-scope causes as open.
3. **Handle verified constraints.** Leave keeps about unchangeable external facts. For in-repo constraints, propose the cheapest enforcement (type > lint > test) and wait for approval (unattended/eval runs require pre-approval). If approved, encode then delete the comment; otherwise delete and report the constraint open.
4. **Report:** Deleted count, kept comments (with reason), root-cause fixes, encoded constraints, and open/out-of-scope items.
