import fitz
from pathlib import Path

UPLOADS = Path(__file__).resolve().parents[1] / "public" / "assets" / "uploads"

EXPORTS = [
    ("diplomas-2.pdf", "student-ten-daniil-juniorjack-diploma-2.jpg"),
    ("certs-bundle.pdf", "student-ponomarev-juniorjack-cert.jpg"),
]

def main():
    for src, dest in EXPORTS:
        path = UPLOADS / src
        doc = fitz.open(path)
        pix = doc[0].get_pixmap(matrix=fitz.Matrix(2, 2), alpha=False)
        pix.save(UPLOADS / dest)
        print("wrote", dest)
        doc.close()

if __name__ == "__main__":
    main()