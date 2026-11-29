#!/usr/bin/env python3
"""Validate stems.js and build drug-detective/index.html.
Usage: python3 drug-detective/src/build.py "V.29 พ.ย."
"""
import json, re, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT = HERE.parent / "index.html"
ver = sys.argv[1] if len(sys.argv) > 1 else "V.?"

stems_js = (HERE / "stems.js").read_text(encoding="utf-8")

# Load data through node so the check sees exactly what the browser sees.
dump = subprocess.run(
    ["node", "-e", stems_js + "\nconsole.log(JSON.stringify({SYS, STEMS}))"],
    capture_output=True, text=True, check=True).stdout
data = json.loads(dump)
SYS, STEMS = data["SYS"], data["STEMS"]

errs = []
ids = [s["id"] for s in STEMS]
sys_ids = {s["id"] for s in SYS}
if len(ids) != len(set(ids)): errs.append("duplicate stem id")
clss = [s["cls"] for s in STEMS]
if len(clss) != len(set(clss)): errs.append("duplicate class name (MCQ choices would collide)")
for s in STEMS:
    if s["sys"] not in sys_ids: errs.append(f"{s['id']}: unknown sys {s['sys']}")
    if "(" in s["cls"]: errs.append(f"{s['id']}: parentheses in cls (would look like a hint)")
    for c in s.get("cf", []):
        if c not in ids: errs.append(f"{s['id']}: confuser {c} missing")
    for d in s["ex"]:
        low = d.lower()
        hit = any(low.startswith(p) if s.get("pre") else p in low for p in s["m"])
        if not hit: errs.append(f"{s['id']}: example {d} does not contain stem")
        if d.lower() == s["cls"].lower(): errs.append(f"{s['id']}: example {d} equals class name")
# Each example drug must appear under one stem only.
seen = {}
for s in STEMS:
    for d in s["ex"]:
        if d in seen: errs.append(f"{d} listed in {seen[d]} and {s['id']}")
        seen[d] = s["id"]
if errs:
    print("\n".join(errs)); sys.exit(1)

html = (HERE / "template.html").read_text(encoding="utf-8")
html = html.replace("/*__STEMS__*/", stems_js).replace("__VER__", ver)
OUT.write_text(html, encoding="utf-8")
print(f"OK · {len(STEMS)} stems · {sum(len(s['ex']) for s in STEMS)} drugs · {ver} → {OUT}")
