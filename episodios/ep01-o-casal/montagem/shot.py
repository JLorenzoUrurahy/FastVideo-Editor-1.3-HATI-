import sys, os, json
MAQ='/home/user/.claude/skills/maquina-de-reels/motor'; sys.path.insert(0,MAQ)
from mq import pagina
from mq.base import ler
from playwright.sync_api import sync_playwright
proj='/home/user/Reels/casal-jiujitsu'; trab=proj+'/.trabalho'; P=ler(trab+'/projeto.json'); rd=trab+'/shots'
html=pagina.montar(trab,P,rd,1080,1920,True); ts=[float(x) for x in sys.argv[2:]]; out=sys.argv[1]
from PIL import Image
with sync_playwright() as pw:
    b,pg,err=pagina.abrir(pw,html,1080,1920,.3); ims=[]
    for t in ts:
        pg.evaluate('t => window.seek(t)',t); pg.wait_for_timeout(120); pg.evaluate('t => window.seek(t)',t); f=f'{rd}/s.jpg'; pg.screenshot(path=f,type='jpeg',quality=85); ims.append(Image.open(f).copy())
    b.close()
    if err: print('ERROS:',' | '.join(sorted(set(err)))[:1500])
w,h=ims[0].size; n=len(ims); cols=min(n,8); rows=(n+cols-1)//cols; S=Image.new('RGB',(cols*w,rows*h))
for i,im in enumerate(ims): S.paste(im,((i%cols)*w,(i//cols)*h))
S.save(out,quality=85); print(out,S.size)
