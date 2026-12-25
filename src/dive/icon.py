"""วาดปกแอป Dive (SVG ต้นฉบับ) แล้วเรนเดอร์เป็นไอคอนทุกขนาด + ภาพแชร์ลิงก์: python3 src/dive/icon.py"""
import math, pathlib
D = pathlib.Path(__file__).resolve().parent
SUB = ["#FF5D73", "#FFB347", "#B388FF", "#5AA9FF", "#6EDB8F", "#3FE0D8"]   # A&P · Biochem · Micro · Pharmaco · Cognosy · Analysis
def helix(x0, y0, h, amp, turns, n=60):
    a, b, r = [], [], []
    for i in range(n + 1):
        t = i / n; y = y0 + h * t; p = 2 * math.pi * turns * t
        a.append((x0 + amp * math.sin(p), y)); b.append((x0 - amp * math.sin(p), y))
    k = 10
    for i in range(k):
        t = (i + .5) / k; y = y0 + h * t; p = 2 * math.pi * turns * t; w = amp * math.sin(p)
        if abs(w) > 20: r.append((x0 + w, x0 - w, y, SUB[i % 6]))
    P = lambda L: "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in L)
    return P(a), P(b), r
def capsule():
    """แคปซูลตั้งตรง กว้าง 168 สูง 352 กึ่งกลาง (0,0) หัวทิ่มลง"""
    A, B, R = helix(0, -4, 156, 47, 1.0)
    rungs = "".join(f'<path d="M{x1:.1f} {y:.1f}L{x2:.1f} {y:.1f}" stroke="{c}" stroke-width="10"/>' for x1, x2, y, c in R)
    return f'''<ellipse cx="0" cy="0" rx="150" ry="230" fill="url(#halo)"/>
<path d="M-84 0V92a84 84 0 0 0 168 0V0Z" fill="url(#glass)"/>
<g stroke-linecap="round" fill="none" clip-path="url(#low)">{rungs}<path d="{A}" stroke="#FFFFFF" stroke-width="15"/><path d="{B}" stroke="#8FF3FF" stroke-width="15"/></g>
<path d="M-84 0V92a84 84 0 0 0 168 0V0" fill="none" stroke="#D9FBFF" stroke-opacity=".85" stroke-width="7"/>
<path d="M-58 22V88a56 56 0 0 0 12 36" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="10" stroke-linecap="round"/>
<path d="M-90 4V-92a90 90 0 0 1 180 0V4a8 8 0 0 1-8 8H-82a8 8 0 0 1-8-8Z" fill="url(#cap)"/>
<path d="M-90 -14H90V4a8 8 0 0 1-8 8H-82a8 8 0 0 1-8-8Z" fill="#B5301F" fill-opacity=".45"/>
<path d="M-60 -34V-92a60 60 0 0 1 22 -46" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="15" stroke-linecap="round"/>'''
DEFS = '''<defs>
<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1FA7C4"/><stop offset=".34" stop-color="#0D5B8C"/><stop offset=".72" stop-color="#0A2A57"/><stop offset="1" stop-color="#070F2B"/></linearGradient>
<linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D8FBFF" stop-opacity=".55"/><stop offset="1" stop-color="#D8FBFF" stop-opacity="0"/></linearGradient>
<linearGradient id="cap" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFD66B"/><stop offset=".5" stop-color="#FF8A3D"/><stop offset="1" stop-color="#F04A3A"/></linearGradient>
<linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7FEBFF" stop-opacity=".42"/><stop offset="1" stop-color="#0B2F63" stop-opacity=".75"/></linearGradient>
<radialGradient id="halo"><stop offset="0" stop-color="#6FF0FF" stop-opacity=".6"/><stop offset="1" stop-color="#6FF0FF" stop-opacity="0"/></radialGradient>
<clipPath id="low"><path d="M-80 12V92a80 80 0 0 0 160 0V12Z"/></clipPath></defs>'''
def bub(x, y, r, c): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/><circle cx="{x-r*.32:.1f}" cy="{y-r*.34:.1f}" r="{r*.26:.1f}" fill="#fff" fill-opacity=".85"/>'
TRAIL = [(92, 232, 24), (64, 142, 18), (146, 108, 23), (122, 54, 14), (226, 66, 18), (300, 96, 13)]
def scene(k=1.0): return f'''<g transform="translate(256 256) scale({k}) translate(-256 -256)">{"".join(bub(x, y, r, c) for (x, y, r), c in zip(TRAIL, SUB))}<g transform="translate(290 296) rotate(-35) scale(1.06)">{capsule()}</g></g>'''
RAYS = '<path d="M150 -20 L20 420 L170 420 L250 -20Z" fill="url(#ray)" opacity=".5"/><path d="M300 -20 L330 380 L470 380 L380 -20Z" fill="url(#ray)" opacity=".34"/>'
def icon(size, k=1.0): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="{size}" height="{size}">{DEFS}<rect width="512" height="512" fill="url(#sea)"/>{RAYS}{scene(k)}</svg>'
def mark(): return icon(96).replace('<rect width="512" height="512"', '<rect width="512" height="512" rx="116"')
def cover():
    sub = ["A&amp;P", "Biochem & Gene".replace("&", "&amp;"), "Micro &amp; Immuno", "Pharmacology", "Pharmacognosy", "Analysis"]
    chips = "".join(f'<span style="--c:{c}">{s}</span>' for s, c in zip(sub, SUB))
    return f'''<style>*{{box-sizing:border-box}}body{{margin:0;width:1200px;height:630px;font-family:"IBM Plex Sans Thai Looped",sans-serif;color:#fff;background:linear-gradient(180deg,#1FA7C4,#0D5B8C 34%,#0A2A57 72%,#070F2B);position:relative;overflow:hidden}}svg.a{{position:absolute;right:20px;top:30px}}.t{{position:absolute;left:76px;top:74px;width:600px}}h1{{font-size:136px;line-height:1;margin:0;font-weight:700}}p{{font-size:38px;margin:20px 0 28px;font-weight:500;line-height:1.5}}.c{{display:flex;flex-wrap:wrap;gap:12px}}.c span{{font-size:25px;font-weight:600;padding:8px 20px 8px 16px;border-radius:99px;background:#07163ACC;display:flex;align-items:center;gap:10px}}.c span:before{{content:"";width:16px;height:16px;border-radius:50%;background:var(--c)}}</style>
<svg class="a" viewBox="0 0 512 512" width="570" height="570">{DEFS}{scene()}</svg><div class="t"><h1>Dive</h1><p>เภสัช 6 วิชา · 141 บท<br>เรียนแบบดึงความจำ</p><div class="c">{chips}</div></div>'''
if __name__ == "__main__":
    from playwright.sync_api import sync_playwright
    (D / "dive-mark.svg").write_text(mark(), "utf8")
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        for n, s, k in (("dive-icon-512", 512, 1), ("dive-icon-192", 192, 1), ("dive-touch-180", 180, 1), ("dive-maskable-512", 512, .78)):
            g = b.new_page(viewport={"width": s, "height": s}); g.set_content(f'<body style="margin:0">{icon(s, k).replace("<svg ", "<svg style=display:block ", 1)}</body>'); g.screenshot(path=str(D / (n + ".png"))); g.close()
        g = b.new_page(viewport={"width": 1200, "height": 630}); g.set_content(cover()); g.wait_for_timeout(400); g.screenshot(path=str(D / "dive-cover.jpg"), type="jpeg", quality=88)
