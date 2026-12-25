import json,re,csv,subprocess,urllib.parse,sys
cand={}
for f in ('candidatas','candidatas2','candidatas3'):
    for r in csv.DictReader(open(f'scripts/{f}.csv',encoding='utf8')): cand[r['empresa']]=r
med={}
for x in json.load(open('data/medidas_final.json')):
    if x['ok']: med[x['empresa']]=x
EXCL={'Clínica San Felipe':'bloquea robots (Access Denied): no medible','Clínica Sanna Sánchez Ferrer':'bloquea robots (Access Denied): no medible','Domus Inmobiliaria':'bloquea robots (Access Denied): no medible','Clínica San Borja':'dominio no corresponde a la clínica (servidor ajeno)'}
AJ={'Cosapi':(1,'en celular se ve la web de escritorio encogida; menú y tipografía de otra época'),
'Mota-Engil Perú':(1,'portada con ventana emergente pesada y diseño de escritorio anticuado'),
'Colegio Santa María Marianistas':(-2,'a ojo es moderna y fluida en celular'),
'JJC Contratistas Generales':(-1,'diseño moderno; el defecto es el certificado'),
'Inmobiliaria Edifica':(-1,'diseño moderno; solo texto algo pequeño'),
'Colegio Cristo Rey':(-1.5,'diseño actual; el problema es el peso y la velocidad')}
def fea(x):
    p=0;why=[]
    if not x['viewportMeta']: p+=3;why.append('sin adaptación a celular (no tiene «viewport»)')
    o=x.get('overflow',0)
    if o>0 and x['viewportMeta']:
        a=min(2,o/100)
        if a>=0.3: p+=a;why.append(f'se desborda {o}px en celular')
    if x['obsolete']: p+=1;why.append('etiquetas obsoletas')
    if x['tables']>=5 or x['nested']: p+=1;why.append(f'{x["tables"]} tablas de maquetación')
    cy=x['copyYear']
    if cy and cy<=2026:
        if cy<=2019:p+=2;why.append(f'copyright {cy}')
        elif cy<=2022:p+=1;why.append(f'copyright {cy}')
    jq=x.get('jq')
    if jq:
        mj=float(jq.split('.')[0]+'.'+jq.split('.')[1])
        if mj<2: p+=1;why.append(f'jQuery {jq} (2012-2016)')
        elif mj<3.5: p+=.5;why.append(f'jQuery {jq} antiguo')
    ms=x['ms']
    if ms>12000:p+=1.5
    elif ms>8000:p+=1
    elif ms>5000:p+=.5
    if ms>8000: why.append(f'carga lenta ({ms/1000:.0f} s)')
    kb=x['kb']
    if kb>20000:p+=1.5;why.append(f'pesa {kb/1024:.0f} MB')
    elif kb>10000:p+=1;why.append(f'pesa {kb/1024:.0f} MB')
    elif kb>5000:p+=.5
    sf=x['smallFont']
    if sf>0.6:p+=2;why.append('texto minúsculo en celular')
    elif sf>0.2:p+=1;why.append('texto pequeño en celular')
    if x.get('certErr'):p+=1.5;why.append('certificado HTTPS inválido')
    if re.search(r'\.(aspx|asp|php)\b|index\.html?',x['finalUrl'] or ''):p+=1;why.append('URL de tecnología antigua')
    return round(min(10,p),1),why
rows=[]
for n,r in cand.items():
    if n in EXCL: rows.append(dict(r,fealdad='',prioridad='',motivos=EXCL[n],estado='excluida'));continue
    x=med.get(n)
    if not x: rows.append(dict(r,fealdad='',prioridad='',motivos='no cargó / dominio inexistente',estado='excluida'));continue
    f,w=fea(x)
    adj=AJ.get(n)
    if adj: f=round(max(0,min(10,f+adj[0])),1); w.append('ajuste visual: '+adj[1])
    pr=round(.6*f+.4*float(r['rep']),1)
    rows.append(dict(r,fealdad=f,prioridad=pr,motivos='; '.join(w),estado='medida',ms=x['ms'],kb=x['kb'],overflow=x.get('overflow'),viewport=x['viewportMeta'],copyYear=x['copyYear'],finalUrl=x['finalUrl'],emails=x['emails']))
ok=sorted([r for r in rows if r['estado']=='medida'],key=lambda r:-r['prioridad'])
for i,r in enumerate(ok,1): r['pos']=i
json.dump(rows,open('data/ranking.json','w'),ensure_ascii=False,indent=1)
print(len(rows),'candidatas;',len(ok),'medidas')
for r in ok[:25]: print(r['pos'],r['empresa'][:28].ljust(28),r['fealdad'],r['rep'],r['prioridad'],r['motivos'][:70])
