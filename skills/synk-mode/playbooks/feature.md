# Feature Playbook

1. Clarify scope (prototype a cheap spike on novel forks; use `/blueprint-buddy` for non-trivial shapes).
2. Subtract dead code first, validate at boundaries, and implement the smallest clean change reusing existing helpers.
3. Verify end-to-end on the real app/test suite (use `/test-kitchen` if needed).
4. Run `/unslop` and `/no-comments` before shipping.
