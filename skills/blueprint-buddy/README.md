# /blueprint-buddy

Plan the shape of your code before writing it.

## What it does

- Checks every part of the system your change touches.
- Sketches **two** different designs (data types, function signatures, module layout).
- Picks the one where each piece of data has one owner, each job has one way to be done, and callers need to know the least.
- Adds a small Mermaid diagram showing how the parts connect.
- If the plan keeps needing workarounds, it redesigns instead of patching.

## When to use it

- A new feature that touches several files.
- "Architect this" or "design this".
- Any time jumping into code might lock in the wrong structure.

## When not to use it

- Tiny fixes. For a big or disputed design, use [`/royal-rumble`](../royal-rumble/README.md).

## How to use it

```
/blueprint-buddy <what you want to build>
```

## Example

```
/blueprint-buddy add team invites to the app
```

Sample answer: two options. Option A stores invites in a new `invites` table owned by the `teams` module. Option B stores them as a status on the `users` table. Pick A: one owner, and the `users` table stays simple. Includes a diagram of: invite form, `teams` service, `invites` table, email sender.

## Works well with

- [`/stark`](../stark/README.md): sharpen the task first.
- [`/no-comments`](../no-comments/README.md): uses it to plan root-cause fixes.
