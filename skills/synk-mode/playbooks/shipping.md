# Shipping Playbook

1. Check `git status`, `git diff`, and `scripts/worktree-audit.sh` (no unintended files, worktrees, or secrets).
2. Run tests/build/lints and confirm they pass.
3. Run `/sherlock-holmes` on high-risk diffs; triage PRs in order: conflicts → review threads → CI.
4. Commit cleanly (pause before pushing to `main` or force-pushing).
