/* Tekenhulp voor de kamers. Elke functie geeft een stukje SVG als tekst terug.
   Tekenvlak: 800 x 640. Tekst nooit kleiner dan 24, anders is hij op een telefoon onleesbaar. */
const KAMERS={};
const R=(x,y,w,h,f,r=0,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" rx="${r}" ${e}/>`;
const P=(d,f='none',e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const L=(a,b,c,d,s='#3A3631',w=3,e='')=>`<path d="M${a} ${b}L${c} ${d}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" fill="none" ${e}/>`;
const C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const E=(x,y,a,b,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const T=(x,y,t,z=26,f='#3A3631',e='text-anchor="middle"')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${f}" ${e}>${t}</text>`;
const G=(s,e='')=>`<g ${e}>${s}</g>`;
const rij=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const schaduw=(x,y,a,b=9)=>E(x,y,a,b,'#2A2118','opacity=".16"');
/* maatlijn met label in een vlakje; k = kleur */
const M=(x1,y1,x2,y2,t,k='#3A3631')=>{
  const h=y1===y2,mx=(x1+x2)/2,my=(y1+y2)/2,b=t.length*13+18;
  const s=h?`M${x1} ${y1-9}v18M${x2} ${y2-9}v18`:`M${x1-9} ${y1}h18M${x2-9} ${y2}h18`;
  return P(`M${x1} ${y1}L${x2} ${y2}${s}`,'none',`stroke="${k}" stroke-width="3"`)+
    R(mx-b/2,my-17,b,34,'#FFFDF8',8,`stroke="${k}" stroke-width="1.5"`)+T(mx,my+9,t,25,k)};
const plant=(x,y,s=1,pot='#C9BBA5')=>G(
  [[-34,-92,-30],[-16,-122,-12],[6,-132,6],[26,-112,20],[42,-84,38]].map(([a,b,c],i)=>
    P(`M0 -34Q${a*.3} ${b*.7} ${a} ${b}`,'none','stroke="#5B7361" stroke-width="3"')+
    P(`M${a} ${b-26}C${a+17} ${b-10} ${a+15} ${b+16} ${a} ${b+28}C${a-15} ${b+16} ${a-17} ${b-10} ${a} ${b-26}Z`,i%2?'#6F8A75':'#5B7361',`transform="rotate(${c} ${a} ${b})"`)).join('')+
  P('M-24 -36H24L18 0H-18Z',pot)+R(-27,-42,54,10,pot,3),`transform="translate(${x} ${y}) scale(${s})"`);
/* raam met uitzicht: lucht, heuvel, kozijn */
const raam=(x,y,w,h,lucht='#CFE0E6',grond='#A9BBA0',k='#FBF8F2')=>R(x-8,y-8,w+16,h+16,k,3)+R(x,y,w,h,lucht)+
  P(`M${x} ${y+h*.72}Q${x+w*.35} ${y+h*.55} ${x+w*.62} ${y+h*.7}T${x+w} ${y+h*.64}V${y+h}H${x}Z`,grond)+
  R(x+w/2-4,y,8,h,k)+R(x-14,y+h+6,w+28,10,k,2);
const gordijn=(x,y,w,h,f,d)=>P(`M${x} ${y}H${x+w}L${x+w+3} ${y+h}H${x-3}Z`,f)+rij(Math.round(w/13)-1,i=>L(x+13*(i+1),y+3,x+13*(i+1)+1,y+h-3,d,2,'opacity=".55"'));
/* bank van voren: x,y = linksonder op de vloer */
const bank=(x,y,w,f,d,p='#6B5138')=>schaduw(x+w/2,y+2,w/2+6)+R(x+22,y-16,9,16,p)+R(x+w-31,y-16,9,16,p)+
  R(x+12,y-126,w-24,82,f,16)+rij(2,i=>R(x+32+i*(w-64)/2,y-120,(w-64)/2-3,66,f,12,`stroke="${d}" stroke-width="2"`))+
  R(x+24,y-66,w-48,34,f,9,`stroke="${d}" stroke-width="2"`)+R(x+10,y-38,w-20,24,d,7)+
  R(x,y-94,34,80,f,13,`stroke="${d}" stroke-width="2"`)+R(x+w-34,y-94,34,80,f,13,`stroke="${d}" stroke-width="2"`);
const kussen=(x,y,s,f,e='')=>G(P(`M${-s} ${-s}Q0 ${-s*.86} ${s} ${-s}Q${s*.86} 0 ${s} ${s}Q0 ${s*.86} ${-s} ${s}Q${-s*.86} 0 ${-s} ${-s}Z`,f)+e,`transform="translate(${x} ${y})"`);
/* planken vloer in lichte diepte */
const vloer=(y,f='#C8A47A',d='#A9855C')=>R(0,y,800,640-y,f)+rij(4,i=>{const z=y+(640-y)*[.14,.33,.58,.86][i];return L(0,z,800,z,d,1.6,'opacity=".6"')})+
  rij(14,i=>{const b=[0,.14,.33,.58,.86,1],k=i%5,x=(i*173+k*60)%800;return L(x,y+(640-y)*b[k],x-4,y+(640-y)*b[k+1],d,1.6,'opacity=".6"')});
const plint=(y,f='#FBF8F2',a=0,b=800)=>R(a,y-14,b-a,14,f)+L(a,y-14,b,y-14,'#00000022',1.5);
