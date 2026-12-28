---
name: synk-help
description: "Use for /synk-help or 'which synk skill should I use'. Recommends the right synk skill, workflow, or prompting pattern for the user's task."
disable-model-invocation: true
---

# Synk Help

Answer the user's question about `synk` concisely and recommend the exact skill(s) for their task.

## Quick Router

- **Operating mode:** `/synk-mode` (autonomy, candor, proof-first, playbook routing)
- **Planning & Design:** `/stark` (sharpen prompt), `/blueprint-buddy` (architecture), `/royal-rumble` (multi-model bakeoff), `/taskforce` (parallel slices/sweeps), `/mirror-me` (restate goals)
- **Understanding:** `/how` (how code works), `/why` (git/design rationale), `/forecasting` (impact/blast radius)
- **Review & Testing:** `/sherlock-holmes` (adversarial diff review), `/red-green` (TDD bug fix), `/test-kitchen` (generate `verify-<app>`), `/test-gardener` (maintain `verify-<app>`)
- **Security:** `/red-team` (audit + local probing, `--destructive` opt-in), `/blue-team` (remediations + hardening, `--cure` opt-in)
- **Hygiene & Meta:** `/unslop` (remove bloat), `/no-comments` (strip noise + fix workarounds), `/no-prose` (prune enforceable `AGENTS.md`/`CLAUDE.md` prose), `/antidote` (prevent repeated mistakes), `/calibrator` (mine session learnings), `/humanize` (plain language), `/unmark` (remove image watermarks), `/sweep` (free disk space used by AI tools)

See [`references/recipes.md`](references/recipes.md) for common workflows and [`references/prompting.md`](references/prompting.md) for prompting tips.
