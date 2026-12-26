/* Materialen: keuken links, badkamer rechts, in aanzicht */
{const rnd=i=>(Math.sin(i*12.9898)*43758.5453%1+1)%1;
const ader=P('M34 312C80 306 90 322 130 314S190 308 230 318S290 308 330 314M60 326C100 318 140 330 170 322S250 330 300 322','none','stroke="#A9A9A8" stroke-width="2.5"');
const korrel=rij(110,i=>C(32+rnd(i+1)*308,308+rnd(i+300)*20,1.8+(i%3)*.6,['#2E2C2A','#A79C8E','#E8E2D8'][i%3]));
KAMERS.MA={t:'De keuken en de badkamer',i:'Links wordt elke dag gekookt, rechts elke dag gedoucht. Past elk materiaal bij zijn plek?',
lagen:[
 R(0,0,430,456,'#DDE3DA')+R(430,0,370,456,'#EEF0EC'),
 {id:'verf',g:R(0,60,430,396,'#DDE3DA')+P('M20 220L120 90H150L50 220ZM330 220L400 120H416L346 220Z','#fff','opacity=".35"')},
 {id:'plafond',g:R(0,0,800,60,'#F7F4EC')+L(0,60,800,60,'#D9D2C2',3)},
 {id:'dak',f:P('M120 6H300L316 54H104Z','#8A7A66')+P('M130 11H290L303 49H117Z','#BFD9E2')+P('M170 11L156 49M190 11L176 49','none','stroke="#fff" stroke-width="5" opacity=".7"'),
  g:P('M120 6H300L316 54H104Z','#8A7A66')+P('M130 11H290L303 49H117Z','#A9CAD6')+P('M127 20H293M122 34H298','none','stroke="#5E8593" stroke-width="3"')},
 vloer(456,'#C9BFAE','#A89C88')+R(430,456,370,184,'#C9BFAE'),
 {id:'vloer',f:R(430,456,370,184,'#8E9B74')+rij(110,i=>E(0,0,5+rnd(i+90)*8,2.6,i%2?'#A3AF88':'#7B8863',`transform="translate(${(442+rnd(i+1)*350).toFixed(1)} ${(462+rnd(i+500)*172).toFixed(1)}) rotate(${(rnd(i+50)*50-25).toFixed(0)})"`)),
  g:R(430,456,370,184,'#B9BCB8')+[484,522,574].map(y=>L(430,y,800,y,'#8F938F',3)).join('')+rij(6,i=>L(462+i*62,456,430+i*78,640,'#8F938F',3))},
 raam(296,120,96,130),
 {id:'gordijn',f:G(gordijn(262,104,36,206,'#D7B27C','#B58E58')+P('M262 104H298L299 200Q280 230 261 190Z','#F3E3C2','opacity=".75"'))+G(gordijn(392,104,32,206,'#D7B27C','#B58E58')+P('M392 104H424V190Q408 226 392 196Z','#F3E3C2','opacity=".75"')),
  g:gordijn(262,104,36,206,'#C48A55','#9C6637')+gordijn(392,104,32,206,'#C48A55','#9C6637')},
 L(254,102,428,102,'#6B5138',5),C(402,86,0,'none')+G(C(0,0,15,'#F0B94A')+rij(8,i=>L(0,-20,0,-27,'#F0B94A',4,`transform="rotate(${i*45})"`)),'transform="translate(368 150)"'),
 R(34,332,304,120,'#7D8F81')+rij(3,i=>R(40+i*100,340,94,104,'#8C9E90',3)+R(72+i*100,348,30,5,'#3A3631',2))+R(38,452,296,10,'#3A3631'),
 {id:'blad',f:R(26,304,320,28,'#F4F3F0',3,'stroke="#C9C8C4" stroke-width="1.5"')+ader+E(150,308,30,4,'#CFCFCB'),g:R(26,304,320,28,'#6B655E',3)+korrel},
 P('M60 304V268H116V304Z','#3A3631')+R(52,264,72,8,'#3A3631',3)+R(196,296,66,8,'#C99B63',2)+C(214,288,10,'#F2D04A')+P('M232 296A12 12 0 0 1 256 296Z','#F2D04A'),
 schaduw(384,610,40,7)+L(362,520,356,608,'#75563A',6)+L(406,520,412,608,'#75563A',6)+R(352,510,64,10,'#8A6744',4)+R(354,424,10,90,'#75563A',4)+R(404,424,10,90,'#75563A',4)+R(354,430,60,12,'#8A6744',4),
 {id:'kussen',g:kussen(384,484,25,'#C86D51')},
 R(424,60,14,396,'#FBF8F2')+R(424,456,14,184,'#B5A78F'),
 R(440,60,360,396,'#E7EBE6')+rij(7,i=>L(440,110+i*50,800,110+i*50,'#CDD4CC',2))+rij(7,i=>L(490+i*50,60,490+i*50,456,'#CDD4CC',2)),
 R(468,330,130,50,'#FFFDF8',8,'stroke="#C9C8C4" stroke-width="2"')+R(480,380,106,72,'#A97F53',3)+L(533,380,533,452,'#8A6744',2.5)+P('M533 330V304H550','none','stroke="#8A8A86" stroke-width="7"')+R(484,160,98,130,'#CFDDE0',8,'stroke="#A97F53" stroke-width="6"'),
 P('M770 130V112H716','none','stroke="#8A8A86" stroke-width="7"')+P('M694 112H738L746 124H686Z','#8A8A86')+rij(5,i=>L(696+i*10,132,692+i*12,176,'#9FC3D2',3,'stroke-dasharray="8 8"')),
 {id:'wand',g:R(640,100,12,360,'#8FB6C2',2)+R(652,100,140,360,'#BFDCE4',0,'opacity=".42"')+P('M672 440L760 130M700 440L776 172','none','stroke="#fff" stroke-width="7" opacity=".65"')+R(634,240,8,60,'#6E6A64',3)}
],
d:[
 {id:'blad',x:150,y:318,n:'Aanrechtblad',zie:'Gepolijst marmer. Er wordt elke dag met citroen en azijn gekookt.',les:'MA4',
  w:'Marmer bevat kalk en kalk reageert met zuur. Citroensap laat een doffe vlek achter, die op een gepolijst oppervlak extra opvalt. Impregneren helpt daar niet tegen.',na:'Het blad is nu van graniet. Dat kan tegen zuur.'},
 {id:'gordijn',x:280,y:200,n:'Gordijnen',zie:'Gordijnen van viscose voor een raam op het zuiden.',les:'MA6',
  w:'Viscose wordt door zonlicht aangetast en is van zichzelf al zwak. Kies voor een zonnige plek een andere vezel met een hoge lichtechtheid.',na:'De nieuwe stof is van polyester met lichtechtheid 7.'},
 {id:'vloer',x:560,y:560,n:'Badkamervloer',zie:'Op de vloer van de badkamer ligt linoleum.',les:'MA3',
  w:'Linoleum wordt afgeraden in badkamers, omdat het slechter tegen water kan. Tegels of pvc passen beter. Bij tegels is porselein met een antislipafwerking geschikt voor een natte vloer (les MA5).',na:'Er liggen nu porseleinen tegels met antislip.'},
 {id:'dak',x:210,y:34,n:'Dakraam',zie:'Boven het aanrecht zit een dakraam met één plaat gehard glas.',les:'MA5',
  w:'Gehard glas valt bij breuk in kleine korrels naar beneden. Gelaagd glas blijft aan de folie hangen. Daarom kies je boven je hoofd gelaagd glas.',na:'Het dakraam heeft nu gelaagd glas.'},
 {id:'wand',x:716,y:290,ok:1,n:'Douchewand',zie:'De wand is van gehard glas. De gaten zijn in de fabriek geboord.',les:'MA5',
  w:'Gehard glas is ongeveer vier keer sterker dan gewoon glas en breekt in kleine korrels. Na het harden kun je er niet meer in boren, dus dat moet vooraf.'},
 {id:'verf',x:80,y:180,ok:1,n:'Keukenwand',zie:'De wand is geverfd in halfglans.',les:'MA7',
  w:'Halfglans is makkelijk schoon te maken. Daarom past het in keukens, in badkamers en op kozijnen.'},
 {id:'plafond',x:620,y:34,ok:1,n:'Plafond',zie:'Het plafond is oud en iets oneffen. Het is mat geverfd.',les:'MA7',
  w:'Hoe matter de verf, hoe beter hij oneffenheden verbergt. Een plafond raak je niet aan, dus dat mat gevoeliger is voor vlekken, is daar geen probleem.'},
 {id:'kussen',x:384,y:484,ok:1,n:'Kussen op de stoel',zie:'Een sierkussen met een Martindale-score van 12.000 toeren.',les:'MA6',
  w:'Voor een sierkussen of een zelden gebruikte stoel volstaan 10.000 tot 15.000 toeren. Een bank die je elke dag gebruikt, vraagt 15.000 tot 30.000.'}
]};}
