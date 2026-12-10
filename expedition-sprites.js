(()=>{'use strict';
const names=['ship','scanner','telescope','thermal','reactor','map','fossil','plate','sensor','seismograph','mineral','scratch','scale','cylinder','relay','record','atom','crystal','energy'];
const images=Object.fromEntries(names.map(n=>{const im=new Image();im.src='assets/expedition/'+n+'.svg?v=4.7.6';return[n,im]}));
const kinds={record:'record',dock:'relay',layer:'thermal',clock:'record',eon:'record',atom:'atom',reactor:'reactor',map:'map',fossil:'scanner',evidence:'fossil',plate:'plate',relay:'relay',sensor:'sensor',focus:'seismograph',epicenter:'seismograph',noise:'mineral',waveRelay:'relay',sample:'mineral',scratch:'scratch',scale:'scale',cylinder:'cylinder',final:'crystal'};
const photoBeacon=new Image();photoBeacon.src='assets/expedition/v5/beacon.png';
const photoShip=new Image();photoShip.src='assets/expedition/v5/ship-master.png';
const backgrounds=['genesis-master.png','genesis.svg?v=4.7.6','aquaria.svg','pangaea.webp','terra-rift.svg','seismic-zone.webp','crystal-vault.webp','final-relay.png','inferno.svg?v=4.7.3','archean.svg?v=4.7.4'];
let sceneToken=0;const atmospheres=['#28618b','#b75a2c','#176e99','#397b6c','#8c6742','#526a8b','#6655a0','#16777a'];
function background(i){const token=++sceneToken,el=document.getElementById('back');el.style.backgroundImage='';el.style.backgroundColor=atmospheres[i]||'#132536';el.style.opacity='1';const im=new Image();im.onload=()=>{if(token!==sceneToken)return;el.style.backgroundImage='url("'+im.src+'")';el.style.backgroundSize='cover';el.style.backgroundPosition='center';el.style.opacity='1';el.innerHTML=''};im.onerror=()=>{if(token!==sceneToken)return;el.style.backgroundImage='';el.style.opacity='1'};if(backgrounds[i])im.src='assets/expedition/backgrounds/'+backgrounds[i]}
let effect=null;let previous=null,heading=0;
const ready=n=>images[n]?.complete&&images[n].naturalWidth>0;
function sprite(g,n,x,y,w,h){if(!ready(n))return false;g.drawImage(images[n],x-w/2,y-h/2,w,h);return true}
function pulse(x,y,kind,frame){effect={x,y,kind,start:frame}}
const beaconReady=()=>photoBeacon.complete&&photoBeacon.naturalWidth>0;
const genesisAssets=()=>[ready('record'),ready('relay'),beaconReady()];
function object(g,o,frame,color){const n=kinds[o.kind]||'record';const beacon=o.kind==='dock'&&beaconReady();if(!beacon&&!ready(n))return false;let bob=0;
g.save();g.globalAlpha=o.active?1:.48;
g.beginPath();g.ellipse(o.x,o.y+19,25,6,0,0,Math.PI*2);g.fillStyle='#0008';g.fill();
if(o.active){g.beginPath();g.ellipse(o.x,o.y+17,22+Math.sin(frame*.08)*3,8,0,0,Math.PI*2);g.strokeStyle=color;g.globalAlpha=.45;g.stroke();g.globalAlpha=1;}
if(o.active){const halo=g.createRadialGradient(o.x,o.y,3,o.x,o.y,35);halo.addColorStop(0,color+'35');halo.addColorStop(1,color+'00');g.fillStyle=halo;g.fillRect(o.x-35,o.y-35,70,70);g.strokeStyle=color;g.lineWidth=1.3;for(const [sx,sy] of [[-1,-1],[1,-1],[-1,1],[1,1]]){g.beginPath();g.moveTo(o.x+sx*21,o.y+sy*30);g.lineTo(o.x+sx*30,o.y+sy*30);g.lineTo(o.x+sx*30,o.y+sy*21);g.stroke()}}if(beacon){const w=88,h=w*photoBeacon.naturalHeight/photoBeacon.naturalWidth;g.drawImage(photoBeacon,o.x-w/2,o.y-3-h/2,w,h)}else sprite(g,n,o.x,o.y-3+bob,68,52);
if(o.kind==='atom'){g.fillStyle='#fff';g.font='bold 11px system-ui';g.textAlign='center';g.fillText(o.data,o.x,o.y+1)}
if(!o.active){g.globalAlpha=1;g.fillStyle='#83efab';g.beginPath();g.arc(o.x+24,o.y-22,5,0,Math.PI*2);g.fill()}
g.restore();return true}
function ship(g,p,frame,moving,nova){if(!ready('ship')&&!(photoShip.complete&&photoShip.naturalWidth>0))return false;g.save();g.translate(p.x,p.y);const dx=previous?p.x-previous.x:0;previous={...p};heading=heading*.82+Math.max(-.12,Math.min(.12,dx*.018))*.18;const bob=Math.sin(frame*.12)*(moving?1.8:1);g.rotate(heading);g.beginPath();g.ellipse(0,13,24,6,0,0,Math.PI*2);g.fillStyle='#0006';g.fill();if(photoShip.complete&&photoShip.naturalWidth>0){const w=96;g.drawImage(photoShip,-w/2,-w*.52+bob,w,w);if(moving){for(const x of [-14,14]){const y=13+bob,r=5+Math.sin(frame*.38+x)*1.5;const glow=g.createRadialGradient(x,y,0,x,y,r*2);glow.addColorStop(0,'#c7ffffaa');glow.addColorStop(1,'#2bcfff00');g.fillStyle=glow;g.fillRect(x-r*2,y-r*2,r*4,r*4);for(let k=0;k<5;k++){const age=(frame*2+k*7)%25;g.globalAlpha=(1-age/25)*.65;g.fillStyle='#7eeaff';g.beginPath();g.arc(x+Math.sin(k*3+frame*.1)*2,y+15+age*.65,1.4,0,Math.PI*2);g.fill()}g.globalAlpha=1}}}else sprite(g,'ship',0,bob-4,80,54);if(nova){g.strokeStyle='#ffd272';g.lineWidth=2;g.beginPath();g.ellipse(0,18,35,9,0,0,Math.PI*2);g.stroke()}g.restore();return true}
function effects(g,p,frame,quiet=false){if(!effect)return;let t=(frame-effect.start)/48;if(t>=1){effect=null;return}g.save();g.globalAlpha=1-t;g.strokeStyle='#74f6ff';g.lineWidth=2;g.beginPath();g.ellipse(effect.x,effect.y,12+35*t,7+15*t,0,0,Math.PI*2);g.stroke();g.beginPath();g.moveTo(p.x,p.y);g.lineTo(effect.x,effect.y);g.stroke();if(!quiet)for(let j=0;j<8;j++){let a=j*Math.PI/4;g.fillStyle='#b8ffff';g.beginPath();g.arc(effect.x+Math.cos(a)*t*42,effect.y+Math.sin(a)*t*24,2,0,Math.PI*2);g.fill()}g.restore()}
window.ExpeditionArt={object,ship,pulse,effects,background,genesisAssets,reset(){effect=null;previous=null;heading=0},ready};
})();