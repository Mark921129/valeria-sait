"""Export MAOU prikazy PDF pages into public/assets/uploads."""
import fitz
from pathlib import Path

SRC = Path(r"C:\Users\Admin\Downloads\МУНИЦИПАЛЬНОЕ АВТОНОМНОЕ ОБРАЗОВАТЕЛЬНОЕ УЧРЕЖДЕНИЕ.pdf")
OUT = Path(__file__).resolve().parents[1] / "public" / "assets" / "uploads"

NAMES = [
    "prikaz-stiem-festival-192-2026.jpg",
    "prikaz-ege-training-202-2026.jpg",
    "prikaz-gia11-230-2026.jpg",
    "prikaz-excursion-binom-297-2026.jpg",
    "prikaz-excursion-zoo-277-2026.jpg",
    "prikaz-excursion-korsakov-296-2026.jpg",
]

def main():
    doc = fitz.open(SRC)
    if len(doc) != len(NAMES):
        raise SystemExit(f"expected {len(NAMES)} pages, got {len(doc)}")
    OUT.mkdir(parents=True, exist_ok=True)
    for i, name in enumerate(NAMES):
        pix = doc[i].get_pixmap(matrix=fitz.Matrix(2, 2), alpha=False)
        dest = OUT / name
        pix.save(dest)
        print("wrote", dest.name)
    doc.close()


if __name__ == "__main__":
    main()