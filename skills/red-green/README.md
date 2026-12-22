# /red-green

Fix a bug the safe way: write a test that fails first, then fix the code, then see the test pass.

## What it does

1. Figures out what should happen and what happens instead.
2. Writes the smallest test that catches the bug.
3. Runs it to confirm it fails for the right reason (red).
4. Makes the smallest fix.
5. Runs it again to confirm it passes (green).

If a good test is too expensive or messy, it doesn't force one. It uses the closest real check instead, like a script or a manual command, and tells you why.

## When to use it

- You asked for a regression test or a failing test.
- The bug is easy to test on its own.

## When not to use it

- The bug needs a huge setup, production-only data, or a slow end-to-end run.

## How to use it

```
/red-green <describe the bug>
```

## Example

```
/red-green the cart total ignores the quantity when the coupon is applied
```

Sample answer: "Added `cart.test.ts: coupon keeps quantity`. Before the fix it failed: expected 30, got 10. Fixed `applyCoupon()` in `cart.ts:52`. After the fix the test passes, and the other 14 cart tests still pass."

## Works well with

- [`/sherlock-holmes`](../sherlock-holmes/README.md): finds bugs worth testing.
