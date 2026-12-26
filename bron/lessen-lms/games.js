/* ---------- spellenreeks (LI/MA/ST) ---------- */
/* Elke les definieert GAMES=[{t:'Titel',run:done=>{}}] en Q (begripsvragen). */
let GI=0,GS=[];
function runGames(){GI=0;GS=[];$('g2').hidden=true;$('g1').hidden=false;nextGame()}
function nextGame(){
  if(GI>=GAMES.length){startQ();return}
  const g=GAMES[GI];$('gt').textContent=g.t;$('r1').hidden=true;$('q1').innerHTML='';
  g.run((good,total)=>{GS.push([g.t,good,total]);GI++;nextGame();scrollTo({top:0})});
}
function stepTxt(r,n){$('s1').textContent=`Spel ${GI+1} van ${GAMES.length} · ronde ${r+1} van ${n}`}
function feedback(ok,head,html,label,cb){
  const col=ok===null?'var(--acc)':ok?'var(--acc)':'var(--terra)';
  $('r1').innerHTML=`<b class="big" style="color:${col}">${head}</b><p>${html}</p><div class="row" style="margin-top:12px"><button class="go" id="nx">${label}</button></div>`;
  $('r1').hidden=false;$('nx').onclick=cb;
  $('r1').scrollIntoView({behavior:'smooth',block:'nearest'});
}
const nextLbl=(i,n)=>i<n-1?'Volgende ronde':(GI<GAMES.length-1?'Naar het volgende spel':'Naar de begripsvragen');
const fig=o=>o.img?`<img src="${o.img}" alt="${o.alt||o.t||''}" loading="lazy">`:o.svg?o.svg:o.sw?`<i style="display:block;aspect-ratio:4/3;background:${o.sw}"></i>`:'';

/* Kies-spel: tik de juiste tegel (beeld of tekst) */
function pickGame(R,opt={}){return done=>{
  let i=0,good=0;const R2=opt.shuffle===false?R:R;
  function load(){
    const r=R2[i];stepTxt(i,R2.length);$('q1').innerHTML=r.q;$('r1').hidden=true;
    /* tegels A, B, C: de beelden wisselen van plek, en de letters in de uitleg gaan mee */
    const ABC='ABCD',abc=r.opts.every((o,k)=>o.t===ABC[k]),volg=husel(r.opts.map(o=>abc?'':o.t||''));
    const letters=t=>abc?t.replace(/\b[A-D]\b/g,l=>ABC[volg.indexOf(ABC.indexOf(l))]||l):t;
    const cols=r.cols||opt.cols||Math.min(r.opts.length,r.opts.some(o=>o.img||o.svg||o.sw)?2:1);
    $('ga').innerHTML=(r.vis||'')+`<div class="tiles" style="--c:${cols}">${volg.map((k,j)=>{const o=r.opts[k];return `<button class="tile${o.img||o.svg||o.sw?' pic':''}" data-a="${k}">${fig(o)}<span>${abc?ABC[j]:o.t||''}</span></button>`}).join('')}</div>`;
    $('ga').querySelectorAll('.tile').forEach(b=>b.onclick=()=>{
      const k=+b.dataset.a,ok=k==r.a;if(ok)good++;
      $('ga').querySelectorAll('.tile').forEach(x=>{const j=+x.dataset.a;x.disabled=true;x.style.opacity=1;if(j==r.a)x.classList.add('right');else if(j==k)x.classList.add('wrong')});
      feedback(ok,ok?'Goed':'Niet helemaal',letters(((!ok&&r.w&&r.w[k])?r.w[k]+' ':'')+r.why)+(r.credit?`<br><span class="cite">${r.credit}</span>`:''),nextLbl(i,R2.length),()=>{if(i<R2.length-1){i++;load()}else done(good,R2.length)});
    });
  }
  load();
}}

/* Schuif-spel: schat een waarde met één grote schuif */
function sliderGame(R){return done=>{
  let i=0,good=0;
  function load(){
    const r=R[i];stepTxt(i,R.length);$('q1').innerHTML=r.q;$('r1').hidden=true;
    const f=r.fmt||(v=>v+(r.unit?' '+r.unit:''));
    $('ga').innerHTML=`<div id="sv">${r.vis?r.vis(r.start):''}</div><div class="slide"><label for="sl" class="sub">${r.lab||'Jouw schatting'}: <b id="slv">${f(r.start)}</b></label><input type="range" id="sl" min="${r.min}" max="${r.max}" step="${r.step||1}" value="${r.start}"></div><div class="row"><button class="go" id="sld">${r.btn||'Dit is mijn antwoord'}</button></div>`;
    $('sl').oninput=()=>{const v=+$('sl').value;$('slv').textContent=f(v);if(r.vis)$('sv').innerHTML=r.vis(v)};
    $('sld').onclick=()=>{
      const v=+$('sl').value,d=Math.abs(v-r.ans),t=r.tol||[0,0];let ok=d<=t[0],half=d<=t[1];if(r.range){const[lo,hi]=r.range;ok=v>=lo&&v<=hi;half=v>=lo*.7&&v<=hi*1.3}if(ok)good++;
      $('sl').disabled=true;$('sld').hidden=true;
      feedback(ok,ok?'Goed':half?'Dichtbij':'Een flink verschil',`Jij koos ${f(v)}; ${r.ansTxt||'het antwoord is '+f(r.ans)}. ${r.why}`,nextLbl(i,R.length),()=>{if(i<R.length-1){i++;load()}else done(good,R.length)});
    };
  }
  load();
}}

/* Volgorde-spel: tik de items in de goede volgorde (bv. oud naar nieuw) */
function orderGame(R){return done=>{
  let i=0,good=0,tot=0;
  function load(){
    const r=R[i];stepTxt(i,R.length);$('q1').innerHTML=r.q;$('r1').hidden=true;
    const items=shuf(r.items.map((x,k)=>Object.assign({k},x)));let seq=[];
    function draw(){
      $('ga').innerHTML=`<ol class="seq">${seq.map(k=>`<li>${r.items[k].t}</li>`).join('')}${seq.length<items.length?'<li class="empty">tik hieronder</li>':''}</ol><div class="tiles" style="--c:${r.cols||2}">${items.map(o=>`<button class="tile${o.img?' pic':''}" data-a="${o.k}" ${seq.includes(o.k)?'disabled':''}>${fig(o)}<span>${o.t}</span></button>`).join('')}</div><div class="row" style="margin-top:10px">${seq.length&&seq.length<items.length?'<button id="undo">Laatste terug</button>':''}</div>`;
      $('ga').querySelectorAll('.tile:not([disabled])').forEach(b=>b.onclick=()=>{seq.push(+b.dataset.a);if(seq.length==items.length)check();else draw()});
      if($('undo'))$('undo').onclick=()=>{seq.pop();draw()};
    }
    function check(){
      const right=r.items.map((x,k)=>k).sort((a,b)=>r.items[a].y-r.items[b].y);
      let n=0;seq.forEach((k,j)=>{if(k==right[j])n++});good+=n;tot+=seq.length;
      $('ga').innerHTML=`<ol class="seq done">${right.map((k,j)=>`<li class="${seq[j]==k?'ok':'no'}"><b>${r.items[k].yt||r.items[k].y}</b> ${r.items[k].t}${seq[j]==k?'':` <span class="sub">(jij: ${r.items[seq[j]].t})</span>`}</li>`).join('')}</ol>`;
      feedback(n==seq.length,`${n} van ${seq.length} op de goede plek`,r.why,nextLbl(i,R.length),()=>{if(i<R.length-1){i++;load()}else done(good,tot)});
    }
    draw();
  }
  load();
}}

/* Veegspel: kaarten met 2 of 3 bakjes (gebruikt cards() uit common.js) */
function swipeGame(items,labels){return done=>{
  $('s1').textContent=`Spel ${GI+1} van ${GAMES.length}`;$('q1').innerHTML=labels.q||'';$('r1').hidden=true;
  cards($('ga'),items,labels.l,(g,n)=>done(g,n));
}}

/* Scènespel: getekende ruimte (SVG) met knoppen die de toestand veranderen; tik een voorwerp of kies een antwoord */
function sceneGame(R){return done=>{
  let i=0,good=0,st={},fin=false;
  function draw(){const r=R[i];$('scn').innerHTML=r.draw(st);if(r.tap&&!fin)$('scn').querySelectorAll('[data-o]').forEach(g=>g.onclick=()=>answer(g.dataset.o))}
  function load(){
    const r=R[i];fin=false;st=Object.assign({},r.init||{});stepTxt(i,R.length);$('q1').innerHTML=r.q;$('r1').hidden=true;
    $('ga').innerHTML=(r.ctrls||[]).map((c,ci)=>`<div class="lamps" data-c="${ci}">${c.label?`<span class="sub" style="flex-basis:100%">${c.label}</span>`:''}${c.opts.map(([v,l])=>`<button data-v="${v}" class="${(c.multi?st[c.k]&&st[c.k].includes(v):st[c.k]==v)?'on':''}">${l}</button>`).join('')}</div>`).join('')+`<svg class="room" id="scn" viewBox="${r.view||'0 0 800 470'}" role="img" aria-label="${r.aria||'Getekende ruimte'}"></svg><div class="row" style="margin-top:14px" id="sca">${r.tap?`<span class="sub">${r.hint||'Tik op de plek in de tekening.'}</span>`:r.choices.map(([v,l])=>`<button data-a="${v}"${r.choices.length==1?' class="go"':''}>${l}</button>`).join('')}</div>`;
    (r.ctrls||[]).forEach((c,ci)=>$('ga').querySelectorAll(`[data-c="${ci}"] button`).forEach(b=>b.onclick=()=>{
      const v=b.dataset.v;
      if(c.multi){const a=st[c.k]||[];st[c.k]=a.includes(v)?a.filter(x=>x!=v):a.concat(v);b.classList.toggle('on')}
      else{st[c.k]=v;$('ga').querySelectorAll(`[data-c="${ci}"] button`).forEach(x=>x.classList.toggle('on',x==b))}
      draw()}));
    $('sca').querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>answer(b.dataset.a));
    draw();
  }
  function answer(a){
    if(fin)return;const r=R[i];
    const good1=typeof r.ans=='function'?r.ans(st):r.ans,ok=Array.isArray(good1)?good1.includes(a):a==good1;fin=true;if(ok)good++;st._done=1;draw();
    const g=Array.isArray(good1)?good1[0]:good1,h=$('h-'+g);if(h)h.classList.add('show');
    $('sca').querySelectorAll('button').forEach(b=>{b.disabled=true;b.style.opacity=1;if(b.dataset.a==g)b.classList.add('on')});
    feedback(ok,ok?'Goed gezien':'Net niet',(r.why(st,a,ok)),nextLbl(i,R.length),()=>{if(i<R.length-1){i++;load()}else done(good,R.length)});
  }
  load();
}}

const SUMMARY=()=>GS.map(([t,g,n])=>`Bij ${t} had je <b>${g} van ${n}</b> goed.`).join(' ');
const RESET=()=>runGames();

/* Tijdlijn voor stijlgeschiedenis: tijdlijn(['Rococo']) markeert die stijl */
const TLS=[['Renaissance',1450,1600,0],['Barok',1600,1710,1],['Régence',1710,1735,0],['Rococo',1730,1760,1],['Neoclassicisme',1760,1830,2],['Historisme',1840,1876,0],['Art nouveau',1880,1914,1],['Wiener Werkstätte',1903,1932,2],['De Stijl',1917,1931,3],['Bauhaus',1919,1933,0],['Art deco',1920,1940,4],['Midcentury',1945,1970,1],['Memphis',1980,1987,0]];
function tijdlijn(hl=[]){
  const x=y=>40+(y-1450)/(2000-1450)*680;
  return `<svg viewBox="0 0 760 215" style="width:100%;display:block;margin:10px 0" role="img" aria-label="Tijdlijn van interieurstijlen, 1450 tot 2000"><rect width="760" height="215" rx="14" fill="var(--bg)"/><line x1="40" y1="182" x2="720" y2="182" stroke="var(--mute)" stroke-width="2"/>${[1500,1600,1700,1800,1900,2000].map(y=>`<line x1="${x(y)}" y1="178" x2="${x(y)}" y2="186" stroke="var(--mute)"/><text x="${x(y)}" y="203" text-anchor="middle" font-family="Outfit" font-size="13" fill="var(--mute)">${y}</text>`).join('')}${TLS.map(([n,a,b,r])=>{const on=hl.includes(n),yy=36+r*30;return `<rect x="${x(a)}" y="${yy}" width="${Math.max(4,x(b)-x(a))}" height="14" rx="5" fill="${on?'var(--terra)':'var(--acc)'}" opacity="${on?1:.35}"/><text x="${x(a)}" y="${yy-3}" font-family="Outfit" font-size="${on?13:11}" font-weight="${on?700:400}" fill="var(--ink)" opacity="${on?1:.6}">${n}</text>`}).join('')}<text x="40" y="16" text-anchor="start" font-family="Outfit" font-size="11" fill="var(--mute)">bloeitijd bij benadering</text></svg>`;
}
