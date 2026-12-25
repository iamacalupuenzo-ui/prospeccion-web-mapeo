import json,re,subprocess
rows=json.load(open('data/ranking.json'))
ok=sorted([r for r in rows if r['estado']=='medida'],key=lambda r:r['pos'])[:20]
for r in ok:
    base=re.match(r'https?://[^/]+',r['finalUrl']).group(0)
    host=re.sub(r'^www\.','',base.split('//')[1]); parts=host.split('.')
    dom='.'.join(parts[-3:]) if parts[-2] in('com','edu','org') else '.'.join(parts[-2:])
    good=lambda e:e.endswith('@'+dom) or e.endswith('.'+dom)
    found=set(e for e in r['emails'] if good(e))
    for p in ['/contacto','/contactenos','/contactanos','/contact']:
        if found: break
        h=subprocess.run(['curl','-skL','-m','8',base+p],capture_output=True,text=True).stdout
        found|=set(e.lower() for e in re.findall(r'[\w.+-]+@[\w-]+(?:\.[\w-]+)+',h) if good(e.lower()))
    r['correo']=sorted(found)[:2]
json.dump(rows,open('data/ranking.json','w'),ensure_ascii=False,indent=1)
