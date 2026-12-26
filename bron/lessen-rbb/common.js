const $=id=>document.getElementById(id);
const tell=m=>{try{parent.postMessage(Object.assign({app:'leerapp',les:LES},m),'*')}catch(e){}};

/* ---------- tabs ---------- */
function part(n){[1,2].forEach(i=>{$('p'+i).classList.toggle('show',i==n);$('t'+i).classList.toggle('on',i==n);$('t'+i).setAttribute('aria-selected',i==n)});scrollTo({top:0})}
$('t1').onclick=()=>part(1);$('t2').onclick=()=>part(2);$('toToets').onclick=()=>{part(2);tell({type:'seen'})};

/* ---------- vraag-component (zelfde als K6) ---------- */
/* volgorde van de antwoorden husselen; letters (A, B, C) blijven staan en "Allebei" of "Even groot" blijft onderaan */
function husel(o){
  const n=o.map((_,i)=>i),los=/^(.{1,8} )?[A-D]$/,eind=/^(allebei|beide |evenveel|even (groot|lang)|geen (van|verschil|effect)|er is geen verschil|niets( meer)?$|maakt niet uit|gelijk$)/i;
  if(o.some(t=>los.test(t)))return n;
  for(let i=n.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[n[i],n[j]]=[n[j],n[i]]}
  return n.sort((a,b)=>eind.test(o[a])-eind.test(o[b]));
}
function quiz(el,q,onDone){
  el.innerHTML=(q.lab?`<span class="lab">${q.lab}</span>`:'')+(q.vis||'')+`<p style="font-size:18px;margin:.4em 0 0"><b>${q.q}</b></p><div class="opts">${husel(q.o).map(i=>`<button data-i="${i}">${q.o[i]}</button>`).join('')}</div><div class="fb" hidden></div>`;
  const bs=el.querySelectorAll('.opts button');
  bs.forEach(b=>b.onclick=()=>{
    const i=+b.dataset.i,ok=i==q.a;
    bs.forEach(x=>{x.disabled=true;x.style.opacity=1});
    el.querySelector(`.opts [data-i="${q.a}"]`).classList.add('right');if(!ok)b.classList.add('wrong');
    const fb=el.querySelector('.fb');
    fb.innerHTML=`<b class="big" style="color:${ok?'var(--acc)':'var(--terra)'}">${ok?'Goed':'Niet helemaal'}</b>${ok?'':`<p>${(q.w&&q.w[i])||''}</p>`}<p>${q.e}</p>`;
    fb.hidden=false;if(onDone)onDone(ok,fb);
  });
}

/* ---------- kleurrekenen ---------- */
const lin=c=>{c/=255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4};
const gam=c=>{c=Math.max(0,Math.min(1,c));return 255*(c<=.0031308?12.92*c:1.055*c**(1/2.4)-.055)};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function lab(rgb){
  const [r,g,b]=rgb.map(lin);
  let x=(.4124*r+.3576*g+.1805*b)/.95047,y=.2126*r+.7152*g+.0722*b,z=(.0193*r+.1192*g+.9505*b)/1.08883;
  const f=t=>t>216/24389?Math.cbrt(t):(24389/27*t+16)/116;
  x=f(x);y=f(y);z=f(z);
  return [116*y-16,500*(x-y),200*(y-z)];
}
function fromLab([L,a,b]){
  const fy=(L+16)/116,fx=fy+a/500,fz=fy-b/200,ft=t=>t**3>216/24389?t**3:(116*t-16)/(24389/27);
  const x=ft(fx)*.95047,y=ft(fy),z=ft(fz)*1.08883;
  return [3.2406*x-1.5372*y-.4986*z,-.9689*x+1.8758*y+.0415*z,.0557*x-.204*y+1.057*z].map(gam);
}
const lch=(L,C,h)=>fromLab([L,C*Math.cos(h*Math.PI/180),C*Math.sin(h*Math.PI/180)]);
const dE=(a,b)=>{const p=lab(a),q=lab(b);return Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])};
const Y=rgb=>{const [r,g,b]=rgb.map(lin);return 100*(.2126*r+.7152*g+.0722*b)};
function hsl(h,s,l){s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1));return [f(0),f(8),f(4)].map(v=>v*255)}
const css=a=>`rgb(${a.map(v=>Math.round(Math.max(0,Math.min(255,v)))).join(',')})`;
const grey=rgb=>{const v=gam(Y(rgb)/100);return [v,v,v]};
const shuf=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);

/* ---------- kaartspel: tikken of vegen ---------- */
function cards(el,items,labels,onDone){
  let i=0,good=0;
  function show(){
    const it=items[i];
    el.innerHTML=`<p class="step" style="margin:0 0 8px">Kaart ${i+1} van ${items.length} · veeg naar links of rechts, of tik</p><div class="card" id="cd">${it.t}</div><div class="three">${labels.map((l,k)=>`<button data-k="${k}">${l}</button>`).join('')}</div><div class="res" id="cr" hidden></div>`;
    const cd=el.querySelector('#cd');let x0=null;
    cd.onpointerdown=e=>{x0=e.clientX};
    cd.onpointermove=e=>{if(x0!==null)cd.style.transform=`translateX(${(e.clientX-x0)/3}px) rotate(${(e.clientX-x0)/40}deg)`};
    cd.onpointerup=cd.onpointercancel=e=>{if(x0===null)return;const dx=e.clientX-x0;x0=null;cd.style.transform='';if(Math.abs(dx)>70)pick(dx<0?0:labels.length-1)};
    el.querySelectorAll('.three button').forEach(b=>b.onclick=()=>pick(+b.dataset.k));
  }
  function pick(k){
    const it=items[i],ok=k==it.a;if(ok)good++;
    el.querySelectorAll('.three button').forEach((b,j)=>{b.disabled=true;b.style.opacity=1;if(j==it.a)b.classList.add('on')});
    const r=el.querySelector('#cr');
    r.innerHTML=`<b class="big" style="color:${ok?'var(--acc)':'var(--terra)'}">${ok?'Goed':'Het is: '+labels[it.a].toLowerCase()}</b><p>${it.e}</p><div class="row" style="margin-top:10px"><button class="go" id="cn">${i<items.length-1?'Volgende kaart':'Verder'}</button></div>`;
    r.hidden=false;
    el.querySelector('#cn').onclick=()=>{if(i<items.length-1){i++;show()}else onDone(good,items.length)};
  }
  show();
}

/* ---------- begripsvragen en eindscherm ----------
   Foute vragen komen aan het eind één keer terug; daarna is de toets altijd klaar. */
let iq=0,score=0,order=[],seen=new Set(),stand=[];
function resetQ(){iq=0;score=0;order=Q.map((_,i)=>i);seen=new Set();stand=Q.map(()=>'')}
function startQ(){$('g1').hidden=true;$('g2').hidden=false;resetQ();loadQ();scrollTo({top:0})}
function qbar(nu){
  let b=$('qbar');
  if(!b){$('qa').insertAdjacentHTML('beforebegin','<div class="qbar" id="qbar" aria-hidden="true"></div>');b=$('qbar')}
  b.hidden=false;b.innerHTML=stand.map((c,i)=>`<i class="${c}${i===nu?' nu':''}"></i>`).join('');
}
function loadQ(){
  const qi=order[iq],again=seen.has(qi);seen.add(qi);
  $('s2').textContent=again?`Nog één keer: ${iq-Q.length+1} van ${order.length-Q.length}`:`Vraag ${qi+1} van ${Q.length}`;
  qbar();
  quiz($('qa'),Q[qi],(ok,fb)=>{
    if(ok&&!again)score++;
    if(!ok&&!again){order.push(qi);fb.insertAdjacentHTML('beforeend','<p class="sub">Deze vraag komt aan het eind nog één keer terug.</p>')}
    stand[qi]=ok?'ok':again?'gezien':'later';qbar(qi);
    const last=iq>=order.length-1;
    fb.insertAdjacentHTML('beforeend',`<div class="row" style="margin-top:12px"><button class="go" id="nq">${last?'Afronden':'Volgende vraag'}</button></div>`);
    $('nq').onclick=()=>{if(!last){iq++;loadQ()}else end()};
  });
}
/* de startpagina toont de vink-animatie en gaat terug naar het domein */
function voltooi(){
  $('klaar').disabled=true;
  if(parent===window)location.href='index.html#klaar-'+LES;else tell({type:'voltooi'});
}
function end(){
  $('s2').textContent='Klaar';$('qbar').hidden=true;
  tell({type:'learned',firstTry:score,total:Q.length});
  $('qa').innerHTML=`<div class="res eind"><span class="score">${score} / ${Q.length}</span><p>begripsvragen in één keer goed${score<Q.length?'; de andere heb je nog een keer gezien':''}. ${SUMMARY()}</p><p class="tip">${TIP}</p><button class="go klaar" id="klaar">Voltooi les</button><div class="row" style="margin-top:12px"><button id="back">Terug naar theorie</button><button id="again">Toets opnieuw</button></div></div>`;
  $('klaar').onclick=voltooi;
  $('again').onclick=()=>{$('g2').hidden=true;$('g1').hidden=false;RESET();scrollTo({top:0})};
  $('back').onclick=()=>part(1);scrollTo({top:0});
}
