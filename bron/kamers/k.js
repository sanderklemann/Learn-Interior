/* Kleur: lage kamer, wens is rustig en hoger */
{const WW='#F3ECDD';
const lamp=(x,f)=>L(x,77,x,186,'#3A3631',3)+P(`M${x-20} 186H${x+20}L${x+36} 226H${x-36}Z`,'#4A4038')+E(x,226,36,6,f);
KAMERS.K={t:'De lage kamer',i:'Het plafond is maar 2,35 m hoog. De bewoner wil een rustige kamer die zo hoog mogelijk oogt.',
lagen:[
 {id:'wand',f:R(0,0,400,456,'#1F6FB2')+R(400,0,400,456,'#EE7A22'),g:R(0,0,800,456,WW)},
 {id:'plafond',f:P('M0 0H800V74H0Z','#27313F')+R(0,70,800,7,'#1B222C'),g:P('M0 0H800V74H0Z','#FFFEFA')+R(0,70,800,7,'#E6E0D2')},
 vloer(456),
 {id:'hout',g:plint(456)+R(626,140,142,316,'#FBF8F2',2)+R(642,156,110,300,'#F1ECE0',2,'stroke="#D8D0BF" stroke-width="2"')+R(656,172,82,110,'none',2,'stroke="#D8D0BF" stroke-width="3"')+R(656,300,82,130,'none',2,'stroke="#D8D0BF" stroke-width="3"')+C(746,304,5,'#8A7A5C')},
 {id:'gordijn',g:raam(66,140,110,200)+L(20,108,222,108,'#6B5138',5)+gordijn(24,110,46,346,'#B8CBD6','#8FA8B7')+gordijn(172,110,46,346,'#B8CBD6','#8FA8B7')},
 {id:'staal',f:R(560,226,24,24,'#D9C7A8',0,'stroke="#fff" stroke-width="2"'),g:R(520,166,92,128,'#fff')+R(526,172,80,116,'#D9C7A8')},
 '<defs><radialGradient id="wm"><stop offset="0" stop-color="#FFC46B" stop-opacity=".95"/><stop offset="1" stop-color="#FFC46B" stop-opacity="0"/></radialGradient><radialGradient id="kl"><stop offset="0" stop-color="#E4F2FF"/><stop offset="1" stop-color="#CFE8FF" stop-opacity="0"/></radialGradient></defs>',
 {id:'lampen',f:C(290,232,112,'url(#wm)')+C(446,232,112,'url(#kl)')+lamp(290,'#FFE2AE')+lamp(446,'#F4FAFF'),g:C(290,232,112,'url(#wm)','opacity=".75"')+C(446,232,112,'url(#wm)','opacity=".75"')+lamp(290,'#FFE2AE')+lamp(446,'#FFE2AE')},
 {id:'kleed',g:P('M150 526H626L686 626H88Z','#DDD0B8')+P('M170 536H606L652 614H122Z','none','stroke="#CBBB9E" stroke-width="4"')},
 bank(228,520,344,'#4F7189','#3C5A70'),
 {id:'kussen',g:kussen(330,440,25,'#D9763A')}
],
d:[
 {id:'plafond',x:120,y:42,n:'Plafond',zie:'Het plafond is donker blauwgrijs geverfd.',les:'K9',
  w:'Een licht plafond laat een kamer hoger lijken dan een donker plafond. Het effect is gemeten en bescheiden: enkele centimeters. Voor deze wens is donker dus de verkeerde kant op.',na:'Het plafond is nu bijna wit, met een hoge lichtreflectiewaarde.'},
 {id:'wand',x:400,y:330,n:'Achterwand',zie:'De ene helft is felblauw, de andere helft feloranje. De vlakken zijn even groot.',les:'K4',
  w:'Twee grote vlakken in felle tegenkleuren worden zelden harmonieus gevonden. Gebruik een tegenkleur als klein accent. Lichte wanden laten de kamer bovendien hoger lijken (les K9).',na:'De hele wand is nu gebroken wit met een warme ondertoon.'},
 {id:'staal',x:572,y:190,n:'Verfstaal op de wand',zie:'De bewoner kiest een kleur met een staaltje van 5 bij 5 cm, midden op de gekleurde wand.',les:'K6',
  w:'De kleur eromheen verandert hoe je zo’n klein staaltje ziet. Een verffabrikant adviseert een vel op A2-formaat in twee lagen, met rondom ongeveer 2 cm onbeschilderd.',na:'Er hangt nu een groot staal met een witte rand.'},
 {id:'lampen',x:446,y:138,n:'Hanglampen',zie:'In de linker lamp zit 2700 K, warm wit. In de rechter lamp zit 5000 K, koel wit.',les:'K8',
  w:'Lampen met verschillende kleurtemperaturen in één ruimte geven vlekken van warm en koel licht. Kies per ruimte één kleurtemperatuur.',na:'Beide lampen zijn nu 2700 K.'},
 {id:'kussen',x:330,y:440,ok:1,n:'Oranje kussen',zie:'Eén klein oranje kussen op een grote blauwe bank.',les:'K6',
  w:'Oranje en blauw zijn tegenkleuren. Klein in een groot vlak van de tegenkleur valt een accent op, zonder dat de twee kleuren om aandacht vechten.'},
 {id:'gordijn',x:196,y:250,ok:1,n:'Gordijnen',zie:'De gordijnen zijn lichtblauw. De bank is donkerder blauw.',les:'K4',
  w:'Mensen vinden verwante kleurtonen met verschil in helderheid het meest harmonieus. Dat vonden Schloss en Palmer in 2011.'},
 {id:'hout',x:698,y:230,ok:1,n:'Deur, kozijn en plinten',zie:'Al het houtwerk heeft hetzelfde wit, met een iets gele ondertoon. De vloer is eiken.',les:'K7',
  w:'Eén wit voor al het houtwerk geeft samenhang. Een warme ondertoon past bij de gelige kleur van eiken.'},
 {id:'kleed',x:214,y:584,ok:1,n:'Vloerkleed',zie:'Een groot kleed in een gedempte zandkleur.',les:'K5',
  w:'Grote vlakken houd je rustig en felle kleuren klein. Dat heet kwantiteitscontrast. Gedempte kleuren botsen bovendien minder met andere kleuren (les K2).'}
]};}
