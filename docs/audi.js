// Audi A4 8D/B5 1.6. Заводские Current Flow Diagram: 3, 42, 87, 88, 2, 58, 7, 23.
// Схемы годов/VIN разделены, отсутствующий номер не означает свободный контакт.
const audiPdf94='https://carmanualshub.com/files/ff753710c653e7a8b774babb10b346cc8094c4efa695e0df1a5825b8731c8552.pdf';
const audiPdf98='https://carmanualshub.com/files/ab3d828ae46d0bd2017eaec0f00c6ad975958041e4606ca5cef6964e90b224d1.pdf';
const audiPdf00='https://carmanualshub.com/files/dde3816980bbde92b405efea8f17595ae313d392f136602c45437deb653dad01.pdf';
const audiFigBase='https://workshop-manuals.com/audi/a4_mk1/images/';
const audi121Fig='https://www.cmfdisplay.ru/download/Docs/bloks%201K.pdf#page=11';
const audiProfiles=new Map([
 [41694,{engine:'ADP',year:'11.1994',family:'Bosch Motronic M3.2',n:96,doc:audiPdf94+'#page=31',sheet:'№ 3/3–7, изд. 03.1998',note:'Первоначальная схема: распределитель, без отдельного ДТВ и N156.'}],
 [41696,{engine:'ADP',year:'MY1996',family:'Bosch Motronic M3.2',n:96,doc:audiPdf94+'#page=215',sheet:'№ 42/3–7, изд. 01.1996',note:'Версия с отдельным G42 и N156 по заводскому листу 42.'}],
 [41697,{engine:'ADP',year:'MY1997',family:'Bosch Motronic M3.2',n:96,doc:audiPdf94+'#page=476',sheet:'№ 87/3–7, изд. 10.1996',note:'Распределитель, без G42/N156 по этому листу.'}],
 [416971,{engine:'AHL',year:'MY1997',family:'Siemens Simos 2',n:80,doc:audiPdf94+'#page=483',sheet:'№ 88/3–7, изд. 10.1996',note:'ДМРВ 3 контакта, отдельный ДТВ G18.'}],
 [41698,{engine:'AHL',year:'MY1998',family:'Siemens Simos 2',n:80,doc:audiPdf98+'#page=26',sheet:'№ 2/3–7, изд. 04.1998',note:'До VIN 8D-X-200000; ДМРВ 4 контакта, N156, ДТВ внутри G70.'}],
 [41699,{engine:'AHL',year:'MY1999',family:'Siemens Simos 2',n:80,doc:audiPdf98+'#page=368',sheet:'№ 58/3–7, изд. 06.1999',note:'От VIN 8D-X-200001; изменён разъём ДТОЖ.'}],
 [416991,{engine:'ARM',year:'MY1999',family:'Siemens Simos 2',n:80,doc:audiPdf98+'#page=368',sheet:'№ 58/3–7, изд. 06.1999',note:'Дополнительные цепи 9, 29 и 31 только ARM; изменён разъём ДТОЖ.'}],
 [41600,{engine:'ANA',year:'MY2000',family:'Siemens Simos 3',n:121,doc:audiPdf00+'#page=73',sheet:'№ 7/3–9, изд. 01.2003',note:'Электронная педаль, 2 ДК, EGR по отдельному руководству ANA. Для лампы EPC на листе 7/8 ошибочно повторён 72; не связываем без проверки.'}],
 [41601,{engine:'ALZ',year:'MY2001',family:'Siemens Simos 3',n:121,doc:audiPdf00+'#page=171',sheet:'№ 23/3–9, изд. 10.2001',note:'Электронная педаль, EGR, 2 ДК. Промежуточный T6as изменён поэтапно с MY2001, показаны обе колодки; сам разъём педали не изменён.'}]
]);
for(const [id,p] of audiProfiles){catalog.push([id,'A4 B5 · 1.6 '+p.engine+' · '+p.year,p.family,p.sheet,p.n]);references[id]=p.doc}
const audiLetters=['A','B','C','D','E'],audiOffsets=[0,24,48,72,84];
function audiIndex(a,id=profile[0]){if(typeof a==='number')return a;const m=/^([A-E])(\d+)$/.exec(a);return m?audiOffsets[audiLetters.indexOf(m[1])]+Number(m[2]):null}
function audiAddress(i,id=profile[0]){if(audiProfiles.get(id)?.n!==96)return String(i);const j=i>84?4:i>72?3:i>48?2:i>24?1:0;return audiLetters[j]+(i-audiOffsets[j])}
const audiG=(rows,fig,shape='compact',tab='top',label='Защёлка сверху')=>({rows:rows.map(r=>r.map(String)),source:audiFigBase+fig+'.png',shape,tab,label});
const audiGeo={
 two:audiG([[1,2]],'a4-3462','compact','top','Пружинный фиксатор по верхнему и боковым краям'),
 three:audiG([[1,2,3]],'a4-3209','compact'),
 ckp:audiG([[1,2,3]],'a4-3530','oval'),
 square:audiG([[2,1],[4,3]],'a4-3533','square','side','Фиксатор сбоку справа на рисунке'),
 oval:audiG([[2,4],[1,3]],'a4-3536','oval'),
 maf4:audiG([[1,2,3,4]],'a4-3473','oval'),
 throttle8:audiG([[2,4,6,8],[1,3,5,7]],'a4-2080','oval','top','Фиксатор сверху; нижний выступ — ключ корпуса'),
 throttle6:audiG([[2,4,6],[1,3,5]],'a4-3513','oval'),
 pedal:audiG([[1,2,3,4,5,6]],'a4-3515','wide',null,'Два направляющих выступа; защёлка не выделена'),
 egr:audiG([[2,4,6],[1,3,5]],'a4-4700','oval')
};
function loadAudi(id){
 const d=audiProfiles.get(id);unit='ЭБУ';count=d.n;banks=[];addresses=[];bank=0;
 const set=(a,t)=>{const i=audiIndex(a,id);if(!i||i>count)throw Error('Audi address '+a);if(!pins[i])pins[i]=t;return i};
 const ground='Масса кузова/двигателя',feed='Питание после J17 (через предохранитель)',ig='Клемма 15 · через предохранитель',bat='Клемма 30 · питание АКБ';
 // Номер/связь приведены строго по конкретному листу. Строки с внешним узлом не являются прямой связью с ЭБУ.
 const add=(name,title,entries,geometry=null)=>{const links={};for(const [k,a,t] of entries){let n=typeof a==='number'||/^[A-E]\d+$/.test(a)?set(a,name+' · '+t):a;links[k]=[n,t]};plugs.push({name,title,links,geometry,audi:true})};
 const reg=(name,a,power=feed)=>add(name,'Двухконтактный клапан',[['1',power,'Питание'],['2',a,'Управление −']],null);
 const inject=(as,power=feed)=>as.forEach((a,i)=>add('Форсунка '+(i+1),'N'+(30+i)+' · 2 контакта',[['1',power,'Питание'],['2',a,'Управление −']],audiGeo.two));
 const ecuPower=(a,g)=>{set(a,bat);g.forEach(x=>set(x,'Силовая масса'))};
 const j17=(a,early)=>add('Реле бензонасоса','J17 · нумерация колодки по листу',[[''+(early?32:17),bat,'Клемма 30'],[''+(early?28:19),ig,'Клемма 15'],[''+(early?34:21),ground,'Клемма 31'],[''+(early?29:16),a,'Управление обмоткой'],[''+(early?31:20),'Питание форсунок','Выход 87a'],[''+(early?30:23),feed,'Выход 87F']]);
 const ign4=(a,b,p)=>add('Катушка зажигания','N/N128/N122 · T4l',[['1',a,'Цилиндры 2–3 · управляющий сигнал'],['2',p,'Питание'+(typeof p==='number'?' · общая цепь с ЭБУ, не выход':'')],['3',b,'Цилиндры 1–4 · управляющий сигнал'],['4',ground,'Масса']]);
 const lmb=(name,code,g,s,h,p=feed,screen)=>{add(name,code,[['1',p,'Питание нагревателя'],['2',h,'Нагреватель · управление −'],['3',g,'Опорная цепь сигнала'],['4',s,'Сигнал ДК']]);if(screen)set(screen,name+' · экран проводки')};
 if(d.n===96){
  const mid=id===41696;
  ecuPower('D9',['E11','E12','D11','D12']);set('D10',ig);j17('D6',true);
  inject(['E1','E6','E5','E2']);reg('Клапан адсорбера N80','D4');if(mid)reg('Клапан изменения геометрии N156','B7');
  add('ДМРВ','G70 · 3 контакта',[['1','A1','Сигнальная цепь 1'],['2','A9','Сигнальная цепь 2'],['3',feed,'Питание']],audiGeo.three);
  add('ДТОЖ','G62 + G2 · 4 контакта',[['1','A5','Сигнал в ЭБУ'],['2','Указатель температуры','Сигнал G2 в комбинацию приборов'],['3','A15','Общий датчиков'],['4',ground,'Масса G2']],null);
  if(mid)add('ДТВ','G42',[['1','A2','Сигнал температуры воздуха'],['2','A15','Общий датчиков']],null);
  add('Датчик детонации','G61 · T3p/T3o',[['1','A8','Сигнал'],['2','A15','Опорная масса'],['3','D11','Экран кабеля; общая масса, проверка по заводской процедуре']],audiGeo.three);
  add('ДПКВ','G28 · серый T3m',[['1','B16','Цепь сигнала 1'],['2','B15','Цепь сигнала 2'],['3','D11','Экран · общая масса, проверка по заводской процедуре']],audiGeo.three);
  add('Датчик Холла','G40 · распределитель',[['1','A15','Общий датчиков'],['2','B2','Сигнал Холла'],['3','A3','Питание датчика']],null);
  add('Дроссельный узел','J338 · 8 контактов',[['1','D5','Мотор холостого хода · вывод 1'],['2','D1','Мотор холостого хода · вывод 2'],['3','B4','Концевик холостого хода'],['4','A3','Опорное питание'],['5','A14','Положение дросселя'],['7','A15','Общий потенциометров'],['8','A13','Положение привода ХХ']],audiGeo.throttle8);
  add('Катушка зажигания','N70 · распределитель · T3',[['1',audiIndex('D10',id),'Общая цепь питания с ЭБУ D10 (не выход ЭБУ)'],['2','B5','Управление катушкой'],['3',ground,'Масса']]);
  add('ДК','G39/Z19 · T4y',[['1',feed,'Питание нагревателя'],['2',ground,'Масса нагревателя'],['3','A10','Опорная цепь сигнала'],['4','A11','Сигнал ДК']]);
  add('Иммобилайзер','J362 · через T10z/2',[['9','A7','Связь с ЭБУ (не прямой OBD)']]);
  add('АКПП','J217 · только АКПП',[['13','B9','Сигнал управления между блоками'],['41','B1','Сигнал управления между блоками'],...(id===41694?[['63','C12','Условно по комплектации']]:[['12','C11','Сигнал кондиционера к АКПП через T10v/6']])]);
  add('Кондиционер','E87 · климатический блок',[['C12','C11','Запрос / сигнал климатической установки']]);
  set('B11','Сигнал блокировки стартера J226 (АКПП)');set('C14','Сигнал повышения оборотов от обогрева заднего стекла (без кондиционера)');
  add('Панель приборов','J218 · T26 жёлтый',[['3','C10','Тахометр'],['6','C13','Сигнал скорости A27']]);
  for(const [name,title,entries] of [
    ['Стык T10z','Жёлтая 10-контактная колодка',[['2','A7','Связь иммобилайзера'],['6','D6','Реле бензонасоса'],['8',feed,'Питание форсунок']]],
    ['Стык T6z','Красная 6-контактная колодка',[['1','D10','Общая цепь клеммы 15'],['5','D9','Клемма 30'],['4',feed,'Питание от J17']]],
    ['Стык T10','Коричневая 10-контактная колодка',[['6','C14','Повышение оборотов'],['8','C11','Климат'],['9','C13','Скорость'],['3','C12','Сигнал комплектации']]],
    ['Стык T10m','Чёрная 10-контактная колодка',[['2','C10','Тахометр']]]])add(name,title,entries);
  return;
 }
 if(d.n===80){
  const early=id===416971,late=id===41699||id===416991,arm=id===416991;
  ecuPower(3,[2]);set(1,ig);j17(4,early);inject([73,80,58,65]);reg('Клапан адсорбера N80',15);if(!early)reg('Клапан изменения геометрии N156',64);
  add('ДМРВ',early?'G70 · 3 контакта':'G70/G42 · 4 контакта',[[1,13,'Сигнальная цепь 1'],[2,12,'Сигнальная цепь 2'],[3,feed,'Питание'],...(!early?[[4,54,'Температура воздуха']]:[])],early?audiGeo.three:audiGeo.maf4);
  if(early)add('ДТВ','G18',[['1',54,'Сигнал температуры воздуха'],['2',67,'Общий датчиков']]);
  if(arm){set(9,'Общая цепь встроенного ДТВ G70/4 с ЭБУ 54 (только ARM)');bus[audiIndex(54,id)]=[audiIndex(9,id)];bus[audiIndex(9,id)]=[audiIndex(54,id)]}
  add('ДТОЖ','G62 + G2 · '+(late?'овальная колодка':'квадратная колодка'),late?[[1,'Панель приборов','Сигнал указателя G2'],[2,ground,'Масса G2'],[3,67,'Общий датчиков'],[4,53,'Сигнал в ЭБУ']]:[[1,53,'Сигнал в ЭБУ'],[2,'Панель приборов','Сигнал указателя G2'],[3,67,'Общий датчиков'],[4,ground,'Масса G2']],late?audiGeo.oval:audiGeo.square);
  add('Датчик детонации','G61 · T3o',[['1',68,'Сигнал'],['2',67,'Общий датчиков'],['3',ground,'Экран']],audiGeo.three);
  add('ДПКВ','G28 · T3m',[['1',ground,'Экран'],['2',63,'Опорная цепь / масса'],['3',56,'Сигнал оборотов']],audiGeo.ckp);
  add('Датчик Холла','G40',[['1',62,'Опорное питание'],['2',76,'Сигнал'],['3',67,'Общий датчиков']],null);
  add('Дроссельный узел','J338 · 8 контактов',[['1',66,'Мотор холостого хода · вывод 1'],['2',59,'Мотор холостого хода · вывод 2'],['3',69,'Концевик ХХ'],['4',62,'Опорное питание'],['5',75,'Положение дросселя'],['7',67,'Общий датчиков'],['8',74,'Положение привода ХХ']],audiGeo.throttle8);
  ign4(71,78,audiIndex(1,id));lmb('ДК','G39/Z19 · T4y',25,26,27);
  if(early)add('Иммобилайзер','J362 · через T10z/2',[['9',19,'Связь с ЭБУ']]);else set(19,'Связь иммобилайзера / W-диагностика');
  if(arm){set(29,'CAN L · ARM');set(31,'CAN H · ARM')}
  add('АКПП','J217 · только АКПП',[['13',23,'Сигнал между блоками'],['41',7,'Сигнал между блоками'],['12',8,'Сигнал между блоками']]);
  set(22,'Сигнал блокировки стартера J226 (АКПП)');set(18,'Сигнал расхода / комплектация с информационным дисплеем');set(10,'Сигнал повышения оборотов');
  add('Кондиционер','E87',[['C12',8,'Сигнал климатической установки']]);
  add('Панель приборов',early?'J218 · T26 жёлтый':'J218 · T32 синий',early?[['6',20,'Скорость A27'],['3',6,'Тахометр A45']]:[['3',20,'Скорость A27'],['11',6,'Тахометр A45']]);if(!early)add('Панель приборов · зелёная','J218 · T32a',[['5',19,'W-диагностика']]);
  const pn=late?'T10m':'T10z';add('Стык '+pn,'Моторный жгут',[[''+(late?8:6),4,'Реле бензонасоса'],[''+(late?4:2),late?3:19,late?'Клемма 30':'Иммобилайзер']]);
  add('Стык '+(late?'T10ar':'T6z'),'Питание жгута',[[''+(late?5:1),1,'Клемма 15']]);
  add('Стык T10','Коричневая колодка',[[''+(late?1:9),late?19:20,late?'W-диагностика':'Сигнал скорости'],...(late?[[3,20,'Сигнал скорости']]:[[8,8,'Климат'],[6,10,'Повышение оборотов'],[3,18,'Сигнал комплектации']])]);
  if(arm)add('Стык T15m','Красный 15-контактный',[['14',29,'CAN L'],['15',31,'CAN H']]);
  return;
 }
 const alz=id===41601;
 set(1,'Силовая масса');set(2,'Силовая масса');set(3,alz?'Питание от J17 · цепь D23':'Питание от главного реле J271');set(62,ig);j17(80,false);inject([88,87,85,86],alz?ig:feed);
 reg('Клапан вторичного воздуха N112',71);reg('Клапан адсорбера N80',61);reg('Клапан изменения геометрии N156',117);
 add('ДМРВ','G70/G42 · 4 контакта',[['1',10,'Сигнальная цепь 1'],['2',11,'Сигнальная цепь 2'],['3',feed,'Питание'],['4',44,'Температура воздуха']],audiGeo.maf4);
 add('ДТОЖ','G62/G2 · овальная колодка',[['1','Панель приборов','Сигнал указателя G2'],['2',ground,'Масса G2'],['3',83,'Общий датчиков'],['4',104,'Сигнал ЭБУ']],audiGeo.oval);
 add('Датчик детонации','G61 · T3o',[['1',109,'Сигнал'],['2',101,'Опорная цепь'],['3',100,'Экран']],audiGeo.three);
 add('ДПКВ','G28 · T3m',[['1',99,'Экран'],['2',98,'Опорная цепь'],['3',106,'Сигнал оборотов']],audiGeo.ckp);
 add('Датчик Холла','G40',[['1',89,'Цепь питания'],['2',105,'Сигнал'],['3',111,'Общий датчика']]);
 add('Дроссель электронный','J338 · 6 контактов',[['1',90,'Сигнал потенциометра'],['2',97,'Опорные 5 В'],['3',119,'Мотор · вывод 3'],['4',92,'Сигнал потенциометра'],['5',121,'Мотор · вывод 5'],['6',91,'Общий потенциометров']],audiGeo.throttle6);
 add('Педаль газа','G79/G185 · двойной потенциометр',[['1',19,'Опорная цепь G185'],['2',18,'Опорная цепь G79'],['3',50,'Сигнал G79'],['4',51,'Опорная цепь G79'],['5',45,'Сигнал G185'],['6',64,'Опорная цепь G185']],audiGeo.pedal);
 add('Стык педали T6as','Исполнение до перехода MY2001',[['1',51,'G79/4'],['2',18,'G79/2'],['3',50,'G79/3'],['4',45,'G185/5'],['5',19,'G185/1'],['6',64,'G185/6']]);
 if(alz)add('Стык педали T6as (новый)','Поэтапно с MY2001',[['1',19,'G185/1'],['2',18,'G79/2'],['3',50,'G79/3'],['4',51,'G79/4'],['5',45,'G185/5'],['6',64,'G185/6']]);
 add('Клапан EGR','N18/G212 · '+(alz?'лист 23/7':'отдельное заводское руководство ANA'),[['1',ig,'Питание клапана'],['2',96,'Опорные 5 В'],['4',84,'Общий потенциометра'],['5',115,'Управление клапаном −'],['6',108,'Сигнал положения']],audiGeo.egr);
 // ALZ: первый ДК T4z, второй T4v; ANA в заводском листе №7/5 обратный порядок.
 lmb(alz?'ДК1':'ДК2',alz?'G39/Z19 · T4z':'G108/Z28 · T4z',31,14,4,feed,32);
 lmb(alz?'ДК2':'ДК1',alz?'G130/Z29 · T4v':'G39/Z19 · T4v',35,16,5,feed,36);
 ign4(112,113,alz?feed:62);
 add('Реле вторичного воздуха','J299',[['2',bat,'Клемма 30'],['4',feed,'Питание обмотки 86'],['6',72,'Управление обмоткой T'],['8','V101','Выход 87']]);
 add('Главное реле',alz?'J363 · до MY2001 / от MY2002 различается нумерация':'J271',[['8',62,'Общая цепь питания 86'],['9',23,'Управление/цепь 86a к ЭБУ'],['2',alz?bat:ig,'Вход питания 15'],['6',alz?'Питающая цепь S229':3,'Выход 87'],['4',ground,'Масса 31']]);
 add('Выключатель тормоза','F · 4 контакта',[['1',bat,'Питание 30 через S13'],['2',53,'Стоп-сигналы'],['3',ig,'Питание 15'],['4',63,'Другой контакт педали тормоза']]);
 add('Выключатель сцепления','F36 · только МКПП',[['1',65,'Сигнал'],['2',ig,'Питание']]);
 add('Круиз-контроль','E45 · только комплектация CCS',[['1',68,'Цепь управления CCS'],['2',67,'Цепь управления CCS'],['3',66,'Цепь управления CCS'],['4',69,'Цепь управления CCS'],['5',ig,'Питание'],['6',69,'Общая цепь с контактом 4 по листу']]);
 add('Комбинация приборов · зелёная','J218 · T32a',[['5',17,'W-диагностика'],['18',20,'CAN H'],['19',21,'CAN L'],['14',78,'Лампа системы двигателя K149']]);
 add('Комбинация приборов · синяя','J218 · T32',[['3',9,'Сигнал скорости'],['11',22,'Тахометр'],['25',75,'Сигнал панели приборов'],...(alz?[[13,73,'Лампа EPC K132']]:[]) ]);
 if(!alz){set(13,'Сигнал генератора W');set(55,'Сигнал клеммы 50');set(77,'Цепь T15/14, назначение не уточнено');set(79,'Цепь T15/15, назначение не уточнено')}
 add('Кондиционер','E87 · по комплектации',[['A2',28,'Сигнал повышения оборотов'],['C12',76,'Сигнал климатической установки']]);
 if(alz)set(52,'Crash-сигнал от J234/69');else set(52,'Crash-сигнал A125 от E3/8');
 set(8,alz?'Цепь T15m/1':'Сигнал ABS J104/13 (при комплектации)');set(12,'Цепь T15m/5, назначение не уточнено');
 add('Стык T15','Белая колодка 15 контактов',[[1,51,'Педаль G79/4'],[2,18,'Педаль G79/2'],[3,50,'Педаль G79/3'],[4,45,'Педаль G185/5'],[5,19,'Педаль G185/1'],[6,64,'Педаль G185/6'],[7,68,'Круиз-контроль'],[8,67,'Круиз-контроль'],[9,66,'Круиз-контроль'],[10,69,'Круиз-контроль'],[11,53,'Тормоз'],[12,63,'Тормоз'],[13,65,'Сцепление'],...(!alz?[[14,77,'Не уточнено'],[15,79,'Не уточнено']]:[])]);
 add('Стык T15m','Красная колодка 15 контактов',[[1,8,'Цепь T15m/1'],[2,28,'Климат'],[3,76,'Климат'],[5,12,'Цепь T15m/5'],[14,21,'CAN L'],[15,20,'CAN H']]);
 add('Стык T10','Коричневая колодка',[[1,17,'W-диагностика'],[2,78,'Лампа системы двигателя'],[3,9,'Скорость'],[10,75,'Сигнал панели']]);
 add('Стык T10m','Чёрная колодка',[[2,22,'Тахометр'],[8,80,'Реле бензонасоса']]);
 add('Стык T3au','Красная 3-контактная колодка',[[2,52,'Crash-сигнал']]);
}
const audiSeq=(a,b)=>Array.from({length:Math.abs(b-a)+1},(_,i)=>a+(a>b?-i:i));
function audiGroups(id=profile[0]){
 const n=audiProfiles.get(id).n;
 if(n===96)return audiLetters.map((label,j)=>({label:label+' · '+(j<3?24:12),cells:j<3?[audiSeq(17,24),audiSeq(1,8),audiSeq(9,16)].map(r=>r.map(k=>k+audiOffsets[j])):[audiSeq(9,12),audiSeq(5,8),audiSeq(1,4)].map(r=>r.map(k=>k+audiOffsets[j])),tab:null,big:j>=3}));
 // Canonical ECU pin-side rows from VAG N97-10138 (80) and N97-0446 (121). Harness mirrored horizontally; latches outer sides.
 if(n===80)return [{label:'52 · 1–52',power:[[null,null],[27,28],[null,null],[1,2]],cells:[audiSeq(41,52),audiSeq(29,40),audiSeq(15,26),audiSeq(3,14)],powerSide:'left',tab:'left'},{label:'28 · 53–80',cells:[audiSeq(74,80),audiSeq(67,73),audiSeq(60,66),audiSeq(53,59)],tab:'right'}];
 return [{label:'81 · 1–81',power:[[4,5],[null,null],[3,null],[1,2]],cells:[audiSeq(24,6),audiSeq(43,25),audiSeq(62,44),audiSeq(81,63)],powerSide:'left',tab:'left'},{label:'40 · 82–121',power:[[119,120,121],[null,null,null],[117,null,118],[114,115,116]],cells:[audiSeq(106,113),audiSeq(98,105),audiSeq(90,97),audiSeq(82,89)],powerSide:'right',tab:'right'}];
}
function audiPin(parent,i,big=false){if(i===null){addEl(parent,'span','').className='audi-empty';return}const b=addEl(parent,'button',audiAddress(i),()=>selectPin(i));b.id='p'+i;b.className=(pins[i]?'':'off')+(num===i?' on':'')+(big?' audi-power':'');b.setAttribute('aria-label','ЭБУ '+audiAddress(i)+' · '+(pins[i]||'Назначение не подтверждено'));}
function drawAudi(){
 const d=audiProfiles.get(profile[0]),shell=$('.shell'),bar=$('#banks');bar.replaceChildren();addEl(bar,'small',d.sheet+' · '+(d.n===96?'Колодки отдельно, поворот для экрана':'Нумерация по заводскому рисунку')).className='audi-note';
 shell.className='shell audi-shell audi-n'+d.n;shell.style.maxWidth='';shell.replaceChildren();
 const groups=audiGroups();for(const g of ecu?groups:[...groups].reverse()){
  const block=addEl(shell,'div','');block.className='audi-bank';block.style.flex=String(g.cells[0].length+(g.power?.[0].length||0));
  addEl(block,'small',g.label).className='audi-bank-title';const body=addEl(block,'div','');body.className='audi-bank-body';
  const grid=()=>{const el=addEl(body,'div','');el.className='audi-grid';el.style.gridTemplateColumns='repeat('+g.cells[0].length+',minmax(0,1fr))';el.style.flex=String(g.cells[0].length);for(const r of g.cells){for(const i of ecu?r:[...r].reverse())audiPin(el,i,!!g.big)}};
  const power=()=>{if(!g.power)return;const el=addEl(body,'div','');el.className='audi-grid audi-power-grid';el.style.gridTemplateColumns='repeat('+(d.n===121?6:g.power[0].length)+',minmax(0,1fr))';el.style.flex=String(g.power[0].length*1.25);el.style.gridTemplateRows='repeat(4,minmax(0,1fr))';for(const [ri,r] of g.power.entries()){const row=ecu?r:[...r].reverse();if(d.n===121){let values=row.filter(i=>i!==null),span=values.length===3?2:values.length===2&&r.length===2?3:2,start=values.length===1?3:values.length===2&&r.length===3?2:1;for(const [ci,i] of values.entries()){audiPin(el,i,true);const b=el.lastElementChild;b.style.gridRow=String(ri+1);b.style.gridColumn=(start+ci*span)+' / span '+span}}else for(const i of row)audiPin(el,i,true)}};
  const left=ecu?g.powerSide==='left':g.powerSide==='right';if(left){power();grid()}else{grid();power()}
  if(g.tab){const tab=addEl(block,'i','');tab.className='audi-lever '+((ecu?g.tab==='left':g.tab==='right')?'left':'right');tab.title='Выдвижной фиксатор колодки'}
 }
}
function renderAudi(){
 const p=current,[n,t]=p?.links[key]||[],side=$('aside');$('main').classList.toggle('split',!!(p||num));
 for(let i=1;i<=count;i++){const b=$('#p'+i);if(b){b.classList.toggle('on',i===num);b.classList.toggle('off',!pins[i]&&i!==num)}}
 side.replaceChildren();$('#reset').hidden=false;let title=num?(pins[num]||'Назначение не подтверждено'):'Выбери контакт ЭБУ',desc=num?'ЭБУ '+audiAddress(num)+' · '+audiProfiles.get(profile[0]).sheet:'Номера и соединения по заводским схемам; сверить код двигателя и модельный год/VIN.',badge=num?'ЭБУ '+audiAddress(num):'';
 if(p){addEl(side,'strong',p.name);addEl(side,'small',p.title);const g=p.geometry,face=addEl(side,'div','');face.className='plug audi-sensor '+(g?'audi-'+g.shape:'audi-numbers');if(g?.tab)addEl(face,'i','').className='audi-latch '+(g.tab==='side'?(mate?'left':'right'):'top');
  let rows=g?.rows||[Object.keys(p.links)];if(!g&&rows[0].length>8)rows=[rows[0].slice(0,8),rows[0].slice(8)];
  for(const row of rows){const el=addEl(face,'div','');for(const k of g&&mate?[...row].reverse():row){const b=addEl(el,'button',k,()=>choose(p,k));b.className=String(k)===String(key)?'on':typeof p.links[k]?.[0]==='number'?'':'off';b.setAttribute('aria-label','Контакт '+k+' · '+(p.links[k]?.[1]||'Назначение не подтверждено'));if(!p.links[k])b.disabled=true}}
  if(g){const controls=addEl(side,'div','');controls.className='switches';addEl(controls,'button',mate?'Датчик ⇄':'Коса ⇄',flipMate).id='mate';addEl(controls,'small',mate&&g.tab==='side'?g.label.replace('справа','слева'):g.label).className='guide';const a=addEl(side,'a','Заводской рисунок');a.href=g.source;a.className='audi-ref'}else addEl(side,'small','Номера по схеме · форма и защёлка не подтверждены').className='guide';
  if(others.length>1){const branch=addEl(side,'div','');branch.className='branch';addEl(branch,'button','Ветвь '+(index+1)+' из '+others.length+' →',cycle)}
  if(key){title=t||'Назначение не подтверждено';badge=num?'ЭБУ '+audiAddress(num):p.name+' · '+key;desc=p.name+' / '+key+' ↔ '+(typeof n==='number'?'ЭБУ '+audiAddress(n):n||'Не подтверждено')}else{title=p.name;desc='Выбери контакт справа'}
 }else if(num){addEl(side,'strong',audiAddress(num));addEl(side,'small',pins[num]?'Нет подтверждённого номера ответного контакта':'Назначение не указано')}
 $('#badge').textContent=badge;$('#info').replaceChildren();addEl($('#info'),'b',title);addEl($('#info'),'br','');addEl($('#info'),'small',desc)
}
function audiHelp(){
 const d=audiProfiles.get(profile[0]);panel.hidden=false;search.hidden=true;list.replaceChildren();addEl(list,'b',profile[1]+' · '+profile[2]);addEl(list,'p',d.sheet+'. '+d.note+' Сверить VIN, код мотора, маркировку ЭБУ и провода. Серые позиции не доказаны свободными.');
 addEl(list,'p','ADP: заводские листы 3/42/87 называют контакты A–E; 3×24 + 2×12 = 96. Упоминание испытательной колодки 80 в общем руководстве Motronic само по себе не подтверждает 80-контактный ADP; все найденные схемы ADP используют буквенные обозначения. SIMOS 2 — 52+28, SIMOS 3 — 81+40; торцы по рисункам стандартных заводских колодок VAG, не фотография конкретного ЭБУ 8D. Для ADP отдельные колодки повёрнуты для компактности, положение защёлки не переносилось без подтверждения.');
 addEl(list,'p','Справа заводские виды торцов только там, где удалось определить корпус. Номера на реле — номера гнёзд монтажного блока, не универсальная нумерация 85/86. Ветви могут обозначать электрически общую цепь питания, а не выход ЭБУ. Номера ДК для ANA и ALZ отличаются.');
 for(const [label,url] of [['Заводская схема выбранного исполнения',d.doc],['ADP A–E: вид разъёмов V24-1193',audiFigBase+'a4-3210.png'],['Simos 80: вид разъёмов A28-0022',audiFigBase+'a4-3472.png'],['VAG T121: N97-0446',audi121Fig],['VAG T80: N97-10138','https://www.cmfdisplay.ru/download/Docs/bloks%201K.pdf#page=10'],['ANA — электрический контроль EGR, сигнал G212','https://workshop-manuals.com/audi/a4_mk1/power_unit/4-cylinder_engine_%282-valve%29_mechanics/exhaust_system/exhaust_gas_recirculation_system_vehicles_with_engine_code_letters_ana/electrical_test_of__exhaust_gas_recirculation_valve_n18__and___exhaust_gas_recirculation_potentiometer_g212/checking_signal_wire_between__exhaust_gas_recirculation_potentiometer__g212__and_engine_control_unit/']]){const a=addEl(list,'a',label);a.href=url;a.style.display='block';a.style.color='var(--mint)'}list.scrollTop=0
}
