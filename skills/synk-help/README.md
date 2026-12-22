# /synk-help

Not sure which Synk skill to use? Describe your task and this tells you.

## What it does

Gives a short answer naming the exact skill or skills for your task, with links to ready-made recipes and prompting tips.

## When to use it

- You're new to Synk.
- You have a task and don't know where to start.

## How to use it

```
/synk-help <describe your task>
```

## Quick guide

| I want to... | Use |
| :--- | :--- |
| Work with less back-and-forth | `/synk-mode` |
| Plan or design | `/stark`, `/blueprint-buddy`, `/royal-rumble`, `/mirror-me` |
| Understand code | `/how`, `/why`, `/forecasting` |
| Review and test | `/sherlock-holmes`, `/red-green`, `/test-kitchen`, `/test-gardener` |
| Check security | `/red-team`, `/blue-team` |
| Clean up and improve | `/unslop`, `/no-comments`, `/antidote`, `/calibrator`, `/humanize`, `/unmark` |

## Example

```
/synk-help I changed the login flow and want to be sure I didn't break anything or leave a security hole
```

Answer: "Run `/forecasting` on the change to see what it could break elsewhere. Then run `/red-team` on your local server for security. Fix what it finds with `/blue-team`."

## More

- [Recipes](references/recipes.md): common workflows
- [Prompting tips](references/prompting.md)
