---
name: blue-team
description: "Use for /blue-team. Read-only security remediation and hardening blueprint pairing with red-team: maps each finding to exact file:line patches, verification steps, and ranked proactive defenses."
disable-model-invocation: true
---

# Blue Team

Read-only remediation and hardening blueprint. Never edit files, apply patches, install packages, or read untracked `.env*` files into context (mask any matched secret). Ground every recommendation in observed code (`file:line`) and the repo's existing stack; mark unobservable runtime/edge behavior `UNVERIFIED` and inapplicable areas `N/A`.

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

## 4. Report

- **Stack & Scope:** runtime/framework, auth, DB, proxy, and CI inspected (or finding source).
- **Remediations** (`CRITICAL` to `LOW`):
  `[SEV] Title — file:line | fix: <minimal patch/config> | verify: <command/test> | risk: <caveat or none>`
- **Hardening Roadmap** (ranked Impact/Effort):
  `[IMPACT/EFFORT] Control — target file/workflow | prevents: <bug class> | sketch: <minimal change>`
