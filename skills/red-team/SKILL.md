---
name: red-team
description: "Use for /red-team. Proof-first security audit covering static checks and non-destructive active probing against a local dev server (packages, rate limits, HTTPS/HSTS, validation, RLS, CORS, IP allowlists, queries, auth, secrets)."
disable-model-invocation: true
---

# Red Team

Proof-first security audit. Prove every finding with an observed trace or absence (`file:line (or route/table/header) | check | observed trace or absence`). Never edit code, target non-local/production URLs, or read untracked `.env*` files into context (mask any matched secret). Run non-destructively by default; only run destructive payloads when `--destructive` is explicitly requested. Drop unverified guesses; mark inapplicable checks `N/A` and unobservable/edge-managed checks `UNVERIFIED`.

## 1. Scope

Identify manifests, entry points, routes, auth/middleware layers, DB/ORM clients, migrations, and proxy/infra configs (`vercel.json`, Nginx, etc.). Exclude `node_modules/`, build outputs (`dist/`, `.next/`, `vendor/`), and test/fixture files (`*.test.*`, `*.spec.*`, `__tests__/`, `*.example`). Use only repo/OS tools (`git`, native audit CLIs, text search, `curl -sIL --max-time 10` if a live URL is given, or local `curl` probes in §3).

## 2. Checks

- **Packages:** Run native vulnerability audits (`npm audit --omit=dev`, `pip-audit`, `cargo audit`, `govulncheck`); handle non-zero exits as findings, and mark missing/offline tools `UNVERIFIED`.
- **Rate limits:** Trace auth, public, and high-cost routes for missing limits, spoofable keys, or fail-open stores.
- **HTTPS / HSTS:** Check TLS enforcement, `Strict-Transport-Security`, cookie flags (`Secure`, `HttpOnly`, `SameSite`), and external `http://` URLs (ignore XML/SVG namespaces and `localhost`); run `curl -sIL --max-time 10` if a target URL is given.
- **Input & web/API validation:** Trace handlers, server actions, and webhooks for missing server-side schema/upload validation, mass assignment (`...req.body`), SSRF/open redirects (user-controlled `fetch`/`redirect` URLs), command injection/path traversal, and missing webhook HMAC/timestamp checks.
- **RLS:** If the DB is exposed to client/anon roles (else `N/A`), inspect final migration state for missing `ENABLE ROW LEVEL SECURITY`, permissive `true` policies, missing `WITH CHECK`, `SECURITY DEFINER` bypasses, or client-reachable service-role keys.
- **CORS & CSRF:** Check origin configs for `*` with `Allow-Credentials: true`, raw `Origin` reflection, `Origin: null`, suffix-match traps (`endsWith`), and missing `Vary: Origin`. Flag cookie-authenticated mutations lacking CSRF/Origin checks.
- **IP whitelisting:** Inspect allowlists and `trust proxy` topology for spoofable headers (`X-Forwarded-For` leftmost hop, `X-Real-IP`, `Forwarded`) without trusted-proxy stripping.
- **Parameterized queries:** Search DB/ORM calls for string concatenation/interpolation (exempt safe tagged templates like `Prisma.sql\`...\`` or `sql\`...\``); check dynamic identifiers (`ORDER BY`, table/column names) for allowlists.
- **Auth & secrets:** Trace protected routes for missing authn, IDOR/ownership checks, weak JWT/session verification, and prod-reachable bypasses. Check `git ls-files` for tracked `.env*` files and scan tracked source for hardcoded private/service-role keys or fallback secrets (`|| "dev..."`); redact values.

## 3. Active Probing (Local Dev Server Only)

Run only against an explicitly local target (`localhost`, `127.0.0.1`, `[::1]`)—never staging/prod URLs—and never send destructive payloads (`DELETE`, mass writes, DB-mutating SQL) unless `--destructive` is requested. If no local server is running, mark `N/A (no local server)`.

- **Auth & IDOR:** Hit protected routes unauthenticated, with tampered/stripped JWTs (`alg:none`/bad sig), and with cross-user/sequential IDs; flag anything other than `401`/`403` (or `404` for unowned IDs).
- **CORS & IP spoofing:** Send `Origin: https://evil.test` and `Origin: null` (check `Access-Control-Allow-Origin`/`-Credentials`, `Vary: Origin`); send `X-Forwarded-For: 127.0.0.1` and `X-Real-IP: 127.0.0.1` to test IP-allowlist or rate-limit bypasses.
- **Rate limits:** Fire a bounded burst (10–20 rapid `curl` calls, rotating `X-Forwarded-For` if unchecked) against auth/high-cost endpoints; verify `429` enforcement.
- **Malformed & injection payloads:** Probe schemas with wrong JSON types, extra privilege fields (`role`/`isAdmin`), `../` paths, and benign syntax probes (`'`, `"`, `{{7*7}}`, `http://169.254.169.254/`); require `400`/`422` without `500` stack traces, reflection, or outbound fetches.
- **HTTPS & cookies:** Inspect `curl -i` headers and `Set-Cookie` on auth/session responses for missing `HttpOnly`, `SameSite`, `Secure` (on prod-configured paths), `HSTS`, or leaked `X-Powered-By`/error details.
- **Destructive mode (`--destructive` opt-in only):** Before running mutating probes (`DELETE`, mass-assignment writes, file-write/SQLi), warn the user to back up their local DB/data or confirm they are on a disposable test setup, and wait for confirmation (if unconfirmed, skip and mark `UNVERIFIED (no backup/isolated state)`). Mutate only tagged probe artifacts (`__redteam_*` records, temp files), then delete only those artifacts afterward.

## 4. Report

- **Scope:** repo/branch or target URL inspected
- **Findings** (ranked `CRITICAL` to `LOW`; `none` if clean):
  `[SEV] Title — file:line (or route/table/header) | check | observed trace or absence`
- **Coverage:** one line per domain (`Packages`, `Rate limits`, `HTTPS/HSTS`, `Validation`, `RLS`, `CORS/CSRF`, `IP allowlist`, `Queries`, `Auth`, `Secrets`, `Active probing`) marked `PASS`, `FAIL (n)`, `N/A (reason)`, or `UNVERIFIED (reason)`.
