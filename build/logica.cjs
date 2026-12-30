// Prueba de la lógica del widget de juego sin iPhone
const fs=require('fs'),vm=require('vm');const nop=()=>({});const g={widget:null,Math,Intl,Date,JSON,console};for(const n of 'Text VStack HStack ZStack Icon Button Spacer Capsule Path List Header'.split(' '))g[n]=nop;
vm.createContext(g);vm.runInContext(fs.readFileSync('/home/user/capitales/w-juego/widget.js','utf8')+';globalThis.W=widget;globalThis.G=game;globalThis.B=by;globalThis.LT=letters;globalThis.K=bank;globalThis.DD=D',g);
const run=(level,topic,N)=>{const ctx={now:Date.UTC(2027,0,1),state:JSON.parse(JSON.stringify(g.W.initialState)),settings:{level,topic}},c={};let ok=0,bad=0;for(let i=0;i<N;i++){const q=g.B(g.G(ctx).c);c[q[2]+q[3]]=(c[q[2]+q[3]]||0)+1;for(const l of g.LT(q)){if(!g.K(q).includes(l))bad++;g.W.actions.letter(ctx,{l})}if(ctx.state.last.c==q[0]&&ctx.state.last.ok)ok++;ctx.now+=61000}console.log(level,topic,c,'resueltos',ok,'de',N,'letras fuera del teclado',bad,'racha',ctx.state.run)};
run('Medias','Mundo entero',500);run('Difíciles','África y Asia',500);run('Fáciles','Oceanía',100);run('Todas','Asia',400);
const ctx={now:Date.UTC(2027,0,1),state:JSON.parse(JSON.stringify(g.W.initialState)),settings:{level:'Difíciles',topic:'África'}};
for(let i=0;i<300&&g.B(g.G(ctx).c)[0]!='SZ';i++)g.W.actions.skip(ctx);const show=()=>{const x=g.G(ctx);return[x.c,'letras',x.typed,'pista',x.tip]};console.log(show());for(let i=0;i<3;i++){g.W.actions.hint(ctx);console.log('ojo',i+1,show())}
const a=g.G(ctx).c;ctx.now+=41*60000;console.log('a los 41 min cambia:',g.G(ctx).c!=a);
