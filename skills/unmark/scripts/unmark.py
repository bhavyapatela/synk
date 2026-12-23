import argparse
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

EXTS = {".png", ".jpg", ".jpeg", ".webp", ".bmp"}
# (centre distance from the right/bottom edge, size), as fractions of width
LAYOUTS = [(0.117, 0.049), (0.167, 0.071)]
TEMPLATE = Path(__file__).resolve().parent.parent / "assets" / "sparkle.png"


def grad(a):
    return cv2.Scharr(a, cv2.CV_32F, 1, 0), cv2.Scharr(a, cv2.CV_32F, 0, 1)


def locate(grays, tmpl):
    """Find the sparkle shared by same-size images (signed-gradient correlation).
    Summing the score maps cancels out textures that differ between images."""
    h, w = grays[0].shape
    ox, oy = int(w * 0.65), int(h * 0.65)
    grads = []
    for g in grays:
        gx, gy = grad(g[oy:, ox:])
        # clip so strong texture edges do not drown the faint sparkle edges
        grads.append((np.clip(gx, -400, 400), np.clip(gy, -400, 400)))
    best, anywhere = (-1.0, None), (-1.0, None)
    for size in range(int(w * 0.030), int(w * 0.085) + 1):
        tx, ty = grad(cv2.resize(tmpl, (size, size), interpolation=cv2.INTER_AREA))
        score = 0
        for gx, gy in grads:
            score = score + (cv2.matchTemplate(gx, tx, cv2.TM_CCORR_NORMED)
                             + cv2.matchTemplate(gy, ty, cv2.TM_CCORR_NORMED))
        score = score / (2 * len(grads))
        _, val, _, loc = cv2.minMaxLoc(score)
        if val > anywhere[0]:
            anywhere = (val, (ox + loc[0], oy + loc[1], size))
        for margin, frac in LAYOUTS:
            if abs(size - frac * w) > 0.1 * frac * w:
                continue
            tol = max(4, int(0.008 * w))
            ex = int(w - margin * w - size / 2) - ox
            ey = int(h - margin * w - size / 2) - oy
            near = score[max(ey - tol, 0):ey + tol + 1, max(ex - tol, 0):ex + tol + 1]
            if near.size:
                _, val, _, loc = cv2.minMaxLoc(near)
                if val > best[0]:
                    best = (val, (ox + max(ex - tol, 0) + loc[0], oy + max(ey - tol, 0) + loc[1], size))
    # a position outside the known layouts is trusted only on a very clear match
    return anywhere if anywhere[0] >= 0.6 else best


def place(tmpl, x, y, size, shape):
    """Render the template at a sub-pixel position and size on a canvas."""
    s = size / tmpl.shape[0]
    big = cv2.resize(tmpl, None, fx=4, fy=4, interpolation=cv2.INTER_CUBIC)
    m = np.float32([[s / 4, 0, x], [0, s / 4, y]])
    return np.clip(cv2.warpAffine(big, m, shape[::-1], flags=cv2.INTER_LINEAR), 0, 1)


def residual(crop, alpha, gain):
    """How much of the sparkle outline is left: >0 under-corrected, <0 over-corrected."""
    al = np.clip(alpha * gain, 0, 0.9)
    rest = ((crop - al[..., None] * 255) / (1 - al[..., None])).mean(axis=2)
    rx, ry = grad(rest.astype(np.float32))
    ax, ay = grad(alpha)
    edge = np.hypot(ax, ay)
    sel = edge > edge.max() * 0.2
    proj = (rx[sel] * ax[sel] + ry[sel] * ay[sel]) / edge[sel]
    lo, hi = np.percentile(proj, [20, 80])  # ignore real texture edges
    return float(proj[(proj >= lo) & (proj <= hi)].mean())


def solve_gain(crop, alpha):
    lo, hi = 0.0, 2.5
    for _ in range(14):
        mid = (lo + hi) / 2
        lo, hi = (mid, hi) if residual(crop, alpha, mid) > 0 else (lo, mid)
    return (lo + hi) / 2


def clean_sparkle(img, x, y, size, limits=(0.0, 2.5)):
    pad = 8
    x0, y0 = x - pad, y - pad
    n = size + 2 * pad
    crop = img[y0:y0 + n, x0:x0 + n].astype(np.float32)
    tmpl = load_template()
    # sub-pixel refine: keep the placement whose removal leaves the least outline
    best = None
    for ds in (-1.0, -0.5, 0.0, 0.5, 1.0):
        for dx in np.arange(-1.0, 1.01, 0.5):
            for dy in np.arange(-1.0, 1.01, 0.5):
                alpha = place(tmpl, pad + dx - ds / 2, pad + dy - ds / 2, size + ds, crop.shape[:2])
                gain = float(np.clip(solve_gain(crop, alpha), *limits))
                al = np.clip(alpha * gain, 0, 0.9)[..., None]
                rest = (crop - al * 255) / (1 - al)
                rx, ry = grad(rest.mean(axis=2).astype(np.float32))
                ax, ay = grad(alpha)
                band = np.hypot(ax, ay) > 0.3
                cost = np.minimum(np.hypot(rx, ry)[band], 600).mean()
                if best is None or cost < best[0]:
                    best = (cost, rest, gain)
    out = img.copy()
    out[y0:y0 + n, x0:x0 + n] = np.clip(best[1], 0, 255).round().astype(np.uint8)
    fill_smooth(out, x, y, size)
    return out, best[2]


def fill_smooth(out, x, y, size):
    """Last refinement, textured or not. Reversing the blend leaves a faint tone shift
    and a thin outline (lossy compression, estimated strength). Rebuild the smooth
    tone under the mark from a polynomial fit to its surroundings, and take the grain
    from a clean patch next to it, so no trace of the shape survives."""
    pad = 110
    h0, w0 = out.shape[:2]
    y0, x0 = max(y - pad, 0), max(x - pad, 0)
    y1, x1 = min(y + size + pad, h0), min(x + size + pad, w0)
    crop = out[y0:y1, x0:x1].astype(np.float32)
    h, w = crop.shape[:2]
    mark = place(load_template(), x - x0, y - y0, size, (h, w)) > 0.02
    mask = cv2.dilate(mark.astype(np.uint8), np.ones((9, 9), np.uint8)) > 0
    ring = int(size * 0.35)
    ann = cv2.dilate(mask.astype(np.uint8), np.ones((2 * ring + 1,) * 2, np.uint8)) > 0
    ann &= ~(cv2.dilate(mask.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0)
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    xx, yy = (xx - (x - x0) - size / 2) / (size + 2 * pad), (yy - (y - y0) - size / 2) / (size + 2 * pad)
    basis = np.stack([np.ones_like(xx), xx, yy, xx * xx, xx * yy, yy * yy], axis=-1)
    coef = np.linalg.lstsq(basis[ann], cv2.GaussianBlur(crop, (0, 0), 6)[ann], rcond=None)[0]
    grain = crop - cv2.GaussianBlur(crop, (0, 0), 1.5)
    # donor grain: the neighbouring patch whose texture strength best matches the ring
    ys, xs = np.nonzero(mask)
    ref = grain[ann].std()
    best = None
    for dx, dy in [(0, 1), (0, -1), (-1, 0), (1, 0), (-1, 1), (1, 1), (-1, -1), (1, -1)]:
        sx, sy = dx * (size + 24), dy * (size + 24)
        if ys.min() + sy < 0 or ys.max() + sy >= h or xs.min() + sx < 0 or xs.max() + sx >= w:
            continue
        if mask[ys + sy, xs + sx].any():
            continue
        diff = abs(grain[ys + sy, xs + sx].std() - ref)
        if best is None or diff < best[0]:
            best = (diff, sx, sy)
    if best is None:
        return False
    _, sx, sy = best
    donor = cv2.warpAffine(grain, np.float32([[1, 0, -sx], [0, 1, -sy]]), (w, h),
                           flags=cv2.INTER_NEAREST, borderMode=cv2.BORDER_REFLECT)
    new = basis @ coef + donor
    soft = cv2.GaussianBlur(mask.astype(np.float32), (0, 0), 2)[..., None]
    out[y0:y1, x0:x1] = np.clip(crop * (1 - soft) + new * soft, 0, 255).round().astype(np.uint8)
    return True


def load_template():
    return np.asarray(Image.open(TEMPLATE).convert("L"), np.float32) / 255


def clean_logo(img, corner, rw, rh, thresh):
    """Opaque logo on a smooth background: threshold in a corner box, then fill."""
    h, w = img.shape[:2]
    bw, bh = int(w * rw), int(h * rh)
    x0 = w - bw if corner[1] == "r" else 0
    y0 = h - bh if corner[0] == "b" else 0
    box = img[y0:y0 + bh, x0:x0 + bw]
    ring = np.concatenate([box[0], box[-1], box[:, 0], box[:, -1]])
    bg = np.median(ring, axis=0)
    diff = np.abs(box.astype(np.int16) - bg.astype(np.int16)).max(axis=2)
    mask = (diff > thresh).astype(np.uint8) * 255
    if mask.sum() == 0:
        return None
    k = max(3, int(min(bw, bh) * 0.04)) | 1
    mask = cv2.dilate(mask, np.ones((k, k), np.uint8), iterations=2)
    out = img.copy()
    out[y0:y0 + bh, x0:x0 + bw] = cv2.inpaint(box, mask, 5, cv2.INPAINT_TELEA)
    return out


def main():
    p = argparse.ArgumentParser(description="Remove a visible sparkle or corner logo.")
    p.add_argument("input")
    p.add_argument("output")
    p.add_argument("--logo", choices=["br", "bl", "tr", "tl"],
                   help="not a sparkle: fill an opaque logo in this corner")
    p.add_argument("--region", nargs=2, type=float, default=[0.25, 0.25])
    p.add_argument("--thresh", type=int, default=18)
    p.add_argument("--min-score", type=float, default=0.12)
    p.add_argument("--limit", type=int, default=0)
    a = p.parse_args()

    src = Path(a.input)
    files = [src] if src.is_file() else sorted(f for f in src.iterdir() if f.suffix.lower() in EXTS)
    if a.limit:
        files = files[: a.limit]
    out_dir = Path(a.output)
    out_dir.mkdir(parents=True, exist_ok=True)

    imgs, failed = {}, 0
    for f in files:
        try:
            imgs[f] = np.array(Image.open(f).convert("RGB"))
        except Exception as e:
            failed += 1
            print(f"fail  {f.name}: {e}", file=sys.stderr)

    anchors = {}
    if not a.logo:
        groups = {}
        for img in imgs.values():
            gray = cv2.cvtColor(img, cv2.COLOR_RGB2GRAY).astype(np.float32)
            groups.setdefault(gray.shape, []).append(gray)
        for key, grays in groups.items():
            score, geo = locate(grays, load_template())
            if score >= a.min_score:
                anchors[key] = geo
                print(f"{key[1]}x{key[0]}: sparkle at x={geo[0]} y={geo[1]} size={geo[2]} score={score:.2f}")

    # the overlay opacity is constant per generator: busy textures can mislead
    # a single image, so hold each one close to the batch median
    limits = {}
    for key, geo in anchors.items():
        gains = [clean_sparkle(i, *geo)[1] for i in imgs.values() if i.shape[:2] == key]
        gains = [g for g in gains if g >= 0.15]
        mid = float(np.median(gains)) if len(gains) >= 3 else 0.9
        limits[key] = (mid * 0.95, mid * 1.05) if len(gains) >= 3 else (0.75, 1.1)

    done = skipped = 0
    for f, img in imgs.items():
        try:
            if a.logo:
                res, note = clean_logo(img, a.logo, *a.region, a.thresh), ""
            else:
                res, note = None, ""
                if img.shape[:2] in anchors:
                    geo = anchors[img.shape[:2]]
                    res, gain = clean_sparkle(img, *geo)
                    if gain >= 0.15:
                        res, gain = clean_sparkle(img, *geo, limits[img.shape[:2]])
                    note = f" strength={gain:.2f}"
                    if gain < 0.15 and is_light(img, geo):
                        # a white overlay barely shows on a light background, so
                        # the per-image estimate is unreliable: use the batch value
                        lo, hi = limits[img.shape[:2]]
                        res, gain = clean_sparkle(img, *geo, ((lo + hi) / 2,) * 2)
                        note = f" strength={gain:.2f} (light background)"
                    elif gain < 0.15:  # no sparkle at that spot
                        res = None
            if res is None:
                skipped += 1
                print(f"skip  {f.name} (nothing found){note}")
                continue
            Image.fromarray(res).save(out_dir / f.name, quality=98,
                                      lossless=f.suffix.lower() == ".webp")
            done += 1
            print(f"ok    {f.name}{note}")
        except Exception as e:
            failed += 1
            print(f"fail  {f.name}: {e}", file=sys.stderr)
    print(f"processed={done} skipped={skipped} failed={failed}")


if __name__ == "__main__":
    main()
