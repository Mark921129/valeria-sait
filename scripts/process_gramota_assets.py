"""One-off: process scanned pages from Грамота.pdf into web-ready JPEGs."""
from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageEnhance, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "scripts" / "_gramota_pages"
OUT = ROOT / "public" / "assets" / "uploads"

OUTPUTS = [
    ("page-01.png", "award-marsh-mira-5g-2026.jpg"),
    ("page-02.png", "award-blago-yarmarka-5g-2026.jpg"),
    ("page-03.png", "blagodarnost-anuka-6a-dubrovina-2026.jpg"),
    ("page-04.png", "award-anuka-6a-first-2026.jpg"),
    ("page-05.png", "pk-ovz-udostoverenie-dubrovina-2026.jpg"),
    ("page-08.png", "prikaz-stiem-festival-199-2026.jpg"),
    ("page-07.png", "prikaz-method-marathon-127-2026.jpg"),
    ("page-09.png", "prikaz-shmo-nastavniki-137-2026.jpg"),
    ("page-10.png", "prikaz-gmo-inostr-585-2025.jpg"),
    ("page-11.png", "spravka-klassny-rukovoditel-6a-2026.jpg"),
    ("page-12.png", "vypiska-vneurochka-403-2026.jpg"),
]

MAX_SIDE = 1800


def trim_margins(im: Image.Image, padding: int = 12, white: int = 238) -> Image.Image:
    gray = im.convert("L")
    mask = gray.point(lambda p: 255 if p < white else 0)
    bbox = mask.getbbox()
    if not bbox:
        return im
    left, top, right, bottom = bbox
    left = max(0, left - padding)
    top = max(0, top - padding)
    right = min(im.width, right + padding)
    bottom = min(im.height, bottom + padding)
    return im.crop((left, top, right, bottom))


def process_one(src: Path, dest: Path) -> None:
    im = Image.open(src)
    im = ImageOps.exif_transpose(im)
    if im.mode in ("RGBA", "P"):
        im = im.convert("RGB")
    im = trim_margins(im)
    im = ImageEnhance.Contrast(im).enhance(1.06)
    im = ImageEnhance.Color(im).enhance(1.05)
    im = ImageEnhance.Sharpness(im).enhance(1.15)
    im.thumbnail((MAX_SIDE, MAX_SIDE), Image.Resampling.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    im.save(dest, "JPEG", quality=90, optimize=True, progressive=True)
    print(dest.name, im.size, f"{dest.stat().st_size // 1024} KiB")


def build_pdf(images: list[Path], dest: Path) -> None:
    import fitz

    doc = fitz.open()
    for path in images:
        pix = fitz.Pixmap(str(path))
        if pix.alpha:
            pix = fitz.Pixmap(fitz.csRGB, pix)
        page = doc.new_page(width=pix.width, height=pix.height)
        page.insert_image(page.rect, filename=str(path))
        pix = None
    doc.save(dest, deflate=True, garbage=4)
    doc.close()
    print("PDF", dest.name, f"{dest.stat().st_size // 1024} KiB")


def main() -> None:
    saved: list[Path] = []
    for src_name, out_name in OUTPUTS:
        src = SRC / src_name
        if not src.exists():
            raise SystemExit(f"Missing {src}")
        dest = OUT / out_name
        process_one(src, dest)
        saved.append(dest)
    pdf_path = OUT / "gramoty-prikazy-dubrovina-vv.pdf"
    build_pdf(saved, pdf_path)


if __name__ == "__main__":
    main()