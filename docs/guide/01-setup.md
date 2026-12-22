# Set up Synk

Synk is a self-contained skill playbook (`skills/<name>/SKILL.md`) designed to work across Claude Code, Cursor, Antigravity, and other skill-compatible agents with zero external plugin dependencies.

## Install

Clone the repo and copy (or symlink) the `skills/` folders into your agent's skills directory:

- **Claude Code:** `~/.claude/skills/` (global) or `.claude/skills/` (project)
- **Cursor:** `~/.cursor/skills/` (global) or `.cursor/skills/` (project)
- **Antigravity / other agents:** `~/.agents/skills/` (global) or `.agents/skills/` (project)

## Models & Token Budget

Synk skills do **not** require extra model config files or hardcoded model slugs. Multi-agent skills (`/royal-rumble`, `/sherlock-holmes`) automatically use **2** available host-agent models (or inherit the parent model) to keep token usage low.

## Project Verification (`/test-kitchen` + `/test-gardener`)

If your project doesn't have a scripted way to prove app behavior end-to-end, run `/test-kitchen` to generate a project-local `verify-<app>` skill and a 3-feature map, then run `/test-gardener` periodically to keep it honest as the app changes.
