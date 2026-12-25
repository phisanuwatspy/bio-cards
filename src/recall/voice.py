"""เติมบทพูดของคำถามท้ายฉาก (#q-<ฉาก> #a-<ฉาก>) จาก src/recall/<app>.txt ลงท้าย src/narration/<app>.txt
python3 src/recall/voice.py [app …] แล้วอัดด้วย src/narration/build.py <app> q- a-"""
import re, sys, pathlib
H = pathlib.Path(__file__).parent
MARK = "# คำถามท้ายฉาก (สร้างจาก src/recall ด้วย voice.py)"
for app in sys.argv[1:] or ["ap", "ap-mid2", "ap-final1", "orchem", "orchem-final", "biochem", "biochem-final"]:
    L = re.findall(r"^@(\S+) (.+?) \| (.+)$", (H / f"{app}.txt").read_text("utf8"), re.M)
    p = H.parent / "narration" / f"{app}.txt"
    s = p.read_text("utf8").split(MARK)[0].rstrip()
    p.write_text(s + "\n\n" + MARK + "\n" + "".join(f"#q-{k}\n-|{q}\n#a-{k}\n-|{a}\n" for k, q, a in L), "utf8")
    print(app, len(L))
