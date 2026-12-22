# Synk in Claude Code

Synk skills are agent-agnostic. In Claude Code, skills with `disable-model-invocation: true` are triggered manually via `/<skill-name>` (e.g., `/red-team`, `/royal-rumble`).

## Tool Mapping

| Skill Concept | Claude Code |
| :--- | :--- |
| Spawn parallel subagents | `Agent` tool (`subagent_type: "general-purpose"` or `"Explore"` for read-only) |
| Ask user for confirmation | `AskUserQuestion` (or plain text in `-p` mode) |
| Isolated worktree | `isolation: "worktree"` |
| Run another Synk skill | `Read` `skills/<name>/SKILL.md` and follow it directly |

## Skills Directory

- **Project-level:** `.claude/skills/<skill>/SKILL.md`
- **Personal/global:** `~/.claude/skills/<skill>/SKILL.md`

`/calibrator` and `/test-gardener` both recognize `.claude/skills/` automatically.
