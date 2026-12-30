// Ningún país deja pedir más de 3 pistas ni enseña la capital entera (con y sin pista propia). Uso: node tope.cjs [puerto]
const {chromium}=require('playwright'),fs=require('fs'),http=require('http'),path=require('path'),A=path.join(__dirname,'../app'),P=+process.argv[2]||8196;
http.createServer((q,r)=>{const u=q.url=='/'?'/index.html':q.url;r.setHeader('content-type',u.endsWith('json')?'application/json':'text/html;charset=utf-8');let f=fs.readFileSync(A+u);if(u=='/index.html')f=f.toString().replace('const hot=window.claude?.hot;','window.T=s=>eval(s);const hot=window.claude?.hot;');r.end(f)}).listen(P);
(async()=>{const p=await(await chromium.launch()).newPage(),D=JSON.parse(fs.readFileSync(A+'/paises.json'));
await p.goto('http://localhost:'+P);await p.waitForSelector('#map canvas',{state:'attached'});
const bad=await p.evaluate(()=>T(`{const bad=[],L=s=>[...s].filter(c=>/\\p{L}/u.test(c)).length,eye=$('eye');
  for(const d of D)for(const own of['','mi pista']){S.e={...S.e,[d.c]:{h:own}};q=d;hint=0;over=false;eye.disabled=false;let n=0,say='';
    while(!eye.disabled&&n<30){n++;hint++;tell();say=$('say').querySelector('strong').textContent}
    if(n>3||L(say)>3||L(say)>=L(cap(d)))bad.push([d.p,own,n,say])}
  bad}`));
console.log(D.length,'países;',bad.length,'fallos',bad.slice(0,10));process.exit(bad.length?1:0)})();
