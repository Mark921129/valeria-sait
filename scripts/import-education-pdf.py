"""Import diploma + PK certificates from УДОСТОВЕРЕНИЕ.pdf."""
import shutil
import fitz
from pathlib import Path

SRC = Path(r"C:\Users\Admin\Downloads\УДОСТОВЕРЕНИЕ.pdf")
OUT = Path(__file__).resolve().parents[1] / "public" / "assets" / "uploads"

# PDF page index (0-based) -> output JPG name
PAGES = [
    (0, "pk-first-aid-36h-2022.jpg"),
    (1, "pk-fgos-72h-kamenniy-gorod-2023.jpg"),
    (2, "pk-fgos-transition-16h-2023.jpg"),
    (3, "diploma-bachelor-minin-2022.jpg"),
]


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    shutil.copy2(SRC, OUT / "education-dubrovina-diploma-pk.pdf")
    doc = fitz.open(SRC)
    for idx, name in PAGES:
        pix = doc[idx].get_pixmap(matrix=fitz.Matrix(2, 2), alpha=False)
        pix.save(OUT / name)
        print("wrote", name)
    doc.close()
    print("wrote education-dubrovina-diploma-pk.pdf")


if __name__ == "__main__":
    main()