# /unmark

Removes a **visible** corner watermark (like the Gemini sparkle) from a batch of images. Your originals stay untouched.

## What it does

- Finds the sparkle in the image corner by itself. You don't give coordinates.
- Reverses the overlay instead of painting over it, so the real texture and color underneath come back.
- Saves cleaned copies into an output folder.
- Reports how many images were processed, skipped, or failed.

## Rules

- Only for images you made or have rights to.
- It will **not** remove third-party copyright watermarks (such as stock-photo overlays).
- It will **not** remove invisible marks like SynthID or C2PA/Content Credentials.

## When to use it

- You have a folder of AI-generated images with a visible corner logo.

## Setup

```powershell
pip install opencv-python numpy pillow
```

## How to use it

```
/unmark
```

Give Claude the input folder. Or run the script yourself:

```powershell
python skills/unmark/scripts/unmark.py <input-folder> <output-folder>
```

For another opaque logo on a smooth background, add `--logo br` (or `bl`, `tr`, `tl`). You can also use `--region W H` and `--thresh`.

## Example

```powershell
python skills/unmark/scripts/unmark.py ./my-images ./unmark-out
```

Result: "Processed 8, skipped 0, failed 0." Cleaned copies are in `unmark-out/`.

## Notes

- A very faint outline can stay on heavily textured or compressed images. Run it on the whole batch at once for better results.
- A new, unknown layout on a busy image may be skipped.
