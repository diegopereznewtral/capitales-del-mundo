import pdfplumber,sys,re,unicodedata
from collections import Counter
N=lambda s:re.sub('[^a-z]','',unicodedata.normalize('NFD',s).lower())
A={'arabiasaudita':'SA','birmaniamyanmar':'MM','reinounidodegranbretanaeirlandadelnorte':'GB','republicacheca':'CZ','republicadelcongo':'CG','republicasudafricana':'ZA','suazilandia':'SZ'}
raw=open('datos.txt').read()
fix={'BJ|Benín|AF|3|Porto Novo|Portonovo|El Gobierno tiene su sede en Cotonú.':'BJ|Benín|AF|3|Porto Novo|Portonovo;Cotonú|Porto Novo es la capital oficial; Cotonú, la sede del Gobierno. Valen las dos.',
'HN|Honduras|AM|2|Tegucigalpa||':'HN|Honduras|AM|2|Tegucigalpa|Comayagüela;Tegucigalpa y Comayagüela|La Constitución fija como capital Tegucigalpa y Comayagüela, conjuntamente.',
'AU|Australia|OC|1|Canberra|Camberra|':'AU|Australia|OC|1|Camberra|Canberra|',
"GD|Granada|AM|3|Saint George's|Saint George;":"GD|Granada|AM|3|Saint George|Saint George's;",
'CL|Chile|AM|1|Santiago|Santiago de Chile|':'CL|Chile|AM|1|Santiago de Chile|Santiago|',
'TV|Tuvalu|OC|3|Funafuti||':'TV|Tuvalu|OC|3|Funafuti|Fongafale|Funafuti es el atolón capital; Fongafale, su islote principal. Valen las dos.',
'|Mbabane|Lobamba|':'|Mbabane|Babane;Lobamba|',
'LK|Sri Lanka|AS|3|Sri Jayawardenepura Kotte|Kotte;Colombo;Sri Jayewardenepura Kotte;Sri Jayawardenapura Kotte|Es la capital oficial; Colombo, la mayor ciudad y sede del Gobierno. Valen las dos.':'LK|Sri Lanka|AS|3|Kotte|Sri Jayawardenepura Kotte;Sri Jayewardenepura Kotte;Sri Jayawardenapura Kotte;Colombo|Su nombre completo es Sri Jayawardenepura Kotte. Colombo es la mayor ciudad y la capital comercial. Valen las dos.'}
for a,b in fix.items():
  if a in raw: raw=raw.replace(a,b)
  elif b not in raw: print('NO ENCAJA',a)
L=raw.split('\n');by={}
for i,l in enumerate(L):
  if l and l[0]!='#':
    f=(l.split('|')+[''])[:8];by[N(f[1])]=(i,f);by[f[0]]=(i,f)
col={'(1.0, 0.6, 0.0)':2,'(0.0, 1.0, 0.0)':1,'(0.9176, 0.6, 0.6)':3};got={}
pdf=pdfplumber.open(sys.argv[1])
for pg in pdf.pages[:6]:
  for l in pg.extract_text_lines():
    m=re.match(r'\d+\.\W*(.+?):\s*(.+?)\.?( \(\*\))?$',l['text'])
    if not m: 
      print('sin leer:',l['text']);continue
    n=N(m[1]);c=by[A.get(n,n)][1];mid=(l['top']+l['bottom'])/2
    d={col[str(r['non_stroking_color'])] for r in pg.rects if r['top']<=mid<=r['bottom'] and str(r['non_stroking_color']) in col}
    assert len(d)==1,l['text'];c[3]=str(d.pop());got[c[0]]=m[2]
    v=[N(x) for x in [c[4],*c[5].split(';')]]
    if N(m[2]) not in v: print('grafía/capital distinta:',c[1],'| PDF:',m[2],'| app:',c[4],c[5])
P={'BB':'B - B, ciudad puente','AM':'Parece Star Wars','BH':'Terminación de Panamá - Manama','BN':'Seri Tots 88 media','JO':'Jordania aman el Petra','KG':'Parece un bistec','PK':'Muy parecido a Turkmenistán, que es Asjabad','TL':'Dile que bailando te conocí','FM':'Parece Paquirri','VU':'Hay Port Vila y Port Louis','BF':'We have to celebrate our differences - Uagadugú','ER':'Se parece a Astaná','SZ':'Como Mbappé pero con banana = Mbabane'}
for c,h in P.items(): by[c][1][7]=h
seg='\n'.join(p.extract_text() for p in pdf.pages[6:]);k=0;AL={'rcentroafricana':'CF','rcongo':'CG','rdemocraticacongo':'CD','myanmar':'MM'}
for l in seg.split('\n'):
  if ' - ' not in l: continue
  a=l.split(' - ')[0];c=by[AL.get(N(a),N(a))][1];k+=1
  if c[3]!='3': print('en DIFÍCILES pero color',c[3],c[1])
  if ('(' in l)!=bool(c[7]): print('pista?',l)
print('segunda lista',k,'pistas',len(P),'fuera del PDF',[f[1] for f in {id(v[1]):v[1] for v in by.values()}.values() if f[0] not in got])
for i,f in {v[0]:v[1] for v in by.values()}.items(): L[i]='|'.join(f)
open('datos.txt','w').write('\n'.join(L));print(Counter(v[1][3] for k,v in by.items() if len(k)==2 and k.isupper()))
