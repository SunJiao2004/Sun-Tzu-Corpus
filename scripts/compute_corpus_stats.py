import json
import re
from collections import Counter, defaultdict
from pathlib import Path


root = Path(__file__).resolve().parents[1]
payload = json.loads((root / "data" / "corpus.json").read_text(encoding="utf-8"))
entries = payload["entries"]

category_counts = Counter(entry["category"] for entry in entries)
checked_counts = Counter(entry["category"] for entry in entries if entry["human_checked"] == "Yes")
terms = defaultdict(list)
for entry in entries:
    terms[entry["term_zh"]].append(entry)

profiles = Counter()
profile_by_category = defaultdict(Counter)
for entry in entries:
    word_count = len(re.findall(r"[A-Za-z]+(?:'[A-Za-z]+)?", entry["term_en"]))
    profile = "direct" if word_count <= 1 else "expanded" if word_count <= 4 else "explanatory"
    profiles[profile] += 1
    profile_by_category[entry["category"]][profile] += 1

variance_by_category = defaultdict(list)
for term, rows in terms.items():
    category = Counter(row["category"] for row in rows).most_common(1)[0][0]
    variance_by_category[category].append(len({row["term_en"] for row in rows}))

print(f"entries={len(entries)}")
print(f"unique_chinese_terms={len(terms)}")
print(f"unique_english_terms={len({entry['term_en'] for entry in entries})}")
print(f"checked={sum(entry['human_checked'] == 'Yes' for entry in entries)}")
print("category_counts", dict(category_counts))
print("checked_counts", dict(checked_counts))
print("profiles", dict(profiles))
print("profile_by_category", {key: dict(value) for key, value in profile_by_category.items()})
print(
    "mean_renderings_by_category",
    {
        key: round(sum(values) / len(values), 2)
        for key, values in variance_by_category.items()
    },
)
print(
    "multi_rendered_terms",
    sorted(
        (
            (term, len({row["term_en"] for row in rows}))
            for term, rows in terms.items()
            if len({row["term_en"] for row in rows}) > 1
        ),
        key=lambda item: (-item[1], item[0]),
    )[:20],
)
