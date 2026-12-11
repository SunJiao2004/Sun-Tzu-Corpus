import json
from collections import Counter
from pathlib import Path

import openpyxl


ROOT = Path(__file__).resolve().parents[1]
source_candidates = sorted(ROOT.glob("Sunzi_Bilingual_Corpus_*.xlsx"))
if len(source_candidates) != 1:
    raise RuntimeError(
        f"Expected exactly one corpus workbook, found {len(source_candidates)}."
    )
SOURCE = source_candidates[0]
OUTPUT = ROOT / "data" / "corpus.json"

EXPECTED_HEADERS = [
    "id",
    "Chinese(source_text)",
    "English(target_text)",
    "Chinese_Term",
    "English_Term",
    "word_type",
    "category",
    "来源页URL",
    "human_checked",
]


def normalized(value) -> str:
    return " ".join(str(value or "").split())


workbook = openpyxl.load_workbook(SOURCE, data_only=True, read_only=True)
if "Corpus" not in workbook.sheetnames:
    raise RuntimeError("Expected a worksheet named Corpus.")
sheet = workbook["Corpus"]
raw_rows = list(sheet.iter_rows(values_only=True))
headers = list(raw_rows[0])
if headers != EXPECTED_HEADERS:
    raise RuntimeError(f"Unexpected headers: {headers!r}")

entries = []
for raw in raw_rows[1:]:
    if not any(value is not None for value in raw):
        continue
    values = dict(zip(headers, raw))
    entries.append(
        {
            "id": int(values["id"]),
            "source_text": normalized(values["Chinese(source_text)"]),
            "target_text": normalized(values["English(target_text)"]),
            "term_zh": normalized(values["Chinese_Term"]),
            "term_en": normalized(values["English_Term"]),
            "word_type": normalized(values["word_type"]),
            "category": normalized(values["category"]),
            "source_url": normalized(values["来源页URL"]),
            "human_checked": normalized(values["human_checked"]),
        }
    )

ids = {entry["id"] for entry in entries}
max_id = max(ids)
missing_ids = [value for value in range(1, max_id + 1) if value not in ids]
categories = Counter(entry["category"] for entry in entries)
checked_count = sum(entry["human_checked"] == "Yes" for entry in entries)

payload = {
    "title": "The Art of War Bilingual Corpus",
    "generated_for": "Static corpus explorer",
    "entry_count": len(entries),
    "identifier_max": max_id,
    "missing_ids": missing_ids,
    "human_checked_count": checked_count,
    "categories": [
        {"name": name, "count": count} for name, count in categories.most_common()
    ],
    "fields": [
        {
            "key": "source_text",
            "label": "Chinese source sentence",
            "language": "zh",
        },
        {
            "key": "target_text",
            "label": "Lionel Giles English sentence",
            "language": "en",
        },
        {"key": "term_zh", "label": "Chinese term", "language": "zh"},
        {"key": "term_en", "label": "English term", "language": "en"},
        {"key": "word_type", "label": "Word type", "language": "en"},
        {"key": "category", "label": "Research category", "language": "en"},
        {"key": "source_url", "label": "ctext source", "language": "url"},
    ],
    "entries": entries,
}

OUTPUT.parent.mkdir(parents=True, exist_ok=True)
OUTPUT.write_text(
    json.dumps(payload, ensure_ascii=False, indent=2),
    encoding="utf-8",
)

print(f"Wrote {len(entries)} entries to {OUTPUT}")
print(f"Missing IDs within 1..{max_id}: {missing_ids}")
