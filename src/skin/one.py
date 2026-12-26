"""ติดตั้งหน้าตาเดียวกัน (hub-one-1.css, hub-one-1.js, night-ink-1.js, night-page-1.js) ในทุกหน้ารวมวิชา · รันซ้ำได้ · python3 src/skin/one.py"""
import datetime, json, os, re, shutil
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
APPS = "ap ap-mid2 ap-final1 ap-final2 orchem orchem-final biochem biochem-final drug-hub drug-city genbio-lab gen-ai today".split()
F = ["hub-one-1.css", "hub-one-1.js", "night-ink-1.js", "night-page-1.js"]
n = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=7))); key = f"{n:%d%m%H%M}"
MON = "ม.ค. ก.พ. มี.ค. เม.ย. พ.ค. มิ.ย. ก.ค. ส.ค. ก.ย. ต.ค. พ.ย. ธ.ค.".split(); lab = f"V.{n.day} {MON[n.month-1]} {n:%H:%M}"
rd = lambda p: open(p, encoding="utf-8", newline="").read()
def wr(p, s): open(p, "w", encoding="utf-8", newline="").write(s)
for a in APPS:
    d = f"{R}/{a}/"
    for f in F: shutil.copy(f"{R}/src/skin/{f}", d + f)
    s = rd(d + "index.html"); s = re.sub(r'<link rel="stylesheet" href="hub-one-1\.css[^>]*>\n<script src="hub-one-1\.js[^>]*></script>(?:<script src="night-ink-1\.js[^>]*></script>)?<script src="night-page-1\.js[^>]*></script>\n', "", s)
    i = s.index("</head>"); s = s[:i] + f'<link rel="stylesheet" href="hub-one-1.css?v={key}">\n<script src="hub-one-1.js?v={key}"></script><script src="night-ink-1.js?v={key}"></script><script src="night-page-1.js?v={key}"></script>\n' + s[i:]
    s, c = re.subn(r'(<span class="ver">)V\.[^<]*(</span>)', rf"\g<1>{lab}\g<2>", s, count=1); assert c == 1, a
    wr(d + "index.html", s)
    w = rd(d + "sw.js"); m = re.search(r"const (?:FILES|SHELL) *= *(\[.*?\])", w, re.S); L = json.loads(m[1]); L += [f for f in F if f not in L]
    w = w[:m.start(1)] + json.dumps(L, ensure_ascii=False) + w[m.end(1):]
    v = re.search(r'const VERSION *= *"([^"]*)"', w); p = re.search(r'const PREFIX *= *"([^"]*)"', w); base = p[1] if p else re.match(r"[a-z0-9]*?[a-z]+(?:-final)?-", v[1])[0]
    assert v[1].startswith(base), (a, v[1], base); w = w[:v.start(1)] + base + key + w[v.end(1):]; wr(d + "sw.js", w)
    print(a, v[1], "->", base + key)
