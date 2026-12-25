"""ตรวจเสียงพากย์ด้วยระบบถอดเสียงภาษาไทย: python check.py <app> [scene,scene]  ·  python check.py <app> --terms = ศัพท์ที่ยังไม่ได้กำหนดคำอ่าน
ต้องมี: pip install sherpa-onnx + ffmpeg (โหลดโมเดล ~700 MB ครั้งแรก) · เทียบเฉพาะคำไทย (ศัพท์อังกฤษสะกดได้หลายแบบ)"""
import sys, re, json, os, subprocess, pathlib, tarfile, urllib.request
import numpy as np
from parse import load, HERE
from say import RX, spoken, norm
ROOT = HERE.parent.parent; app = sys.argv[1]; JS = {"ap-final2": "narr-f2-3.js", "drug-hub": "narr-dh-1.js"}

def terms():
    bad = {}
    for k, L in load(app).items():
        for _, ph in L:
            for c, _m in ph:
                for w in re.findall(r"[A-Za-z][A-Za-z0-9'’+-]*", RX.sub(" ", spoken(c))):
                    if len(w) > 1: bad.setdefault(w, k)
    return bad

def lcs(a, b):
    d = [0] * (len(b) + 1)
    for c in a:
        p = 0
        for j, e in enumerate(b, 1): p, d[j] = d[j], (p + 1 if c == e else max(d[j], d[j - 1]))
    return d[-1]

def main():
    import sherpa_onnx as so
    N = "sherpa-onnx-zipformer-thai-2024-06-20"; M = pathlib.Path(os.environ.get("ASR_HOME", "/tmp/asr")); M.mkdir(exist_ok=True, parents=True)
    if not (M / N).exists():
        f, _ = urllib.request.urlretrieve(f"https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/{N}.tar.bz2"); tarfile.open(f).extractall(M, filter="data")
    A = str(M / N) + "/"
    r = so.OfflineRecognizer.from_transducer(encoder=A + "encoder-epoch-12-avg-5.int8.onnx", decoder=A + "decoder-epoch-12-avg-5.onnx", joiner=A + "joiner-epoch-12-avg-5.int8.onnx", tokens=A + "tokens.txt", num_threads=2)
    N_ = json.loads(re.search(r"window\.NARR=(\{.*\});", (ROOT / app / JS.get(app, "narr-1.js")).read_text("utf8"), re.S)[1])
    src = load(app); only = sys.argv[2].split(",") if len(sys.argv) > 2 else N_; th = lambda t: re.sub(r"[^ก-๎]", "", t).replace("ํา", "ำ"); low = []; n = 0
    for k in only:
        x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(ROOT / app / "voice" / f"{k}.mp3"), "-ar", "16000", "-ac", "1", "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32)
        P = [p for l in N_[k]["l"] for p in l[2]]; C = [c for _, ph in src[k] for c, _m in ph]; assert len(P) == len(C), (k, "บท .txt ไม่ตรงกับไฟล์คิว")
        for i, (t, cap) in enumerate(P):
            e = P[i + 1][0] if i + 1 < len(P) else N_[k]["d"]; s = r.create_stream()
            s.accept_waveform(16000, np.concatenate([np.zeros(3200, np.float32), x[int((t - .05) * 16000):int(e * 16000)], np.zeros(3200, np.float32)])); r.decode_stream(s)
            ref = th(RX.sub(" ", norm(spoken(C[i])))); n += 1
            if re.search("[๐-๙]", s.result.text): ref = re.sub("หนึ่ง|สอง|สาม|สี่|ห้า|หก|เจ็ด|แปด|เก้า|ยี่สิบ|สิบ|เอ็ด|จุด|ถึง", "", ref)   # ระบบถอดเป็นตัวเลข
            if len(ref) >= 4:
                q = lcs(ref, th(s.result.text)) / len(ref)
                if q < .75: low.append((round(q, 2), k, cap, s.result.text))
    print(app, "วลีทั้งหมด", n, "· ฟังไม่ตรง", len(low)); [print(" ", v) for v in sorted(low)]

if "--terms" in sys.argv: print("ศัพท์ที่ยังไม่ได้กำหนดคำอ่าน (ตัวเสียงจะเดาเอง ควรเพิ่มใน say.py):", terms() or "ไม่มี")
else: main()
