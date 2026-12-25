"""ช่อง "ระวัง" ของฉากที่มีหลาย stem: เติมชื่อ stem ให้ทุกประโยคที่ไม่มีเจ้าของ (กันเข้าใจว่า ADR เป็นของยาตัวสุดท้าย)"""
import re
def clauses(s):
    out, tagged = [], False
    for p in re.split(r'\s+·\s+', re.sub(r'<[^>]+>', '', s['trap'])):
        p = p.strip()
        if not p: continue
        own = re.match(r'-[a-z]+|(?!ADR\b)[A-Z][a-z]{4,}', p)
        if not own and not tagged: p, tagged = f"{s['s']} {p}", True
        out.append(p)
    return out
