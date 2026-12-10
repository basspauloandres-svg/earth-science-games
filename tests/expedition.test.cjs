// Run: node tests/expedition.test.cjs
// Headless mission regression: real game logic, simulated DOM, no rendering.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const nodes=new Map(), storage={};
function node(){return {children:[],style:{},textContent:'',value:'',set innerHTML(v){this.html=v;this.children=[]},get innerHTML(){return this.html||''},append(x){this.children.push(x)},addEventListener(){},getContext(){return {}}}}
const document={getElementById(id){if(!nodes.has(id))nodes.set(id,node());return nodes.get(id)},createElement:node,querySelectorAll(){return []}};
const bankWindow={};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..','quest-bank.js'),'utf8'),{window:bankWindow});
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..','quest-practical.js'),'utf8'),{window:bankWindow});
const source=fs.readFileSync(path.join(__dirname,'..','expedition-engine.js'),'utf8');
const end='enter(S.activeDestination===7&&S.completed.length===7&&S.curriculumVerified.length===7&&S.practicalReviewed.length===7?7:S.world);tick();})();';
assert.ok(source.includes(end),'Update regression adapter for changed engine entry point');
const adapted=source.replace(end,`enter(S.world);return {enter,changeTemp,moveLand,movePlate,tune,transmit,wave,observeWave,scratch,navigateToDestination,state:()=>({S,stage,won,objects,final,knowledgePending,knowledgeIndex,knowledgeQueue,p,sample,massMeasured,frequency,periodTask,readings,target,movePending}),visit:(kind,data)=>{let o=objects.find(o=>o.active&&o.kind===kind&&(data===undefined||o.data===data));if(!o)throw Error('Missing '+kind+' '+data);p={x:o.x,y:o.y};interact(o)}};})();`);
const api=vm.runInNewContext(adapted,{document,window:{addEventListener(){},questBank:bankWindow.questBank,questPractical:bankWindow.questPractical},localStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v},Audio:function(){},requestAnimationFrame(){}});
const visit=api.visit;
function unlock(){let st=api.state();assert.ok(st.knowledgePending,'Scientific check required');assert.equal(api.navigateToDestination(),false);assert.equal(st.won,false);const credits=st.S.credits;const expected=st.final?7:bankWindow.questBank[st.S.world][3].length;assert.equal(st.knowledgeQueue.length,expected);let missed=st.knowledgeQueue[0];let panel=nodes.get('knowledgePanel');panel.children[2].children.find(b=>b.textContent!==missed[1]).onclick();assert.equal(api.state().S.credits,credits);assert.equal(api.state().knowledgeQueue.length,expected+1);panel.children[4].onclick();const savedIndex=api.state().knowledgeIndex;const savedWorld=api.state().final?7:api.state().S.world;api.enter(savedWorld);assert.equal(api.state().knowledgeIndex,savedIndex,'Resume exact knowledge checkpoint');while(api.state().knowledgePending&&api.state().knowledgeIndex<api.state().knowledgeQueue.length){st=api.state();panel=nodes.get('knowledgePanel');let q=st.knowledgeQueue[st.knowledgeIndex];panel.children[2].children.find(b=>b.textContent===q[1]).onclick();panel.children[4].onclick()}while(api.state().knowledgePending){panel=nodes.get('knowledgePanel');assert.ok(panel.children[0].textContent.includes('FIELD NOTEBOOK'));const group=bankWindow.questPractical[api.state().S.world];const i=Number(panel.children[0].textContent.match(/(\d+)\//)[1])-1;panel.children[2].value=group[i][4]||'Completed on paper; checked explanation.';panel.children[4].onclick();assert.equal(panel.children[5].disabled,false);panel.children[5].onclick()}}function mission(i,fn){api.enter(i);fn();unlock();assert.ok(api.state().won,'Mission '+i+' incomplete');assert.equal(api.state().S.credits,200*(i+1));console.log('PASS mission '+i)}
assert.equal(api.navigateToDestination(),true);assert.equal(api.state().movePending.kind,'record');assert.equal(api.state().movePending.data,0);api.enter(6);assert.equal(api.state().S.world,0,'Locked world must remain inaccessible');
mission(0,()=>{visit('record',2);assert.equal(api.state().stage,0);visit('record',0);api.enter(0);assert.equal(api.state().stage,1);assert.equal(api.state().objects[0].active,false);visit('record',1);visit('record',2);visit('dock')});
mission(1,()=>{[0,1,2,3].forEach(n=>visit('layer',n));visit('clock');visit('eon',0);visit('eon',1)});
mission(2,()=>{visit('atom','C');visit('atom','H');visit('atom','H');visit('atom','O');visit('reactor');api.changeTemp(-20);api.changeTemp(-20);for(let i=0;i<7;i++)api.changeTemp(20);visit('reactor')});
mission(3,()=>{visit('map');for(let i=0;i<16;i++)api.moveLand(-10);visit('map');visit('fossil');visit('evidence',0);visit('evidence',1)});
mission(4,()=>{visit('plate');[-1,1,2].forEach(api.movePlate);visit('relay')});
mission(5,()=>{[0,1,2].forEach(n=>visit('sensor',n));visit('focus');visit('epicenter');api.transmit();assert.equal(api.state().stage,2);for(let i=0;i<3;i++)api.tune(1);api.transmit();for(let i=0;i<5;i++)api.tune(1);api.transmit();for(let t of ['P','S'])for(let m of ['solid','liquid']){api.wave(t,m);api.observeWave()}visit('waveRelay')});
mission(6,()=>{visit('sample');visit('scratch');api.scratch(6);api.scratch(7);for(let density of [3,2,4]){visit('scale');api.enter(6);assert.equal(api.state().massMeasured,true);visit('cylinder');let panel=nodes.get('measurementPanel');assert.equal(panel.hidden,false);assert.ok(panel.innerHTML.includes(({3:150,2:200,4:80})[density]+' g'));assert.ok(panel.innerHTML.includes(({3:150,2:200,4:120})[density]+' mL'));let a=nodes.get('tools').children;a[0].value='999';a[1].onclick();assert.equal(api.state().stage,3);a[0].value=String(density)+',0';a[1].onclick();assert.equal(panel.hidden,true)}});
mission(7,()=>{for(let j=0;j<7;j++)visit('final',j)});
assert.equal(api.state().S.completed.length,7);assert.equal(api.state().S.victory,true);
api.enter(0);[0,1,2].forEach(n=>visit('record',n));visit('dock');unlock();assert.equal(api.state().S.credits,1600,'Repeat mission must not award credits');
api.enter(7);for(let j=0;j<7;j++)visit('final',j);unlock();assert.equal(api.state().S.credits,1600,'Repeat final must not award credits');
assert.equal(JSON.parse(Object.values(storage)[0]).victory,true);
console.log('PASS progression, victory persistence and no duplicate rewards');
