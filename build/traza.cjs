// node traza.cjs <html> <puerto> <dpr>: arrastra sin frenar el procesador y reparte el trabajo por hilos
const {chromium}=require('playwright'),fs=require('fs'),http=require('http');const[,,html,port,dpr]=process.argv;
http.createServer((q,r)=>{r.setHeader('content-type',q.url.endsWith('json')?'application/json':'text/html;charset=utf-8');r.end(fs.readFileSync(q.url=='/'?html:'/home/user/capitales/app'+q.url))}).listen(+port);
(async()=>{const b=await chromium.launch(),x=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:+dpr,isMobile:true,hasTouch:true}),p=await x.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(()=>{localStorage.capitales='{}';Object.defineProperty(window,'claude',{value:{hot:{ready:f=>f({c:'PY',hint:0,miss:0,run:3,v:''}),snapshot(){}}}})});
await p.goto('http://localhost:'+port);await p.waitForTimeout(3000);
const s=await x.newCDPSession(p),T=(type,...pts)=>s.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y],id)=>({x,y,id}))});
const drag=async(dx,dy)=>{await T('touchStart',[195,300]);for(let i=1;i<=30;i++){await T('touchMove',[195+dx*i/30,300+dy*i/30]);await p.waitForTimeout(12)}await T('touchEnd')};
await b.startTracing(p,{categories:['toplevel','cc','blink','devtools.timeline','viz']});await p.evaluate(()=>{window.N=0;(function k(){N++;requestAnimationFrame(k)})()});
for(const d of[[-170,60],[170,60],[-170,-90]])await drag(...d);const n=await p.evaluate(()=>N);
const ev=JSON.parse(await b.stopTracing()).traceEvents,th={},sum={};for(const e of ev)if(e.name=='thread_name')th[e.pid+'.'+e.tid]=e.args.name;
for(const e of ev)if(e.ph=='X'&&/RunTask|ThreadControllerImpl::RunTask|ThreadPool_RunTask/.test(e.name)){const k=th[e.pid+'.'+e.tid];sum[k]=(sum[k]||0)+(e.tdur||e.dur||0)/1000}
const mk=Object.keys(th).find(k=>th[k]=='CrRendererMain'),D={},st=[];for(const e of ev.filter(e=>e.ph=='X'&&th[e.pid+'.'+e.tid]=='CrRendererMain').sort((a,b)=>a.ts-b.ts||b.dur-a.dur)){while(st.length&&st.at(-1).end<=e.ts)st.pop();if(st.length)D[st.at(-1).n]-=e.dur;D[e.name]=(D[e.name]||0)+e.dur;st.push({n:e.name,end:e.ts+e.dur})}console.log('  propio:',Object.entries(D).sort((a,b)=>b[1]-a[1]).slice(0,9).map(([k,v])=>k+' '+(v/n/1000).toFixed(2)).join(' | '));console.log('fotogramas',n,Object.entries(sum).sort((a,b)=>b[1]-a[1]).slice(0,7).map(([k,v])=>`${k} ${(v/n).toFixed(1)}ms`).join(' | '));process.exit()})().catch(e=>{console.log(e.message);process.exit(1)})
