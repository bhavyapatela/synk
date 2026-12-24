# /stark

Turns a rough idea into a better, deeper request. Inspired by Tony Stark. It makes the task deeper, not bigger.

## What it does

Before rewriting your prompt, Claude answers four questions:

1. What would a top professional do here that you didn't ask for?
2. What raw material would they start from?
3. What methods and tools would they use?
4. What, besides you and Claude, would prove the result is right?

Then it rewrites your prompt around those answers, in one block you can copy:

- Guesses go under `Assumptions`, marked as unconfirmed. The agent checks them, and stops to ask if a wrong or uncheckable one would change the result.
- Choices only you can make go under `Questions for me`. Taste and product decisions stay with you, even ones that come up midway.
- The agent runs small experiments for any choice an experiment can settle, without changing anything real.
- Where the task touches data access, deletion, sending, money, secrets or production, the prompt adds a matching protection, even if you didn't mention it.
- The prompt stays short: a trivial request gets a sentence or two.

Above the block, **Check before pasting** lists the one to three protections, guesses, or questions that matter most (or says "none" if there aren't any).

## When to use it

- Your prompt is short or vague and the work matters.
- You want better results without adding scope.

## How to use it

```
/stark <your rough task>
```

Read the **Check before pasting** lines, fix anything wrong in the prompt, then run it.

## Example

Rough idea: `/stark add search to my notes app`

Claude might answer: a pro would first check how many notes users have and how they search. They'd start from real note data, test a simple text index against a full search engine, and measure speed and result quality. Proof would be a benchmark and a few real queries. The new prompt then asks the agent to test both options with real data and recommend one, while leaving "how should the search box look" to you.

## Works well with

- [`/mirror-me`](../mirror-me/README.md): confirm the goal first.
- [`/blueprint-buddy`](../blueprint-buddy/README.md): design it once the prompt is sharp.
