/* ---------- geluid: dezelfde stem met nagemaakte nagalm ---------- */
let AC=null,BUF=null,SRC=[];
async function voice(){
  if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();
  if(AC.state!='running')await AC.resume();
  if(!BUF){const b=Uint8Array.from(atob(STEM),c=>c.charCodeAt(0)).buffer;BUF=await AC.decodeAudioData(b)}
  return BUF;
}
function ir(rt){ // impulsrespons: ruis die in rt seconden 60 dB uitsterft
  const sr=AC.sampleRate,len=Math.round(Math.max(.15,rt*1.3)*sr),b=AC.createBuffer(2,len,sr);
  for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.exp(-6.91*i/sr/rt)}
  return b;
}
function stopAll(){SRC.forEach(s=>{try{s.stop()}catch(e){}});SRC=[]}
/* rt in s; o.low: galm vooral in lage tonen (hoog is geabsorbeerd); o.leak: geluid door een wand (alleen gedempt en zacht) */
async function play(rt,o={}){
  stopAll();
  try{
    const buf=await voice(),src=AC.createBufferSource();src.buffer=buf;
    let head=src;
    if(o.leak){const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=o.leak;src.connect(lp);head=lp}
    const out=AC.createGain();out.gain.value=o.vol||1;out.connect(AC.destination);
    const dry=AC.createGain();dry.gain.value=1;head.connect(dry);dry.connect(out);
    if(rt>0.05){
      const cv=AC.createConvolver();cv.buffer=ir(rt);
      const wet=AC.createGain();wet.gain.value=Math.min(1.6,.42*Math.sqrt(rt/.5));
      let w=head;
      if(o.low){const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=450;head.connect(lp);w=lp}
      w.connect(cv);cv.connect(wet);wet.connect(out);
    }
    src.start();SRC.push(src);
  }catch(e){console.warn('geluid niet beschikbaar',e)}
}
/* knoppen met data-rt afspelen */
function wirePlay(root){root.querySelectorAll('[data-rt]').forEach(b=>b.onclick=()=>{root.querySelectorAll('[data-rt]').forEach(x=>x.classList.remove('on'));b.classList.add('on');play(+b.dataset.rt,{low:b.dataset.low=='1',leak:+b.dataset.leak||0,vol:+b.dataset.vol||1})})}

/* ---------- spel: luister en kies ---------- */
function listenRounds(el,R,done){
  let i=0,good=0;
  function load(){
    const r=R[i];
    el.innerHTML=`<p class="step" style="margin:0 0 6px">Ronde ${i+1} van ${R.length} · luister en kies</p><p class="qq">${r.q}</p><div class="lamps">${r.play.map(p=>`<button class="play" data-rt="${p.rt}" data-low="${p.low?1:0}" data-leak="${p.leak||0}" data-vol="${p.vol||1}">▶ ${p.t}</button>`).join('')}</div><p class="step" style="margin:14px 0 4px">Jouw antwoord</p><div class="opts" id="lo">${r.o.map((t,k)=>`<button data-a="${k}">${t}</button>`).join('')}</div><div class="res" hidden></div>`;
    wirePlay(el);
    el.querySelectorAll('#lo button').forEach(b=>b.onclick=()=>{
      const k=+b.dataset.a,ok=k==r.a;if(ok)good++;stopAll();
      el.querySelectorAll('#lo button').forEach((x,j)=>{x.disabled=true;x.style.opacity=1;if(j==r.a)x.classList.add('right');else if(j==k)x.classList.add('wrong')});
      const res=el.querySelector('.res');
      res.innerHTML=`<b class="big" style="color:${ok?'var(--acc)':'var(--terra)'}">${ok?'Goed':'Net niet'}</b><p>${r.why}</p><div class="row" style="margin-top:10px"><button class="go" id="next1">${i<R.length-1?'Volgende ronde':'Verder'}</button></div>`;
      res.hidden=false;
      el.querySelector('#next1').onclick=()=>{if(i<R.length-1){i++;load()}else done(good,R.length)};
    });
  }
  load();
}
