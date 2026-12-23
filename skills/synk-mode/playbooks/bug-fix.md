# Bug Fix Playbook

1. Reproduce the bug first (use `/red-green` if a cheap test path exists).
2. Trace the root cause; avoid symptom guards.
3. Fix it and verify the regression test passes (assert observable behavior, not internals).
4. Run `/forecasting` if the change touches shared code.
