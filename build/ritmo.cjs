// node ritmo.cjs <html> <puerto> <salida> [tema]: mide fotogramas con el procesador frenado 6x y hace capturas
const {chromium}=require('playwright'),fs=require('fs'),http=require('http');const[,,html,port,out,tema]=process.argv;
http.createServer((q,r)=>{r.setHeader('content-type',q.url.endsWith('json')?'application/json':'text/html;charset=utf-8');r.end(fs.readFileSync(q.url=='/'?html:'/home/user/capitales/app'+q.url))}).listen(+port);
(async()=>{const b=await chromium.launch(),x=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:3,isMobile:true,hasTouch:true,colorScheme:tema||'light'}),p=await x.newPage();p.on('pageerror',e=>console.log('ERR',e.message,e.stack));
await p.addInitScript(()=>{localStorage.capitales='{}';Object.defineProperty(window,'claude',{value:{hot:{ready:f=>f({c:'PY',hint:0,miss:0,run:3,v:''}),snapshot(){}}}})});
await p.goto('http://localhost:'+port);await p.waitForSelector('#map>*',{state:'attached',timeout:8000});await p.waitForTimeout(3000);await p.screenshot({path:out+'-ini.png'});
const s=await x.newCDPSession(p),T=(type,...pts)=>s.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y],id)=>({x,y,id}))});
await s.send('Emulation.setCPUThrottlingRate',{rate:6});
const med=async(n,f)=>{await p.evaluate(()=>{window.G=[];let t=performance.now();window.on=1;(function k(){const n=performance.now();G.push(n-t);t=n;on&&requestAnimationFrame(k)})()});await f();const g=(await p.evaluate(()=>{on=0;return G})).slice(1).sort((a,b)=>a-b);console.log(n.padEnd(10),'fps',Math.round(1000*g.length/g.reduce((a,b)=>a+b,0)),'| p95',Math.round(g[Math.floor(g.length*.95)]),'ms | peor',Math.round(g.at(-1)),'ms')};
const drag=async(dx,dy)=>{await T('touchStart',[195,300]);for(let i=1;i<=30;i++){await T('touchMove',[195+dx*i/30,300+dy*i/30]);await p.waitForTimeout(12)}await T('touchEnd')};
await med('arrastrar',async()=>{for(const d of[[-170,60],[170,60],[-170,-90],[-170,20]])await drag(...d);await p.screenshot({path:out+'-mov.png'});await p.waitForTimeout(400)});
await med('pellizco',async()=>{for(const[a,c]of[[40,150],[150,50],[150,60],[50,120]]){await T('touchStart',[195-a,300],[195+a,300]);for(let i=1;i<=25;i++){const d=a+(c-a)*i/25;await T('touchMove',[195-d,300],[195+d,300]);await p.waitForTimeout(12)}await T('touchEnd')}});
await p.waitForTimeout(1500);await p.screenshot({path:out+'-fin.png'});
await med('vuelo',async()=>{await p.tap('#back');await p.waitForTimeout(1100)});await p.waitForTimeout(800);await p.screenshot({path:out+'-casa.png'});
process.exit()})().catch(e=>{console.log(e);process.exit(1)})
