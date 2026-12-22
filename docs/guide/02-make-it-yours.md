# Make It Yours

Synk is built to be forked, trimmed, and adapted to your own workflow.

## Customizing a Skill

Each skill lives in `skills/<name>/SKILL.md`. To customize one:
1. Edit the `SKILL.md` directly (or copy it to your project's `.claude/skills/<name>/` or `.cursor/skills/<name>/`).
2. Keep `SKILL.md` short and imperative—every extra line is loaded into context whenever the skill runs.
3. Use `/calibrator` after a session to mine durable learnings and route them into concrete edits on the skills you actually used.

## Adding Your Own Skill

1. Create `skills/<your-skill>/SKILL.md` with YAML frontmatter (`name`, `description`, `disable-model-invocation: true`).
2. Keep it self-contained with zero external plugin dependencies.
3. Add it to the table in `README.md`.
