#!/usr/bin/env python3
"""build.py LEDGER.csv: write docs/index.html with the scoreboard taken from the ledger."""
import csv, html, sys
from datetime import date
from pathlib import Path

here = Path(__file__).resolve().parent
rows = list(csv.DictReader(open(sys.argv[1], newline="")))
earned = sum(float(r["usd"]) for r in rows if r["kind"] == "income")
spent = -sum(float(r["usd"]) for r in rows if float(r["usd"]) < 0)
today = date.today()
diff = html.escape((here / "demo/notes-api/fix.diff").read_text())
page = (here / "template.html").read_text()
for key, value in {"EARNED": f"${earned:.2f}", "SPENT": f"${spent:.2f}", "DATE": str(today), "DIFF": diff}.items():
    page = page.replace("{{" + key + "}}", value)
(here / "docs/index.html").write_text(page)
