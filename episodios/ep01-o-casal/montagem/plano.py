import json
p='.trabalho/projeto.json'; P=json.load(open(p)); m=json.load(open('base/marcas.json'))
C=lambda de,modo='cam',**k: dict(de=de,modo=modo,**k)
P['estilo']='laranja-rosa'
P['plano']={'cenas':[
 C(0,custom='abertura'), C(5,custom='pausaLisandra'), C(55,custom='tagJoao'), C(59,custom='pausaJoao'),
 C(118,custom='conexao'), C(137,custom='muro'), C(146,custom='semMuro'), C(158,custom='unidos'), C(169,custom='terapia'),
 C(183,'split',anim={'tipo':'chat','titulo':'Em casa','app':'casal','msgs':[{'de':'outro','texto':'A gente precisa conversar…'},{'de':'eu','texto':'A louça ficou pra mim de novo? 🙄'},{'de':'outro','texto':'Dia puxado no trabalho 😮‍💨'},{'de':'eu','texto':'Bora pro treino? 🥋'}],'palavras':[191,194,197,200]}),
 C(201,custom='leve'),
 C(214,'split',anim={'tipo':'checklist','titulo':'Casal que treina junto','itens':['Se conecta','Tem um hobby em comum','Estuda junto em casa'],'palavras':[218,223,231]}),
 C(233,'split',custom='player'), C(239,custom='incentiva'), C(248,custom='leveza'), C(255), C(267,custom='pausaMiguel'),
 C(293,custom='observa'),
 C(305,'split',anim={'tipo':'progresso','valor':100,'rotulo':'Caráter em construção','palavra':308,'v':'barra'}),
 C(319), C(324,custom='exemplo'), C(335,custom='aula')]}
P['chave']=[10,19,27,37,53,61,70,77,94,108,115,129,143,145,153,165,168,180,191,196,199,213,218,223,231,238,242,246,252,259,271,275,281,286,290,294,300,308,315,330,333,334,339,343]
segs=m['mapa']; cortes=[]
for (a,b,o),(a2,b2,o2) in zip(segs,segs[1:]):
    if abs(o2-(o+b-a))<.01 and a2-b>.05 and a2<80: cortes.append(round(o2,3))
P['cortes']=cortes; P['sfx']=True
json.dump(P,open(p,'w'),ensure_ascii=False,indent=1); print(cortes)
