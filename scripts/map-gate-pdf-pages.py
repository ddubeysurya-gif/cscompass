
import re
import json
import fitz
from pathlib import Path

pdf = Path("public/assets/pyq/papers/Gate/PYQ Solution/2026_CS2_Solved_Analysis.pdf")
out = Path("src/content/pyq-analysis/gate-2026-cs2-page-map.json")

doc = fitz.open(pdf)
starts = {}

for i, page in enumerate(doc):
    text = page.get_text()
    for match in re.finditer(
        r"^\s*Question\s+(\d+)\s*[—–-]\s*.+$",
        text,
        re.IGNORECASE | re.MULTILINE,
    ):
        q = int(match.group(1))
        if 1 <= q <= 65:
            starts.setdefault(q, i + 1)

mapping = {}
for q in range(1, 66):
    if q not in starts:
        continue
    start = starts[q]
    later = [p for n, p in starts.items() if n > q and p > start]
    end = min(later) - 1 if later else len(doc)
    mapping[str(q)] = {"start": start, "end": end}

out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(json.dumps(mapping, indent=2), encoding="utf-8")

print(f"Mapped {len(mapping)}/65 questions into {out}")
missing = [q for q in range(1, 66) if q not in starts]
if missing:
    print("Missing question headings:", missing)
print(json.dumps(mapping, indent=2))
