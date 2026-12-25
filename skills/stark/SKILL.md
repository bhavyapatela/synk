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

Then rewrite my prompt to ask for exactly that.

Have the rewritten prompt ask the agent to prototype any choice an experiment can settle and recommend an option based on what it observed. Leave product or preference choices that no experiment can settle for me to make.

I may paste it without reading it, so it must be safe on its own:

- **Instructions:** only what I asked for, plus the sources, methods and proof from your answers. Offer tools I didn't name as "such as". Include the few failure or edge cases most likely to break this task, as things to check.
- **`Assumptions (unconfirmed guesses, not my instructions):`** facts I didn't state that the agent can check.
- Only add a one-line guardrail or open question if it prevents real harm (e.g. data access, deletion, sending, money, secrets, production) or changes what gets built.

List only what would change the result, and leave out an empty list. Never word a guess or an unmade choice as a requirement, even one a professional would call obvious.

End the block with the parts of this that apply:

"Check the assumptions first; if one that matters is wrong or can't be checked, stop and ask me. Ask before acting on any choice that is mine, even midway. If a test can settle something, try it without touching anything real and recommend an option. At the end, tell me what was wrong or unchecked."

Deeper, not bigger applies to the prompt too. A trivial request gets a sentence or two. Cut any line that wouldn't change what the agent does, but never a guardrail, assumption, or question that would change the result. Then check that everything important in your four answers reached the block.

Above the block, outside it, write "Check before pasting:" and the one to three guesses, guardrails, or questions that matter most, in plain words, or say there are none.