"""สร้าง voice/*.mp3 + narr-1.js ของแต่ละวิชา: python build.py <app> [คำนำหน้าฉาก …]
ใส่คำนำหน้า (เช่น q- a- หรือ e26a) = อัดเฉพาะฉากนั้นแล้วเติมลงไฟล์คิวเดิม ไม่แตะเสียงอื่น
ต้องมี: pip install pythaitts lameenc (เสียง MakHamTTS Paradee, Apache-2.0)"""
import sys, json, pathlib, subprocess, warnings
from concurrent.futures import ThreadPoolExecutor
warnings.filterwarnings("ignore")
import numpy as np, lameenc
from parse import load, HERE
from say import phonemes, shown
from pythaitts.pretrained.makham.paradee_tts import MakHamTTSParadee
SR, HEAD, TAIL = 24000, .25, .35
ROOT = HERE.parent.parent
JS = {"ap-final2": "narr-f2-3.js", "drug-hub": "narr-dh-1.js"}             # แอปที่ชื่อไฟล์คิวต่างจาก narr-1.js
PACE = {"ap-final2": (.88, .26, .55), "drug-city": (.88, .26, .55)}          # (ความเร็ว, หยุดระหว่างวลี, หยุดระหว่างประโยค)

def trim(a, th=.012, pad=.03):
    i = np.flatnonzero(np.abs(a) > th)
    p = int(pad * SR)
    return a[max(0, i[0] - p): i[-1] + p] if len(i) else a

MASTER = {"ap-final2", "drug-city"}                         # แอปที่ปรับเสียงให้ดังเท่ากันด้วย ffmpeg หลังอัด
AF = ("highpass=f=75,equalizer=f=220:t=q:w=1:g=1.5,equalizer=f=3200:t=q:w=1.2:g=1.5,deesser=i=0.3,"
      "acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2,loudnorm=I=-16:TP=-1.5:LRA=7")

def master(f):
    t = f.with_suffix(".tmp.mp3")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(f), "-af", AF, "-ac", "1", "-ar", str(SR), "-b:a", "56k", str(t)], check=True)
    t.replace(f)

def main(app, only=()):
    spd, PH, LN = PACE.get(app, (1.0, .10, .38))
    m, out, dropped = MakHamTTSParadee(intra_op_threads=1), {}, set()
    vd = ROOT / app / "voice"; vd.mkdir(exist_ok=True)
    sil = lambda s: np.zeros(int(s * SR), np.float32)
    def scene(item):  # อัดหนึ่งฉาก
        key, lines = item
        buf, t, L, R = [sil(HEAD)], HEAD, [], {}
        for li, (row, phs) in enumerate(lines):
            ps = []
            for pi, (cap, marks) in enumerate(phs):
                if li or pi:
                    g = PH if pi else LN; buf.append(sil(g)); t += g
                ph = phonemes(m, cap)
                dropped.update(c for c in ph if c not in m._vocab)
                ids = [0] + [m._vocab[c] for c in ph if c in m._vocab] + [0]
                a = trim(m._session.run(None, {"input_ids": np.array([ids], np.int64), "speed": np.array([spd], np.float32)})[0].ravel())
                assert len(a) > SR * .15, (app, key, cap)
                ps.append([round(t, 2), shown(cap)])
                for k in marks: R[k] = round(t, 2)
                buf.append(a); t += len(a) / SR
            L.append([row, ps[0][0], ps])
        buf.append(sil(TAIL)); x = np.concatenate(buf)
        x = np.clip(x * min(1.6, .89 / max(1e-6, np.abs(x).max())), -1, 1)
        e = lameenc.Encoder(); e.set_bit_rate(56); e.set_in_sample_rate(SR); e.set_channels(1); e.set_quality(2); e.silence()
        (vd / f"{key}.mp3").write_bytes(bytes(e.encode((x * 32767).astype("<i2").tobytes()) + e.flush()))
        rec = {"d": round(len(x) / SR, 2), "l": L}
        if not R:  # ไม่ได้ใส่ @n: แถวในภาพโผล่ตอนพูดถึงแถวการ์ดเดียวกันครั้งแรก
            for r0, st, _ in L:
                if r0 is not None: R.setdefault(r0, st)
        if sorted(R) != list(range(len(R))): R = {}
        if R: rec["r"] = [R[i] for i in range(len(R))]
        return key, rec
    jf = ROOT / app / JS.get(app, "narr-1.js")
    todo = {k: v for k, v in load(app).items() if not only or k.startswith(tuple(only))}
    if only: old = jf.read_text("utf8"); out.update(json.loads(old[old.index("window.NARR=") + 12:].strip().rstrip(";")))
    with ThreadPoolExecutor(4) as pool: out.update(pool.map(scene, todo.items()))
    if app in MASTER:
        for k in todo: master(vd / f"{k}.mp3")
    js = ("/* บทพากย์ · NARR.<scene>={d:ความยาว(วินาที), l:[[แถวการ์ด|null, เริ่ม, [[เริ่ม, ข้อความ],…]],…], r:[เวลาที่แถวในภาพโผล่]} · "
          "สร้างจาก src/narration/%s.txt ด้วย src/narration/build.py */\nwindow.NARR={\n" % app
          + ",\n".join(json.dumps(k) + ":" + json.dumps(v, ensure_ascii=False, separators=(",", ":")) for k, v in out.items()) + "\n};\n")
    jf.write_text(js, "utf8")
    ds = [v["d"] for v in out.values()]
    print(app, len(ds), "clips", round(sum(ds) / 60, 1), "min", "max", max(ds), max(out, key=lambda k: out[k]["d"]), "MB", round(sum(f.stat().st_size for f in vd.glob("*.mp3")) / 1e6, 1), "dropped", dropped)

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2:])
