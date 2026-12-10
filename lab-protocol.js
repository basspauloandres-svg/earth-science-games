/* Completion records a performed protocol and self-review, not an automatic grade. */
(() => {
  'use strict';
  const baseRender = render;
  const baseUpdate = update;
  const key = 'earthlab-protocol-v4';
  let records = {};
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '{}');
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) records = saved;
  } catch {}
  const prompts=[['Predict what happens to water particles as temperature rises.','Compare the particle arrangement at −10°C and 25°C. What changes?','Explain why clean glass can become wet using adhesion and polarity.','Particles move more rapidly as temperature increases; in liquid water they can move past one another. Wetting depends on attraction to the surface.'],['Predict which layer cannot transmit S waves.','Compare the outer and inner cores in the diagram.','Explain why the outer core differs from the inner core in physical state.','The outer core is liquid and the inner core solid; pressure and temperature affect physical state.'],['Predict what happens when two plates approach.','Compare divergent and convergent motion using the controls.','Explain how the Nazca Plate can contribute to seismicity in Colombia.','Nazca subducts beneath South America; stress and fault movement can release seismic energy.'],['Predict which wave arrives first.','Compare P and S waves in solid and liquid media.','Explain which wave can cross the liquid outer core and why.','P waves are compressional and can travel in liquids. S waves require shear rigidity.'],['Predict the amplitude ratio when magnitude increases by one.','Compare magnitudes 4 and 6, then 5 and 6.','Explain how magnitude differs from local intensity.','For the simplified amplitude relation each magnitude unit means a factor of 10; intensity describes observed local effects.'],['Predict whether quartz scratches calcite.','Compare the two minerals using the scratch test. Reverse sample and tool.','Explain why color alone cannot identify a mineral.','Hardness is resistance to scratching; streak, luster and cleavage provide additional evidence.'],['Predict which rock is denser if both have the same volume but different masses.','Compare 40 g and 80 g at equal volume, then test another pair.','Explain how displacement gives the volume of an irregular rock and how you calculate density.','Volume equals final minus initial water reading; density equals mass divided by volume.']];
  prompts[6][1] = 'Compare 50 g and 100 g at 100 cm³, then test another pair.';
  const fields = [['temp'], ['layer'], ['boundary'], ['wave','medium'], ['a','b'], ['sample','tool'], ['mass','vol']];
  const required = [['-10','25','110'], ['Crust','Mantle','Outer core','Inner core'], ['Divergent','Convergent','Transform'], ['P|Solid','S|Solid','P|Liquid','S|Liquid'], ['4|6','5|6'], ['2|6','6|2'], ['50|100','100|100']];
  let stage = 0;
  function record() {
    const r = records[current];
    if (!r || !Array.isArray(r.notes) || !Array.isArray(r.observed)) {
      records[current] = {notes:['','',''], observed:[], calibrated:false, challenge:false, reviewed:''};
    }
    return records[current];
  }
  function complete(r) {
    return r && r.calibrated && r.challenge && Array.isArray(r.notes) && r.notes.length === 3 &&
      r.notes.every(n => typeof n === 'string' && n.trim()) && r.reviewed === r.notes[2] &&
      required[names.indexOf(r.name)].every(v => r.observed.includes(v));
  }
  function persist() {
    try { localStorage.setItem(key, JSON.stringify(records)); } catch {}
    done = names.map((_,i) => i).filter(i => {
      const r = records[i];
      return r && r.name === names[i] && complete(r);
    });
    save();
    status();
    document.getElementById('notes').textContent = done.length
      ? done.map(i => names[i] + ' — protocol completed; explanation self-reviewed').join(' · ')
      : 'Complete calibration, comparison, challenge and the three notebook steps. Earlier certifications need this full protocol.';
  }
  function observed() {
    const r = record();
    r.name = names[current];
    const value = fields[current].map(id => document.getElementById(id)?.value).join('|');
    if (value && !r.observed.includes(value)) r.observed.push(value);
    persist();
  }
  function comparisonDone() { return required[current].every(v => record().observed.includes(v)); }
  const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
  function panel() {
    const el = document.getElementById('researchStages');
    if (!el) return;
    const r = record();
    el.innerHTML = '<div class="tag">RESEARCH PROTOCOL · '+(stage+1)+'/3</div><h3>'+['1. Make a prediction','2. Observe and compare','3. Explain with evidence'][stage]+'</h3><p>'+esc(prompts[current][stage])+'</p><textarea id="labreason" aria-label="Research notebook response" rows="3" style="width:100%;background:#071725;color:white;border:1px solid #51718c;border-radius:8px;padding:10px"></textarea><div><button id="stageGo">'+(stage===2?'Compare scientific explanation':'Record and continue')+'</button> <button id="stageHint">Hint / Pista</button> <button id="stageBack" '+(stage===0?'disabled':'')+'>Previous notebook step</button></div><p id="stageFeedback" aria-live="polite"></p><button id="confirmReview" hidden>Confirm self-review and complete station</button>';
    const input = document.getElementById('labreason');
    input.value = r.notes[stage] || '';
    input.oninput = () => {
      r.notes[stage] = input.value;
      r.reviewed = '';
      document.getElementById('confirmReview').hidden = true;
      persist();
    };
    document.getElementById('stageBack').onclick = () => { stage--; panel(); };
    document.getElementById('stageHint').onclick = () => {
      document.getElementById('stageFeedback').textContent = stage===0?'Piensa qué variable vas a cambiar.':stage===1?'Usa los controles para comparar todas las condiciones del ejercicio y registra tus observaciones.':'Cita una observación y relaciónala con el concepto científico.';
    };
    document.getElementById('stageGo').onclick = () => {
      const feedback = document.getElementById('stageFeedback');
      if (!input.value.trim()) { feedback.textContent = 'Record your own observation or explanation first.'; return; }
      r.notes[stage] = input.value;
      if (stage===1 && !comparisonDone()) { feedback.textContent = 'Use the instruments to compare every condition requested above before continuing.'; persist(); return; }
      persist();
      if (stage<2) { stage++; panel(); return; }
      feedback.textContent = prompts[current][3]+' Self-check: identify the concept, cite an observation and explain the relationship. Correct your response before confirming. No automatic grade.';
      document.getElementById('confirmReview').hidden = false;
    };
    document.getElementById('confirmReview').onclick = () => {
      const feedback = document.getElementById('stageFeedback');
      if (!r.calibrated || !r.challenge || !comparisonDone() || !r.notes.every(n=>n.trim())) {
        feedback.textContent = 'Complete calibration, instrument comparisons, the research challenge and all three notebook responses first.';
        return;
      }
      r.reviewed = r.notes[2];
      persist();
      feedback.textContent = 'Station protocol completed. Your written explanation is self-reviewed; teacher review is needed to assess understanding.';
    };
  }
  window.LabProtocol = {calibrate(ok) { record().calibrated = ok; persist(); }};
  check = function(ok,msg) {
    record().challenge = ok;
    document.getElementById('feedback').textContent = ok?'✓ Challenge verified. '+msg+' Complete the research protocol to finish this station.':'Try again. '+msg;
    Sound.play(ok?'success':'fail');
    persist();
  };
  update = function() { baseUpdate(); observed(); };
  render = function() {
    baseRender();
    const r = record();
    stage = r.notes[0]?.trim() ? (r.notes[1]?.trim() ? 2 : 1) : 0;
    document.getElementById('lab').insertAdjacentHTML('beforeend','<div id="researchStages" style="margin-top:24px;border-top:1px solid #426278;padding-top:16px"></div>');
    panel();
    persist();
  };
  reset = function() {
    if (!confirm('Reset all lab protocols and notebook responses?')) return;
    records = {};
    done = [];
    persist();
    render();
  };
  const bar = document.createElement('div');
  bar.innerHTML = '<a href="lab-assessment.html" style="color:#8fffe0">Go to the assessment →</a> <button id="labSave">Save progress</button>';
  document.querySelector('main').insertBefore(bar,document.getElementById('progress'));
  document.getElementById('labSave').onclick = function() { persist(); this.textContent='Progress saved ✓'; };
  render();
})();
