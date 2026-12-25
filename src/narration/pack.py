"""รวมเสียงของฉาก + คำถาม + เฉลย เป็นไฟล์เดียวต่อฉาก (ไฟล์น้อยลง 3 เท่า · คำถามท้ายฉากมีเสียงทันที)
python pack.py <app> <โฟลเดอร์ปลายทาง>  → <ปลายทาง>/voice/<scene>.mp3 + window.VPK ต่อท้าย narr-1.js (cine-4 อ่านขนาดไบต์แล้วตัดเอง)"""
import sys, json, pathlib, re
ROOT = pathlib.Path(__file__).resolve().parent.parent.parent; app, out = sys.argv[1], pathlib.Path(sys.argv[2])
raw = ROOT / app / "voice"; js = (ROOT / app / "narr-1.js").read_text("utf8"); js = re.sub(r"\nwindow\.VPK=.*", "", js, flags=re.S)
N = json.loads(js[js.index("window.NARR=") + 12:].strip().rstrip(";")); V = out / "voice"; V.mkdir(parents=True, exist_ok=True)
for f in V.glob("*.mp3"): f.unlink()
P = {}
for k in N:
    if k[:2] in ("q-", "a-"): continue
    b = [(raw / f"{x}.mp3").read_bytes() for x in (k, "q-" + k, "a-" + k) if x in N]
    (V / f"{k}.mp3").write_bytes(b"".join(b)); P[k] = [len(x) for x in b]
(out / "narr-1.js").write_text(js.rstrip() + "\nwindow.VPK=" + json.dumps(P, separators=(",", ":")) + ";\n", "utf8")
print(app, len(P), "ไฟล์", round(sum(map(sum, P.values())) / 1e6, 1), "MB")
