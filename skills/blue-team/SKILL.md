---
name: blue-team
description: "Use for /blue-team. Read-only by default (opt-in --cure applies verified fixes). Security remediation and hardening blueprint pairing with red-team: maps each finding to exact file:line patches, verification steps, and ranked proactive defenses."
disable-model-invocation: true
---

# Blue Team

Read-only remediation and hardening blueprint by default; only edit files when `--cure` is explicitly requested. Never edit files or apply patches in default mode, install/upgrade packages without explicit confirmation, or read untracked `.env*` files into context (mask any matched secret). Ground every recommendation in observed code (`file:line`) and the repo's existing stack; mark unobservable runtime/edge behavior `UNVERIFIED` and inapplicable areas `N/A`.

## 1. Scope & Grounding

Consume `/red-team` findings if provided; otherwise run a read-only pass over manifests, routes, auth/middleware, validation schemas, DB/migrations, proxy configs (`vercel.json`, Nginx, etc.), and CI workflows (excluding `node_modules/`, build outputs, and fixtures). Read the surrounding code at each finding's `file:line` so every fix reuses existing helpers, validators, and patterns without adding unnecessary dependencies.

## 2. Remediations

For each finding (ranked `CRITICAL` to `LOW`; `none` if clean), define:
- **Exact patch:** Minimal code or config diff at `file:line` (or route/table/header) targeting the root cause, not just the symptom. Note any compatibility or breakage risk (e.g., strict CORS/CSP affecting valid clients).
- **Verification:** The exact command, `curl` check, or focused regression test proving the flaw is closed without breaking expected behavior.

## 3. Proactive Hardening

Propose structural defenses tailored to observed repo gaps so bug classes stay closed, ranked by **Impact vs. Effort** (`HIGH/LOW` first):
- **Centralized defaults:** Move repeated per-route auth, validation, rate-limit, CORS, or security-header checks into shared middleware, wrappers, or base configs.
- **Least privilege:** Tighten DB roles/RLS defaults, scope API/service keys, enforce explicit allowlists over blocklists, and require fail-closed behavior on store/config errors.
- **Automated gates:** Add CI/pre-merge checks matching the stack (audit CLIs, secret scanning, migration/RLS checks, security regression tests).

## 4. Curing Mode (`--cure` opt-in only)

Run only when `--cure` is explicitly passed; never apply edits in default mode.

- **Git & backup pre-flight:** Before editing, check `git status` and current branch. Warn and wait for explicit user confirmation if the working tree is dirty or on a primary branch (`main`/`master`), recommending a clean working tree or dedicated branch (e.g., `fix/blue-team-cure`). If unconfirmed, skip all edits and return the read-only §2–§3 blueprint.
- **Scoped minimal fixes:** Apply §2 remediations in `CRITICAL` to `LOW` order (leave §3 hardening unapplied unless explicitly requested) using the minimal diff at each `file:line`. Pause for confirmation before applying any change flagged with compatibility/breakage risk, DB/RLS migrations, or dependency installs/upgrades. Never modify `.env*` files or unrelated code, and never commit or push changes unless asked.
- **Verify-then-keep:** Immediately after each fix, run its §2 `Verify` command/test (and relevant existing tests/typechecks). If verification fails or introduces a regression, revert that edit immediately and report it as `REVERTED` (or `UNVERIFIED`) rather than leaving broken code behind.

## 5. Report

- **Stack & Scope:** runtime/framework, auth, DB, proxy, and CI inspected (or finding source).
- **Remediations** (`CRITICAL` to `LOW`):
  `[SEV] Title — file:line | fix: <minimal patch/config> | verify: <command/test> | risk: <caveat or none>`
  *(When `--cure` runs, append `| cure: APPLIED & VERIFIED | REVERTED (<reason>) | SKIPPED (<reason>)` and include a `git diff --stat` summary.)*
- **Hardening Roadmap** (ranked Impact/Effort):
  `[IMPACT/EFFORT] Control — target file/workflow | prevents: <bug class> | sketch: <minimal change>`
