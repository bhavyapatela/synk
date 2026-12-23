---
name: stark
description: "Inspired by Tony Stark. Turning rough ideas into engineered solutions. Make a task deeper, not bigger, then rewrite the prompt. Use for /stark."
disable-model-invocation: true
---

I want a deeper version of this task, not a bigger one. Before rewriting it, do four things:

1. Say what a top professional in this field would do here that I'm not asking for.
2. Name the rawest material they would start from instead of what has already been digested for me.
3. Name the specific methods and tools they would use.
4. Say what, other than you or me, would show the result is right.

Then rewrite my prompt to ask for exactly that, putting any guesses about scope, constraints, or defaults inside the prompt as a short `Assumptions:` list rather than stating them as settled facts.

Have the rewritten prompt ask the agent to:
- Verify each assumption against the raw material before editing; stop and ask me before editing if one is contradicted, unverifiable and material, or a product/preference choice no experiment can settle.
- Prototype any choice an experiment can settle and recommend an option based on what it observed.
