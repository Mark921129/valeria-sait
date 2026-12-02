import fitz
from pathlib import Path

UPLOADS = Path(__file__).resolve().parents[1] / "public" / "assets" / "uploads"
OUT = Path(__file__).resolve().parent / "_gramota_scan"
OUT.mkdir(exist_ok=True)

def export_pdf(name: str):
    path = UPLOADS / name
    if not path.exists():
        print("missing", name)
        return
    doc = fitz.open(path)
    stem = name.replace(".pdf", "")
    for i in range(doc.page_count):
        pix = doc[i].get_pixmap(matrix=fitz.Matrix(1.5, 1.5), alpha=False)
        out = OUT / f"{stem}-p{i + 1:02d}.png"
        pix.save(out)
        print("wrote", out.name)
    doc.close()


if __name__ == "__main__":
    for n in [
        "gramoty-prikazy-pedagog-dubrovina-vv.pdf",
        "diplomas-1.pdf",
        "diplomas-2.pdf",
        "certs-bundle.pdf",
        "letters-thanks.pdf",
    ]:
        export_pdf(n)