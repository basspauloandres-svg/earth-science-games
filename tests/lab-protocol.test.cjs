const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('lab-protocol.js','utf8');
function boot(storage={}) {
  const nodes = new Map();
  function el() { return {value:'',children:[],hidden:false,disabled:false,textContent:'',style:{},
    set innerHTML(s) { this.html=s; for(const m of s.matchAll(/id="([^"]+)"/g)) nodes.set(m[1],el()); },
    get innerHTML(){return this.html||''}, insertAdjacentHTML(_,s){this.innerHTML=s},insertBefore(){}}; }
  const get=id=>{if(!nodes.has(id))nodes.set(id,el());return nodes.get(id)};
  const ctx={window:{},document:{getElementById:get,createElement:el,querySelector:()=>el()},localStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v},Sound:{play(){}},confirm:()=>true,names:['Water','Earth','Tectonics','Seismic waves','Earthquakes','Minerals','Density'],current:0,done:[],status(){},save(){},render(){},update(){}};
  vm.createContext(ctx);vm.runInContext(source,ctx);
  return {ctx,get,storage,change(values){for(const [id,v] of Object.entries(values))get(id).value=v;ctx.update()},write(text){get('labreason').value=text;get('labreason').oninput()},go(){get('stageGo').onclick()}};
}
const b=boot({'earthlab':'[0,1,2,3,4,5,6]'});
assert.equal(b.ctx.done.length,0,'Legacy certifications must not bypass the protocol');
b.ctx.window.LabProtocol.calibrate(true);b.ctx.check(true,'Correct');
assert.equal(b.ctx.done.length,0,'Calibration and correct answer cannot certify a station');
b.go();assert.match(b.get('stageFeedback').textContent,/Record your own/);
b.write('Prediction');b.go();b.write('Observation');b.go();assert.match(b.get('stageFeedback').textContent,/every condition/);
for(const t of ['-10','25','110'])b.change({temp:t});
b.go();b.write('Explanation');b.go();assert.equal(b.ctx.done.length,0,'Reference must be explicitly reviewed');
b.get('confirmReview').onclick();assert.deepEqual(Array.from(b.ctx.done),[0]);
b.write('Revised explanation');assert.equal(b.ctx.done.length,0,'Editing invalidates review');b.go();b.get('confirmReview').onclick();assert.equal(b.ctx.done.length,1);
const resumed=boot(b.storage);assert.equal(resumed.ctx.done.length,1,'Completed protocol survives reload');
resumed.ctx.reset();assert.equal(resumed.ctx.done.length,0);assert.deepEqual(JSON.parse(resumed.storage['earthlab-protocol-v4'])[0].notes,['','','']);
for(let i=1;i<7;i++) {
  const c=boot();c.ctx.current=i;c.ctx.render();c.ctx.window.LabProtocol.calibrate(true);c.ctx.check(true,'Correct');c.write('Prediction');c.go();
  const conditions=[null,[['layer','Crust'],['layer','Mantle'],['layer','Outer core'],['layer','Inner core']],[['boundary','Divergent'],['boundary','Convergent'],['boundary','Transform']],[{wave:'P',medium:'Solid'},{wave:'S',medium:'Solid'},{wave:'P',medium:'Liquid'},{wave:'S',medium:'Liquid'}],[{a:'4',b:'6'},{a:'5',b:'6'}],[{sample:'2',tool:'6'},{sample:'6',tool:'2'}],[{mass:'50',vol:'100'},{mass:'100',vol:'100'}]][i];
  for(const condition of conditions)c.change(Array.isArray(condition)?{[condition[0]]:condition[1]}:condition);
  c.write('Compared instrument settings and observations');c.go();c.write('Evidence and scientific explanation');c.go();c.get('confirmReview').onclick();assert.deepEqual(Array.from(c.ctx.done),[i]);
}
console.log('PASS lab: all seven protocols, early completion blocked, comparisons required, explicit review, edits, persistence and reset');
