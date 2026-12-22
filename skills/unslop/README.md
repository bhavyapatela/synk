# /unslop

Removes the "written by AI" feel from text so it reads like a person wrote it.

## What it does

Scans writing for common AI habits and rewrites them, keeping your meaning and tone. A few of the rules:

- No filler words like "crucial", "delve", "pivotal", "showcase".
- Say "is" or "has", not "serves as" or "boasts".
- No dashes used as pauses. Use a period or comma.
- Short sentences with one idea each, in active voice.
- Plain words: "use", not "leverage".
- No chatbot phrases like "I hope this helps!".

## When to use it

- Docs, README files, PR descriptions, release notes, emails.
- Any draft that sounds stiff or generic.

## How to use it

```
/unslop <paste text, or point to a file>
```

## Example

Before: "This pivotal feature serves as a testament to our commitment, showcasing a vibrant landscape of tools — not just fast, but reliable."

After: "This feature is fast and reliable, and it works with all our tools."

## Works well with

- [`/humanize`](../humanize/README.md): simplifies a chat answer. `/unslop` cleans written documents.
- [`/forecasting`](../forecasting/README.md): sends its writeup through it.
