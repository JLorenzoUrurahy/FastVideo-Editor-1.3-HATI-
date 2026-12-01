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
# ---------- quadros limpos ----------
cap=cv2.VideoCapture(V); fr=[]
while True:
    ok,im=cap.read()
    if not ok: break
    fr.append(cv2.imencode('.jpg',limpa(im),[cv2.IMWRITE_JPEG_QUALITY,96])[1])
print('quadros',len(fr)); G=lambda n: cv2.imdecode(fr[min(len(fr)-1,max(0,n))],1)
ease=lambda x: 1-(1-min(1,max(0,x)))**3
def warp(im,z,cx,cy):
    h,w=im.shape[:2]; s=W/w*z
    # centro (cx,cy) em fração; limita para não sair
    hw=.5/z; cx=min(1-hw,max(hw,cx)); cy=min(1-hw,max(hw,cy))
    M=np.float32([[s,0,W/2-cx*w*s],[0,s,H/2-cy*h*s]])
    return cv2.warpAffine(im,M,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','fast','-crf','14','-pix_fmt','yuv420p',os.path.join(B,'video.mp4')],stdin=subprocess.PIPE)
marcas=[]; t=0.0; nq=0; mapa=[]   # mapa: (a,b,off) p/ palavras
for it in TL:
    if it[0]=='seg':
        a,b=it[1],it[2]; fa,fb=round(a*FPS),round(b*FPS)
        mapa.append((fa/FPS,fb/FPS,nq/FPS))
        for n in range(fa,fb): ff.stdin.write(cv2.resize(G(n),(W,H),interpolation=cv2.INTER_CUBIC).tobytes()); nq+=1
    else:
        tipo,tf,d,(cx,cy),k=it; n=round(d*FPS); im=G(round(tf*FPS)); t0=nq/FPS
        gray=cv2.cvtColor(cv2.cvtColor(im,cv2.COLOR_BGR2GRAY),cv2.COLOR_GRAY2BGR)
        gray=cv2.convertScaleAbs(gray,alpha=1.12,beta=-10)
        for i in range(n):
            x=i/FPS
            if tipo=='intro':
                z=1.04+.10*x/d; out=warp(im,z,cx,cy)
            else:
                ent=ease(x/.8); sai=ease((x-(d-.4))/.4) if x>d-.4 else 0
                z=1+(.52*ent+.10*min(1,x/d))*(1-sai)
                g=min(1,x/.3)*(1-min(1,max(0,(x-(d-.3))/.3)))
                ccx=.5+(cx-.5)*ent*(1-sai); ccy=.5+(cy-.5)*ent*(1-sai)
                out=warp(cv2.addWeighted(gray,g,im,1-g,0),z,ccx,ccy)
            ff.stdin.write(out.tobytes()); nq+=1
        marcas.append({'tipo':tipo,'a':round(t0,3),'b':round(nq/FPS,3),'narr':k,'voz':round(t0+PRE,3) if k is not None else None})
ff.stdin.close(); ff.wait(); DUR=nq/FPS; print('dur',DUR)
# ---------- áudio ----------
SR=48000
def wav(src,af):
    o=subprocess.run(['ffmpeg','-v','error','-i',src,'-af',af,'-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True).stdout
    return np.frombuffer(o,np.int16).astype(np.float32)
orig=wav(V,'loudnorm=I=-17:TP=-2:LRA=11')
y=np.zeros(int(DUR*SR)+SR,np.float32)
for a,b,o in mapa:
    s=orig[int(a*SR):int(b*SR)].copy(); f=int(.008*SR)
    if len(s)>2*f: s[:f]*=np.linspace(0,1,f); s[-f:]*=np.linspace(1,0,f)
    i=int(o*SR); y[i:i+len(s)]+=s
for m in marcas:
    if m['narr'] is None: continue
    s=wav(N[m['narr']],'loudnorm=I=-16:TP=-2:LRA=11'); i=int(m['voz']*SR); y[i:i+len(s)]+=s
y=y[:int(DUR*SR)]
with wave.open(os.path.join(B,'audio.wav'),'w') as o: o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes(np.clip(y,-32768,32767).astype(np.int16).tobytes())
subprocess.run(['ffmpeg','-v','error','-y','-i',os.path.join(B,'video.mp4'),'-i',os.path.join(B,'audio.wav'),'-c:v','copy','-c:a','aac','-b:a','256k',os.path.join(B,'base.mp4')],check=True)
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
                if re.fullmatch(pat,' '.join(ws_[q:q+n]),re.I): hit=q; break
            if hit is None: break
            toks[hit:hit+n]=[{'w':rep,'s':toks[hit]['s'],'e':toks[hit+n-1]['e']}]
    for t in toks: fala.append({'w':t['w'],'s':round(m['voz']+t['s'],3),'e':round(m['voz']+t['e'],3),'quem':'narr'})
fala.sort(key=lambda w:w['s'])
for p,q in zip(fala,fala[1:]):
    if p['e']>q['s']: p['e']=max(p['s']+.04,q['s'])
json.dump(fala,open(os.path.join(B,'transcricao.json'),'w'),ensure_ascii=False)
json.dump({'dur':DUR,'marcas':marcas,'mapa':mapa},open(os.path.join(B,'marcas.json'),'w'),ensure_ascii=False,indent=1)
print(json.dumps(marcas)); print(' '.join(w['w'] for w in fala))
