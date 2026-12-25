"""อ่านบทพากย์ .txt -> {scene: [(row|None, [(phrase, [picture rows])])]}"""
import re, pathlib
HERE = pathlib.Path(__file__).parent
APPS = ["ap", "ap-final1", "orchem", "orchem-final", "biochem", "ap-mid2", "biochem-final", "ap-final2", "drug-city", "drug-hub"]

def load(app):
    out, cur = {}, None
    for n, ln in enumerate((HERE / f"{app}.txt").read_text("utf8").splitlines(), 1):
        ln = ln.strip()
        if not ln or ln.startswith("# "):
            continue
        if ln.startswith("#"):
            cur = ln[1:]
            assert cur not in out, f"{app}:{n} duplicate {cur}"
            out[cur] = []
            continue
        row, text = ln.split("|", 1)
        ph = []
        for p in re.split(r"\s+/\s+", text.strip()):
            marks = [int(x) for x in re.findall(r"@(\d)", p)]
            ph.append((re.sub(r"\s+", " ", re.sub(r"@\d\s*", "", p)).strip(), marks))
        out[cur].append((None if row == "-" else int(row), ph))
    return out
