# /red-team

A security check for your code. It looks for weak spots and proves each one with real evidence. It never edits your code.

## What it does

- Reads your code and config for common security problems: old packages, missing rate limits, weak HTTPS, bad input checks, open CORS, spoofable IPs, unsafe database queries, broken login checks, and leaked secrets.
- Can also send test requests to your **local** dev server (`localhost` only) to see how it really behaves.
- Reports every finding with proof: `file:line | what was checked | what was seen (or missing)`.
- Anything it can't confirm is marked `UNVERIFIED`. Anything that doesn't apply is marked `N/A`.

## When to use it

- Before you deploy or open a pull request that touches login, APIs, or the database.
- When you want a quick security health check of a project.
- Before running `/blue-team`, which fixes what red-team finds.

## When not to use it

- Never point it at staging or production. It only probes local servers.
- Not a replacement for a professional penetration test.

## How to use it

```
/red-team                 # safe mode: reads code, sends harmless test requests to localhost
/red-team --destructive   # also sends requests that can change or delete data (read the warning below first)
```

Start your app locally first if you want the live probing part. If no local server is running, that part is skipped.

## ⚠️ Disclaimer: the `--destructive` option

**Read this before you use `--destructive`.**

`--destructive` sends requests that can **change or delete data**. Examples: `DELETE` calls, bulk writes, file writes, and SQL injection attempts. If your app is connected to real data, you could lose it.

Only use it if **all** of these are true:

1. The server is running on **your own machine** (`localhost`, `127.0.0.1`, or `[::1]`).
2. The database holds **throwaway test data**, or you have a **fresh backup**.
3. The app is **not** connected to production, staging, or any shared service (shared database, payment provider, email service, third-party APIs).
4. You have **permission** to test this system.

What the skill does to protect you:

- It stops and asks you to confirm you have a backup or a disposable setup. If you don't confirm, it skips the risky tests and marks them `UNVERIFIED (no backup/isolated state)`.
- It only creates test records tagged `__redteam_*` or temporary files, and it deletes only those afterward.

What it can't promise:

- It can't guarantee your data is safe if the app talks to outside services, or if cleanup fails.
- You are responsible for what runs on your machine. Never run `--destructive` against a system you don't own or have no permission to test.

**If you're not sure, don't use `--destructive`.** The default mode finds most problems without any risk.

## Example

You built a notes API and want to check it before release.

```
/red-team
```

Sample result:

```
Scope: repo main, local server http://localhost:3000

Findings
[HIGH] No rate limit on login — routes/auth.js:14 | rate limits | 20 rapid POSTs to /login all returned 200, no 429
[MEDIUM] Open CORS with cookies — server.js:9 | CORS | Origin: https://evil.test echoed back with Allow-Credentials: true
[LOW] Server version leaked — header X-Powered-By | HTTPS/cookies | "Express" shown

Coverage
Packages PASS | Rate limits FAIL (1) | HTTPS/HSTS UNVERIFIED (handled by host)
Validation PASS | RLS N/A (no client DB access) | CORS/CSRF FAIL (1)
IP allowlist N/A | Queries PASS | Auth PASS | Secrets PASS | Active probing PASS
```

Next step: run `/blue-team` to get the exact fixes.

## Works well with

- [`/blue-team`](../blue-team/README.md): turns these findings into fixes.
- [`/sherlock-holmes`](../sherlock-holmes/README.md): reviews a code change by trying to break it.
