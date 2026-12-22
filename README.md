# Synk Skill Playbook

I'm Bhavya, an AI-driven engineer who loves rage coding. I've built [Polaris](http://seopolaris.com/), the north star for SEO teams.

**Synk** is a playbook for engineers like me who have limited tokens but unlimited desires. Designed to work across Claude Code, Cursor, Antigravity, and other skill-compatible agents.

PRs are welcome!

## Skills

### Planning & Architecture
| Skill | Command | Description |
| :--- | :--- | :--- |
| [blueprint-buddy](blueprint-buddy/SKILL.md) | `/blueprint-buddy` | Sketch types, signatures, and module boundaries before writing code. |
| [stark](stark/SKILL.md) | `/stark` | Inspired by Tony Stark. Make a task deeper, not bigger, then rewrite the prompt. |
| [royal-rumble](royal-rumble/SKILL.md) | `/royal-rumble` | Run parallel candidates against a rubric, pick the best base, graft improvements, and verify. |
| [mirror-me](mirror-me/SKILL.md) | `/mirror-me` | Restate in your own words what the user's goals are and what problem they're trying to solve. |

### Understanding & Analysis
| Skill | Command | Description |
| :--- | :--- | :--- |
| [how](how/SKILL.md) | `/how` | Explain how existing code works, grounded in actual file paths and symbols. |
| [why](why/SKILL.md) | `/why` | Explain why code is shaped the way it is from git history and context. |
| [forecasting](forecasting/SKILL.md) | `/forecasting` | Find what a change could break somewhere else before it ships, proven by running code. |

### Review, Testing & Verification
| Skill | Command | Description |
| :--- | :--- | :--- |
| [sherlock-holmes](sherlock-holmes/SKILL.md) | `/sherlock-holmes` | Adversarial multi-model review where only findings proven by an actual command run survive. |
| [red-green](red-green/SKILL.md) | `/red-green` | Write a focused failing regression test before fixing a bug, then prove it passes. |
| [test-kitchen](test-kitchen/SKILL.md) | `/test-kitchen` | Generate a project-local `verify-<app>` skill and feature map, then prove it end-to-end. |
| [test-gardener](test-gardener/SKILL.md) | `/test-gardener` | Periodically audit and update a project's verification skill and feature map from source and live runs. |

### Security
| Skill | Command | Description |
| :--- | :--- | :--- |
| [red-team](red-team/SKILL.md) | `/red-team` | Proof-first security audit with local probing and opt-in `--destructive` mode. |
| [blue-team](blue-team/SKILL.md) | `/blue-team` | Read-only remediation and hardening blueprint with opt-in `--cure` mode. |

### Code Hygiene & Continuous Improvement
| Skill | Command | Description |
| :--- | :--- | :--- |
| [unslop](unslop/SKILL.md) | `/unslop` | Remove AI-generated bloat, dead code, and unnecessary abstractions. |
| [no-comments](no-comments/SKILL.md) | `/no-comments` | Strip redundant or noisy comments while preserving non-obvious *why* comments. |
| [antidote](antidote/SKILL.md) | `/antidote` | Turn repeated agent mistakes into repo-level guardrails (architecture, types, lints, tests). |
| [calibrator](calibrator/SKILL.md) | `/calibrator` | Mine a session transcript for durable learnings and route them to concrete skill edits. |
| [humanize](humanize/SKILL.md) | `/humanize` | Restate the last message in plain, jargon-free human language. |

## License

[MIT](LICENSE)
