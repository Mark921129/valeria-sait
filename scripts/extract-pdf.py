import subprocess
import sys
from pathlib import Path

try:
    from pypdf import PdfReader
except ImportError:
    subprocess.check_call([sys.executable, "-m", "pip", "install", "pypdf", "-q"])
    from pypdf import PdfReader

root = Path(__file__).resolve().parent.parent / "public" / "assets" / "uploads"
for name in sorted(root.glob("doc*.pdf")):
    r = PdfReader(str(name))
    print(f"=== {name.name} ({len(r.pages)} pages) ===")
    for i, page in enumerate(r.pages):
        t = (page.extract_text() or "").strip()
        if t:
            print(f"-- page {i + 1} --")
            print(t[:6000])
    print()