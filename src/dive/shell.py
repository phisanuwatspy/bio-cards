"""สร้างเฉพาะหน้าเปลือกของ Dive (หน้าแรก แถบเมนู หน้าทวน) จาก src/dive/build/src/ โดยไม่ต้องสร้างบทใหม่
python3 src/dive/shell.py [โฟลเดอร์ปลายทาง]   ค่าปกติคือ dive/ · ป้ายเวอร์ชันตั้งเองได้ด้วย DIVE_LAB
CSS ส่วนหน้าเรียน (/*CSS*/) และหัวไฟล์ที่ gh.py เติม หยิบจาก dive/ ชุดปัจจุบัน"""
import datetime, json, os, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]; SRC = ROOT / "src/dive/build/src"; CUR = ROOT / "dive"
OUT = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else CUR; (OUT / "h").mkdir(parents=True, exist_ok=True)
MON = "ม.ค. ก.พ. มี.ค. เม.ย. พ.ค. มิ.ย. ก.ค. ส.ค. ก.ย. ต.ค. พ.ย. ธ.ค.".split()
n = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=7))); LAB = os.environ.get("DIVE_LAB") or f"V.{n.day} {MON[n.month-1]}"
gh = (ROOT / "src/dive/gh.py").read_text("utf8")
def const(name, q): m = re.search(rf"^{name} = {q}(.*?){q}$", gh, re.S | re.M); assert m, name; return m[1]
SHIM, HEAD, REG = const("SHIM", "'"), const("HEAD", '"""'), const("REG", "'")
def one(s, a, b): assert s.count(a) >= 1, a[:60]; return s.replace(a, b, 1)
cur = (CUR / "index.html").read_text("utf8"); css = cur[cur.index("/* ---------- study"):cur.index(".tab[hidden]")]
s = (SRC / "hub.html").read_text("utf8"); s = one(s, "/*CSS*/\n", css).replace("__VER__", LAB)
s = one(s, "<head>", "<head>" + SHIM); s = one(s, "</head>", HEAD + "\n</head>"); j = s.rindex("</body>")
(OUT / "index.html").write_text(s[:j] + REG + "\n" + s[j:], "utf8")
r = (SRC / "recall.html").read_text("utf8").replace("__VER__", LAB); r = one(r, "<head>", "<head>" + SHIM)
(OUT / "h/recall.html").write_text(one(r, "</head>", '<script src="skin.js"></script>\n</head>'), "utf8")
core = SRC / "core.js"
if core.exists():
    (OUT / "h/core.js").write_text(core.read_text("utf8"), "utf8")
    w = (CUR / "sw.js").read_text("utf8"); m = re.search(r"^const FILES=(\[.*\]);$", w, re.M); F = json.loads(m[1])
    if "h/core.js" not in F: F.append("h/core.js")
    w = w.replace(m[0], "const FILES=%s;" % json.dumps(F, ensure_ascii=False)); w = re.sub(r'VERSION="[^"]*"', f'VERSION="dive-{n:%d%m%y%H%M}"', w, count=1)
    (OUT / "sw.js").write_text(w, "utf8")
print(LAB, OUT)
