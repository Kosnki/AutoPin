// VW Transporter T5.2 OEM 10.2014 current-flow sections 7/8; Fitting Locations 801/1.
// This patch requires transporter-data.js and transporter-cr-data.js first.
(()=>{
 const doc='https://drive.google.com/file/d/187BCR6mFEYu9qJdjwNqZkdqIt-yjP2Am/view',loc='https://drive.google.com/file/d/1kX-Jo96VRPYUHYOjJw3Pdaj8sMg_gRpx/view';
 const p=n=>'T60/'+n,h=n=>'T94/'+n,P=(k,n,t)=>[k,p(n),t],H=(k,n,t)=>[k,h(n),t],X=(k,n,t)=>[k,n,t];
 for(const id of [452005,452006]){
  const d=ecuProfiles.get(id),cf=id===452006,sec=cf?8:7;
  if(!d)throw Error('Missing CR '+id);
  d.groups=JSON.parse(JSON.stringify(ecuProfiles.get(452001).groups));
  d.numberOnly=false;d.view='harness';d.addresses=d.groups.flatMap(g=>g.rows.flat()).filter(a=>a!==null&&a!==undefined&&a!=='').map(String);
  d.sources.push(['VW Fitting Locations № 801/1 (04.2011), N97-0440, PDF p.5 · модель 7E',loc+'#page=5'],['VW Current Flow Diagram № '+sec+' (10.2014) · полноразмерный заводской PDF',doc]);
  const remove=(test)=>{d.sensors=d.sensors.filter(c=>!test(c.name));};
  function card(name,n,entries){
   const page=(cf?94:77)+n-1;
   d.sources.push(['VW № '+sec+'/'+n+' · '+name,doc+'#page='+page]);
   d.sensors.push(ecuCard(name,'VW № '+sec+'/'+n+' · 10.2014',entries));
   for(const [k,a,t] of entries) if(/^T(?:60|94)\/\d+$/.test(a||'')) {
    const v=name+' · '+k+' · '+t;
    if(!d.assignments[a]||/цепь на листе|не подтверж|сверить конкретный|G62\/G40|точный вывод/i.test(d.assignments[a]))d.assignments[a]=v;
   }
  }
  remove(n=>/Форсунка N3[0-3]|Цепи G62|Датчик частоты G28|Датчики температуры выхлопа|Реле дополнительного насоса ОЖ J496|Клапаны N75 \/ N220|Датчик температуры ОЖ на выходе радиатора G83/.test(n));
  const inj=[[31,46,'br/sw','br/rt','T2h'],[17,2,'br/bl','br/gn','T2i'],[16,1,'br/sw','br/ge','T2j'],[32,47,'br/bl','br/ws','T2k']];
  inj.forEach(([a,b,c,e,t],i)=>{delete d.assignments[p(a)];delete d.assignments[p(b)];card('Форсунка N'+(30+i)+' · цилиндр '+(1+i)+' · '+t,cf?11:10,[P(1,b,e+' · 1,5 мм²'),P(2,a,c+' · 1,5 мм²')]);});
  for(const a of [43,54,10,44,51,42,49,34,41,40,52,20,5])delete d.assignments[p(a)];
  for(const a of [93,16,9,75,32,89])delete d.assignments[h(a)];
  card('Датчик температуры ОЖ G62',6,[P(1,43,'gn · 0,5 мм²'),P(2,54,'br · 0,5 мм²')]);
  card('Датчик Холла распредвала G40 · T3bf',6,[P(1,10,'sw · 5 В'+(cf?' · D174':'')),P(2,44,'bl · сигнал'),P(3,51,'br · масса'+(cf?' · 458':''))]);
  if(cf)card('Датчик давления наддува 2 G447',6,[P(1,10,'sw · D174 (5 В)'),P(2,51,'br · 458 (масса)'),P(3,28,'gn · сигнал')]);
  card('Реле дополнительного насоса ОЖ J496',6,[H(22,93,'vi · обмотка'),X(12,'D180','sw/gr · 87a'),X(52,'J708/9','rt/bl · через T10h/1'),X(32,'Дорожка 17','rt/bl')]);
  card('Датчик температуры топлива G81',7,[P(2,42,'ws · сигнал'),P(1,53,'br · масса 283')]);
  card('Дроссель J338 · V157 / G69',7,[P(5,49,'bl/ws · мотор'),P(4,34,'br/ws · мотор'),P(2,41,'gn/ge · потенциометр'),P(1,25,'rt · D141 (5 В)'),P(3,53,'br · масса 283')]);
  card('Датчик давления топлива G247',7,[P(1,53,'br · масса 283'),P(2,40,'ge · сигнал'),P(3,25,'rt · D141 (5 В)')]);
  card('Датчик частоты вращения G28',7,[P(1,25,'rt · D141 (5 В)'),P(2,52,'gr · сигнал'),P(3,53,'br · масса 283')]);
  card(cf?'Потенциометр регулирующей заслонки G584':'Датчик положения регулятора наддува G581',8,[P(1,53,'br · масса 283'),P(2,58,'ge/gr · сигнал'),P(3,25,'rt · D141 (5 В)')]);
  card('Клапан EGR N18 / G212 · T6bw',8,[P(1,25,'rt · 5 В'),P(2,4,'gn/ws · мотор'),P(3,53,'br · масса 283'),P(5,57,'gn/bl · потенциометр'),P(6,19,'gr/ws · мотор')]);
  card('Клапан дозирования топлива N290',8,[P(1,60,'sw/gn · управление'),X(2,'D189','bl/sw · 87a через T10e/3')]);
  card('Клапан регулирования давления топлива N276',8,[P(1,45,'sw/ge · управление'),X(2,'D189','bl/sw · 87a через T10e/3')]);
  d.assignments[p(25)]='Опорные 5 В · D141 · J338, G247, G28, '+(cf?'G584':'G581')+', G212';
  d.assignments[p(53)]='Масса датчиков · 283 · G81, G69, G247, G28, '+(cf?'G584':'G581')+', G212';
  const n=cf?13:12;
  if(cf){
   card('Клапан выпускной заслонки N220',n,[P(2,20,'gr/br · через T10e/6'),X(1,'D114','ge/sw · питание')]);
   card('Электроклапан наддува N75',n,[P(2,5,'gr/sw · через T10e/10'),X(1,'D114','ge/sw · питание')]);
  }else d.assignments[p(20)]='Электроклапан наддува N75 · контакт 2 · gr/br';
  card('Датчик температуры ОЖ на выходе радиатора G83',n,[H(1,16,'sw · через T10g/3'),H(2,89,'br · D121, через T10g/4')]);
  card('Датчик температуры выхлопа '+(cf?'G235':'G235 / G448 · по комплектации')+' · T2ah · с DPF',n,[H(1,89,'br · D121'),H(2,9,'rt · сигнал')]);
  card('Датчик температуры выхлопа G648 · T2cq · с DPF',n,[H(1,89,'br · D121, через T17g/6'),H(2,75,'bl · T17g/7')]);
  card('Датчик температуры выхлопа G495 · T2cr · с DPF',n,[H(1,89,'br · D121, через T17g/4'),H(2,32,'gn · T17g/5')]);
  d.assignments[h(89)]='Общая масса D121 · G83/G235'+(cf?'':'/G448')+'/G648/G495';
  card('Датчик давления впускного коллектора G71',n+1,[H(1,79,'br/gn · D119, с DPF / напрямую без DPF'),H(3,14,'ge · D120/ ge/sw 5 В с DPF'),H(4,12,'bl · сигнал')]);
  card('Датчик давления выхлопа G450 · T3az · DPF · 2WD',n+1,[H(1,14,'ge/sw · D120'),H(2,79,'br/gn · D119'),H(3,34,'ge/bl · сигнал')]);
  card('Датчик давления выхлопа G450 · T3az · DPF · 4WD',n+1,[H(1,14,'ge/sw · через T17g/1, D120'),H(2,79,'br/gn · через T17g/2, D119'),H(3,34,'ge/bl · через T17g/3')]);
  d.assignments[h(14)]='Опорное питание G71/G450 · ge / ge/sw · D120 (DPF)';
  d.assignments[h(79)]='Масса G71/G450 · br/gn · D119 (DPF)';
  // Exact additional power, relay, fan and pedal circuits visible in the full-size source.
  remove(n=>/Блок управления вентилятором J293|Реле дополнительного топливного насоса J49|Положительное соединение D78/.test(n));
  delete d.assignments[h(90)];delete d.assignments[h(46)];delete d.assignments[p(15)];
  card('Реле питания ЭБУ J317',4,[H(6,69,'bl/rt · клемма 85'),X(4,'D50','rt · клемма 86'),X(2,'D50','rt · клемма 30'),X(8,'D101','sw/ge · клемма 87')]);
  card('Генератор C / регулятор C1',4,[H(2,65,'ws/ge · DFM через T10g/1 (лист 2)'),H(1,70,'bl · L через T10a/2 и T10l/4 (лист 2)')]);
  card('Предохранитель SD20 · 5 A',4,[H('20b',87,'sw/gn · 15a, через дорожку 15 (лист 3)'),X('20a','D100','sw/ws')]);
  card('Предохранитель SD9 · 5 A',4,[H('9b',92,'rt · клемма 30, через дорожку 19 (лист 3)'),X('9a','D50','rt')]);
  card('Датчик тормозной педали F',9,[H(1,21,'ws/ge'),H(3,33,'sw/rt · B131 через T10/6'),X(2,'Масса · дорожка 55','br'),X(4,'SD3 · дорожка 25','bl/ge')]);
  card('Блок ABS J104 · T47',9,[H(38,33,'sw/rt · B131 через T10/6 и T10f/2')]);
  card('Переключатель круиз-контроля E45 · T41',9,[H(29,64,'sw/ge · B441 через T10/1'),X(26,'B441','sw/ge · вариант CCS')].slice(0,cf?1:2));
  if(cf){
   card('Датчик положения сцепления G476 · МКПП',9,[H(2,63,'ws/rt · T10/7'),H(3,62,'vi/sw · D109 через T10m/6; общая цепь с T94/42'),X(1,'Масса · дорожка 53','br · T10m/7'),X(4,'SD19 · дорожка 34','bl/rt · T10h/3')]);
   card('Мехатроник DSG J743 · T16m',9,[H(2,42,'vi/sw → br/bl · D109 через T10m/6 и T10a/3; общая цепь с T94/62')]);
   d.buses.push([h(42),h(62)]);
  } else card('Выключатель сцепления F36 · МКПП',9,[H(3,63,'ws/rt · T10/7'),X(2,'SD19 · дорожка 34','bl/rt · T10h/3')]);
  card('Вентилятор J293 / V7 · T4ax · малая/средняя мощность',cf?12:11,[H(3,90,'bl/gn · управление'),X(1,'Питание · дорожка 9','rt'),X(2,'Управляющее питание · дорожка 26','sw/ws'),X(4,'642 · масса','br')]);
  card('Вентилятор J293 / V7 · T4ak · повышенная мощность',cf?12:11,[H(4,90,'bl/gn · управление'),X(2,'Питание · дорожка 8','sw'),X(3,'Управляющее питание · дорожка 27','sw/ws'),X(1,'642 · масса','br')]);
  card('Реле дополнительного топливного насоса J49',cf?16:15,[P(8,15,'sw/ws · клемма 85, через T10e/9'),X(10,'D110','bl/rt · клемма 86'),X(6,'D78','rt/bl · клемма 30'),X(7,'V393 / T2dp/2','gn · клемма 87')]);
  card('Реле топливного насоса J17',cf?16:15,[H(2,46,'ge · клемма 85, управление'),X(1,'D110','bl/rt · клемма 86'),X(3,'D78','rt/bl · клемма 30'),X(5,'G6 · питание насоса','bl/ge · клемма 87')]);
  if(cf){
   card('Предохранитель SB21 · 5 A · без внешнего электрического интерфейса',10,[H('21b',45,'rt → ge/gr · клемма 50 через T10m/5, B276'),X('21a','B239','sw · клемма 50')]);
   card('Реле блокировки стартера J433',10,[H(4,25,'bl/rt · обмотка'),H(5,85,'sw/bl · D107'),X(2,'Дорожка 12','rt · питание'),X(1,'J434/2','rt'),X(3,'D108','sw/ws')]);
   card('Реле блокировки стартера J434',10,[H(4,26,'bl/rt · обмотка'),X(2,'J433/1','rt'),X(1,'D108','sw/ws'),X(3,'D108','sw/ws')]);
  }else card('Стартер B · клемма 50',4,[H(50,45,'rt · клемма 50, дорожка 12, лист 2')]);
  // Clean fallback cards if a precise endpoint now exists.
  for(const s of d.sensors)if(s.logicalOnly&&/Питание 30g через SD32|^Масса 31/.test(s.name))s.name+=' · '+Object.values(s.links)[0][0];
  const real=new Set(d.sensors.filter(s=>!s.logicalOnly).flatMap(s=>Object.values(s.links).map(v=>v[0])));
  d.sensors=d.sensors.filter(s=>!s.logicalOnly||!s.name.includes('Цепь')||!Object.values(s.links).every(v=>real.has(v[0])));
  d.note='Заводская частичная распиновка Common Rail № '+sec+' (10.2014); торец T60/T94 подтверждён рисунком N97-0440 в VW Fitting Locations 801/1 (04.2011). Номера датчиков и промежуточных колодок указаны по схеме; физические торцы датчиков не подтверждены. Различия DPF, привода и комплектации учитывать отдельно. Непоказанные контакты не считать неиспользуемыми. Сверить VIN, код мотора и номер блока.';
 }
})();
