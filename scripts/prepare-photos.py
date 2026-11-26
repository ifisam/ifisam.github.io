#!/usr/bin/env python3
"""Shrink photos for the web and remove their location (GPS) and other metadata.

Run this BEFORE you commit new photos. Once a photo is pushed to GitHub, its
location data stays in the history, even if you fix the file later.

    python3 scripts/prepare-photos.py assets/posts/2026-12-01-my-trip/

Every .jpg/.jpeg/.png in the folder is resized so its long side is at most
1600 px, saved as JPEG (quality 82) with all metadata removed, in place.
Needs Pillow:  python3 -m pip install Pillow
"""
import sys
from pathlib import Path

from PIL import Image, ImageOps

MAX_SIDE = 1600


def prepare(path: Path) -> None:
    with Image.open(path) as im:
        im = ImageOps.exif_transpose(im).convert("RGB")  # keep the right way up
        im.thumbnail((MAX_SIDE, MAX_SIDE))
        out = path.with_suffix(".jpg")
        im.save(out, "JPEG", quality=82, optimize=True, progressive=True)  # no EXIF passed = none kept
    if out != path:
        path.unlink()
    print(f"ok  {out}  {im.size[0]}x{im.size[1]}")


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    folder = Path(sys.argv[1])
    files = [p for p in sorted(folder.iterdir()) if p.suffix.lower() in {".jpg", ".jpeg", ".png"}]
    if not files:
        sys.exit(f"No photos found in {folder}")
    for p in files:
        prepare(p)


if __name__ == "__main__":
    main()
