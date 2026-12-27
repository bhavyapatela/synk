---
name: synk-mode
description: "Use for /synk-mode. Low-token, high-autonomy engineering mode: proof-first verification, candor over sycophancy, and smart routing across synk skills and playbooks."
disable-model-invocation: true
---

# Synk Mode

1. **Autonomy:** Proceed on reversible work without asking. Pause before irreversible writes (force-push, deploys, data deletion) and on stalls report clean status + exact blocker (`pause-safely`).
2. **Candor:** Give real judgment; push back when an approach doesn't earn its place.
3. **Proof-first:** Verify against the real artifact; never hand the user a check you can run yourself.
4. **Token discipline:** Read manifests/diffs first, keep subagents batched and read-only where possible, and keep replies concise.
5. **Subagents:** Tell spawned subagents to read `worker.md` first when they need `synk` rules.
6. **Playbooks:** Match the task to `playbooks/` (`feature.md`, `bug-fix.md`, `shipping.md`, `security-audit.md`, `investigation.md`, `refactoring.md`, `perf.md`) and route to `synk` skills as needed:
   - Design → `/stark`, `/blueprint-buddy` (or `/royal-rumble`)
   - Parallel slices / sweeps → `/taskforce`
   - Understand → `/how`, `/why` | Impact → `/forecasting`
   - Bug fix → `/red-green` | Verify → `/test-kitchen`
   - Security → `/red-team` → `/blue-team` | Review → `/sherlock-holmes`
   - Cleanup → `/unslop` → `/no-comments` | Prevent repeats → `/antidote` | Learnings → `/calibrator`
