(()=>{'use strict';
const names=['ship','scanner','telescope','thermal','reactor','map','fossil','plate','sensor','seismograph','mineral','scratch','scale','cylinder','relay','record','atom','crystal','energy'];
const images=Object.fromEntries(names.map(n=>{const im=new Image();im.src='assets/expedition/'+n+'.svg';return[n,im]}));
const kinds={record:'record',dock:'relay',layer:'thermal',clock:'record',eon:'record',atom:'atom',reactor:'reactor',map:'map',fossil:'scanner',evidence:'fossil',plate:'plate',relay:'relay',sensor:'sensor',focus:'seismograph',epicenter:'seismograph',noise:'mineral',waveRelay:'relay',sample:'mineral',scratch:'scratch',scale:'scale',cylinder:'cylinder',final:'crystal'};
const photoShip=new Image();photoShip.src='assets/expedition/ship.webp';
const backgrounds=['genesis.svg','inferno.svg','aquaria.svg','pangaea.webp','terra-rift.svg','seismic-zone.webp','crystal-vault.webp','final-relay.png'];
let sceneToken=0;const atmospheres=['#28618b','#b75a2c','#176e99','#397b6c','#8c6742','#526a8b','#6655a0','#16777a'];
function background(i){const token=++sceneToken,el=document.getElementById('back');el.style.backgroundImage='';el.style.backgroundColor=atmospheres[i]||'#132536';el.style.opacity='1';const im=new Image();im.onload=()=>{if(token!==sceneToken)return;el.style.backgroundImage='url("'+im.src+'")';el.style.backgroundSize='cover';el.style.backgroundPosition='center';el.style.opacity='1';el.innerHTML=''};im.onerror=()=>{if(token!==sceneToken)return;el.style.backgroundImage='';el.style.opacity='1'};if(backgrounds[i])im.src='assets/expedition/backgrounds/'+backgrounds[i]}
let effect=null;
const ready=n=>images[n]?.complete&&images[n].naturalWidth>0;
function sprite(g,n,x,y,w,h){if(!ready(n))return false;g.drawImage(images[n],x-w/2,y-h/2,w,h);return true}
function pulse(x,y,kind,frame){effect={x,y,kind,start:frame}}
function object(g,o,frame,color){const n=kinds[o.kind]||'record';if(!ready(n))return false;let bob=Math.sin(frame*.045+o.x*.03)*2;
g.save();g.globalAlpha=o.active?1:.48;
g.beginPath();g.ellipse(o.x,o.y+19,25,6,0,0,Math.PI*2);g.fillStyle='#0008';g.fill();
if(o.active){g.beginPath();g.ellipse(o.x,o.y+17,22+Math.sin(frame*.08)*3,8,0,0,Math.PI*2);g.strokeStyle=color;g.globalAlpha=.45;g.stroke();g.globalAlpha=1;}
sprite(g,n,o.x,o.y-3+bob,64,49);
if(o.kind==='atom'){g.fillStyle='#fff';g.font='bold 11px system-ui';g.textAlign='center';g.fillText(o.data,o.x,o.y+1)}
if(!o.active){g.globalAlpha=1;g.fillStyle='#83efab';g.beginPath();g.arc(o.x+24,o.y-22,5,0,Math.PI*2);g.fill()}
g.restore();return true}
function ship(g,p,frame,moving,nova){if(!ready('ship')&&!(photoShip.complete&&photoShip.naturalWidth>0))return false;g.save();g.translate(p.x,p.y);const bob=Math.sin(frame*.12)*(moving?2.8:1.3);g.beginPath();g.ellipse(0,18,31,7,0,0,Math.PI*2);g.fillStyle='#0007';g.fill();if(moving){for(let k=0;k<12;k++){const age=(frame*2+k*11)%46;g.globalAlpha=(1-age/46)*.5;g.fillStyle=k%2?'#9beeff':'#37bde9';g.beginPath();g.arc(-19-age*.36,10+bob+Math.sin(k*7+frame*.1)*age*.15,Math.max(.7,2.5-age*.04),0,Math.PI*2);g.fill()}g.globalAlpha=1;for(let j=0;j<2;j++){const r=7+Math.sin(frame*.5+j)*3;const x=-25+j*12,y=6+bob;const grad=g.createRadialGradient(x,y,0,x,y,r*2);grad.addColorStop(0,'#cbffff');grad.addColorStop(.35,'#38ceffbb');grad.addColorStop(1,'#38ceff00');g.fillStyle=grad;g.fillRect(x-r*2,y-r*2,r*4,r*4)}}if(photoShip.complete&&photoShip.naturalWidth>0){const w=86,h=w*photoShip.naturalHeight/photoShip.naturalWidth;g.shadowColor='#4cbce74a';g.shadowBlur=9;g.drawImage(photoShip,-w/2,bob-4-h/2,w,h);g.shadowBlur=0}else sprite(g,'ship',0,bob-4,86,54);if(nova){g.strokeStyle='#ffd272';g.lineWidth=2;g.beginPath();g.ellipse(0,18,35,9,0,0,Math.PI*2);g.stroke()}g.restore();return true}
function effects(g,p,frame){if(!effect)return;let t=(frame-effect.start)/48;if(t>=1){effect=null;return}g.save();g.globalAlpha=1-t;g.strokeStyle='#74f6ff';g.lineWidth=2;g.beginPath();g.ellipse(effect.x,effect.y,12+35*t,7+15*t,0,0,Math.PI*2);g.stroke();g.beginPath();g.moveTo(p.x,p.y);g.lineTo(effect.x,effect.y);g.stroke();for(let j=0;j<8;j++){let a=j*Math.PI/4;g.fillStyle='#b8ffff';g.beginPath();g.arc(effect.x+Math.cos(a)*t*42,effect.y+Math.sin(a)*t*24,2,0,Math.PI*2);g.fill()}g.restore()}
window.ExpeditionArt={object,ship,pulse,effects,background,reset(){effect=null},ready};
})();