# Security Audit Playbook

1. Run `/red-team` (static + non-destructive local probing; use `--destructive` only on disposable setups).
2. Run `/blue-team` for stack-grounded remediations and hardening roadmap.
3. Optionally run `/blue-team --cure` to apply and verify fixes one by one.
