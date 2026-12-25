import json,csv,base64,glob,re,html
rows=json.load(open('data/ranking.json'))
# mapeo.csv
def correos(r):
    if r.get('correo') is not None: return r['correo']
    host=r['url'].split('//')[1].replace('www.','')
    return [e for e in r.get('emails',[]) if '@' in e and e.split('@')[1].endswith(host)][:2]
with open('mapeo.csv','w',newline='',encoding='utf8') as f:
    w=csv.writer(f); w.writerow(['empresa','sector','ciudad','url','correo_corporativo_publico','fuente','estado','fealdad_0_10','reputacion_0_10','prioridad'])
    for r in sorted(rows,key=lambda r:(r.get('pos') or 99)):
        fu=r.get('finalUrl') or r['url']
        w.writerow([r['empresa'],r['sector'],r['ciudad'],r['url'],';'.join(correos(r)),
          f"sitio oficial {r['url']} (medido 2026-12-25); candidata hallada en: {r['descubrimiento']}",r['estado']+('' if r['estado']=='medida' else ': '+r['motivos']),r['fealdad'],r['rep'],r['prioridad']])
ok=sorted([r for r in rows if r['estado']=='medida'],key=lambda r:r['pos'])
fin=ok[:20]
def slug(s):
    import unicodedata
    return re.sub(r'\W+','-',unicodedata.normalize('NFD',s)).lower()
def img(n,k):
    c=glob.glob(f'data/caps2/{slug(n)}-{k}.jpg')
    if not c: c=glob.glob(f'data/caps2/{slug(n)}*-{k}.jpg')
    return 'data:image/jpeg;base64,'+base64.b64encode(open(c[0],'rb').read()).decode() if c else ''
e=html.escape
trs=''.join(f"<tr><td><b>{r['pos']}. {e(r['empresa'])}</b><br><small>{e(r['sector'])} · {e(r['ciudad'])}</small></td><td class=n>{r['fealdad']} / {r['rep']}<br><small>prioridad {r['prioridad']}</small></td><td><small>{e(r['motivos'] or 'sin defectos técnicos claros')}</small></td></tr>" for r in fin)
top=''.join(f"<section><h3>{r['pos']}. {e(r['empresa'])}</h3><p><small>{e(r['finalUrl'])}</small></p><div class=caps><figure><img src='{img(r['empresa'],'desktop')}'><figcaption>Escritorio</figcaption></figure><figure class=m><img src='{img(r['empresa'],'movil')}'><figcaption>Celular 390 px</figcaption></figure></div><p>{e(r['motivos'])}</p></section>" for r in fin[:5])
corr=''.join(f"<li>{e(r['empresa'])}: {e(', '.join(r['correo']))}</li>" for r in fin if r.get('correo'))
excl=''.join(f"<li>{e(r['empresa'])}: {e(r['motivos'])}</li>" for r in rows if r['estado']!='medida')
doc=f"""<!DOCTYPE html><html lang=es><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Ranking · Prospección web (piloto)</title>
<style>body{{font:16px/1.5 system-ui,sans-serif;max-width:860px;margin:auto;padding:16px;color:#1c2330}}h1{{font-size:1.4rem}}h2{{font-size:1.15rem;margin-top:1.6em}}table{{border-collapse:collapse;width:100%}}td{{border-bottom:1px solid #dde;padding:8px 6px;vertical-align:top}}.n{{white-space:nowrap;text-align:center;font-weight:600}}.q{{background:#eef3ff;border-left:4px solid #3b63d6;padding:10px 14px}}.caps{{display:flex;gap:12px;align-items:flex-start;flex-wrap:wrap}}figure{{margin:0;flex:2 1 300px}}figure.m{{flex:1 1 140px;max-width:200px}}img{{width:100%;border:1px solid #ccd;border-radius:6px}}figcaption{{font-size:.8rem;color:#667}}section{{margin-bottom:1.5em}}</style>
<h1>Ranking de webs a mejorar · piloto Lima y Piura</h1>
<p class=q><b>Antes de leer:</b> ¿cuál es la empresa buena con la web que más urge rehacer, y por qué las demás casi no lo necesitan?</p>
<h2>En 30 segundos</h2>
<p>Medimos {len(ok)} webs de empresas consolidadas (clínicas, constructoras e inmobiliarias, colegios). <b>Solo Cosapi y Mota-Engil están claramente anticuadas</b>, sobre todo en celular. El resto es moderno; sus fallas son de peso y velocidad, no de aspecto. Antes de ofrecer nada, conviene ampliar la muestra a más sectores.</p>
<h2>Los 20 finalistas</h2>
<p><small>Columnas: empresa · fealdad / reputación (0–10) · por qué. Prioridad = 60 % fealdad + 40 % reputación.</small></p>
<table>{trs}</table>
<h2>Los 5 primeros, con capturas</h2>{top}
<h2>Cómo se midió</h2>
<p>Navegador automático (Playwright), solo lectura, sin formularios. Por web: HTTPS y certificado, tiempo y peso de carga (sin videos), vista en celular de 390 px (desborde horizontal, texto pequeño), etiquetas obsoletas, tablas de maquetación, copyright, jQuery antiguo y URL tipo .aspx. Para los 6 primeros revisé las capturas a ojo y ajusté la nota. <b>Límites:</b> la fealdad automática detecta defectos técnicos, no gusto; los tiempos se midieron desde un servidor en AWS, así que sirven para comparar, no como cifra absoluta. La reputación (0–10) es una estimación mía por tamaño y trayectoria, sin dato externo. Las candidatas salieron de mi conocimiento del sector y se verificaron por HTTP, no de un directorio exportado.</p>
<h2>Correos corporativos públicos (solo los publicados en su web)</h2><ul>{corr}</ul>
<p><small>No se envió ningún correo ni se contactó a nadie. Datos en mapeo.csv.</small></p>
<h2>No medibles</h2><ul>{excl}</ul>
<h2>Pregunta de comprobación</h2><p class=q>Si una web carga lento pero se ve moderna y funciona en celular, ¿es buena candidata para rehacerla? ¿Por qué?</p>
</html>"""
open('ranking.html','w',encoding='utf8').write(doc); print(len(doc)//1024,'KB')
