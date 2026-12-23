# Refactoring Playbook

1. Pin external behavior with tests (or `/forecasting`) before changing structure.
2. Subtract dead code and unused paths before adding new structure.
3. Migrate all callers and delete legacy APIs in one wave (no compatibility shims).
4. Re-verify behavior parity and run `/unslop` + `/no-comments`.
