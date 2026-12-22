# /mirror-me

Claude tells you, in its own words, what it thinks you want. You check it before any work starts.

## What it does

Restates your goal and the problem you're trying to solve. If Claude got it wrong, you find out in seconds instead of after an hour of work.

## When to use it

- Your task is big or vague.
- You've been going back and forth and want to confirm you're on the same page.
- Claude's results feel slightly off from what you meant.

## How to use it

```
/mirror-me
```

Read the answer. If it's right, say "yes, go". If not, correct it.

## Example

You said: "Make the dashboard faster."

`/mirror-me` answer: "I think you want the dashboard to load faster for users, and you suspect the slow part is the data fetching. I haven't assumed we should change the design. Is that right?"

You reply: "No, the slow part is the charts rendering." Now Claude works on the right thing.

## Works well with

- [`/stark`](../stark/README.md): sharpens the task once the goal is clear.
