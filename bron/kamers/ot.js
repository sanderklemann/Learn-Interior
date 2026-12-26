/* Ontwerpproces en tekeningen: een plattegrond met tekenfouten */
{const I='#2C2A27',wand=(x,y,w,h)=>R(x,y,w,h,I);
const trede=rij(8,i=>L(560+i*24,424,560+i*24,512,I,2));
KAMERS.OT={t:'De plattegrond',i:'Deze keer beoordeel je geen kamer maar de tekening ervan. Klopt hij met de tekenafspraken?',
lagen:[
 R(0,0,800,640,'#FBF9F4')+rij(19,i=>L(i*44+4,0,i*44+4,640,'#E4E9E6',1))+rij(15,i=>L(0,i*44+12,800,i*44+12,'#E4E9E6',1)),
 wand(90,90,130,18)+wand(400,90,360,18)+wand(90,90,18,440)+wand(742,90,18,440)+wand(90,512,130,18)+wand(320,512,440,18),
 R(108,108,60,230,'#F1ECE1',0,`stroke="${I}" stroke-width="2.5"`)+R(120,130,36,48,'none',5,`stroke="${I}" stroke-width="2"`)+[[127,250],[149,250],[127,276],[149,276]].map(([x,y])=>C(x,y,8,'none',`stroke="${I}" stroke-width="2"`)).join('')+
 R(250,240,80,120,'none',4,`stroke="${I}" stroke-width="2.5"`)+[[228,262],[228,310],[336,262],[336,310]].map(([x,y])=>R(x,y,16,30,'none',5,`stroke="${I}" stroke-width="2"`)).join(''),
 {id:'raam',g:R(220,90,180,18,'#FBF9F4')+[92,99,106].map(y=>L(220,y,400,y,I,2)).join('')+L(220,90,220,108,I,3)+L(400,90,400,108,I,3)},
 {id:'boven',f:R(108,108,40,230,'none',0,`stroke="${I}" stroke-width="5"`),g:R(108,108,40,230,'none',0,`stroke="${I}" stroke-width="3" stroke-dasharray="11 8"`)},
 {id:'nieuw',g:R(468,108,15,132,'#FBF9F4',0,`stroke="${I}" stroke-width="2.5"`)+R(468,350,15,74,'#FBF9F4',0,`stroke="${I}" stroke-width="2.5"`)},
 {id:'schuif',g:R(465,240,21,110,'#FBF9F4')+R(470,240,6,60,'none',0,`stroke="${I}" stroke-width="2"`)+R(476,290,6,60,'none',0,`stroke="${I}" stroke-width="2"`)},
 R(528,170,200,96,'none',12,`stroke="${I}" stroke-width="2.5"`)+R(542,182,172,40,'none',8,`stroke="${I}" stroke-width="2"`),
 L(560,424,742,424,I,2.5)+trede,
 {id:'trap',f:P('M728 468H574M590 456L572 468L590 480','none',`stroke="${I}" stroke-width="4"`)+T(578,412,'1',24)+T(726,412,'8',24),
  g:P('M572 468H726M710 456L728 468L710 480','none',`stroke="${I}" stroke-width="4"`)+T(578,412,'1',24)+T(726,412,'8',24)},
 L(222,512,222,412,I,4)+P('M222 412A100 100 0 0 1 320 512','none',`stroke="${I}" stroke-width="2" stroke-dasharray="2 0"`),
 {id:'kast',f:R(272,436,104,54,'#F1ECE1',0,`stroke="${I}" stroke-width="2.5"`)+L(272,436,376,490,I,1.5)+L(376,436,272,490,I,1.5),
  g:R(356,456,100,54,'#F1ECE1',0,`stroke="${I}" stroke-width="2.5"`)+L(356,456,456,510,I,1.5)+L(456,456,356,510,I,1.5)},
 P('M90 50H760M90 38V74M760 38V74M82 58L98 42M752 58L768 42','none',`stroke="${I}" stroke-width="2"`),
 P('M44 90V530M32 90H76M32 530H76M36 98L52 82M36 538L52 522','none',`stroke="${I}" stroke-width="2"`),
 {id:'maat',f:R(370,30,112,38,'#FBF9F4')+T(425,59,'6,1 m',28),g:R(370,30,112,38,'#FBF9F4')+T(425,59,'6100',28)},
 G(R(-46,-20,92,38,'#FBF9F4')+T(0,9,'4000',28),'transform="translate(44 310) rotate(-90)"'),
 {id:'schaal',g:T(90,618,'0',24)+T(200,618,'1',24)+T(310,618,'2',24)+T(420,618,'3 m',24)+R(90,572,110,14,I)+R(200,572,110,14,'#FBF9F4',0,`stroke="${I}" stroke-width="2"`)+R(310,572,110,14,I)},
 T(752,612,'Begane grond 1:50',26,I,'text-anchor="end"')
],
d:[
 {id:'maat',x:560,y:50,n:'Maat boven de tekening',zie:'De breedte staat er als 6,1 m. De diepte links staat er als 4000.',les:'OT4',
  w:'Metrische bouwtekeningen gebruiken bijna altijd één eenheid: millimeters, zonder eenheid erbij. Twee eenheden op één tekening geven verwarring.',na:'De breedte staat er nu als 6100.'},
 {id:'raam',x:290,y:128,ok:1,n:'Raam',zie:'In de wand staan drie dunne evenwijdige lijnen.',les:'OT5',
  w:'Zo wordt een raam meestal getekend. Hoe hoog het raam is, zie je niet op een plattegrond. Daarvoor kijk je naar het aanzicht.'},
 {id:'boven',x:180,y:222,n:'Bovenkastjes',zie:'Boven het aanrecht hangen kastjes. Ze zijn met een dikke doorgetrokken lijn getekend.',les:'OT3',
  w:'Een plattegrond is een snede op ongeveer 1,2 m hoogte. Wat daarboven hangt, wordt gestippeld. Een dikke doorgetrokken lijn hoort bij wat doorgesneden wordt, zoals wanden.',na:'De bovenkastjes zijn nu gestippeld.'},
 {id:'nieuw',x:504,y:150,ok:1,n:'Tussenwand',zie:'Deze wand komt er bij de verbouwing bij. Hij is met twee lijnen getekend, zonder vulling. De andere wanden zijn zwart.',les:'OT5',
  w:'Bestaande wanden zijn vaak zwart gevuld en nieuwe wanden vaak twee lijnen zonder vulling. Bureaus verschillen hierin, dus de legenda beslist.'},
 {id:'schuif',x:504,y:296,ok:1,n:'Deur in de tussenwand',zie:'Twee evenwijdige lijnen die elkaar in het midden raken. Er is geen boog getekend.',les:'OT5',
  w:'Dit is een schuifdeur. Die draait niet, dus er hoort geen boog bij.'},
 {id:'kast',x:330,y:436,n:'Kast bij de voordeur',zie:'De boog laat zien hoe de voordeur opendraait. De kast staat voor een deel binnen die boog.',les:'OT5',
  w:'De boog toont welke vloerruimte de deur nodig heeft. Binnen de boog kan niets staan, anders gaat de deur niet helemaal open.',na:'De kast staat nu naast de boog.'},
 {id:'trap',x:650,y:468,n:'Pijl op de trap',zie:'Trede 1 is de onderste trede. De pijl begint bij trede 8 en wijst naar trede 1.',les:'OT5',
  w:'De pijl op een trap begint onderaan en wijst in de richting waarin je omhoog loopt. Hier staat hij dus verkeerd om.',na:'De pijl wijst nu omhoog, van trede 1 naar 8.'},
 {id:'schaal',x:255,y:562,ok:1,n:'Streepschaal',zie:'Onder de tekening staat een balkje met 0, 1, 2 en 3 meter.',les:'OT4',
  w:'Een streepschaal krimpt mee als je de tekening kleiner afdrukt. Je kunt er dus altijd mee blijven meten. Bij alleen 1:50 kan dat niet.'}
]};}
