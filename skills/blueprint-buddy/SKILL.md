---
name: blueprint-buddy
description: "Sketch types, signatures, and module structure before code, then stay in the loop while implementation fills in. Use for /blueprint-buddy, 'architect this', 'design this', or non-trivial work where jumping to code would lock in the wrong shape."
disable-model-invocation: true
---

# Blueprint Buddy

Before writing code, trace every system the change touches, then sketch two different shapes for it (types, signatures, module boundaries) and pick the one where each piece of state has one owner, each task has one way to do it, and callers need to know least. Redesign instead of patching if workarounds repeat.

**Output at the top of your reply (before any code):**
1. A concise `mermaid` diagram (`flowchart` or `sequenceDiagram`) showing component boundaries and data flow.
2. The chosen shape (types, signatures, module boundaries) and why it won.

For a large or contested design, run the **royal-rumble** skill instead of sketching alone.
