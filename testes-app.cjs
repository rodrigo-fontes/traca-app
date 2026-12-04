const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(process.argv[2] || require('node:path').join(__dirname, '../../docs/traca/app/index.html'),'utf8');
for(const [,code] of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)) new vm.Script(code);
const valid={fase:'ovo',estado:'ovo',medidores:{fome:0,energia:0,humor:0,sabedoria:0},comeuHoje:{},luta:{nocautes:0},faixa:{nome:'branca',graus:0}};
const code=html.slice(html.indexOf('const RETENTATIVAS'),html.indexOf('function abrirAjustes'));
async function verify(){
 const m=new Map([['api','A']]),pending=[],timers=new Map();let next=0;const status=[];
 const ctx=vm.createContext({AbortController,dados:null,FOTO:valid,teste:null,FOTO_TXT:'Exemplo',falaAudio:null,envAudio:null,envBlob:null,falaQuando:'',envQuando:'',guarda:{ler:k=>m.get(k)??null,por:(k,v)=>m.set(k,v)},aplicar:(v)=>{ctx.dados=v;},exemplo(){},matchMedia:()=>({matches:false}),fonte:t=>status.push(t),hhmm:()=>'',jsonComPrazo:(url,options)=>new Promise((ok,fail)=>pending.push({url,options,ok,fail})),setTimeout:(f,ms)=>{timers.set(++next,{f,ms});return next},clearTimeout:id=>timers.delete(id)});
 vm.runInContext(code,ctx); const a=ctx.carregar(); const b=ctx.trocarApi('B'); assert(pending[0].options.signal.aborted);
 pending[1].ok({...valid,id:'B'}); await b; pending[0].ok({...valid,id:'A'}); await a; assert.equal(m.get('ultimo').id,'B');
 const bad=ctx.carregar();pending.at(-1).ok({fase:'ovo'});await bad;assert.equal(m.get('ultimo').id,'B');
 assert.equal([...timers.values()].filter(t=>t.ms===2000).length,1);
 const retry=ctx.carregar();assert.equal([...timers.values()].filter(t=>t.ms===2000).length,0);
 await ctx.trocarApi(null);pending.at(-1).ok({...valid,id:'B'});await retry;assert.equal(m.get('ultimo'),null);
 const slow=ctx.trocarApi('C'); const t=[...timers.values()].find(x=>x.ms===12000);t.f();assert(pending.at(-1).options.signal.aborted);pending.at(-1).fail(Error('timeout'));await slow;
 console.log('PASS: troca fora de ordem, desconexão, JSON inválido, retentativa única, prazo e sintaxe');
}
verify().catch(e=>{console.error(e);process.exitCode=1});
