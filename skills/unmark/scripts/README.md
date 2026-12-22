# How to run unmark.py

Removes a visible corner logo (like the Gemini sparkle) from images. Originals are never changed. Cleaned copies go to a new folder.

## 1. Install (once)

```powershell
pip install opencv-python numpy pillow
```

## 2. Open a terminal in the synk folder

```powershell
cd path\to\synk
```

## 3. Run it on a folder of images

Put your images in a folder named `my-images`, then run:

```powershell
python skills/unmark/scripts/unmark.py my-images cleaned
```

Cleaned images appear in the `cleaned` folder.

## Other commands

One image:

```powershell
python skills/unmark/scripts/unmark.py photo.png cleaned
```

Test on the first 3 images only:

```powershell
python skills/unmark/scripts/unmark.py my-images cleaned --limit 3
```

A different solid logo in the bottom-right corner (use `bl`, `tr` or `tl` for other corners):

```powershell
python skills/unmark/scripts/unmark.py my-images cleaned --logo br
```

## Options

| Option | Meaning |
| :--- | :--- |
| `--logo br` | Fill a solid logo in this corner: `br`, `bl`, `tr`, `tl` |
| `--region 0.25 0.25` | Part of the corner to search (width, height as fractions) |
| `--thresh 18` | Sensitivity for `--logo` |
| `--min-score 0.12` | Minimum match strength |
| `--limit 3` | Only process the first 3 images |

## Notes

- Works with `.png`, `.jpg`, `.jpeg`, `.webp`, `.bmp`.
- Give it the whole batch at once. It finds the logo more reliably.
- If you see `ModuleNotFoundError`, run the install command in step 1.
