// Volkswagen Transporter T5. Original VW current-flow diagrams; variant-specific only.
(()=>{
const doc='https://www.todomecanica.com/component/k2/download/9758_e19523c997d34b077d9ecc2da5a83136.html',loc='https://es.scribd.com/document/955080036/s47j-4-204',geomDoc='https://www.cmfdisplay.ru/download/Docs/bloks%201K.pdf#page=12',laterLoc='https://www.scribd.com/document/459789563/vw-t5-2003-component-locations-eng';
const pg=n=>doc+'#page='+n,range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i),r=(a,b,c)=>range(a,b).map(n=>c+'/'+n),p=n=>'T60/'+n,h=n=>'T94/'+n;
function groups(){
 const rows94=[[...r(1,2,'T94'),...r(7,28,'T94')],[...r(3,4,'T94'),...r(29,50,'T94')],[null,null,...r(51,72,'T94')],[...r(5,6,'T94'),...r(73,94,'T94')]],cells=[];
 for(let i=0;i<4;i++)for(let n=0;n<22;n++)cells.push([h(7+i*22+n),i*2+1,n+3,2,1]);
 [[1,1,1],[2,1,2],[3,4,1],[4,4,2],[5,7,1],[6,7,2]].forEach(([n,y,x])=>cells.push([h(n),y,x,2,1]));
 return [{label:'T60',tab:'left',rows:[0,1,2,3].map(i=>r(1+15*i,15+15*i,'T60'))},{label:'T94',tab:'right',rows:rows94,physical:{cols:24,lines:8,height:4,cells}}];
}
const x=(n,m,desc)=>[n,m,desc],P=(n,m,t)=>x(n,p(m),t),H=(n,m,t)=>x(n,h(m),t);
function pdProfile({id,motor,section,first,cyl,late}){
 const four=cyl===4,refs=[],s=[],A={},buses=[];
 const card=(name,page,entries,extra='')=>{
  refs.push([name,pg(page)]);
  for(const [k,v,t] of entries){if(v && /^T(?:60|94)\/\d+$/.test(v)&&!A[v]) A[v]=name+' · '+k+' · '+t;}
  s.push(ecuCard(name,'VW № '+section+' · лист '+(page-first+1)+(extra?' · '+extra:''),entries));
 };
 const ip=first+(late?4:3),rp=first+(late?5:4),hp=first+(late?6:5),cp=first+(late?7:6),bp=first+(late?8:7),ap=first+(late?10:8);
 const inj=four?[46,1,47,48]:[46,47,2,48,1],ipins=four?[5,3,2,6]:[5,3,2,6,1];
 const colors=four?['br/ro',late?'br/gn':'br/gr (до 05.2004) / br/gn (с 06.2004)','br/ws',late?'br/bl':'br/sw (до 05.2004) / br/bl (с 06.2004)']:['br/ro','br/ge','br/ws','br/sw',late?'br/gr':'br/gn (до 05.2004) / br/gr (с 06.2004)'];
 const head=four?'T8k':'T6r',common=four?7:4;
 for(let i=0;i<cyl;i++)card('Насос-форсунка '+(i+1),ip,[P(1,inj[i],'Управление N'+(240+i)+' · '+colors[i]+' · '+head+'/'+ipins[i]),x(2,'250 · общая цепь форсунок','br · общая цепь D95')]);
 card('Разъём головки цилиндров '+head,ip,[...inj.map((n,i)=>P(ipins[i],n,'Насос-форсунка '+(i+1)+' · '+colors[i])),P(common,31,'Общая цепь D95 · T60/31 и T60/32; не подавать питание'),...(four?[x(1,null,'Не показан на этом листе'),x(4,null,'Не показан на этом листе'),x(8,null,'Не показан на этом листе')]:[])]);
 for(const n of [31,32])A[p(n)]='Общая цепь форсунок D95 · '+head+'/'+common;
 buses.push([p(31),p(32)]);
 card('Предохранитель питания SD32',ip,[H('32b',3,'Питание J623 через SD32, D113 · ro/li, 2,5 мм²'),x('32a','Реле питания J317','Питание после реле')]);
 for(const n of [3,5,6])A[h(n)]='Питание J623 от SD32 (30 A), соединение D113 · ro/li';
 buses.push([3,5,6].map(h));
 card('Датчик температуры топлива G81',rp,[P(1,40,(four?'br':'ro')+' · цепь G81'),P(2,39,(four?'ro':'br')+' · цепь G81')]);
 card('Электроклапан наддува N75',rp,[x(1,'SD10 / D114','Питание · ge/sw'),P(2,29,'ro/ge · управление')]);
 card('Реле топливного насоса J17',rp,[H(85,52,'ge · управление J17'),x(86,'SD14','Питание катушки'),x(30,'SD30','Питание контактов'),x(87,'T10c/8 · топливный насос','Выход реле')]);
 if(!late){
  card('Электроклапан EGR N18',rp,[x(1,'SD10 / D114','ge/sw · питание'),H(2,13,'li/sw · управление')]);
  card('Клапан заслонки коллектора N239',rp,[x(1,'SD10 / D114','ge/sw · питание'),P(2,60,'sw/ro · управление')]);
  if(!four)card('Клапан переключения охладителя EGR N345',rp,[x(1,'SD10 / D114','ge/sw · питание'),H(2,15,'li/ro · управление, до 05.2004')]);
 } else if(!four)card('Клапан переключения охладителя EGR N345',rp,[x(1,'SD10 / D114','ge/sw · питание'),P(2,15,'sw/ro · управление через T6bz/5')]);
 if(four&&!late){
  card('Датчик распредвала G40 · T3a',hp,[x(1,'87a / D180','Питание · sw/gr'),P(2,28,'ge · цепь G40'),P(3,12,'gn · цепь G40')]);
  card('Датчик коленвала G28 · T3b',hp,[P(1,58,'ws · цепь G28'),P(2,43,'br (на стороне датчика) · цепь G28'),x(3,'200 · экран','sw · экран, соединён с цепью T60/43 на схеме')]);
 }else if(four&&late){
  card('Датчик распредвала G40 · T3a',hp,[P(1,27,'sw/gr · цепь G40'),P(2,28,'ge · цепь G40'),P(3,12,'gn · цепь G40')]);
  card('Датчик коленвала G28 · T3ae',hp,[P(1,42,'ws · цепь G28'),P(2,58,'br · цепь G28'),P(3,57,'sw · цепь G28')]);
 }else{
  card('Датчик распредвала G40',hp,[P(1,27,'ro/ws · цепь G40'),P(2,28,'sw/bl · цепь G40'),P(3,12,'sw/gn · цепь G40')],late?'T3af':'T3a');
  card('Датчик коленвала G28 · T3b',hp,[P(1,58,'br · цепь G28'),P(2,43,'ws · цепь G28'),P(3,57,'sw · экран; '+(late?'схема 131/6':'вариант с мая 2004; ранее экран 200'))]);
 }
 card('Датчик давления наддува G31 и температуры воздуха G42',hp,[H(1,76,'br/ws · цепь G42'),H(2,38,'bl/ge · цепь G42'),H(3,62,'br/ws · цепь G31'),H(4,78,'br/ws · цепь G31')]);
 card('Датчик температуры ОЖ G62',cp,[P(1,52,'bl · цепь G62'),P(2,53,'br · цепь G62')]);
 const m=late&&!four;
 card('ДМРВ G70',cp,[H(m?1:5,82,m?'sw/ro · цепь G70':'sw · цепь G70'),x(m?5:2,'SD20 / D136','sw · питание'),H(m?4:3,60,'gn · цепь G70'),H(m?2:4,m?33:40,'ro/li · цепь G70')]);
 A[h(18)]='Соединение D136 (15a) · SD20 · sw';
 for(const n of [1,2,4])A[h(n)]='Масса 131 · br 2,5 мм²';
 buses.push([1,2,4].map(h));
 card('Выключатель педали сцепления F36',bp,[x(2,'SD19 / B278','bl/ro · питание'),H(3,43,'ws/ro · сигнал')]);
 card('Выключатель тормоза F / F47',bp,[x(1,'SB9','ro/sw · питание стоп-сигнала'),x(2,'SD19 / B278','bl/ro · питание F47'),H(3,65,'ws/ge · сигнал F47'),H(4,87,'sw/ro · выход стоп-сигналов')]);
 card('Педаль акселератора G79 / F60 / F8',ap,[H(1,59,'gn/ws · цепь F60/F8'),H(2,84,'ge/gn · цепь G79'),H(3,39,'gr/ro · сигнал G79'),H(4,83,'ws/bl · цепь G79'),H(5,61,'gr/bl · цепь F8'),H(6,17,'br/ws · цепь F60')]);
 card('Датчик температуры ОЖ на выходе радиатора G83',late?hp:ap,[P(1,37,'sw · цепь G83'),P(2,38,'gn · цепь G83')]);
 card('Блок управления вентилятором J293',ap,[H(late?1:5,47,'bl/br · линия управления через T10n/8')],late?'T3u':'T6u, без кондиционера');
 A[h(25)]='Блок управления вентилятором J293/J671 · bl/gn, через T10n/4 (условное оборудование)';
 A[h(89)]='CAN-H силового агрегата · or/sw · D159';
 A[h(66)]='CAN-L силового агрегата · or/br · D160';
 A[h(72)]='K-диагностика · gr/ws · D166';
 card('Диагностические цепи / шина CAN',ap,[H('CAN-H',89,'or/sw · B383'),H('CAN-L',66,'or/br · B390'),H('K',72,'gr/ws · B444')],'функции, не контакты OBD');
 A[h(20)]='Круиз-контроль E45 · sw/ge (при наличии)';
 if(!late||!four)A[h(90)]='Скорость автомобиля B464 · ws/li, через T10l/10';
 if((!late&&four)||(late&&four)){
  A[h(50)]='Блок магнитной муфты кондиционера J153, контакт 7 · bl/gn (опция)';
  A[h(85)]='Блок магнитной муфты кондиционера J153, контакт 1 · bl/ro (опция)';
  A[p(14)]='Блок магнитной муфты кондиционера J153, контакт 3 · ws (опция)';
 }
 A[h(68)]='Релейная цепь E-box · br/ws · контакт 6';
 A[h(49)]='Релейная цепь E-box · bl/ge · контакт 9';
 if(!late)A[h(91)]='Релейная цепь E-box · ge/bl · контакт 5';
 if(late){
  card('Мотор/потенциометр впускной заслонки V157/G336',first+9,[P(1,19,'sw/ro · цепь V157/G336'),P(2,56,'gn/gr или gn/ro по дате · цепь V157/G336'),P(3,41,'br · цепь V157/G336'),P(4,4,'bl/ws · цепь V157/G336'),P(5,30,'sw/ws · цепь V157/G336')]);
  card('Электроклапан EGR N18 / потенциометр G212',first+9,[P(1,26,'sw/ro · цепь G212/N18'),P(2,49,'gn/ws · цепь G212/N18'),P(3,23,'br/gn · цепь G212/N18'),P(5,24,'bl/gn · цепь G212/N18'),P(6,50,'gr/ws · цепь G212/N18')]);
  card('Лямбда-зонд G39 / нагреватель Z19',first+9,[H(1,32,'ws/ro · цепь G39'),H(2,10,'ws/br · цепь G39'),H(3,51,'li/ws · нагреватель'),x(4,'SD31 · питание','ro/bl · нагреватель'),H(5,54,'gn/ro · цепь G39'),H(6,77,'gn/br · цепь G39')],'только DPF');
  card('Датчик температуры выхлопа G235',first+9,[H(1,23,'ro/gr · цепь T2ah/1'),H(2,53,'br/gr · цепь T2ah/2')],'только DPF');
  card('Датчик температуры выхлопа G448',first+9,[H(1,9,'ws/ge · T2ak/1'),H(2,75,'gn/ge · T2ak/2')],'только DPF');
  card('Датчик температуры выхлопа G495',first+9,[P(1,21,'ws/sw · T2aj/1'),P(2,22,'gn/sw · T2aj/2')],'только DPF');
  card('Датчик давления выхлопа G450',first+9,[H(1,58,'li/ge · цепь G450'),H(2,12,'ro/gr · цепь G450'),H(3,11,'sw/ws · цепь G450')],'только DPF');
  card('Блок накала J179',cp,[H(10,30,'gr/sw · цепь J179'),H(9,63,'gr/br · цепь J179')]);
  A[h(26)]='Сигнал J519 T18a/13 · bl (вариант по дате выпуска)';
 }
 const linked=new Set(s.flatMap(c=>Object.values(c.links).map(v=>v[0])));
 for(const [g,t] of Object.entries(A)) if(!linked.has(g))s.push({...ecuCard(t,'Функциональная цепь · по заводской схеме, без подтверждённого ответного номера',[['Цепь',g,t]]),logicalOnly:true});
 ecuDefine({id,make:'Volkswagen',name:'Transporter T5 (7H) · '+motor,ecu:'J623 · T60 + T94',sheet:'VW Current Flow Diagram № '+section,doc:pg(first),groups:groups(),view:'harness',assignments:A,sensors:s,buses,note:'Заводская схема VW № '+section+'; '+(late?'исполнение с января 2006 (DPF-цепи только при наличии).':'исходная серия с марта 2003; условные цепи разделены датой/комплектацией.')+' Контакты вне изученных листов не обозначены пустыми. Основные колодки T60/T94 показаны по VW Fitting Locations N97-0440. Номера выводов датчиков и цвета проводов по цепным схемам; физический торец и положение защёлки ответных колодок не подтверждены. Перед работой сверить код двигателя, дату выпуска, VIN.',sources:[['VW схема № '+section+' / старт',pg(first)],['VW Fitting Locations T5, 4/5, N97-0440',loc],['Оригинальный рисунок N97-0440 (повтор в Golf)',geomDoc],...(late?[['Fitting Locations T5, 2003+, T94/T60',laterLoc]]:[]),...refs]});
}
pdProfile({id:452001,motor:'1.9 TDI AXC / AXB · с 03.2003',section:4,first:67,cyl:4,late:false});
pdProfile({id:452002,motor:'2.5 TDI AXD / AXE · с 03.2003',section:5,first:78,cyl:5,late:false});
pdProfile({id:452003,motor:'1.9 TDI BRR / BRS · с 01.2006',section:132,first:1062,cyl:4,late:true});
pdProfile({id:452004,motor:'2.5 TDI BNZ / BPC · с 01.2006',section:131,first:1049,cyl:5,late:true});
})();
