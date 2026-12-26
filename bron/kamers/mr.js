/* Mens en ruimte: keuken in aanzicht, 1 cm = 1,75 eenheid, vloer op y=500 */
{const Y=500,h=c=>Y-c*1.75;
const blad=c=>R(26,h(c),236,10,'#4A4038',2)+R(32,h(c)+10,224,c*1.75-20,'#7D8F81')+rij(2,i=>R(38+i*110,h(c)+18,104,c*1.75-38,'#8C9E90',3)+R(74+i*110,h(c)+26,32,5,'#3A3631',2))+R(36,Y-10,216,10,'#3A3631');
const arm=c=>P(`M140 ${h(148)}L128 ${h(114)}L92 ${h(c)-6}`,'none','stroke="#B9775C" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"');
const borden=(y)=>rij(4,i=>E(204,y-4-i*6,30,4,i%2?'#E3DACA':'#FFFDF8','stroke="#8A7A66" stroke-width="1.2"'));
const stoel=z=>R(410,h(z),76,9,'#8A6744',3)+P(`M416 ${h(z)}L408 ${h(z+42)}H416L426 ${h(z)}Z`,'#75563A')+L(418,h(z)+8,414,Y,'#75563A',6)+L(478,h(z)+8,482,Y,'#75563A',6)+R(406,h(z+42),12,26,'#8A6744',4);
const deur=(b)=>{const w=b*1.4;return R(700-w/2-10,h(212),w+20,212*1.75,'#FBF8F2',2)+R(700-w/2,h(206),w,206*1.75,'#8B7B67',1)+P(`M${700-w/2} ${h(206)}L${700-w/2+30} ${h(196)}V${Y+14}L${700-w/2} ${Y}Z`,'#EDE4D3','stroke="#CFC2AC" stroke-width="2"')};
KAMERS.MR={t:'De keuken voor iedereen',i:'De kok is 1,80 m, met een ellebooghoogte van 114 cm. De huisgenoot is 1,60 m. Er komt vaak iemand op bezoek in een rolstoel.',
lagen:[
 R(0,0,800,Y,'#EDE6DA')+R(0,0,800,46,'#FAF7F1')+R(0,Y,800,140,'#CFC3B0')+rij(3,i=>L(0,Y+[28,66,112][i],800,Y+[28,66,112][i],'#B5A78F',1.6))+rij(9,i=>L(i*110-20,Y,i*140-160,640,'#B5A78F',1.6))+plint(Y),
 [172,200,228].map(c=>R(30,h(c),234,8,'#A98258',2)).join(''),
 rij(3,i=>C(56+i*28,h(172)-13,12,['#C86D51','#5C6F62','#D9A441'][i]))+R(150,h(200)-30,30,30,'#C9BBA5',4),
 {id:'borden',f:borden(h(228)),g:borden(h(172))+R(180,h(228)-34,50,34,'#C9BBA5',4)},
 {id:'blad',f:blad(90)+R(66,h(90)-6,60,6,'#C99B63',2),g:blad(101)+R(66,h(101)-6,60,6,'#C99B63',2)},
 {id:'oven',g:R(278,h(212),104,212*1.75,'#7D8F81',3)+R(286,h(208),88,58*1.75,'#8C9E90',3)+R(286,h(148),88,60*1.75,'#2E2B28',4)+R(296,h(134),68,40*1.75,'#4C4742',3)+rij(3,i=>C(306+i*24,h(141),4.5,'#D9CDB8'))+R(296,h(132)-2,68,4,'#D9CDB8',2)+R(286,h(84),88,78*1.75,'#8C9E90',3)+R(286,Y-9,88,9,'#3A3631')},
 G(schaduw(158,Y+4,40,6)+P(`M140 ${h(92)}L138 ${Y}H156L160 ${h(70)}L166 ${Y}H184L178 ${h(92)}Z`,'#4F5E6B')+P(`M134 ${h(150)}Q158 ${h(158)} 180 ${h(150)}L182 ${h(88)}H136Z`,'#E1D3BA')+R(151,h(160),16,18,'#B9775C')+E(159,h(168),20,24,'#B9775C')+P(`M138 ${h(168)}Q138 ${h(184)} 160 ${h(182)}Q184 ${h(180)} 181 ${h(160)}Q174 ${h(172)} 158 ${h(172)}Q144 ${h(172)} 138 ${h(168)}Z`,'#4A3426')+arm(101)),
 {id:'schak',g:R(604,h(94),22,34,'#FFFDF8',4,'stroke="#A99C86" stroke-width="2"')+R(610,h(90),10,12,'#CFC4B0',2)},
 {id:'deur',f:deur(75),g:deur(88)},
 {id:'klink',g:P(`M664 ${h(100)}h34`,'none','stroke="#3A3631" stroke-width="8" stroke-linecap="round"')+C(664,h(100),7,'#3A3631')},
 schaduw(494,Y+4,88,8)+R(470,h(75),112,11,'#A97F53',3)+L(486,h(75)+10,482,Y,'#75563A',8)+L(568,h(75)+10,572,Y,'#75563A',8),
 {id:'stoel',f:stoel(56),g:stoel(47)},
 {id:'draai',g:E(420,580,176,42,'#5C6F62','opacity=".16"')+E(420,580,176,42,'none','stroke="#5C6F62" stroke-width="4" stroke-dasharray="12 9"')+M(244,580,596,580,'150 cm','#3E4C42')}
],
d:[
 {id:'blad',x:62,y:400,n:'Hoogte van het aanrecht',zie:'Het werkblad is 90 cm hoog. De elleboog van de kok zit op 114 cm.',les:'MR2',
  w:'Negentig centimeter is de standaard, maar een betere maat is ellebooghoogte min 10 tot 15 cm. Voor deze kok is dat 99 tot 104 cm.',na:'Het werkblad is nu 101 cm hoog.'},
 {id:'borden',x:272,y:84,n:'Dagelijkse borden',zie:'De borden voor elke dag staan op de bovenste plank, op 228 cm hoogte.',les:'MR1',
  w:'Bij reiken ontwerp je voor de kleinste gebruiker. Wat je dagelijks nodig hebt, hoort op de eerste plank of in een la onder het werkblad.',na:'De borden staan nu op de onderste plank.'},
 {id:'stoel',x:440,y:374,n:'Stoel aan de eettafel',zie:'De zitting is 56 cm hoog. Het tafelblad is 75 cm hoog.',les:'MR2',
  w:'Tussen zitting en blad hoort 24 tot 30 cm ruimte. Hier is dat 19 cm, dus je benen zitten klem. Een eetkamerstoel is meestal 45 tot 48 cm hoog.',na:'De zitting is nu 47 cm hoog. Er blijft 28 cm over.'},
 {id:'deur',x:710,y:170,n:'Breedte van de deur',zie:'De vrije doorgang is 75 cm.',les:'MR4',
  w:'Voor een rolstoel is een vrije doorgang van 85 cm nodig. Daar hoort een deurblad van ongeveer 93 cm bij, want een open deur steekt zelf in de opening.',na:'De vrije doorgang is nu ruim 85 cm.'},
 {id:'oven',x:330,y:290,ok:1,n:'Oven in de hoge kast',zie:'De bovenkant van de oven zit ongeveer op schouderhoogte van de kok.',les:'MR2',
  w:'Dat adviseert keukenfabrikant Neff voor een oven in een hoge kast. Je hoeft dan niet te bukken.'},
 {id:'schak',x:590,y:330,ok:1,n:'Lichtschakelaar',zie:'De schakelaar zit op 85 tot 90 cm hoogte en ruim 50 cm uit de hoek.',les:'MR4',
  w:'Vanuit een rolstoel reik je minder hoog en minder diep. Een hoogte van 80 tot 90 cm, minstens 50 cm uit de hoek, is voor iedereen bereikbaar.'},
 {id:'klink',x:706,y:326,ok:1,n:'Deurkruk',zie:'De deur heeft een hendel in plaats van een ronde knop.',les:'MR4',
  w:'Een hendel vraagt minder kracht dan een draaiknop. Dat past bij het zesde principe van universeel ontwerp: weinig fysieke inspanning.'},
 {id:'draai',x:540,y:606,ok:1,n:'Vrije vloer',zie:'Midden in de keuken is een cirkel van 150 cm vrij.',les:'MR4',
  w:'Een rolstoel heeft een draairuimte met een doorsnede van 150 cm nodig.'}
]};}
