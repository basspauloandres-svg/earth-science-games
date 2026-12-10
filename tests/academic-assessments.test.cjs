const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
function environment(storage={}) {
 const nodes=new Map();
 function el(){return {children:[],style:{},value:'',hidden:false,textContent:'',set innerHTML(v){this.children=[];this.html=v},get innerHTML(){return this.html||''},append(n){this.children.push(n);if(n.id)nodes.set(n.id,n)},setAttribute(){}}}
 const get=id=>{if(!nodes.has(id))nodes.set(id,el());return nodes.get(id)};
 const ctx={window:{scrollTo(){}},document:{getElementById:get,createElement:el},localStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v},confirm:()=>true,location:{reload(){}},Date,Math};
 vm.createContext(ctx);
 const run=file=>vm.runInContext(fs.readFileSync(file,'utf8'),ctx);
 run('objective-answers.js');return {ctx,get,run,storage};
}
const env=environment(),equal=env.ctx.window.objectiveAnswerEquals;
for(const [a,b,ok] of [['-2','2',false],['0,5','0.5',true],['-0.5','0.5',false],['2abc','2',false],['2 g','2',false],['','0',false],['eon, era, period','eon era period',true]])assert.equal(equal(a,b),ok);
for(const [file,total] of [['quest-assessment.html',12],['lab-assessment.html',6]]) {
 const e=environment();const source=fs.readFileSync(file,'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
 vm.runInContext(source,e.ctx);
 const data=vm.runInContext('data',e.ctx);
 data.forEach((q,i)=>{if(q[3])e.get('a'+i).value=q[3]});e.get('submit').onclick();assert.match(e.get('summary').textContent,new RegExp(total+' / '+total));
 data.forEach((q,i)=>{if(q[3])e.get('a'+i).value=Number.isFinite(Number(q[3]))?'-'+q[3]:'wrong'});e.get('submit').onclick();assert.match(e.get('summary').textContent,new RegExp('0 / '+total));
}
function diagnostic(){const e=environment();e.run('quest-bank.js');e.run('quest-practical.js');e.run('quest-diagnostic.js');return e}
const d=diagnostic();d.get('full').onclick();let state=JSON.parse(d.storage['earth-diagnostic-46']);assert.equal(state.items.length,156);assert.equal(new Set(state.items.map(x=>x.id)).size,156);
const answers={};d.ctx.window.questBank.forEach((m,w)=>m[3].forEach((q,i)=>answers['q'+w+'-'+i]=q[1]));d.ctx.window.questPractical.forEach(g=>g.filter(q=>q[4]).forEach(q=>answers['p'+q[0]]=q[4]));
for(let i=0;i<156;i++) {state=JSON.parse(d.storage['earth-diagnostic-46']);const item=state.items[state.i],choice=d.get('choices');if(item.options)choice.children.find(x=>x.textContent===answers[item.id]).onclick();else{choice.children[0].value=answers[item.id];choice.children[0].oninput()}if(i<155)d.get('next').onclick()}
d.get('submit').onclick();let result=JSON.parse(d.storage['earth-diagnostic-result-46']);assert.equal(result.grade,5);assert.equal(result.errors.length,0);assert.equal(d.get('results').hidden,false);assert.equal(JSON.parse(d.storage['earth-diagnostic-46']),null);
const blank=diagnostic();blank.get('full').onclick();blank.get('submit').onclick();result=JSON.parse(blank.storage['earth-diagnostic-result-46']);assert.equal(result.grade,0);assert.equal(result.errors.length,156);assert.equal(result.worlds.length,7);
blank.get('results').children.find(n=>n.textContent==='Practice missed questions').onclick();assert.equal(JSON.parse(blank.storage['earth-diagnostic-46']).items.length,156);
const quick=diagnostic();quick.get('quick').onclick();assert.equal(JSON.parse(quick.storage['earth-diagnostic-46']).items.length,42);
console.log('PASS assessments: 12/12 and 6/6 correct; incorrect/negative responses rejected; diagnostic 156/156, 0/156, results, error review and quick screening');
