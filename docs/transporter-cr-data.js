// VW T5 facelift Common Rail. Partial factory current-flow mapping; no inferred housing faces.
(()=>{
 const doc='https://ru.scribd.com/document/699987074/Vw-t5-2009-Wiring-Diagrams-Eng',loc='https://www.scribd.com/document/720102391/Vw-t5-2009-Component-Locations-Eng';
 const p=n=>'T60/'+n,h=n=>'T94/'+n,range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i),x=(n,m,t)=>[n,m,t],P=(n,m,t)=>x(n,p(m),t),H=(n,m,t)=>x(n,h(m),t);
 function build(id,cf){
  const sec=cf?8:7,A={},s=[],refs=[],buses=[];
  const image=n=>'https://portal-diagnostov.com/images2/vw-new/TRANSPORTER/7E0-00'+sec+String(n).padStart(2,'0')+'1014.svg.webp';
  const page=n=>cf&&n>=10?n+1:n;
  function card(name,n,entries){ const actual=page(n);refs.push(['VW № '+sec+'/'+actual+' · '+name,image(actual)]); for(const [k,v,t] of entries) if(v&&/^T(?:60|94)\/\d+$/.test(v)&&!A[v]) A[v]=name+' · '+k+' · '+t;s.push(ecuCard(name,'VW № '+sec+'/'+actual+' · 10.2014',entries));}
  function logical(name,n,entries){card(name,n,entries);s[s.length-1].logicalOnly=true;}
  card('Предохранитель SD32 · 30 А',5,[H('32b',3,'rt/vi · цепь D113, 30g'),x('32a','Реле питания J317','sw/ge · питание после реле')]);
  for(const n of [3,5,6])A[h(n)]='Питание 30g через SD32 / D113 · rt/vi 2,5 мм²';
  buses.push([3,5,6].map(h));
  for(const n of [1,2,4])A[h(n)]='Масса 31 · 131 · br 2,5 мм²';
  buses.push([1,2,4].map(h));
  card('Блок накала J179 · T11',5,[H(10,61,'gr/sw · линия J179'),H(9,20,'gr/br · линия J179'),x(11,'30','rt · питание'),x(7,'31','br · масса'),x(1,'Свеча Q10','sw/rt'),x(2,'Свеча Q11','sw/bl'),x(3,'Свеча Q12','sw/gn'),x(4,'Свеча Q13','sw/ge')]);
  card('Датчик давления наддува G31 / температуры воздуха G42 · T4',11,[H(2,30,'gn · цепь G31/G42'),H(1,66,'sw · цепь G31/G42'),H(3,17,'gr/rt · цепь G31/G42'),H(4,83,'gr/ws · цепь G31/G42')]);
  card('ДМРВ G70',11,[x(1,'SD · питание','Цепь питания по схеме'),H(2,39,'gn · цепь G70'),H(3,23,'rt/vi · цепь G70'),H(4,18,'sw/rt · цепь G70')]);
  logical('Блок управления вентилятором J293',11,[H('Управление',90,'bl/gn · вариант по мощности вентилятора')]);
  card('Лямбда-зонд G39 / нагреватель Z19 · T6a',14,[H(6,78,'gn/br · цепь G39'),H(1,77,'ws/rt · цепь G39'),H(5,55,'gn/rt · цепь G39'),H(2,56,'ws/br · цепь G39'),H(3,73,'vi/ws · нагреватель'),x(4,'Питание · дорожка 39','rt/bl · нагреватель; DPF')]);
  card('Педаль акселератора G79/G185 · T6t',14,[H(3,74,'br · через T10d/4'),H(4,53,'ws · через T10d/5'),H(2,15,'gr · через T10d/3'),H(5,8,'br · через T10d/6'),H(1,13,'ge · через T10d/2'),H(6,54,'sw · через T10d/1')]);
  card('Реле дополнительного топливного насоса J49',15,[P(85,15,'sw/ws · через T10e/9'),x(86,'SD · питание','bl/rt'),x(30,'30a / D78','rt/bl'),x(87,'V393','gn · выход реле')]);
  logical('Положительное соединение D78 (30a)',15,[H('30a',46,'rt/bl')]);
  logical('CAN силового агрегата',15,[H('CAN-H',68,'or/sw · D159 / B383, через T10d/9'),H('CAN-L',67,'or/br · D160 / B390, через T10d/10')]);
  // The left wire in the current-flow diagram loops to the lower injector terminal;
  // the extract does not preserve explicit horizontal pin labels, so use logical wiring only.
  const injectors=[[31,46,'br/sw','br/rt','T2h'],[17,2,'br/bl','br/gn','T2i'],[16,1,'br/sw','br/ge','T2j'],[32,47,'br/bl','br/ws','T2k']];
  injectors.forEach(([a,b,c,d,con],i)=>{
    logical('Форсунка N'+(30+i)+' · цилиндр '+(1+i)+' · '+con,10,[P('Цепь '+c,a,c+' · точный номер контакта не подтверждён'),P('Цепь '+d,b,d+' · точный номер контакта не подтверждён')]);
  });
  card('Насос циркуляции ОЖ V51',10,[P(3,30,'ge/gn · через T10e/7 и T10g/2'),x(1,'281 · масса','br'),x(2,'дорожка 37','gr · через T10l/7')]);
  logical('Реле дополнительного насоса ОЖ J496 / J708',6,[H('Цепь',93,'vi · схема насоса ОЖ')]);
  logical('Цепи G62 / G40',6,[...[[43,'G62/G40'],[54,'G62/G40'],[10,'G62/G40'],[44,'G62/G40'],[51,'G62/G40']].map(([n,t])=>P('T60/'+n,n,t+' · уточнить по листу; отдельные контакты не подтверждены'))]);
  logical('Датчик частоты G28 / температуры топлива G81 / дроссель J338 / давления топлива G247',7,[...[42,49,34,41,40,52].map(n=>[n,'цепь на листе']).map(([n,t])=>P('T60/'+n,n,t+' · точный вывод ответной колодки не подтверждён'))]);
  // Source page explicitly associates N345 and N75 the first two ECU lines.
  card('Клапан переключения охладителя EGR N345',12,[H(2,47,'rt/ws'),x(1,'D114 · питание','ge/sw')]);
  if(cf)logical('Клапаны N75 / N220',12,[P('T60/20',20,'gr/br · сверить конкретный клапан по листу 8/13'),P('T60/5',5,'gr/sw · сверить конкретный клапан по листу 8/13')]);
  else card('Электроклапан наддува N75',12,[P(2,20,'gr/br'),x(1,'D114 · питание','ge/sw')]);
  card('Датчик температуры ОЖ на выходе радиатора G83',12,[H(1,16,'sw · цепь G83'),x(2,'D121 · общая цепь','br')]);
  logical('Датчики температуры выхлопа G235 / G495 / G648'+(cf?'':' / G448'),12,[H('T94/9',9,'сверить конкретный датчик на листе'),H('T94/75',75,'сверить конкретный датчик на листе'),H('T94/32',32,'сверить конкретный датчик на листе'),H('T94/89',89,'сверить конкретный датчик на листе')]);
  const linked=new Set(s.flatMap(c=>Object.values(c.links).map(v=>v[0])));
  for(const [g,t] of Object.entries(A)) if(!linked.has(g))s.push({...ecuCard(t,'Функциональная цепь · без подтверждённого ответного номера',[['Цепь',g,t]]),logicalOnly:true});
  const groups=[{label:'T60',numberOnly:true,rows:[0,1,2,3].map(i=>range(1+i*15,15+i*15).map(p))},{label:'T94',numberOnly:true,rows:[range(1,24).map(h),range(25,48).map(h),range(49,72).map(h),range(73,94).map(h)]}];
  ecuDefine({id,make:'Volkswagen',name:'Transporter T5.2 (7E) · 2.0 TDI '+(cf?'CFCA BiTDI':'CAAA / CAAB / CAAC / CAAE / CCHA / CCHB')+' · с 08.2009',ecu:'J623 · T60 + T94',sheet:'VW Current Flow Diagram № '+sec,doc,groups,view:'harness',numberOnly:true,assignments:A,sensors:s,buses,note:'Частичная распиновка Common Rail по заводской схеме № '+sec+' (10.2014); различия комплектаций и DPF учитывать отдельно. Номера неподтверждённых ответных пинов не придуманы. Форма и защёлки ЭБУ и датчиков не подтверждены; показан перечень контактов. Не считать непоказанные цепи неиспользуемыми. Сверить VIN, код мотора и номер блока.',sources:[['VW Current Flow Diagram № '+sec,doc],['VW Component Locations T5.2, J623 T60/T94',loc],...refs]});
 }
 build(452005,false);build(452006,true);
})();
