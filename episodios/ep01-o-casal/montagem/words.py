import cv2, numpy as np, json, os, subprocess, sys, wave, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from inp import limpa
B=os.path.dirname(os.path.abspath(__file__)); P=os.path.dirname(B); V=sys.argv[1]; FPS=30; W,H=1080,1920
# ---------- linha do tempo ----------
N=[os.path.join(P,'narracao',f'n{k}.mp3') for k in (1,2,3)]
def dur(p): return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p],capture_output=True,text=True).stdout)
ND=[dur(p) for p in N]; PRE,POS=.55,.65
TL=[('intro',80.6,2.8,(.5,.42),None),
    ('seg',0,1.80),
    ('freeze',1.80,PRE+ND[0]+POS,(.3125,.60),0),
    ('seg',1.95,3.05),
    ('freeze',3.05,PRE+ND[1]+POS,(.6875,.50),1),
    ('seg',3.5,12.79),('seg',13.04,44.75),('seg',45.42,55.70),
    ('freeze',55.70,PRE+ND[2]+POS,(.5,.56),2),
    ('seg',55.76,57.41),('seg',57.9,61.33),('seg',61.62,77.73),('seg',78.2,80.04),
    ('seg',80.04,83.10)]
marcas=[]; nq=0; mapa=[]
for it in TL:
    if it[0]=='seg':
        fa,fb=round(it[1]*FPS),round(it[2]*FPS); mapa.append((fa/FPS,fb/FPS,nq/FPS)); nq+=fb-fa
    else:
        tipo,tf,d,c,k=it; t0=nq/FPS; nq+=round(d*FPS)
        marcas.append({'tipo':tipo,'a':round(t0,3),'b':round(nq/FPS,3),'narr':k,'voz':round(t0+PRE,3) if k is not None else None})
DUR=nq/FPS
# ---------- palavras ----------
ws=json.load(open(os.path.join(P,'.trabalho_v1','palavras_brutas.json')))
TROCA={'Ororair.':'Ururahy.','Quanta':'Quantas','queria':'creio','desenvolver':'desenvolvendo'}
out=[]; i=0
while i<len(ws):
    w=dict(ws[i]); x=w['w']
    if x=='Jiu' and i+1<len(ws) and ws[i+1]['w'].startswith('-Jitsu'):
        w['w']='Jiu'+ws[i+1]['w']; w['e']=ws[i+1]['e']; i+=1
    elif x=='O' and out and False: pass
    w['w']=TROCA.get(w['w'],w['w']); out.append(w); i+=1
# correções pontuais por contexto
for j,w in enumerate(out):
    nx=out[j+1]['w'] if j+1<len(out) else ''
    if w['w']=='se' and nx in ('influenciou','quebra'): w['del']=1
    if w['w']=='de' and nx=='mais': w['w']='e'
    if w['w']=='se' and nx=='vê': w['w']='cê'
out=[w for w in out if not w.get('del')]
fim=lambda w: min(w['e'], w['s']+.07*len(w['w'])+.3)
fala=[]
for w in out:
    for a,b,o in mapa:
        if a-.03<=w['s']<b:
            fala.append({'w':w['w'],'s':round(o+max(0,w['s']-a),3),'e':round(o+min(b-a,fim(w)-a),3),'quem':'fala'}); break
# narrador
NUM=[(r'dezoito','18'),(r'dezenove e trinta,?','19h30,'),(r'dois mil e nove\.','2009.'),(r'trinta e cinco','35'),(r'master dois','master 2'),(r'no-gi','NO-GI')]
for m in marcas:
    if m['narr'] is None: continue
    d=json.load(open(N[m['narr']].replace('.mp3','.json'))); al=d['alinhamento']; ch=al['characters']; cs=al['character_start_times_seconds']; ce=al['character_end_times_seconds']
    toks=[]; cur=None
    for c,s,e in zip(ch,cs,ce):
        if c.isspace():
            if cur: toks.append(cur); cur=None
        else:
            if cur is None: cur={'w':'','s':s,'e':e}
            cur['w']+=c; cur['e']=e
    if cur: toks.append(cur)
    # junta números
    txt=' '.join(t['w'] for t in toks)
    for pat,rep in NUM:
        while True:
            ws_=[t['w'] for t in toks]; n=len(pat.replace(',?','').replace('\\.','.').split()); hit=None
            for q in range(len(toks)-n+1):
                if re.fullmatch(pat,' '.join(ws_[q:q+n]),re.I) and ' '.join(ws_[q:q+n])!=rep: hit=q; break
            if hit is None: break
            toks[hit:hit+n]=[{'w':rep,'s':toks[hit]['s'],'e':toks[hit+n-1]['e']}]
    for t in toks: fala.append({'w':t['w'],'s':round(m['voz']+t['s'],3),'e':round(m['voz']+t['e'],3),'quem':'narr'})
fala.sort(key=lambda w:w['s'])
for p,q in zip(fala,fala[1:]):
    if p['e']>q['s']: p['e']=max(p['s']+.04,q['s'])
json.dump(fala,open(os.path.join(B,'transcricao.json'),'w'),ensure_ascii=False)
json.dump({'dur':DUR,'marcas':marcas,'mapa':mapa},open(os.path.join(B,'marcas.json'),'w'),ensure_ascii=False,indent=1)
print(json.dumps(marcas)); print(' '.join(w['w'] for w in fala))
