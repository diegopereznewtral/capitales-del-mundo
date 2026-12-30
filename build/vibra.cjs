// Los cuatro apartados cargan y funcionan; vibración y «Compartir resultado». Uso: node vibra.cjs [puerto] [carpeta de capturas]
const {chromium,devices}=require('playwright'),fs=require('fs'),http=require('http'),path=require('path'),A=path.join(__dirname,'../app'),P=+process.argv[2]||8197,O=process.argv[3];
http.createServer((q,r)=>{const u=q.url=='/'?'/index.html':q.url;r.setHeader('content-type',u.endsWith('json')?'application/json':'text/html;charset=utf-8');let f=fs.readFileSync(A+u);if(u=='/index.html')f=f.toString().replace('const hot=window.claude?.hot;','window.T=s=>eval(s);const hot=window.claude?.hot;');r.end(f)}).listen(P);
let mal=0;const ok=(que,x,y)=>{const g=JSON.stringify(x)===JSON.stringify(y);if(!g)mal++;console.log(g?'bien':'MAL',que,g?'':JSON.stringify(x))};
(async()=>{const b=await chromium.launch();
const open=async(init,arg)=>{const p=await(await b.newContext({...devices['iPhone 13'],locale:'es-ES'})).newPage();p.err=[];p.on('pageerror',e=>p.err.push(e.message));await p.addInitScript(()=>{window.v=[];navigator.vibrate=x=>{v.push(x);return true}});if(init)await p.addInitScript(init,arg);await p.goto('http://localhost:'+P);await p.waitForSelector('#map canvas',{state:'attached'});await p.waitForTimeout(500);return p};
const go=async(p,h)=>{await p.evaluate(h=>location.hash=h,h);await p.waitForTimeout(600)},V=p=>p.evaluate(()=>v.splice(0));
const type=(p,s)=>p.evaluate(s=>T(`$('answer').value=${JSON.stringify(s)};$('answer').oninput()`),s);
const send=(p,s)=>p.evaluate(s=>T(`$('answer').value=${JSON.stringify(s)};$('form').requestSubmit()`),s);
const other=p=>p.evaluate(()=>T(`cap(D.find(d=>d.c!=q.c))`)),right=p=>p.evaluate(()=>T(`cap(q)`));
// Jugar
let p=await open();await type(p,await other(p));ok('jugar: capital de otro país',await V(p),[[60,80,60]]);await send(p,'zzzz');ok('jugar: enviar algo mal',await V(p),[[60,80,60]]);await type(p,await right(p));ok('jugar: acierto',await V(p),[30]);
// Recordar y Lista
await go(p,'recordar');ok('recordar muestra país y capital',await p.evaluate(()=>!!document.getElementById('name').textContent&&!!document.getElementById('say').textContent),true);
await go(p,'lista');ok('lista: 195 países',await p.locator('#rows li').count(),195);
// Contrarreloj, con navigator.share
for(const[lang,label]of[['es','Compartir resultado'],['en','Share result']]){
  p=await open(l=>{localStorage.setItem('capitales',JSON.stringify({l:4,z:[],p:{},e:{},t:1,lang:l,cs:5}));window.sent=[];navigator.share=async d=>{sent.push(d.text)}},lang);
  await go(p,'contrarreloj');await p.locator('#sheet [data-go]').click();await p.waitForFunction(()=>T('q&&!over'));await type(p,await right(p));ok(lang+' contrarreloj: acierto',await V(p),[30]);
  await p.waitForFunction(()=>T('q&&!over'));await p.locator('#sheet [data-share]').waitFor({timeout:15000});ok(lang+' contrarreloj: se acaba el tiempo',await V(p),[[60,80,60]]);
  ok(lang+' texto del botón',await p.textContent('#sheet [data-share]'),label);if(await p.locator('#win').count()){await p.waitForTimeout(800);await p.locator('#win').click();await p.waitForTimeout(500)}
  if(O)await p.screenshot({path:`${O}/fin-${lang}.png`});await p.locator('#sheet [data-share]').click();const[t]=await p.evaluate(()=>sent);console.log('   ',t);ok(lang+' comparte con enlace',!!t?.endsWith('https://capitales-del-mundo.vercel.app'),true);ok(lang+' sigue en el resultado',await p.locator('#sheet [data-share]').count(),1);
  // sin navigator.share: al portapapeles
  await p.evaluate(()=>{navigator.share=undefined;window.copy=null;Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async t=>{copy=t}}})});await p.locator('#sheet [data-share]').click();await p.waitForTimeout(100);
  ok(lang+' copia el mismo texto',await p.evaluate(()=>copy),t);ok(lang+' avisa',await p.textContent('#sheet [data-share]'),lang=='es'?'¡Texto copiado!':'Copied to clipboard!');ok(lang+' sin errores',p.err,[])}
// Sin vibración en el aparato
p=await open(()=>{navigator.vibrate=undefined});await type(p,await other(p));await type(p,await right(p));ok('sin vibración no hay errores',p.err,[]);
// Con Capacitor
p=await open(()=>{window.h=[];window.Capacitor={Plugins:{Haptics:{impact:async o=>{h.push(o.style)}}}}});await type(p,await other(p));await p.waitForTimeout(300);await type(p,await right(p));ok('Capacitor',await p.evaluate(()=>h),['MEDIUM','MEDIUM','LIGHT']);
console.log(mal,'mal');process.exit(mal?1:0)})().catch(e=>{console.log(e.message);process.exit(1)});
