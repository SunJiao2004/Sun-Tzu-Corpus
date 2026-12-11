from pathlib import Path

from pypdf import PdfReader


pdf_path = Path(r"C:\Users\86152\Desktop\孙子兵法\2026R1-tt-final-project-brief.pdf")
reader = PdfReader(str(pdf_path))
print(f"pages={len(reader.pages)}")
for index, page in enumerate(reader.pages, 1):
    print(f"\n===== PAGE {index} =====")
    print(page.extract_text() or "")
