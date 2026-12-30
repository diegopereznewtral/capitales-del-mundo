import fs from 'fs';import {createRequire} from 'module';const r=createRequire(import.meta.url);
import {optimize} from 'svgo';import {geoNaturalEarth1,geoPath} from 'd3-geo';import {feature} from 'topojson-client';
const n=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z]/g,'');
const D=fs.readFileSync('../datos.txt','utf8').split('\n').filter(l=>l&&l[0]!='#').map(l=>{const[c,p,z,d,k,a,t,h]=l.split('|');return{c,p,z,d:+d,k,a:a?a.split(';'):[],...(t?{t}:{}),...(h?{h}:{})}});
const W=r('world-countries'),{countries:L}=r('countries-list'),un=W.filter(c=>c.unMember||['VA','PS'].includes(c.cca2));
console.log('filas',D.length,'faltan',un.filter(u=>!D.find(d=>d.c==u.cca2)).map(u=>u.cca2),'dup',D.length-new Set(D.map(d=>d.c)).size);
const Z={AF:'Africa',AM:'Americas',AS:'Asia',EU:'Europe',OC:'Oceania'};
const tz=r('cldr-dates-full/main/es/timeZoneNames.json').main.es.dates.timeZoneNames.zone,cl=[];(function f(o){for(const v of Object.values(o))if(v&&typeof v=='object')v.exemplarCity?cl.push(v.exemplarCity):f(v)})(tz);
const names=r('cldr-localenames-full/main/es/territories.json').main.es.localeDisplayNames.territories;
let ok=0;for(const d of D){const w=W.find(x=>x.cca2==d.c);const all=[d.k,...d.a].map(n);
 if(w.region!=Z[d.z])console.log('CONT',d.c,w.region);
 if(!w.capital.some(k=>all.includes(n(k)))) console.log('capital≠ing',d.c,d.k,'|',w.capital.join('/'));
 if(cl.includes(d.k))ok++;else {const near=cl.find(x=>all.includes(n(x)));if(near)console.log('CLDR grafía',d.k,'|',near)}
 if(names[d.c]!=d.p)console.log('nombre',d.p,'|',names[d.c])}
console.log('CLDR coincide',ok);
const seen={};for(const d of D)for(const x of [d.k,...d.a]){const q=n(x);if(seen[q]&&seen[q]!=d.c)console.log('ambigua',x,seen[q],d.c);seen[q]=d.c}
// Inglés: n país, m capital, e otras formas que se aceptan, u nota
const EN=Object.fromEntries(fs.readFileSync('../ingles.txt','utf8').split('\n').filter(l=>l&&l[0]!='#').map(l=>{const[c,...x]=l.split('|');return[c,x]}));
for(const d of D){const w=W.find(x=>x.cca2==d.c),[p,k,e,u]=EN[d.c]||[];d.n=p||w.name.common;d.m=k||w.capital[0];d.e=e?e.split(';'):[];if(u)d.u=u;if(!!d.t!=!!d.u)console.log('falta nota en inglés',d.c)}
{const o={};for(const d of D)for(const x of new Set([d.k,...d.a,d.m,...d.e].map(n))){if(o[x]&&o[x]!=d.c)console.log('misma respuesta en dos países',x,o[x],d.c);o[x]=d.c}
 for(const d of D)for(const x of new Set([d.k,...d.a,d.m,...d.e].map(n)))for(const y in o)if(o[y]!=d.c&&x!=y&&x.startsWith(y))console.log('capital ajena al inicio de',x,':',y);
 for(const d of D)if(!L[d.c]||![d.m,...d.e].map(n).includes(n(L[d.c].capital||'')))console.log('capital en inglés distinta de countries-list',d.c,d.m,'|',L[d.c]?.capital)}
fs.writeFileSync('../app/paises.json','[\n'+D.map(x=>JSON.stringify(x)).join(',\n')+'\n]');
const F=D.map(d=>({c:d.c,s:optimize(fs.readFileSync(`node_modules/flag-icons/flags/4x3/${d.c.toLowerCase()}.svg`,'utf8'),{multipass:true,floatPrecision:1}).data}));
fs.writeFileSync('../app/banderas.json','[\n'+F.map(x=>JSON.stringify(x)).join(',\n')+'\n]');
// Proyección de Miller: cilíndrica, para que el Pacífico continúe al otro lado del mapa
const T=r('world-atlas/countries-50m.json'),K=720,X=l=>2262+l*Math.PI/180*K,Y=f=>1300-K*1.25*Math.log(Math.tan(Math.PI/4+.4*f*Math.PI/180));
const area=p=>Math.abs(p.reduce((a,[x,y],i)=>{const[u,v]=p[(i+1)%p.length];return a+x*v-u*y},0)/2);
// Se simplifica cada tramo de frontera una sola vez, para que los dos países vecinos compartan la misma línea
{const{scale:[a,b],translate:[c,d]}=T.transform;T.arcs=T.arcs.map(z=>{let x=0,y=0;const p=z.map(([u,v])=>[(x+=u)*a+c,(y+=v)*b+d]),o=[p[0]];for(let i=1;i<p.length-1;i++){const q=o.at(-1);if(Math.hypot(X(p[i][0])-X(q[0]),Y(Math.max(-85,p[i][1]))-Y(Math.max(-85,q[1])))>.7)o.push(p[i])}o.push(p.at(-1));return o});delete T.transform}
const ring=r=>{const o=[];let was=null;for(let[l,f]of r){if(was!==null){while(l-was>180)l-=360;while(was-l>180)l+=360}was=l;const p=[X(l),Y(Math.max(-85,f))];const q=o.at(-1);if(!q||Math.hypot(p[0]-q[0],p[1]-q[1])>0)o.push(p)}return o};
const big={},dot={},inside=([x,y],p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[u,v]=p[j];if(b>y!=v>y&&x<(u-a)*(y-b)/(v-b)+a)c=!c}return c};
const mid=p=>{let a=0,x=0,y=0;p.forEach(([u,v],i)=>{const[s,t]=p[(i+1)%p.length],k=u*t-s*v;a+=k;x+=(u+s)*k;y+=(v+t)*k});return[x/3/a,y/3/a]};
const M=feature(T,T.objects.countries).features.map(f=>{const nm=f.properties.name,w=W.find(x=>f.id!=null&&+x.ccn3==+f.id)||W.find(x=>x.cca2==({Somaliland:'SO','N. Cyprus':'CY',Kosovo:'XK'})[nm]);if(!w)console.log('sin país',nm);if(w?.cca2=='AQ')return{d:''};const g=f.geometry,R=(g.type=='Polygon'?[g.coordinates]:g.coordinates).flat().map(ring).filter(p=>p.length>2).map(p=>[area(p),p]).sort((a,b)=>b[0]-a[0]);
 if(R[0]&&R[0][0]<.1&&D.some(d=>d.c==w?.cca2)){console.log('tan pequeño que va como círculo',nm,R[0][0].toFixed(2));const p=R[0][1];big[w.cca2]=[];dot[w.cca2]=[0,1].map(i=>p.reduce((a,q)=>a+q[i],0)/p.length);return{d:''}}
 const keep=R.filter((x,i)=>i==0||x[0]>1.2);big[w?.cca2]??=keep.map(x=>x[1]);return{c:w?.cca2||'',z:w?Object.keys(Z).find(k=>Z[k]==w.region)||'':'',d:keep.map(([,p])=>'M'+p.map(q=>q.map(n=>+n.toFixed(1)).join(' ')).join('L')+'Z').join('')}}).filter(m=>m.d);
const P=D.map(d=>{const w=W.find(x=>x.cca2==d.c),[la,lo]=w.latlng;let q=dot[d.c]||[X(lo),Y(la)];const R=big[d.c];if(d.c!='KI'&&R?.length&&!R.some(p=>inside(q,p)||inside([q[0]+4524,q[1]],p))){const m=mid(R[0]);console.log('centro corregido',d.p,Math.round(Math.hypot(m[0]-q[0],m[1]-q[1])));q=m}return[d.c,Math.round(q[0]),Math.round(q[1]),Math.round(Math.sqrt(w.area))]});
fs.writeFileSync('../app/mapa.json','[\n'+M.map(x=>JSON.stringify(x)).join(',\n')+'\n]');fs.writeFileSync('../app/centros.json',JSON.stringify(P));
console.log('sin polígono',D.filter(d=>!M.find(m=>m.c==d.c)).map(d=>d.c));

{const mal=P.filter(p=>p.some(v=>v===null||Number.isNaN(v)));if(mal.length)throw Error('países sin centro: '+mal.map(p=>p[0]))}
