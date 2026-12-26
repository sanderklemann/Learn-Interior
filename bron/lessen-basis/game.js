/* ---------- spelmotor voor de basisdomeinen (EP, OT, MR) ----------
   Elke ronde heeft een type t:
   opts  : vis (svg/html) + knoppen o[], juiste index a
   ab    : twee figuren A en B (svg-strings), ans 'a'|'b'|'n', optioneel n (label derde knop)
   slide : draw(v) geeft svg, min,max,step,start, target, tol, unit, fmt(v)
   tap   : svg met elementen data-o="id", ok = id of [ids]
   order : items[] in juiste volgorde; worden geschud getoond, tik in volgorde
   Alle rondes hebben q (vraag) en why (uitleg). */
let GR=[],gi=0,ggood=0;
function game(R){GR=R;gi=0;ggood=0;gload()}
function gload(){
  const r=GR[gi];
  $('s1').textContent=`Ronde ${gi+1} van ${GR.length}`;
  $('q1').innerHTML=r.q;$('r1').hidden=true;
  const b=$('gb');b.innerHTML='';
  GT[r.t||'opts'](b,r,gdone);
}
function gdone(ok,extra){
  const r=GR[gi];if(ok)ggood++;
  $('r1').innerHTML=`<b class="big" style="color:${ok?'var(--acc)':'var(--terra)'}">${ok?'Goed':'Net niet'}</b>${extra||''}<p>${r.why}</p><div class="row" style="margin-top:10px"><button class="go" id="n1">${gi<GR.length-1?'Volgende ronde':'Naar de begripsvragen'}</button></div>`;
  $('r1').hidden=false;
  $('n1').onclick=()=>{if(gi<GR.length-1){gi++;gload();scrollTo({top:0})}else startQ()};
}
function lock(bs,right,picked){bs.forEach((y,j)=>{y.disabled=true;y.style.opacity=1;if(j==right)y.classList.add('right');else if(y==picked)y.classList.add('wrong')})}
const GT={
  opts(b,r,cb){
    b.innerHTML=(r.vis?`<div class="fig">${r.vis}</div>`:'')+(r.card?`<div class="card">${r.card}</div>`:'')+`<div class="opts${r.o.length<=3&&r.o.every(x=>x.length<22)?' three':''}">${husel(r.o).map(i=>`<button data-i="${i}">${r.o[i]}</button>`).join('')}</div>`;
    const bs=[...b.querySelectorAll('.opts button')];
    bs.forEach(x=>x.onclick=()=>{lock(bs,bs.findIndex(y=>+y.dataset.i==r.a),x);cb(+x.dataset.i==r.a)});
  },
  ab(b,r,cb){
    const sw=Math.random()<.5,A=sw?r.B:r.A,B=sw?r.A:r.B,right=r.ans=='n'?'n':((r.ans=='a')!=sw?'a':'b');
    const ks=[['a','A'],['b','B']];if(r.n)ks.push(['n',r.n]);
    b.innerHTML=`<div class="ab"><figure>${A}<figcaption>A</figcaption></figure><figure>${B}<figcaption>B</figcaption></figure></div><div class="opts three">${ks.map(([k,t])=>`<button data-k="${k}">${t}</button>`).join('')}</div>`;
    const bs=[...b.querySelectorAll('.opts button')];
    bs.forEach(x=>x.onclick=()=>{lock(bs,ks.findIndex(k=>k[0]==right),x);cb(x.dataset.k==right)});
  },
  slide(b,r,cb){
    const f=r.fmt||(v=>v+' '+(r.unit||''));
    b.innerHTML=`<div class="fig" id="sv">${r.draw(r.start)}</div><p class="val" id="sval">${f(r.start)}</p><input type="range" id="sr" min="${r.min}" max="${r.max}" step="${r.step}" value="${r.start}" aria-label="schuif"><div class="row" style="justify-content:flex-end"><button class="go" id="sok">Kies deze waarde</button></div>`;
    const s=$('sr');
    s.oninput=()=>{const v=+s.value;$('sv').innerHTML=r.draw(v);$('sval').textContent=f(v)};
    $('sok').onclick=()=>{const v=+s.value,ok=Math.abs(v-r.target)<=r.tol;s.disabled=true;$('sok').disabled=true;
      $('sv').innerHTML=r.draw(v,r.target);
      cb(ok,`<p>Jouw keuze: <b>${f(v)}</b> · richtwaarde: <b>${r.show||f(r.target)}</b></p>`)};
  },
  tap(b,r,cb){
    b.innerHTML=`<div class="fig tapfig">${r.svg}</div>`;
    const ok=[].concat(r.ok),els=[...b.querySelectorAll('[data-o]')];let done=false;
    els.forEach(e=>{e.style.cursor='pointer';e.onclick=()=>{if(done)return;done=true;
      const good=ok.includes(e.dataset.o);
      els.forEach(x=>{if(ok.includes(x.dataset.o))x.classList.add('isok');else if(x==e)x.classList.add('isno')});
      cb(good)}});
  },
  order(b,r,cb){
    const idx=shuf(r.items.map((_,i)=>i));let seq=[];
    b.innerHTML=`<p class="sub" style="margin:0 0 8px">Tik de stappen aan in de goede volgorde. Tik nog een keer om terug te nemen.</p><div class="opts" id="ol">${idx.map(i=>`<button data-i="${i}"><span class="num"></span>${r.items[i]}</button>`).join('')}</div><div class="row" style="justify-content:flex-end;margin-top:10px"><button class="go" id="ook" disabled>Controleer</button></div>`;
    const bs=[...b.querySelectorAll('#ol button')];
    const paint=()=>{bs.forEach(x=>{const p=seq.indexOf(+x.dataset.i);x.querySelector('.num').textContent=p<0?'':(p+1)+'.';x.classList.toggle('on2',p>=0)});$('ook').disabled=seq.length<r.items.length};
    bs.forEach(x=>x.onclick=()=>{const i=+x.dataset.i,p=seq.indexOf(i);if(p<0)seq.push(i);else seq.splice(p,1);paint()});
    $('ook').onclick=()=>{bs.forEach(x=>x.disabled=true);$('ook').disabled=true;
      const good=seq.every((v,k)=>v==k);
      bs.forEach(x=>{const i=+x.dataset.i;x.style.opacity=1;x.classList.add(seq.indexOf(i)==i?'right':'wrong')});
      cb(good,good?'':`<p>De goede volgorde:</p><ol>${r.items.map(t=>`<li>${t}</li>`).join('')}</ol>`)};
  }
};
