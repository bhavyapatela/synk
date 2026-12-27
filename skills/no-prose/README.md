# /no-prose

Audit `AGENTS.md`, `CLAUDE.md`, and always-on rule files to remove prose rules that are already enforced—or can be enforced—by linters, types, or tests.

## When to use it

- Your `AGENTS.md` or `CLAUDE.md` is growing long and burning always-on context tokens.
- Right after `/antidote` turns a repeated mistake into a structural check, to delete the now-redundant prose.

## How to use it

```
/no-prose
```
