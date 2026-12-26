/* Licht: avond in de woonkeuken */
{const DF='<defs><radialGradient id="gl"><stop offset="0" stop-color="#FFE3AE" stop-opacity=".95"/><stop offset=".45" stop-color="#FFD48C" stop-opacity=".4"/><stop offset="1" stop-color="#FFD48C" stop-opacity="0"/></radialGradient><linearGradient id="kg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE3AE" stop-opacity=".75"/><stop offset="1" stop-color="#FFE3AE" stop-opacity=".05"/></linearGradient></defs>';
const kap=(x,y)=>L(x,34,x,y-44,'#1E1B18',3)+P(`M${x-22} ${y-44}H${x+22}L${x+52} ${y}H${x-52}Z`,'#C86D51')+E(x,y,52,7,'#FFF1CF');
const schak=(n)=>rij(n,i=>R(666+i*30-(n-1)*15,300,24,36,'#F4EEE2',4)+R(672+i*30-(n-1)*15,307,12,11,'#CFC4B0',2));
KAMERS.LI={t:'De woonkeuken in de avond',i:'Het is donker buiten. Er wordt gekookt, gegeten en gelezen. Klopt de verlichting?',
lagen:[
 DF+R(0,0,800,470,'#B5A48B')+R(0,0,800,34,'#D8CBB4')+vloer(470,'#8A6A49','#6D5136')+R(0,456,800,14,'#CDBFA8'),
 {id:'wandlicht',g:R(0,34,800,300,'url(#kg)',0,'opacity=".4"')},
 R(20,330,300,14,'#4A4038',2)+R(26,344,288,118,'#6F8073')+rij(3,i=>R(32+i*95,352,90,102,'#7D8F81',3)+R(62+i*95,360,30,5,'#3A3631',2))+R(26,462,288,10,'#2E2925')+R(20,120,300,100,'#7D8F81',3)+rij(3,i=>L(20+i*100,120,20+i*100,220,'#5F7063',2.5))+R(20,220,300,110,'#A8977E')+rij(6,i=>L(20+i*50,220,20+i*50,330,'#968569',1.5))+L(20,275,320,275,'#968569',1.5),
 {id:'aanrecht',f:P('M20 220H320V330H20Z','#1E1712','opacity=".52"')+P('M20 330H320V344H20Z','#1E1712','opacity=".4"')+E(170,44,46,9,'#FFF1CF')+C(170,46,90,'url(#gl)','opacity=".6"'),
  g:R(30,220,280,7,'#FFF6DD',2)+P('M20 227H320V336H20Z','url(#kg)')+R(20,330,300,8,'#FFE9BF',2,'opacity=".8"')+E(170,44,46,9,'#FFF1CF')},
 P('M196 330V314H252V330ZM252 318H276','#3A3631','stroke="#3A3631" stroke-width="6"')+R(52,316,70,14,'#C99B63',3)+C(80,310,8,'#A4472B')+C(98,311,7,'#A4472B'),
 {id:'kunst',g:G(P('M486 40L436 104H590L540 40Z','url(#kg)','opacity=".9"')+R(440,102,146,100,'#FFFDF8',2,'stroke="#2E2925" stroke-width="5"')+P('M450 192Q490 130 526 160T576 140V192Z','#8FA394')+C(546,130,13,'#C86D51')+E(513,38,20,6,'#FFF1CF'),'transform="translate(14 0)"')},
 {id:'wandlamp',f:C(640,176,96,'url(#gl)')+R(632,196,16,34,'#2E2925',3)+C(640,176,20,'#FFFBEF')+rij(8,i=>L(640,146,640,134,'#FFF1CF',4,`transform="rotate(${i*45} 640 176)"`)),
  g:C(640,178,100,'url(#gl)','opacity=".6"')+R(632,170,16,34,'#2E2925',3)+P('M614 154H666L674 204H606Z','#EBDDBE')},
 {id:'schak',f:schak(1),g:schak(4)},
 {id:'hang',f:P('M352 142L286 420H510L448 142Z','url(#kg)','opacity=".25"')+kap(400,140),g:P('M352 254L296 424H504L448 254Z','url(#kg)')+kap(400,252)},
 {id:'tafel',g:G(schaduw(430,600,130,10)+P('M330 440H348L340 596H328ZM530 440H512L520 596H532Z','#5B4228')+R(306,424,248,18,'#A97F53',4)+E(400,424,26,5,'#F4EEE2')+E(474,424,26,5,'#F4EEE2'),'transform="translate(-30 0)"')},
 schaduw(690,606,96,10),
 {id:'lees',g:C(764,250,110,'url(#gl)')+P('M744 262L640 430H790L782 262Z','url(#kg)','opacity=".6"')+L(774,268,774,600,'#2E2925',5)+R(750,598,46,8,'#2E2925',3)+P('M744 226H784L798 270H732Z','#EBDDBE')},
 R(616,440,132,120,'#5C6F62',22)+R(600,496,32,96,'#6F8475',13)+R(732,496,32,96,'#6F8475',13)+R(622,530,120,46,'#7D9384',10)+R(610,588,10,16,'#2E2925')+R(744,588,10,16,'#2E2925')+P('M656 520L684 512L712 520V538L684 530L656 538Z','#FFFDF8')
],
d:[
 {id:'aanrecht',x:226,y:276,n:'Licht op het aanrecht',zie:'Boven het aanrecht hangt geen lamp. Het licht komt van één plafondlamp midden in de keuken, achter de rug van de kok.',les:'LI6',
  w:'Wie hier snijdt, staat in de eigen schaduw. Op het aanrecht is ongeveer 500 lux nodig (les LI4). Licht onder de bovenkastjes valt op het werkvlak, zonder schaduw van de kok.',na:'Onder de bovenkastjes zit nu een lichtlijn.'},
 {id:'hang',x:400,y:80,n:'Lamp boven de eettafel',zie:'De onderkant van de lamp hangt 125 cm boven het tafelblad.',les:'LI5',
  w:'De lamp hangt te hoog. De bronnen noemen 60 cm en 76 tot 91 cm boven het blad. Dichterbij komt er veel meer licht op tafel, want op de halve afstand is het vier keer zoveel (les LI1). De kap houdt de lamp uit het zicht.',na:'De lamp hangt nu ongeveer 75 cm boven het blad.'},
 {id:'wandlamp',x:640,y:262,n:'Wandlamp',zie:'Een kale felle lamp zonder kap, recht in het zicht vanaf de tafel.',les:'LI5',
  w:'Een kale lamp in je gezichtsveld geeft directe verblinding. Scherm de lamp af, zodat je hem vanuit de normale kijkrichting niet ziet.',na:'Om de lamp zit nu een kap. Het licht valt op de wand.'},
 {id:'schak',x:666,y:374,n:'Lichtschakelaar',zie:'Alle lampen in de woonkeuken zitten op één schakelaar.',les:'LI3',
  w:'Met één schakelaar is alles aan of alles uit. Geef elke laag een eigen schakelaar of dimmer: algemeen licht, taaklicht, accentlicht en sfeerlicht.',na:'Elke lichtlaag heeft nu een eigen schakelaar.'},
 {id:'kunst',x:528,y:240,ok:1,n:'Licht op het schilderij',zie:'Een spot in het plafond, 1,2 m van de wand, schijnt van boven op het schilderij.',les:'LI6',
  w:'Licht een schilderij van boven aan, met de lamp ongeveer 1 tot 1,5 m van de wand. Zo staat het in de bron licht.de.'},
 {id:'tafel',x:400,y:474,ok:1,n:'Tafelblad',zie:'Het blad is van hout met een matte afwerking.',les:'LI5',
  w:'Een glanzend blad werkt als een spiegel, waarin je de lamp ziet. Een mat oppervlak verstrooit het licht en voorkomt die verblinding.'},
 {id:'lees',x:764,y:400,ok:1,n:'Leeslamp',zie:'De staande lamp staat schuin achter de fauteuil en heeft een kap.',les:'LI5',
  w:'Leeslicht hoort van opzij of van achter te komen, niet van voren. Dan valt het op het boek en kijk je niet in de lamp.'},
 {id:'wandlicht',x:744,y:110,ok:1,n:'Plafond en wanden',zie:'Het plafond en de wanden zijn licht van kleur.',les:'LI5',
  w:'Lichte vlakken kaatsen licht terug de kamer in. Ze verzachten ook het verschil tussen een heldere lamp en zijn omgeving.'}
]};}
