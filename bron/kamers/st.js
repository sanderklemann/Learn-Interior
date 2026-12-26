/* Stijlgeschiedenis: opdracht is één stijl, midcentury modern */
{const H='#A06B3F',D='#7C4F2C';
const poten=(x,y,w,h=44)=>P(`M${x+14} ${y}H${x+24}L${x+14} ${y+h}H${x+7}Z`,D)+P(`M${x+w-24} ${y}H${x+w-14}L${x+w-7} ${y+h}H${x+w-14}Z`,D);
KAMERS.ST={t:'De zitkamer uit 1955',i:'De opdracht: een zitkamer in één stijl, midcentury modern, zoals rond 1955. Welke stukken horen bij een andere stijl?',
lagen:[
 R(0,0,800,456,'#EDE7DA')+R(0,0,800,30,'#FAF7F1')+vloer(456,'#BC9166','#9A7148')+P('M170 540H650L720 628H100Z','#D9CFB9')+P('M196 552H626L676 616H146Z','none','stroke="#B98A4A" stroke-width="4"'),
 {id:'pui',g:R(24,54,346,402,'#3A3631')+[0,1,2].map(i=>R(32+i*113,62,104,386,'#CFE0E6')).join('')+P('M32 330Q90 290 136 318V448H32Z','#9DB08F')+P('M145 322Q200 280 249 310V448H145Z','#8FA585')+P('M258 312Q310 296 362 330V448H258Z','#9DB08F')+R(196,190,10,140,'#7A5F45')+C(201,170,52,'#7E9676')+C(172,200,32,'#8FA585')},
 {id:'spiegel',f:rij(24,i=>P('M-5 -44L0 -78L5 -44Z',i%2?'#C9A046':'#8C6A22',`transform="translate(516 160) rotate(${i*15})"`))+C(516,160,46,'#2B2622')+C(516,160,38,'#D5E0E2')+P('M516 122L494 160L516 198L538 160Z','none','stroke="#C9A046" stroke-width="4"'),
  g:C(516,160,58,H)+C(516,160,51,'#D5E0E2')+P('M486 178L528 124M502 190L548 134','none','stroke="#fff" stroke-width="5" opacity=".6"')},
 {id:'dressoir',g:schaduw(526,458,120)+poten(408,412,230,46)+R(404,330,238,84,H,5)+R(412,338,74,68,'#B57B4B',2)+R(490,338,74,68,'#B57B4B',2)+rij(9,i=>L(574+i*7,340,574+i*7,404,D,2.5))+C(478,372,3,'#3A3631')+C(498,372,3,'#3A3631')+P('M430 330C420 312 430 300 436 294H448C454 300 464 312 454 330Z','#5C6F62')+R(596,318,34,12,'#D9A441',2)},
 {id:'kast',f:schaduw(724,460,64)+R(676,416,100,42,'#1E1E1C',0)+rij(24,i=>C(684+(i%8)*12,424+Math.floor(i/8)*13,3,'#fff'))+P('M690 416L660 330H684L714 416Z','#E2574C')+P('M762 416L792 330H768L738 416Z','#F0C23B')+R(664,318,124,14,'#3E8E8A')+P('M700 318L676 236H698L722 318Z','#F0C23B')+P('M752 318L776 236H754L730 318Z','#4B72B8')+R(680,224,94,14,'#E48BA5')+R(718,164,18,60,'#E2574C')+R(696,152,62,14,'#3E8E8A'),
  g:schaduw(724,460,60)+R(672,166,8,292,D)+R(768,166,8,292,D)+[190,260,330,400].map(y=>R(668,y,112,9,H,2)).join('')+rij(5,i=>R(688+i*10,222,8,38,['#C86D51','#5C6F62','#D9A441','#3A3631','#B9AA91'][i]))+R(730,304,34,26,'#D9CDB8',4)+rij(4,i=>R(690+i*11,364,9,36,['#3A3631','#D9A441','#5C6F62','#C86D51'][i]))+C(744,386,14,'#5C6F62')},
 {id:'lamp',f:P('M300 30C300 70 258 66 262 104S330 128 316 160','none','stroke="#6E7B3E" stroke-width="7"')+P('M300 54C340 60 346 92 330 104S300 96 312 84','none','stroke="#6E7B3E" stroke-width="5"')+P('M262 104C230 96 222 122 236 132S260 126 252 116','none','stroke="#6E7B3E" stroke-width="5"')+P('M316 152C276 166 272 208 262 222C280 214 288 232 300 222C312 236 322 236 332 222C344 232 352 214 370 222C360 208 356 166 316 152Z','#D98E4A')+P('M316 156Q292 190 300 222M316 156Q340 190 332 222','none','stroke="#8C5A22" stroke-width="3"'),
  g:L(316,30,316,144,'#3A3631',3)+P('M262 204A54 54 0 0 1 370 204Z','#D9A441')+E(316,204,54,8,'#FFF4D6')},
 {id:'rococo',f:schaduw(122,604,66)+P('M74 520C64 540 88 556 78 580C74 592 60 594 62 602H78C94 588 98 552 92 520ZM172 520C182 540 158 556 168 580C172 592 186 594 184 602H168C152 588 148 552 154 520Z','#C9A046')+P('M70 494C56 440 74 396 96 388C104 366 112 380 123 362C134 380 142 366 150 388C172 396 190 440 176 494Z','#C9A046')+P('M84 488C72 440 88 406 123 396C158 406 174 440 162 488Z','#D7A9A0')+P('M123 420C108 420 108 440 123 444C138 440 138 420 123 420M123 444V470','none','stroke="#9C5C52" stroke-width="3"')+P('M58 474C44 474 46 494 60 492M188 474C202 474 200 494 186 492','none','stroke="#C9A046" stroke-width="7"')+R(62,488,122,26,'#D7A9A0',12)+P('M62 512Q92 534 123 518T184 512V524Q154 540 123 526T62 524Z','#C9A046'),
  g:schaduw(122,604,64)+P('M66 602L84 470H94L78 602ZM180 602L162 470H152L168 602Z',H)+R(78,400,90,92,'#5C6F62',10)+R(66,488,114,26,'#6F8475',8)+R(56,466,14,8,H,4)+R(176,466,14,8,H,4)+R(52,462,26,9,H,4)+R(168,462,26,9,H,4)},
 {id:'lcw',g:schaduw(400,612,60)+P('M352 610L366 540H376L368 610ZM448 610L434 540H424L432 610Z',D)+P('M394 548H406V470H394Z',D)+P('M346 536Q400 562 454 536Q456 524 446 522Q400 540 354 522Q344 524 346 536Z',H)+P('M356 430Q400 412 444 430Q456 452 446 474Q400 492 354 474Q344 452 356 430Z','#B57B4B')+P('M366 440Q400 428 434 440','none',`stroke="${D}" stroke-width="2" opacity=".6"`)},
 {id:'kuip',g:schaduw(622,606,64)+L(600,540,574,604,'#3A3631',4)+L(644,540,670,604,'#3A3631',4)+L(608,540,650,602,'#3A3631',3)+L(636,540,594,602,'#3A3631',3)+P('M556 474C552 440 580 424 622 424C664 424 692 440 688 474C702 478 704 496 690 502C682 534 650 546 622 546C594 546 562 534 554 502C540 496 542 478 556 474Z','#E7DCC6')+P('M578 482C578 456 600 448 622 448C644 448 666 456 666 482C662 512 640 520 622 520C604 520 582 512 578 482Z','#D3C5A9')}
],
d:[
 {id:'pui',x:92,y:200,ok:1,n:'Glazen pui',zie:'De wand is van vloer tot bijna het plafond van glas.',les:'ST7',
  w:'Midcentury modern gebruikt veel glas en open plattegronden.'},
 {id:'lamp',x:316,y:196,n:'Hanglamp',zie:'De ophanging slingert als een plantenstengel en de kap heeft de vorm van een bloem.',les:'ST4',
  w:'Golvende zweepslaglijnen uit de natuur horen bij art nouveau, van de jaren 1880 tot de Eerste Wereldoorlog.',na:'Er hangt nu een eenvoudige kap zonder versiering.'},
 {id:'spiegel',x:516,y:160,n:'Spiegel',zie:'Een lijst van goudkleurige zonnestralen met een ruit in het midden.',les:'ST6',
  w:'Zonnestralen en andere strakke geometrische versiering zijn kenmerken van art deco, vooral uit de jaren 1920 en de vroege jaren 1930.',na:'De spiegel heeft nu een gladde houten rand.'},
 {id:'dressoir',x:450,y:376,ok:1,n:'Dressoir',zie:'Een laag houten meubel met rechte lijnen en zonder ornament.',les:'ST7',
  w:'Eenvoudige lijnen, geen versiering en eerlijk gebruik van materiaal: dat zijn de kenmerken van midcentury modern.'},
 {id:'kast',x:726,y:290,n:'Kast rechts',zie:'Bont laminaat, schuine planken en een zwart-wit stippenpatroon.',les:'ST8',
  w:'Dit is de beeldtaal van de Memphis-groep: bont kunststof laminaat, scheve en gestapelde vormen. Die groep bestond van 1980 tot 1987, dus 25 jaar te laat voor deze kamer.',na:'Er staat nu een open houten kast met rechte lijnen.'},
 {id:'rococo',x:122,y:450,n:'Stoel links',zie:'Een verguld frame vol krullen, met gebogen poten.',les:'ST1',
  w:'Doorlopende gebogen lijnen, C- en S-krullen en gebogen poten horen bij de rococo, ongeveer 1730 tot 1760.',na:'Er staat nu een stoel met een recht houten frame.'},
 {id:'lcw',x:400,y:500,ok:1,n:'Houten stoel in het midden',zie:'Zitting en rug zijn gebogen platen multiplex.',les:'ST7',
  w:'Charles en Ray Eames maakten in 1945 en 1946 stoelen van gevormd multiplex. Ze pasten daarbij kennis toe uit hun werk voor de marine in de oorlog.'},
 {id:'kuip',x:622,y:486,ok:1,n:'Kuipstoel rechts',zie:'De zitting is één schaal van fiberglas op dunne poten.',les:'ST7',
  w:'Stoelschalen van fiberglas zijn er vanaf 1948, ook van Charles en Ray Eames. Ze horen bij deze periode.'}
]};}
