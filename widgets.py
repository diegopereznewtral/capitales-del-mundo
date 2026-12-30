import json,re
D=json.load(open('app/paises.json'));T={'BH':'Terminación de Panamá','BF':'We have to celebrate our differences','SZ':'Como Mbappé pero con banana','VU':'Se parece a Port Louis, pero es otra','PK':'Muy parecido a Asjabad','JO':'Jordania… el Petra'}
rows=[[d['c'],d['p'].replace(' (Birmania)',''),d['z'],d['d'],d['k'],T.get(d['c'],d.get('h',''))] for d in D]
rows=[r if r[5] else r[:5] for r in rows]
data='[\n'+',\n'.join('  '+', '.join(json.dumps(r,ensure_ascii=False) for r in rows[i:i+5]) for i in range(0,len(rows),5))+',\n]'
c=open('comun.js').read().replace('__DATA__',data)
for a,b,n,pr,ev,hero in [('juego','w-juego','Adivina la capital','Un widget para jugar en la pantalla de inicio: sale la bandera de un país, escribo la capital en el propio widget y cambia solo; si no, cada media hora. Con pistas: primera letra, luego mi pista o la segunda letra. Fáciles, medias o difíciles y por continentes.',30,'La bandera y el país'),('repaso','w-repaso','Capital al vuelo','Un widget recordatorio que cada 15 minutos rota la bandera de un país con su nombre y su capital, solo de dificultad media y difícil.',15,'La capital, junto a su bandera')]:
  open(f'{b}/widget.js','w').write(c+open(a+'.js').read())
  json.dump({"name":n,"prompt":pr,"look":{"level":3,"style":"Wall map color","idea":"Qué país es y cuál es su capital","hero":hero,"verdict":"none","archetype":"headline","palette":"color de mapa escolar según el continente, tinta azul petróleo","type":"rounded, bold"},"hosts":[],"location":False,"input":True,"settings":[],"connector":None,"updates":[{"kind":"clock","origin":"asked","words":"cada media hora" if ev==30 else "cada 15 minutos","every":ev}]},open(f'{b}/widget.json','w'),ensure_ascii=False,indent=1)
