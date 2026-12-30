// app/extra.json: punto de la capital en el mapa (p), población (n) y curiosidades en español e inglés (f)
import fs from 'fs';const J=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const D=J('../app/paises.json'),M=J('../app/mapa.json'),P=J('../poblacion_banco_mundial_2025.json'),K=J('../coordenadas_capitales.json');
P.VA=880; // vaticanstate.va: el Banco Mundial no da dato
K.PS=[35.235,31.785]; // Jerusalén Este
const X=l=>2262+l*Math.PI/180*720,Y=f=>1300-720*1.25*Math.log(Math.tan(Math.PI/4+.4*f*Math.PI/180));
const F={};for(const l of['1','2'].flatMap(i=>fs.readFileSync(`../curiosidades${i}.txt`,'utf8').split('\n')))if(l&&l[0]!='#'){const[c,a,b]=l.split('|');(F[c]??=[]).push([a,b].map(s=>s.replace(/^\*/,'')))}
const ins=([x,y],p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[u,v]=p[j];if(b>y!=v>y&&x<(u-a)*(y-b)/(v-b)+a)c=!c}return c};
const o={};let largo=0;for(const d of D){const R=M.filter(m=>m.c==d.c).flatMap(m=>m.d.split('M').slice(1).map(s=>s.replace('Z','').split('L').map(q=>q.split(' ').map(Number))));
  let p=[X(K[d.c][0]),Y(K[d.c][1])],on=q=>R.some(r=>ins(q,r));
  if(R.length&&!on(p)){let best=null;for(let r=.5;r<14&&!best;r+=.5)for(let a=0;a<48;a++){const q=[p[0]+r*Math.cos(a*Math.PI/24),p[1]+r*Math.sin(a*Math.PI/24)];if(on(q)){best=q;if(r>4)console.log('capital movida a tierra',d.p,r);break}}if(best)p=best;else console.log('capital fuera del país',d.p,p)}
  if(!P[d.c]||F[d.c]?.length<3||F[d.c].some(f=>f.length!=2||!f[1]))throw Error('faltan datos: '+d.p);for(const f of F[d.c])for(const s of f)largo=Math.max(largo,s.length);
  o[d.c]={p:p.map(v=>+v.toFixed(1)),n:P[d.c],f:F[d.c]}}
fs.writeFileSync('../app/extra.json','{\n'+Object.entries(o).map(([c,v])=>`"${c}":`+JSON.stringify(v)).join(',\n')+'\n}');console.log(Object.keys(o).length,'países; curiosidad más larga',largo);
