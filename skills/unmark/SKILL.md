---
name: unmark
description: "Use for /unmark or 'remove the visible watermark/logo from my images'. Bulk-removes a visible corner logo (e.g. the Gemini sparkle) from images the user owns or generated, by reversing the overlay so the texture underneath is kept. Never touches invisible provenance marks (SynthID, C2PA)."
disable-model-invocation: true
---

# Unmark

Remove a **visible** corner watermark from a folder of images. Originals are never modified; cleaned copies go to an output folder.

## Scope

- Only for images the user generated or has rights to.
- Do not remove third-party copyright watermarks (stock-photo overlays).
- Do not strip or defeat invisible provenance (SynthID, C2PA/Content Credentials). Decline and say why.

## Workflow

1. Get the input folder (or file). Do not ask for coordinates; the script finds the sparkle.
2. Run it once on the whole batch (bigger batches locate the mark more reliably):
   `python skills/unmark/scripts/unmark.py <input> <output>`
3. Check the printed position and `strength` per image, and view one corner crop before/after. Do not hand-tune coordinates or loop on parameters. If an image with a visible sparkle is skipped, report it; do not force it with `--logo` or looser settings, which distorts the image.
4. Report processed, skipped and failed counts, plus any image where an outline is still visible.

## How it works

The Gemini sparkle is a white overlay with a fixed shape (`assets/sparkle.png`). The script locates it, then reverses the blend, `original = (pixel - a*255) / (1 - a)`, so the real texture, colour and brightness come back instead of being painted over.

## Other logos

For an opaque logo on a flat or smooth background: add `--logo br` (or `bl`, `tr`, `tl`). `--region W H` and `--thresh` adjust the search box and sensitivity.

## Notes

- On a light or near-white background the sparkle is almost invisible, so the per-image strength is unreliable. The script then reuses the batch's typical strength (printed as `light background`) instead of skipping the image.
- A final refinement step rebuilds the smooth tone under the mark and borrows grain from a clean neighbouring patch, so no outline should remain even at 10x contrast.
- The script checks the known Gemini positions (`LAYOUTS` in the script) and accepts another spot only on a very strong match. A new layout on a busy image is reported as skipped; add it to `LAYOUTS`.
- Needs `opencv-python`, `numpy`, `pillow` (`pip install opencv-python numpy pillow`).
