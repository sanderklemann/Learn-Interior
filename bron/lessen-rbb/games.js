/* ---------- plattegrond-tekenhulp (eenheden: cm) ---------- */
const PL={
  room:(x,y,w,h,t,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" class="rm${c?' '+c:''}"/>`+(t?`<text x="${x+w/2}" y="${y+h/2}" class="rt">${t}</text>`:''),
  f:(x,y,w,h,t,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" class="fu${c?' '+c:''}"/>`+(t?`<text x="${x+w/2}" y="${y+h/2}" class="ft">${t}</text>`:''),
  wall:(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" class="${c||'wl'}"/>`,
  door:(x,y,r,a)=>`<g transform="translate(${x} ${y}) rotate(${a||0})"><rect x="2" y="-6" width="${r-4}" height="12" class="gap"/><path d="M0 0 L0 ${-r} M${r} 0 A${r} ${r} 0 0 0 0 ${-r}" class="dr"/></g>`,
  dim:(x1,y1,x2,y2,t)=>{const mx=(x1+x2)/2,my=(y1+y2)/2,v=x1==x2;return `<g class="dm"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><line x1="${x1-(v?12:0)}" y1="${y1-(v?0:12)}" x2="${x1+(v?12:0)}" y2="${y1+(v?0:12)}"/><line x1="${x2-(v?12:0)}" y1="${y2-(v?0:12)}" x2="${x2+(v?12:0)}" y2="${y2+(v?0:12)}"/><text x="${mx+(v?14:0)}" y="${my-(v?0:10)}" ${v?'text-anchor="start"':''}>${t}</text></g>`},
  txt:(x,y,t,c)=>`<text x="${x}" y="${y}" class="${c||'rt'}">${t}</text>`,
  hit:(id,inner)=>`<g data-o="${id}" class="ho">${inner}</g>`,
  svg:(vb,inner,c)=>`<svg class="room plan${c?' '+c:''}" viewBox="${vb}" style="font-size:${(26*(+vb.split(/\s+/)[2])/860).toFixed(1)}px">${inner}</svg>`
};

/* ---------- spel 1: tik aan op een tekening ---------- */
function tapRounds(el,R,done){
  let i=0,good=0;
  function load(){
    const r=R[i];
    el.innerHTML=`<p class="step" style="margin:0 0 6px">Ronde ${i+1} van ${R.length} · tik aan</p><p class="qq">${r.q}</p>${PL.svg(r.vb,r.svg)}<div class="res" hidden></div>`;
    el.querySelectorAll('[data-o]').forEach(g=>g.onclick=()=>pick(g.dataset.o));
  }
  function pick(o){
    const r=R[i],ok=[].concat(r.a).includes(o);if(ok)good++;
    el.querySelectorAll('[data-o]').forEach(g=>{g.onclick=null;g.classList.add('off');if([].concat(r.a).includes(g.dataset.o))g.classList.add('isok');else if(g.dataset.o==o)g.classList.add('isno')});
    const res=el.querySelector('.res');
    res.innerHTML=`<b class="big" style="color:${ok?'var(--acc)':'var(--terra)'}">${ok?'Goed':'Net niet'}</b>${!ok&&r.w&&r.w[o]?`<p>${r.w[o]}</p>`:''}<p>${r.why}</p><div class="row" style="margin-top:10px"><button class="go" id="next1">${i<R.length-1?'Volgende ronde':'Verder'}</button></div>`;
    res.hidden=false;
    el.querySelector('#next1').onclick=()=>{if(i<R.length-1){i++;load();scrollTo({top:el.offsetTop-10})}else done(good,R.length)};
  }
  load();
}

/* ---------- spel 2: één grote schuif ---------- */
function slideRounds(el,R,done){
  let i=0,good=0;
  function load(){
    const r=R[i],f=r.fmt||(v=>v+' cm');
    el.innerHTML=`<p class="step" style="margin:0 0 6px">Ronde ${i+1} van ${R.length} · schuif en controleer</p><p class="qq">${r.q}</p><div class="sv"></div><p class="val"></p><div class="slide"><input type="range" min="${r.min}" max="${r.max}" step="${r.step||1}" value="${r.v0}" aria-label="${r.lab||'waarde'}"></div><div class="row"><button class="go" id="chk">Controleer</button></div><div class="res" hidden></div>`;
    const s=el.querySelector('input'),sv=el.querySelector('.sv'),val=el.querySelector('.val');
    const draw=()=>{sv.innerHTML=PL.svg(r.vb,r.draw(+s.value));val.textContent=(r.lab?r.lab+': ':'')+f(+s.value)};
    s.oninput=draw;draw();
    el.querySelector('#chk').onclick=()=>{
      const v=+s.value,ok=v>=r.ok[0]&&v<=r.ok[1];if(ok)good++;
      s.disabled=true;el.querySelector('#chk').disabled=true;
      const res=el.querySelector('.res');
      res.innerHTML=`<b class="big" style="color:${ok?'var(--acc)':'var(--terra)'}">${ok?'Goed':(v<r.ok[0]?(r.lo||'Te krap'):(r.hi||'Te ruim'))}</b><p>Jouw keuze: ${f(v)}. Goed is ${f(r.ok[0])}${r.ok[1]!=r.ok[0]?' tot '+f(r.ok[1]):''}.</p><p>${r.why}</p><div class="row" style="margin-top:10px"><button class="go" id="next1">${i<R.length-1?'Volgende ronde':'Verder'}</button></div>`;
      res.hidden=false;
      el.querySelector('#next1').onclick=()=>{if(i<R.length-1){i++;load()}else done(good,R.length)};
    };
  }
  load();
}

/* ---------- spel 3: kaarten vegen, dan verder ---------- */
function cardRounds(el,items,labels,done){cards(el,items,labels,done)}

/* ---------- reeks spellen achter elkaar ---------- */
function chain(el,parts,onEnd){
  let k=0,good=0,tot=0;
  function next(){
    if(k>=parts.length){onEnd(good,tot);return}
    const p=parts[k++];
    $('s1').textContent=p.title||'';
    p.run(el,(g,t)=>{good+=g;tot+=t;next()});
  }
  next();
}
