/* Bouwkunde: doorsnede van een rijwoning uit 1998 met verbouwplan */
{const K='#B9B3A8',KZ='#D9D3C6',I='#3A3631';
const plaat=y=>R(92,y,624,30,K,0,`stroke="${I}" stroke-width="2"`)+L(94,y+10,714,y+10,'#9A948A',1.5)+L(94,y+20,714,y+20,'#9A948A',1.5);
const gevel=(x,s)=>R(s>0?x:x+34,110,24,410,KZ,0,`stroke="${I}" stroke-width="2"`)+R(s>0?x-34:x+68,110,20,410,'#B9775C',0,`stroke="${I}" stroke-width="2"`)+rij(13,i=>L(s>0?x-34:x+68,136+i*30,s>0?x-14:x+88,136+i*30,'#8F5640',1.5));
const lens=(s)=>C(612,412,82,'#FFFDF8',`stroke="${I}" stroke-width="5"`)+`<clipPath id="ln"><circle cx="612" cy="412" r="79"/></clipPath>`+G(R(520,376,190,74,K)+[552,612,672].map(x=>C(x,413,22,'#FFFDF8',`stroke="${I}" stroke-width="2"`)).join('')+[582,642].map(x=>C(x,438,5,'#A4472B')+C(x-7,438,3,'#A4472B')).join('')+s,'clip-path="url(#ln)"');
const mw=(vol)=>R(300,119,9,157,'#FFFDF8',0,`stroke="${I}" stroke-width="2"`)+R(337,119,9,157,'#FFFDF8',0,`stroke="${I}" stroke-width="2"`)+(vol?R(292,119,8,157,'#EFE8DA',0,`stroke="${I}" stroke-width="2"`)+R(346,119,8,157,'#EFE8DA',0,`stroke="${I}" stroke-width="2"`)+R(310,121,26,153,'#E8C98F')+rij(8,i=>P(`M311 ${130+i*19}q12 13 24 0`,'none','stroke="#C79F58" stroke-width="2.5"')):'')+R(309,119,28,6,'#8E8B86')+R(309,270,28,6,'#8E8B86');
KAMERS.BW={t:'Het verbouwplan',i:'Een doorsnede van een rijwoning uit 1998. De bewoners willen beneden meer ruimte en boven een stille werkkamer.',
lagen:[
 R(0,0,800,530,'#E6EDEE')+R(0,520,800,120,'#A8927A')+rij(40,i=>C((i*97)%800,540+(i*41)%96,2.5,'#8A755E')),
 R(108,110,592,410,'#F6F1E7'),
 P('M400 14L64 118H736Z','#C9B79C',`stroke="${I}" stroke-width="3"`)+P('M400 14L44 126L52 134L400 30L748 134L756 126Z','#8F5640'),
 {id:'fund',g:R(68,520,60,28,K,0,`stroke="${I}" stroke-width="2"`)+R(52,548,92,24,K,0,`stroke="${I}" stroke-width="2"`)+R(384,520,32,28,K,0,`stroke="${I}" stroke-width="2"`)+R(358,548,84,24,K,0,`stroke="${I}" stroke-width="2"`)+R(672,520,60,28,K,0,`stroke="${I}" stroke-width="2"`)+R(656,548,92,24,K,0,`stroke="${I}" stroke-width="2"`)+[98,400,702].map(x=>P(`M${x} 580V616M${x-10} 604L${x} 618L${x+10} 604`,'none','stroke="#FFFDF8" stroke-width="5"')).join('')},
 {id:'gevel',g:gevel(92,1)+gevel(658,-1)},
 {id:'plaat',g:plaat(290)+P('M132 342H246M148 332L130 342L148 352M230 332L248 342L230 352','none','stroke="#5C6F62" stroke-width="5"')},
 {id:'zwevend',f:R(116,276,276,12,'#A97F53',0,`stroke="${I}" stroke-width="1.5"`)+R(408,276,284,12,'#A97F53',0,`stroke="${I}" stroke-width="1.5"`),
  g:R(116,284,568,6,'#E8C98F')+R(126,272,258,12,'#A97F53',0,`stroke="${I}" stroke-width="1.5"`)+R(416,272,258,12,'#A97F53',0,`stroke="${I}" stroke-width="1.5"`)+[117,386,409,677].map(x=>R(x,250,7,20,'#FFFDF8',0,`stroke="${I}" stroke-width="1.5"`)).join('')},
 R(392,118,16,172,KZ,0,`stroke="${I}" stroke-width="2"`),
 {id:'stil',f:mw(0),g:mw(1)},
 G(R(196,226,86,8,'#8A6744')+L(204,234,204,272,'#6B5138',4)+L(274,234,274,272,'#6B5138',4)+R(224,196,38,26,I,3)+R(240,222,6,5,I)),
 R(116,512,276,8,'#C9BFAE')+R(408,512,276,8,'#C9BFAE'),
 {id:'wand',f:R(388,320,24,200,'#A4472B',0,'opacity=".18"')+R(388,320,24,200,'none',0,'stroke="#A4472B" stroke-width="4" stroke-dasharray="12 8"')+P('M376 392L424 440M424 392L376 440','none','stroke="#A4472B" stroke-width="7" stroke-linecap="round"'),
  g:R(262,320,264,22,'#5E6A72',0,`stroke="${I}" stroke-width="2"`)+L(264,326,524,326,I,2)+L(264,336,524,336,I,2)+R(262,342,16,178,'#5E6A72',0,`stroke="${I}" stroke-width="2"`)+R(510,342,16,178,'#5E6A72',0,`stroke="${I}" stroke-width="2"`)+[270,518].map(x=>R(x-14,520,28,20,K,0,`stroke="${I}" stroke-width="2"`)+R(x-32,540,64,20,K,0,`stroke="${I}" stroke-width="2"`)).join('')},
 L(640,322,630,334,I,4),
 {id:'gat',f:lens(R(636,448,13,-0,'none')+R(635,376,14,74,'#FFFDF8',0,'stroke="#3A3631" stroke-width="3"')),g:lens(R(605,430,14,22,'#FFFDF8',0,'stroke="#3A3631" stroke-width="3"'))}
],
d:[
 {id:'wand',x:400,y:470,n:'Wand beneden',zie:'Deze wand gaat eruit. Er staat een wand recht boven en een fundering recht onder. De vloer rust erop.',les:'BW2',
  w:'Alles wijst op een dragende wand. Haal je hem weg, dan moet de last een andere weg vinden, bijvoorbeeld via een balk op kolommen. Een constructeur moet dat beoordelen en berekenen.',na:'Een constructeur heeft een stalen balk op kolommen berekend, met fundering eronder.'},
 {id:'gat',x:612,y:350,n:'Gat voor een lamp',zie:'De uitvergroting toont de kanaalplaatvloer. Het gat is geboord in de dam tussen twee kanalen.',les:'BW5',
  w:'In de dammen zit de voorspanwapening, die de plaat zijn draagkracht geeft. Boor alleen in het hart van een kanaal, tot 25 mm.',na:'Het gat zit nu in het hart van een kanaal.'},
 {id:'stil',x:323,y:196,n:'Wand van de werkkamer',zie:'De nieuwe wand heeft één rij stijlen, aan elke kant één gipsplaat en een lege spouw. De kamer moet stil zijn.',les:'BW4',
  w:'Een enkele plaat met een lege spouw isoleert het minst. Dubbele platen, een met minerale wol gevulde spouw en afgedichte naden maken de wand stiller.',na:'De wand heeft nu dubbele platen en een gevulde spouw.'},
 {id:'zwevend',x:520,y:264,n:'Zwevende vloer boven',zie:'De houten vloer ligt direct op het beton en sluit strak aan op de wanden.',les:'BW5',
  w:'Een zwevende vloer hoort los te liggen: op een dempende laag en met een kier langs de wand. Anders gaan trillingen door en kan de vloer niet uitzetten.',na:'Er ligt nu een dempende laag onder. Langs de wand zit een kier achter de plint.'},
 {id:'gevel',x:92,y:220,ok:1,n:'Gevel',zie:'De gevel heeft twee lagen met een spouw. De vloer ligt op het binnenblad.',les:'BW4',
  w:'Bij een spouwmuur draagt het binnenblad meestal de vloeren. Het buitenblad houdt de regen tegen.'},
 {id:'plaat',x:190,y:306,ok:1,n:'Vloer van de verdieping',zie:'De pijl geeft de draagrichting aan. De plaat rust aan zijn uiteinden op wanden.',les:'BW2',
  w:'Een kanaalplaat overspant in één richting. De wanden aan het begin en het eind van de pijl dragen de vloer.'},
 {id:'fund',x:400,y:566,ok:1,n:'Fundering',zie:'Onder elke dragende wand ligt een fundering.',les:'BW1',
  w:'Het gewicht zoekt een weg naar beneden: van dak en vloeren via de wanden naar de fundering en de grond. Hier loopt die weg overal door.'},
 {id:'bouwjaar',x:676,y:166,ok:1,n:'Materiaal van de wanden',zie:'Bouwjaar 1998. Op de tekening staan wanden van kalkzandsteen en vloeren van beton.',les:'BW3',
  w:'Dat past bij de periode. Volgens RVO hebben veel rijwoningen uit 1992 tot 2005 wanden van kalkzandsteen. Het bouwjaar blijft een eerste verwachting; in het huis controleer je het.'}
]};}
