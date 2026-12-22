# /test-kitchen

Builds a "verify" skill for your project, so an AI can start your app, use it like a person, and prove it works.

## What it does

- Reads your project (manifests, README, existing tests) to learn how to run it and drive it.
- Writes `.cursor/skills/verify-<app>/SKILL.md` (120 lines or fewer) with: Launch, Doctor (health check), Drive, Evidence, Cleanup, Helpers.
- Adds a feature map for the top 3 features.
- Runs the whole thing once to prove it works, and fixes what fails.

Works for web apps, command-line tools, desktop apps, APIs, and more.

## When to use it

- Your project has no scripted way to check that UI, CLI, or service behavior works.
- You want agents to test your app for real, not just read code.

## How to use it

```
/test-kitchen
```

Run it in your project folder. It asks the repo, not you. If the app can't start, it shows the exact error and stops.

## Example

In a notes web app:

```
/test-kitchen
```

Result: a `verify-notes/` skill that knows `npm run dev` on port 3000, how to seed a test user, how to create a note using Playwright, where evidence screenshots go, and how to kill only the server it started.

## Next step

Use [`/test-gardener`](../test-gardener/README.md) now and then to keep the skill accurate as the app changes. A sample feature map is in [`references/feature-map-example/`](references/feature-map-example/).
