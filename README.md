# Synk Skill Playbook

I'm Bhavya, an AI-driven engineer who loves rage coding. I've built [Polaris](http://seopolaris.com/), the north star for SEO teams.

**Synk** is a playbook for engineers like me who have limited tokens but unlimited desires. Designed to work across Claude Code, Cursor, Antigravity, and other skill-compatible agents.

PRs are welcome!

## Get Started

1. Clone the repo:
   ```bash
   git clone https://github.com/bhavyapatela/synk.git
   ```
2. Copy (or symlink) the `skills/` folders into your agent's skills directory:
   - **Claude Code:** `~/.claude/skills/` (global) or `.claude/skills/` (project)
   - **Cursor:** `~/.cursor/skills/` (global) or `.cursor/skills/` (project)
   - **Antigravity / other agents:** `~/.agents/skills/` (global) or `.agents/skills/` (project)

See [docs/guide/01-setup.md](docs/guide/01-setup.md) and [docs/harness/claude-code.md](docs/harness/claude-code.md) for more details.

## Usage

Trigger any skill with its `/<skill-name>` command:
- **Start with `/synk-mode`** to enable low-token autonomy, candor, and playbook routing.
- **Not sure which skill to use?** Run `/synk-help` and describe your task.
- **Security audit:** Run `/red-team` (or `/red-team --destructive` on a disposable local setup), then `/blue-team` (or `/blue-team --cure` to apply & verify fixes).

## Skills

### Core Mode & Help
| Skill | Command | Description |
| :--- | :--- | :--- |
| [synk-mode](skills/synk-mode/SKILL.md) | `/synk-mode` | Low-token, high-autonomy engineering mode with proof-first verification and playbook routing. |
| [synk-help](skills/synk-help/SKILL.md) | `/synk-help` | Recommend the right `synk` skill, recipe, or prompting pattern for your task. |

### Planning & Architecture
| Skill | Command | Description |
| :--- | :--- | :--- |
| [blueprint-buddy](skills/blueprint-buddy/SKILL.md) | `/blueprint-buddy` | Sketch types, signatures, and module boundaries before writing code. |
| [stark](skills/stark/SKILL.md) | `/stark` | Inspired by Tony Stark. Make a task deeper, not bigger, then rewrite the prompt. |
| [royal-rumble](skills/royal-rumble/SKILL.md) | `/royal-rumble` | Run parallel candidates against a rubric, pick the best base, graft improvements, and verify. |
| [taskforce](skills/taskforce/SKILL.md) | `/taskforce` | Fan out parallel workers across partitioned slices or verification sweeps, then synthesize results. |
| [mirror-me](skills/mirror-me/SKILL.md) | `/mirror-me` | Restate in your own words what the user's goals are and what problem they're trying to solve. |

### Understanding & Analysis
| Skill | Command | Description |
| :--- | :--- | :--- |
| [how](skills/how/SKILL.md) | `/how` | Explain how existing code works, grounded in actual file paths and symbols. |
| [why](skills/why/SKILL.md) | `/why` | Explain why code is shaped the way it is from git history and context. |
| [forecasting](skills/forecasting/SKILL.md) | `/forecasting` | Find what a change could break somewhere else before it ships, proven by running code. |

### Review, Testing & Verification
| Skill | Command | Description |
| :--- | :--- | :--- |
| [sherlock-holmes](skills/sherlock-holmes/SKILL.md) | `/sherlock-holmes` | Adversarial multi-model review where only findings proven by an actual command run survive. |
| [red-green](skills/red-green/SKILL.md) | `/red-green` | Write a focused failing regression test before fixing a bug, then prove it passes. |
| [test-kitchen](skills/test-kitchen/SKILL.md) | `/test-kitchen` | Generate a project-local `verify-<app>` skill and feature map, then prove it end-to-end. |
| [test-gardener](skills/test-gardener/SKILL.md) | `/test-gardener` | Periodically audit and update a project's verification skill and feature map from source and live runs. |

### Security
| Skill | Command | Description |
| :--- | :--- | :--- |
| [red-team](skills/red-team/SKILL.md) | `/red-team` | Proof-first security audit with local probing and opt-in `--destructive` mode. |
| [blue-team](skills/blue-team/SKILL.md) | `/blue-team` | Read-only remediation and hardening blueprint with opt-in `--cure` mode. |

### Code Hygiene & Continuous Improvement
| Skill | Command | Description |
| :--- | :--- | :--- |
| [unslop](skills/unslop/SKILL.md) | `/unslop` | Remove AI-generated bloat, dead code, and unnecessary abstractions. |
| [no-comments](skills/no-comments/SKILL.md) | `/no-comments` | Strip redundant or noisy comments while preserving non-obvious *why* comments. |
| [no-prose](skills/no-prose/SKILL.md) | `/no-prose` | Audit `AGENTS.md` / `CLAUDE.md` and remove prose rules enforceable by linters, types, or tests. |
| [antidote](skills/antidote/SKILL.md) | `/antidote` | Turn repeated agent mistakes into repo-level guardrails (architecture, types, lints, tests). |
| [calibrator](skills/calibrator/SKILL.md) | `/calibrator` | Mine a session transcript for durable learnings and route them to concrete skill edits. |
| [humanize](skills/humanize/SKILL.md) | `/humanize` | Restate the last message in plain, jargon-free human language. |
| [sweep](skills/sweep/SKILL.md) | `/sweep` | Find disk space left by AI coding tools and delete only the items you approve. |
| [unmark](skills/unmark/SKILL.md) | `/unmark` | Remove AI sparkle/watermark from images cleanly. |

## Reference

- [AI Dictionary](ai-dictionary/README.md) — High-signal engineering and agentic-workflow terms that unlock better outputs from coding agents.

## License

[MIT](LICENSE)
