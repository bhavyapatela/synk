---
name: test-kitchen
description: "Generate a project-local verification skill that drives your app the way a user does — any language, framework, or platform. Use for /test-kitchen, \"make a control skill for this repo\", or when a project has no scripted way to prove UI/CLI/service behavior."
disable-model-invocation: true
---

# Create a verification skill

Generate `.cursor/skills/verify-<app>/` so a cold agent can launch, drive, and verify the app.

## 1. Interview the repo, not the user

Inspect entry-point manifests (`package.json`, `Makefile`, `pyproject.toml`, `README`, existing test/e2e configs) in one parallel batch first. Stop exploring secondary surfaces once these are known:
- **Surface:** primary user-facing surface (web UI, CLI/TUI, desktop, API, mobile, library).
- **Run:** documented dev/start command, ports, env vars, seed data, auth.
- **Drive:** existing harnesses first (Playwright, Cypress, expect, curl, CDP), then generic recipes.
- **Observe:** screenshots, terminal transcripts, responses, logs, exit codes, DB state.
- **Isolate:** whether two instances can run side-by-side (ports, data dirs, profiles).

Run the documented build/start command once; if it fails for a non-trivial reason (more than a missing env/scaffolding dir), report the exact error and stop.

## 2. Generate the skill

Write `.cursor/skills/verify-<app>/SKILL.md` (≤120 lines, command-first, no tutorials or placeholders) with YAML frontmatter (`name: verify-<app>`, `description`) and these sections:
- **Launch:** exact start command, empty data dir + migrations/seed, and a real usability check (not just open port).
- **Doctor:** read-only health check.
- **Drive:** stable selectors/handles and exact actions.
- **Evidence:** prove the real user path + side effects; verify dry-runs don't hit network/disk.
- **Cleanup:** kill only PIDs you started; keep captured evidence intact.
- **Helpers:** executable scripts with shown invocations.

## 3. Seed the feature map

Create `.cursor/skills/verify-<app>/features/README.md` + top **3** core user-facing feature files (terse bullets; omit baseline preconditions already in `README.md`). Use these 4 H2s per file:
- `## Sub-features`
- `## How to get to it (user POV)`
- `## Driving it with <harness>`
- `## Gotchas`

Mark any seeded feature not executed in Step 4 as `unverified`. (See [`references/feature-map-example/`](references/feature-map-example/) only if you need a concrete example.)

## 4. Prove it before handing over

Run end-to-end once: `launch → doctor → drive 1 mapped feature → capture evidence → cleanup → confirm evidence exists`. Fix only what fails (and run cleanup after failed attempts). If proved in a stand-in, list any setup steps the real target lacks.

## 5. Offer the maintenance loop

Point the user at `/test-gardener` for keeping the map honest as the app changes.
