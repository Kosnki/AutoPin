// Audit 13.21, exact Mitsubishi factory connector drawings. Loaded after data scripts.
(()=>{
 const base='https://mmc-manuals.ru/manuals/lancer_x/online/Service_Manual/';
 const source=(key,page,img)=>lancerSensorSources[key]={manual_page:page,figure:img,figure_number:'Заводская диагностика'};
 source('AUD-J10-B43',base+'2013/13/html/M113129010004901ENG.HTM',base+'img/13/AKB00351AB00ENG.png');
 source('AUD-N13-A76',base+'2013/13/html/M113361050005400ENG.HTM',base+'img/13/AK802984AC00ENG.png');
 for(const [family,eng,pic] of [['US11','2.0L%20%284B11%29','87758002'],['US12','2.4L%20%284B12%29','87689701']]){
  source('AUD-'+family+'-D18','https://charm.li/Mitsubishi/2010/Lancer%20L4-'+eng+'/Repair%20and%20Diagnosis/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/P0182/','https://charm.li/images/IMP22Q313/asian610/'+pic+'/');
 }
 const shape=(key,rows,description,orientation)=>lancerSensorShapes[key]={rows,outline_ru:description,top_orientation_ru:orientation,latch:{side:null,position:null,status:'not_confirmed'},status:'diagram'};
 shape('audit-b43',[[1,2,3,4,5,6,7,8,9],[10,11,12,13,14,15],[16,17,18,19,20,21,22,23,24]],'Три смещённых ряда малых полостей 1–7, 10–15, 16–22; четыре крупные полости 8, 9, 23, 24 справа. Корпус с центральным выступом сверху.','Ориентация по AKB00351AB00ENG; функция верхнего выступа не подтверждена.');
 shape('audit-a76',[[1,2]],'Две круглые полости в овальном корпусе MU802769; нижний ключ по AK802984AC00ENG.','Ключ снизу посередине; механическая защёлка не установлена.');
 shape('audit-d18',[[1,2,3],[4,5]],'Пять круглых полостей, верхний ряд 1–3, нижний ряд 4–5; сверху центральный выступ, боковые ключи.','Вид со стороны модуля; DTC P0182, механизм защёлки не подтверждён.');
 for(const [key,shapeKey] of [['audit-b43','audit-b43'],['audit-d18','audit-d18']])Object.assign(lancerSensorShapes[key].latch,{side:'top',position:'center',status:'tab_visible_not_mechanically_verified',normalized_center_x:0.5});
 const b=lancerSensorFamilies.J10.connectors['J10.19.B-43'];
 b.shape='audit-b43';b.geometrySource='AUD-J10-B43';b.notes='Локальная CAN к ЭБУ двигателя. Дополнительно заводская диагностика P265B показывает пять цепей датчика Холла мотора подъёма клапанов C-132. Остальные контакты пока не подтверждены.';
 const known={5:'Датчик Холла мотора подъёма клапанов C-132/3',6:'Датчик Холла мотора подъёма клапанов C-132/2',7:'Датчик Холла мотора подъёма клапанов C-132/1',20:'Масса датчика Холла C-132/5',22:'Питание 5 В датчика Холла C-132/4'};
 b.contacts=Array.from({length:24},(_,i)=>b.contacts.find(x=>x[0]===i+1)||[i+1,known[i+1]||'Назначение не подтверждено',known[i+1]?'external':'unknown']);
 const w=lancerSensorFamilies.N13.connectors['N13.26.A-76'];w.shape='audit-a76';w.geometrySource='AUD-N13-A76';w.notes='MU802769, нижний ключ по заводской схеме датчика воды в топливном фильтре; защёлка не установлена.';
 for(const f of ['US11','US12']){
  const d=lancerSensorFamilies[f].connectors[f+'.27.D-18'];d.shape='audit-d18';d.geometrySource='AUD-'+f+'-D18';d.notes='Вид со стороны модуля согласно заводской процедуре измерения между 1 и 3. Цепи клемм 4 и 5 требуют проверки отдельной схемы насоса.';
  d.contacts.push([4,'Назначение не подтверждено','unknown'],[5,'Назначение не подтверждено','unknown']);
 }
 // CSS-only sizing of the verified offset and mixed pins. Does not change numbering.
 const rules=document.createElement('style');rules.textContent=`
 .lancer-x aside .sensor-audit-b43{border-radius:1em}
 .lancer-x aside .sensor-audit-b43>div{justify-content:flex-start}
 .lancer-x aside .sensor-audit-b43 button{width:clamp(10px,1.8vw,22px)}
 .lancer-x aside .sensor-audit-b43>div:nth-of-type(2){padding-inline-start:clamp(5px,.9vw,11px)}
 .lancer-x aside .sensor-audit-b43 button[aria-label^="Контакт 8 ·"],.lancer-x aside .sensor-audit-b43 button[aria-label^="Контакт 9 ·"],.lancer-x aside .sensor-audit-b43 button[aria-label^="Контакт 23 ·"],.lancer-x aside .sensor-audit-b43 button[aria-label^="Контакт 24 ·"]{width:clamp(14px,2.7vw,33px);border-radius:.5em}
 .lancer-x aside .sensor-audit-a76{border-radius:2em}
 .lancer-x aside .sensor-audit-a76:after{content:'';position:absolute;top:100%;left:44%;width:12%;height:.3em;border:1px solid #718a9a}
 .lancer-x aside .sensor-audit-d18{border-radius:1.5em 1.5em .7em .7em}
 .lancer-x aside .sensor-audit-d18 button,.lancer-x aside .sensor-audit-a76 button{border-radius:50%}
 `;document.head.append(rules);
})();

// Volvo factory VIDA: ECM-1400 pin 1 is signal, 3 is reference (baseline reversed).
(()=>{
 const prior=loadVolvo;
 const figure=x=>'https://workshop-manuals.com/volvo/vida_assets/'+x+'_0_0.gif';
 loadVolvo=function(id){
  prior(id);
  const ckp=plugs.find(p=>p.name==='ДПКВ');
  ckp.geometry={rows:[[2,1]],shape:'hood',tab:'top',source:figure('0900c8af80058a0d')};
  const map=plugs.find(p=>p.name==='Давление во впуске');
  map.links={'1':[volvoNumber('A23'),'Сигнал давления'], '2':map.links['2'], '3':[volvoNumber('A58'),'Питание 5 В']};
  map.geometry={rows:[[1,2,3]],shape:'hood',tab:'top',source:figure('0900c8af80058d01')};
  map.title+=' · ECM-1400, исправлены выводы 1 и 3';
 };
})();
