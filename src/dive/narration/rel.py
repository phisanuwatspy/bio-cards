import json
from playwright.sync_api import sync_playwright
o={}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page()
    g.goto('http://localhost:8105/index.html')
    for s in range(1,7):
        t=g.evaluate("s=>fetch('h/x/s'+s+'.js').then(r=>r.text())",s)
        o.update(g.evaluate("t=>{const w={};new Function('window','CID',t.replace(/\\(function\\(\\)\\{var d=XD\\[CID\\][\\s\\S]*/,''))(w);const r={};for(const k in w.XD)r[k]=w.XD[k].CH.topics.filter(t=>(t.rel||[]).length).map(t=>t.rel);return r}",t))
json.dump(o,open('/home/claude/nr/w/rel.json','w'),ensure_ascii=False);print(len(o))
