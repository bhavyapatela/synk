# Shipping Playbook

1. Check `git status` and `git diff` (no unintended files or secrets).
2. Run tests/build/lints and confirm they pass.
3. Run `/sherlock-holmes` on high-risk diffs.
4. Commit cleanly (pause before pushing to `main` or force-pushing).
