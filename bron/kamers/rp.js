/* Ruimtelijke planning: bovenaanzicht, kamer 600 x 480 cm, 1 cm = 1,25 eenheid, oorsprong 25,20 */
{/* maatlijn met het label eronder, voor korte afstanden */
const MO=(x1,y,x2,t)=>P(`M${x1} ${y}H${x2}M${x1} ${y-10}v20M${x2} ${y-10}v20`,'none','stroke="#3A3631" stroke-width="4"')+R((x1+x2)/2-50,y+14,100,34,'#FFFDF8',8,'stroke="#3A3631" stroke-width="1.5"')+T((x1+x2)/2,y+40,t,25);
const X=c=>25+c*1.25,Y=c=>20+c*1.25,B=(x,y,w,h,f,r=6,e='stroke="#6B5F50" stroke-width="2"')=>R(X(x),Y(y),w*1.25,h*1.25,f,r,e);
const fauteuil=(x,y,g,f='#C9907B',z='#DBAE9D')=>G(R(-50,-50,100,100,f,18,'stroke="#6B5F50" stroke-width="2"')+R(-32,-28,64,72,z,10)+R(-50,-50,100,24,f,12,'stroke="#6B5F50" stroke-width="2"'),`transform="translate(${X(x)} ${Y(y)}) rotate(${g})"`);
const st=(x,y)=>B(x,y,44,44,'#D9CDB8',9);
const eet=(x,bankje)=>[130,196,262].map(y=>st(x-26,y)).join('')+(bankje?B(x+66,126,40,188,'#8A9C8E',8):[130,196,262].map(y=>st(x+72,y)).join(''))+B(x,122,90,196,'#A97F53',6)+L(X(x+30),Y(128),X(x+30),Y(312),'#8E6842',1.5)+L(X(x+60),Y(128),X(x+60),Y(312),'#8E6842',1.5);
const tv=d=>B(0,200-d/2,9,d,'#23211F',2,'')+B(9,196,8,8,'#23211F',0,'');
KAMERS.RP={t:'De woon- en eetkamer',i:'Je kijkt van boven in een kamer van 6 bij 4,8 m. Rechtsonder is de deur naar de hal, rechtsboven de tuindeur.',
lagen:[
 R(0,0,800,640,'#3A3631')+B(0,0,600,480,'#E8D9C0',0,'')+rij(17,i=>L(X(0),Y(28*(i+1)),X(600),Y(28*(i+1)),'#D6C3A3',1.5)),
 R(X(60),0,X(240)-X(60),20,'#DCE8EC')+L(X(60),10,X(240),10,'#6E7F86',2)+R(X(372),0,112,20,'#E8D9C0')+P(`M${X(372)} 20V132A112 112 0 0 0 ${X(372)+112} 20`,'none','stroke="#8E8271" stroke-width="2.5"')+R(X(372),620,112,20,'#E8D9C0')+P(`M${X(372)+112} 620V508A112 112 0 0 0 ${X(372)} 620`,'none','stroke="#8E8271" stroke-width="2.5"'),
 {id:'kleed',g:B(36,56,262,290,'#C7D0C6',4,'stroke="#9DAA9E" stroke-width="3"')+B(46,66,242,270,'none',2,'stroke="#AEBAAF" stroke-width="3"')},
 {id:'tv',f:tv(95)+P(`M${X(12)} ${Y(154)}L${X(300)} ${Y(200)}L${X(12)} ${Y(246)}`,'none','stroke="#5C6F62" stroke-width="3" stroke-dasharray="10 8" opacity=".7"'),g:tv(166)+P(`M${X(12)} ${Y(118)}L${X(300)} ${Y(200)}L${X(12)} ${Y(282)}`,'none','stroke="#5C6F62" stroke-width="3" stroke-dasharray="10 8" opacity=".7"')},
 B(270,90,90,220,'#7F9486',16)+B(338,90,22,220,'#6F8475',10)+B(270,90,90,24,'#6F8475',10)+B(270,286,90,24,'#6F8475',10)+L(X(276),Y(200),X(336),Y(200),'#5F7265',2.5),
 {id:'salon',f:B(130,150,60,100,'#A97F53',8)+MO(X(190),Y(212),X(270),'80 cm'),g:B(170,150,60,100,'#A97F53',8)+MO(X(230),Y(268),X(270),'40 cm')},
 {id:'bijzet',g:C(X(306),Y(338),26,'#A97F53','stroke="#6B5F50" stroke-width="2"')+C(X(306),Y(338),11,'#F2E6C9')},
 {id:'fauteuil',g:fauteuil(150,390,215)},
 {id:'eet',g:''},
 {id:'route',f:eet(430,0)+MO(X(360),Y(344),X(430),'70 cm'),g:eet(474,1)+MO(X(360),Y(344),X(474),'112 cm')},
 {id:'lees',f:fauteuil(424,436,-60,'#B7A78E','#D3C7B2'),g:fauteuil(546,424,135,'#B7A78E','#D3C7B2')}
],
d:[
 {id:'salon',x:226,y:150,n:'Salontafel',zie:'Tussen de bank en de salontafel zit 80 cm.',les:'RP4',
  w:'Een salontafel staat als vuistregel op 35 tot 46 cm van de bank. Dan kun je iets pakken zonder op te staan en is er ruimte voor je knieën.',na:'De tafel staat nu op 40 cm.'},
 {id:'tv',x:62,y:270,n:'Televisie',zie:'Het scherm heeft een diagonaal van 109 cm (43 inch). Je zit op ongeveer 290 cm afstand.',les:'RP4',
  w:'De afstand is bij een goede kijkhoek ongeveer 1,2 tot 1,6 keer de schermdiagonaal. Hier is dat bijna 2,7 keer, dus het beeld oogt klein. Bij 290 cm past een diagonaal van 181 tot 242 cm.',na:'Het scherm heeft nu een diagonaal van 190 cm (75 inch).'},
 {id:'route',x:518,y:405,n:'Route achter de eetstoelen',zie:'De route van de hal naar de tuin loopt achter de stoelen. Tussen de tafel en de bank zit 70 cm.',les:'RP5',
  w:'Om achter iemand aan tafel langs te lopen, is 112 cm vanaf de tafelrand nodig. Bij 70 cm kun je niet zitten en laten passeren.',na:'Aan de wandkant staat nu een bankje. Dat schuift niet naar achteren, dus de tafel kan dichter bij de wand. De route is 112 cm.'},
 {id:'lees',x:540,y:572,n:'Leesstoel bij de deur',zie:'De stoel staat midden in de route vanaf de hal. De deur kan niet helemaal open.',les:'RP3',
  w:'Een comfortabele looproute is ongeveer 90 cm breed en loopt langs een zitplek, niet erdoorheen. Binnen de boog van een deur kan bovendien niets staan (les OT5).',na:'De stoel staat nu in de hoek naast de deur, buiten de route.'},
 {id:'kleed',x:112,y:130,ok:1,n:'Vloerkleed',zie:'Tussen het kleed en de wand met de tv blijft 36 cm vloer vrij.',les:'RP4',
  w:'Ontwerpers houden ongeveer 30 tot 45 cm vrije vloer tussen het kleed en de wand aan.'},
 {id:'fauteuil',x:212,y:508,ok:1,n:'Fauteuil bij de bank',zie:'Wie hier zit, zit ruim 2 m van de mensen op de bank en kijkt hun kant op.',les:'RP4',
  w:'Dit is een goede gespreksafstand. Volgens Hall hoort 1,2 tot 3,7 m bij een gesprek met bekenden. Vanaf 3,7 m wordt een gewoon gesprek lastig.'},
 {id:'bijzet',x:408,y:443,ok:1,n:'Bijzettafel',zie:'De bijzettafel staat 7 cm naast de armleuning en is even hoog.',les:'RP4',
  w:'Vijf tot tien centimeter naast de bank en ongeveer even hoog als de armleuning: zo kun je er goed bij.'},
 {id:'eet',x:645,y:230,ok:1,n:'Lengte van de eettafel',zie:'De tafel is 196 cm lang. Er zitten drie mensen aan elke lange kant.',les:'RP5',
  w:'Reken 61 cm tafelbreedte per persoon. Drie mensen naast elkaar vragen minstens 183 cm, dus dit past.'}
]};}
