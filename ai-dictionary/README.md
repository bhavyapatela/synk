# AI Dictionary

High-signal engineering terms that compress paragraphs of constraints into 1–2 words and unlock noticeably better outputs from coding agents.

| Term | 1-Line Meaning | 1-Line Prompt Example |
|---|---|---|
| **Idempotent** | Running the operation multiple times yields the exact same final state as running it once. | "Make this migration and webhook handler idempotent so retries never create duplicate records." |
| **Invariant** | A condition that must remain true before, during, and after every state transition. | "List the invariants for account balance updates, then enforce them in the service and tests." |
| **Minimal repro** | The smallest self-contained case that reliably triggers a bug with unrelated pieces stripped out. | "Before editing app code, isolate a minimal repro test that fails on the exact symptom." |
| **Blast radius** | Every caller, file, schema, or behavior directly or indirectly affected by a change. | "Map the blast radius of renaming this field across all callers, exports, and serialized payloads before editing." |
| **Vertical slice** | One thin, working path wired end-to-end through every layer before adding breadth. | "Ship one vertical slice of CSV export (UI button → route → query → downloaded file) before adding filters." |
| **Contract-first** | Defining types, schemas, or API signatures before writing any internal implementation. | "Work contract-first: finalize the OpenAPI schema and TS types for approval before implementing the handler." |
| **Fail-fast** | Rejecting invalid state immediately with explicit errors instead of falling back silently. | "Fail-fast on missing env vars or unknown enum values—no silent defaults or swallowed `catch` blocks." |
| **Surgical diff** | The smallest localized edit that fixes the issue without touching unrelated code or formatting. | "Keep this a surgical diff: fix the off-by-one bug only; do not refactor or reformat surrounding functions." |
| **Characterization test** | A test that locks in current observable behavior before refactoring legacy internals. | "Write characterization tests capturing current parser outputs—quirks included—before refactoring it." |
| **Source of truth** | The single canonical definition or store that all derived state and types reference. | "Make `config.schema.ts` the single source of truth; derive runtime validation and TS types from it." |
| **Parse, don't validate** | Converting untrusted input into strict domain types at the boundary so invalid states become unrepresentable. | "Apply 'parse, don't validate' at the API boundary so internal helpers accept `NonEmptyString` instead of re-checking." |
| **Deterministic** | Returning identical output for identical inputs by controlling time, randomness, and ordering. | "Make the report generator deterministic by injecting the clock and sorting output keys before serializing." |
| **Hermetic** | Running cleanly in isolation without live networks, ambient env state, or shared external fixtures. | "Keep the unit tests hermetic—stub HTTP and use temp dirs so they pass offline in any order." |
| **Atomic** | Completing entirely or leaving no partial side effects on failure (all-or-nothing transition). | "Make this config rewrite atomic by writing to a temp file, fsyncing, and renaming over the target." |
| **Backpressure** | Bounding queues, retries, or concurrency so fast producers cannot overwhelm downstream consumers. | "Add backpressure to the batch worker with bounded concurrency, retry caps, and exponential backoff." |
| **Graceful degradation** | Preserving core functionality with reduced capability when a non-critical dependency fails or times out. | "Implement graceful degradation: if the recommendations API times out, render the product page without personalized picks." |
| **Pure function** | A deterministic function with no side effects whose output depends solely on its inputs. | "Extract the discount calculation into a pure function so we can unit-test edge cases without mocking the DB." |
| **Dependency injection** | Passing external collaborators (DBs, clocks, HTTP clients) as parameters instead of hardcoding them inside. | "Inject the system clock and Stripe client into the billing service so tests run deterministically offline." |
| **Strangler fig** | Incrementally replacing legacy code by routing specific paths to a new implementation behind a shared boundary. | "Use a strangler fig pattern: route only `/v2/invoices` to the new billing module while leaving legacy paths untouched." |

## Agentic Workflow Terms

| Term | 1-Line Meaning | 1-Line Prompt Example |
|---|---|---|
| **Swarm** | Multiple agents working in parallel on split parts of a task and coordinating through a shared board or lead. | "Spin up a swarm: have one agent audit auth, one audit billing, and one synthesize the findings." |
| **Subagent** | An isolated worker agent spawned for a single focused subtask so its intermediate steps don't clutter the main context. | "Delegate the log search to a read-only subagent and return only the failing stack traces." |
| **Harness** | The outer runner, tools, and guardrails that wrap an LLM so it can read files, run commands, and verify work. | "Test this inside the repo's verification harness rather than judging it from code inspection alone." |
| **Context rot** | Quality degradation that happens as a conversation fills up with stale tool outputs, dead ends, and irrelevant files. | "We're hitting context rot—summarize the current state and continue in a fresh session." |
| **Compaction** | Condensing a long conversation into a tight summary of decisions and state so the agent keeps working cleanly. | "Compact the session now, keeping only the modified file paths and open test failures." |
