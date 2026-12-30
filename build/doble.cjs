const {chromium}=require('playwright'),fs=require('fs'),http=require('http'),o=process.argv[2];http.createServer((q,r)=>{r.setHeader('content-type',q.url.endsWith('json')?'application/json':'text/html;charset=utf-8');r.end(fs.readFileSync('/home/user/capitales/app'+(q.url=='/'?'/index.html':q.url)))}).listen(8281);
(async()=>{const b=await chromium.launch();let mal=0;const ok=(n,x,y)=>{if(x!==y)mal++;console.log(x===y?'bien':'MAL',n,JSON.stringify(x))};
const nueva=async ios=>{const p=await(await b.newContext({viewport:{width:390,height:760},deviceScaleFactor:2,isMobile:true,hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.addInitScript(ios=>{localStorage.capitales=JSON.stringify({ios});Object.defineProperty(window,'claude',{value:{hot:{ready:f=>f({c:'PL',hint:0,miss:0,run:3,v:''}),snapshot(){}}}})},ios);await p.goto('http://localhost:8281');await p.waitForTimeout(1500);await p.tap('#answer');await p.waitForTimeout(700);return p};
const V=p=>p.inputValue('#answer'),A=p=>p.evaluate(()=>document.getElementById('box').classList.contains('all')),dos=async p=>{await p.waitForTimeout(450);await p.tap('#answer');await p.tap('#answer')};
{const p=await nueva(false),K=async t=>{for(const c of t.toUpperCase())await p.tap(`#keys [data-k="${c}"]`)},del=()=>p.tap('[data-x=del]');
await dos(p);ok('vacía: nada',await A(p),false);
await K('CRACO');await p.waitForTimeout(450);await p.tap('#answer');ok('un toque no selecciona',await A(p),false);
await dos(p);ok('dos toques',await A(p),true);await p.screenshot({path:o+'/sel.png',clip:{x:0,y:200,width:390,height:560}});await del();ok('borrar',await V(p),'');ok('ya sin selección',await A(p),false);
await K('CRACO');await dos(p);await K('V');ok('letra sustituye',await V(p),'V');await K('A');ok('sigue',await V(p),'Va');
await dos(p);await p.waitForTimeout(450);await p.tap('#answer');ok('otro toque deselecciona',await A(p),false);await del();ok('borra solo una',await V(p),'V');
await dos(p);await p.touchscreen.tap(60,150);await p.waitForTimeout(600);await p.tap('#answer');await p.waitForTimeout(700);ok('cerrar y abrir',[await A(p),await V(p)].join(),'false,V');
await p.touchscreen.tap(60,150);await p.waitForTimeout(600);const c=await p.locator('#answer').boundingBox();for(let i=0;i<2;i++){await p.touchscreen.tap(c.x+60,c.y+30);await p.waitForTimeout(120)}await p.waitForTimeout(600);ok('dos toques con teclado cerrado',await A(p),true);
await K('VARSOVIA');ok('acierta',await p.getAttribute('#answer','class'),'yes')}
{const p=await nueva(true);await p.keyboard.type('Craco vie');await dos(p);ok('teclado iPhone: todo',await p.evaluate(()=>getSelection().toString()||(e=>e.value.slice(e.selectionStart,e.selectionEnd))(document.getElementById('answer'))),'Craco vie');await p.keyboard.press('Backspace');ok('borra',await V(p),'')}
console.log(mal,'mal');process.exit()})().catch(e=>{console.log(e.message);process.exit(1)})
