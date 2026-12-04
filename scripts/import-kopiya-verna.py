"""Import scanned pages from КОПИЯ ВЕРНА.pdf into public/assets/uploads."""
import shutil
import fitz
from pathlib import Path

SRC = Path(r"C:\Users\Admin\Downloads\КОПИЯ ВЕРНА.pdf")
OUT = Path(__file__).resolve().parents[1] / "public" / "assets" / "uploads"

# PDF page index (0-based) -> output JPG name
PAGES = [
    (0, "student-olympiad-danilenko-8a-school-2022.jpg"),
    (1, "student-olympiad-shramko-5b-winner-2022.jpg"),
    (2, "student-olympiad-urusov-5b-prizer-2022.jpg"),
    (3, "cert-ryzhiy-kot-skazka-winner-2022.jpg"),
    (4, "student-olympiad-danilenko-municipal-2023.jpg"),
    (5, "cert-tvp-urusov-craft-winner-2023.jpg"),
    (6, "gramota-dubrovina-8march-2023.jpg"),
    (7, "student-project-china-5b-2023.jpg"),
    (8, "cert-ryzhiy-kot-english-5-2022.jpg"),
    (9, "cert-ryzhiy-kot-autumn-participant-2022.jpg"),
    (10, "student-uchi-ru-urusov-2023.jpg"),
    (11, "cert-ryzhiy-kot-autumn-winner-2022.jpg"),
]


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    shutil.copy2(SRC, OUT / "kopiya-verna-2023.pdf")
    doc = fitz.open(SRC)
    for idx, name in PAGES:
        pix = doc[idx].get_pixmap(matrix=fitz.Matrix(2, 2), alpha=False)
        pix.save(OUT / name)
        print("wrote", name)
    doc.close()
    print("wrote kopiya-verna-2023.pdf")


if __name__ == "__main__":
    main()