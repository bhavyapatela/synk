# Recipes and Pitfalls

## Common Recipes

- **New feature (low-token):** `/stark` (optional, for complex tasks) → `/blueprint-buddy` → implement → `/red-team` → `/blue-team` (or `--cure`).
- **Bug fix:** `/red-green` (write failing test first, then fix) → `/forecasting` (check what else it could break).
- **Pre-merge cleanup:** `/unslop` → `/no-comments` → `/sherlock-holmes` (on the branch diff).
- **App verification:** `/test-kitchen` once to generate `verify-<app>` → `/test-gardener` periodically to keep it honest.

## Pitfalls to Avoid

- **Don't run `/royal-rumble` or `/sherlock-holmes` on trivial tasks:** They spawn parallel subagents and cost more tokens—save them for high-risk or contested changes.
- **Don't run `/red-team --destructive` on production:** Always use a disposable local/test setup.
- **Don't skip `/blue-team`'s `Verify` step:** Every security fix should be proven with a concrete check.
