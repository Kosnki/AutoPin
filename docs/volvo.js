// Volvo S80 I, B5244S. Электрические номера — заводские A/B, НЕ номера переходника VIDA.
// Ссылки и ограничения данных: SOURCES.md. Чертежи отрисованы кодом, оригинальные изображения не включены.
const volvoProfiles=new Map()
const volvoManual='https://forum.vccn.no/dokumentasjon/Volvo%20koblingsskjemaer/S60-V70N-S80/tp3966202_s60_s80_2003_wiring_diagrams_section_3_39.pdf'
const volvoEarlyManual='https://forum.vccn.no/dokumentasjon/Volvo%20koblingsskjemaer/S60-V70N-S80/tp3960202_s60_s80_2002_wiring_diagrams_section_3_39.pdf'
const volvoBase='https://workshop-manuals.com/volvo/s80_1999_factory/2_engine_with_mountings_and_equipment/28_ignition_and_control_systems/'
const volvoSignal=volvoBase+'specifications_electrical_electronic/signal_specification_engine_control_module_ecm_signal_specif/'
const volvoDtc=x=>volvoBase+'diagnostic_trouble_codes_and_associated/'+x+'/'
const volvoDtcSources={
 throttle:volvoDtc('ecm_914c_electronic_throttle_module_etm_signal_too_low'),
 motor:volvoDtc('ecm_91ac_electronic_throttle_module_etm_actuator_current_too'),
 ect:volvoDtc('ecm_2000_engine_coolant_temperature_ect_sensor_signal_too_hi'),
 cmp:volvoDtc('ecm_3010_camshaft_position_cmp_sensor_exhaust_faulty_signal'),
 ckp:volvoDtc('ecm_3100_engine_speed_rpm_sensor_faulty_signal'),
 maf:volvoDtc('ecm_1300_mass_air_flow_maf_sensor_signal_too_low'),
 iat:volvoDtc('ecm_1200_intake_air_temperature_iat_sensor_signal_too_high'),
 fuel:volvoDtc('ecm_2600_fuel_pressure_sensor_signal_too_high'),
 fueltemp:volvoDtc('ecm_2b00_fuel_temperature_sensor_signal_too_low'),
 coil:volvoDtc('ecm_3300_ignition_coil_cylinder_1_faulty_signal'),
 inj:volvoDtc('ecm_2300_injector_cylinder_1_faulty_signal'),
 vvt:volvoDtc('ecm_6410_camshaft_reset_valve_exhaust_signal_missing'),
 purge:volvoDtc('ecm_4000_canister_purge_cp_valve_signal_too_low'),
 ac:volvoDtc('ecm_5000_air_conditioning_a_c_pressure_sensor_signal_too_hig'),
 map:volvoDtc('ecm_1400_manifold_absolute_pressure_map_sensor_signal_too_hi'),
 oxygen:volvoDtc('ecm_2210_rear_heated_oxygen_sensor_ho2s_heating_signal_too_l'),
 pedal:volvoDtc('ecm_950c_accelerator_pedal_ap_position_sensor_analog_signal_2'),
 clutch:volvoDtc('ecm_930c_clutch_pedal_sensor_signal_too_high')
}
const volvoGeometry={
 maf:{rows:[[5,4,3,2,1]],shape:'oval',tab:'top',source:volvoDtcSources.maf},
 throttle:{rows:[[1,2,3,4,5,6]],shape:'oval',tab:'top',source:volvoDtcSources.throttle},
 fuel:{rows:[[1,2,3,4]],shape:'oval',tab:'top',source:volvoDtcSources.fuel},
 temp:{rows:[[1,2]],shape:'rect',tab:'top',source:volvoDtcSources.ect},
 cmp:{rows:[[3,2,1]],shape:'hood',tab:'top',source:volvoDtcSources.cmp},
 vvt:{rows:[[2,1]],shape:'hood',tab:'top',source:volvoDtcSources.vvt},
 oxygen:{rows:[[2,1],[4,3]],shape:'oxygen',tab:'top',source:volvoDtcSources.oxygen},
 coil:{rows:[[1,2,3,4]],shape:'oval',tab:'top',source:volvoDtcSources.coil},
 inj:{rows:[[1,2]],shape:'inj',tab:'top',source:volvoDtcSources.inj},
 pedal:{rows:[[1,2,3,4,5,6]],shape:'rect',tab:'top',source:volvoDtcSources.pedal},
 clutch:{rows:[[0,0,0,0,0],[1,2,3,4,5]],shape:'rect',tab:'top',source:volvoDtcSources.clutch}
}
const volvoAddress=i=>i<=70?'A'+i:'B'+(i-70)
const volvoNumber=a=>a[0]==='B'?70+Number(a.slice(1)):Number(a.slice(1))
const volvoA={
 2:'Клапан продувки адсорбера · управление',4:'ДТВ (в ДМРВ) · сигнал',5:'Дроссель · питание датчиков положения',6:'Дроссель · датчик положения 1',7:'Вентилятор охлаждения · PWM',
 11:'ДК2 · управление нагревателем',12:'Клапан VVT · управление (MY2003–04 основной клапан; обозначение в общей таблице отличается)',13:'Клапан VVT второй · только SULEV по схеме 2003',
 14:'Форсунка 5',15:'Форсунка 3',16:'Форсунка 1',17:'Масса · в таблице цепь нагревателя ДК1',18:'ДК1 · управление нагревателем',
 19:'Давление топлива · сигнал (ULEV/SULEV по TP3966202)',21:'Давление кондиционера · сигнал',22:'ДМРВ · сигнал',23:'Давление во впуске · сигнал (при наличии 7/81)',
 24:'ДК2 · сигнал',25:'Дроссель · датчик положения 2',27:'ДПРВ второй · только исполнение SULEV по схеме 2003',28:'Контроль катушек зажигания IDM',
 29:'Катушка 3 · управление',30:'Катушка 2 · управление',31:'Катушка 1 · управление',32:'Форсунка 2',33:'Форсунка 4',
 34:'Питание каскада привода дросселя',35:'Дроссель · вывод электромотора 1',36:'Дроссель · вывод электромотора 2',39:'Датчик давления масла · сигнал по таблице (наличие сверить)',
 40:'ДТОЖ · сигнал',41:'ДК1 · сигнал −',42:'ДК1 · сигнал +',43:'Дроссель · сигнальная масса',
 46:'Датчик детонации · сигнал +',47:'ДПРВ основной · сигнал',48:'ДПКВ · сигнал +',50:'Катушка 5 · управление',51:'Катушка 4 · управление',
 52:'Питание каскада привода дросселя',53:'Масса силовая 3',54:'Масса силовая 2',57:'ДПРВ · питание',58:'Питание датчиков давления · 5 В',
 59:'Температура топлива · сигнал (ULEV/SULEV)',60:'ДМРВ · сигнальная масса',61:'Общая сигнальная масса ДТВ, ДТОЖ, ДК2 и датчиков давления',62:'Масса силовая 1',64:'Датчик детонации · сигнал −',65:'ДПРВ · масса',66:'ДПКВ · сигнал −',70:'Питание от главного реле +12 В'
}
const volvoB={
 1:'CAN L · сеть блоков управления',4:'Сигнальная масса датчиков кузова (сцепление и др.)',5:'Педаль газа · сигнальная масса',
 7:'Насос диагностики утечек топлива · USA/CDN',8:'Уровень охлаждающей жидкости · сигнал',9:'Педаль газа · питание 5 В',
 11:'Питание от АКБ · клемма 30',13:'CAN H · сеть блоков управления',15:'Датчик сцепления · сигнал (МКПП)',
 17:'Педаль газа · аналоговый сигнал',22:'Диагностика C-link',23:'Сигнал запуска · клемма 50',25:'Педаль газа · PWM',26:'Выключатель стоп-сигнала',
 29:'Температура наружного воздуха · сигнал',37:'Сигнал зажигания · клемма 15',38:'Главное реле · управление',
 40:'Клапан диагностики утечек · USA/CDN',44:'Реле кондиционера · управление',45:'Команда бензонасоса через CEM',46:'Контрольная лампа неисправности MIL (по таблице; сверить комплектацию)',47:'Команда модуля бензонасоса (при наличии)',48:'Цепь управления (в таблице 2003–06 — вентилятор; в ранней — блокировка запуска; сверить схему)'
}
const earlyA={...volvoA,12:'Клапан изменения фаз · управление',24:'ДК2 · сигнал (сверить фактическую схему)',28:'Контроль катушек IDM',34:'Форсунка 2',36:'Масса нагревателя ДК1',37:'CAN H дросселя ETM',38:'Стоп-сигнал к ETM',45:'Датчик детонации задний · сигнал +',46:'Датчик детонации передний · сигнал +',47:'ДПРВ · сигнал',55:'CAN L дросселя ETM',56:'PWM педали к ETM',64:'Общий сигнал − датчиков детонации',69:'Питание цепи нагрева ДК, общая линия 53/304 от реле'}
for(const n of [5,6,13,17,19,25,27,32,35,43,52,59])delete earlyA[n]
const earlyB={...volvoB,10:'Датчик давления бака · питание (при наличии)',16:'Датчик тормоза · сигнал (при наличии)',31:'Датчик давления бака · сигнал (при наличии)',40:'Клапан вентиляции адсорбера (при наличии)',48:'Блокировка запуска (отдельные рынки)'}
delete earlyB[7];delete earlyB[47]
volvoProfiles.set(524403,{a:volvoA,b:volvoB,early:false,period:'MY2003–2004 · бензин 2.4 · 4/46 · 30622347 G / 30650179 A',note:'Схема 2003, Denso, привод заслонки управляется ЭБУ. ULEV/SULEV и USA/CDN — только при наличии оборудования; схемы S60/S80 объединены. Сверить номер блока и VIN. Примеры номеров: Denso 30622347 G и каталог диагностики 30650179 A; не универсальны для всех комплектаций.'})
volvoProfiles.set(524402,{a:earlyA,b:earlyB,early:true,period:'MY2001–2002 · ранний Denso · 4/46',note:'Справочное раннее исполнение с отдельным ETM по TP3960202. Не для MY2003; применимо только если 2003 — год регистрации автомобиля предыдущего модельного года.'})
for(const [id,p] of volvoProfiles){
 catalog.push([id,'S80 I · B5244S'+(p.early?' (ранний)':' · 2003'),'Denso · ECM 4/46',p.period,120])
 references[id]='Volvo TP '+(p.early?'3960202':'3966202')+' · '+volvoSignal
}
function loadVolvo(id){
 const p=volvoProfiles.get(id)
 unit='ЭБУ';count=120
 for(const [bank,fn] of [['A',p.a],['B',p.b]])for(const [n,t] of Object.entries(fn))pins[volvoNumber(bank+n)]=t
 const main=(p.early?volvoEarlyManual:volvoManual)
 const ext='Внешняя цепь',feed='Питание от главного реле',ground='Масса двигателя',unknown='Не подтверждено'
 // Конечные контакты: [адрес ECM или внешняя цепь, назначение, цвет провода при наличии].
 const device=(name,code,geometry,rows,source=null,condition='')=>{
  const links={}
  rows.forEach((v,i)=>{
   if(!v)return
   const [target,title,wire]=v
   const n=/^[AB]\d+$/.test(target)?volvoNumber(target):target
   links[String(i+1)]=[n,title+(wire?' · '+wire:'')]
  })
  const g=volvoGeometry[geometry]
  plugs.push({name,title:code+(condition?' · '+condition:''),links,volvo:true,geometry:g||null,source:source||main,condition})
 }
 device('ДМРВ + ДТВ','7/17','maf',[['A70','Общая цепь питания от реле · 53/315 (не выход ЭБУ)','GN'],['A22','Сигнал расхода'],['A4','Сигнал температуры'],['A61','Масса ДТВ'],['A60','Масса ДМРВ']],volvoDtcSources.maf,'Номера по ECM-1300/1200; цвета не установлены однозначно')
 device('ДТОЖ','7/16','temp',[['A40','Сигнал','GR-R'],['A61','Масса датчика','BN-SB']],volvoDtcSources.ect)
 device('ДПКВ','7/25',null,[['A48','Сигнал +','R'],['A66','Сигнал −','W']],volvoDtcSources.ckp)
 device('ДПРВ основной','7/172','cmp',[['A57','Питание'],['A47','Сигнал'],['A65','Сигнальная масса']],volvoDtcSources.cmp,p.early?'Ранняя проводка — сверить номер на корпусе':'MY2003–04 · по ECM-3010')
 device('Датчик детонации','7/24',null,[['A46','Сигнал +','BN-SB'],['A64','Сигнал −','SB']],main,p.early?'Передний':'5 цилиндров без турбо')
 if(p.early)device('Датчик детонации задний','7/23',null,[['A45','Сигнал +'],['A64','Общий сигнал −']],volvoSignal,'По таблице раннего Denso; сверить исполнение')
 device('Давление кондиционера','7/8',null,[['A61','Сигнальная масса'],['A21','Сигнал','BN-GR'],['A58','Питание 5 В','VO-W']],volvoDtcSources.ac)
 device('Давление во впуске','7/81',null,[['A58','Питание 5 В'],['A61','Сигнальная масса','BN-SB'],['A23','Сигнал']],volvoDtcSources.map,'При наличии 7/81 · по диагностике')
 device('Педаль газа','7/51','pedal',[[unknown,'Цепь питания педали; вывод не подтверждён'],['B25','PWM','BL-W'],[ground,'Масса','SB'],['B5','Сигнальная масса','GR-R'],['B17','Аналоговый сигнал','BN-SB'],['B9','Питание 5 В','GR-W']],volvoDtcSources.pedal)
 device('Датчик сцепления','7/123','clutch',[[unknown,'Назначение не подтверждено'],['B15','Сигнал'],[unknown,'Назначение не подтверждено'],['B4','Сигнальная масса'],[unknown,'Назначение не подтверждено']],volvoDtcSources.clutch,'Только МКПП')
 device('Датчик уровня ОЖ','7/73',null,[['B8','Сигнал','Y'],[ground,'Масса 31/93','SB']],main)
 device('Клапан продувки адсорбера','8/18',null,[[feed,'Питание','GN-GR'],['A2','Управление','BL-GN']],volvoDtcSources.purge)
 device('Клапан VVT основной','8/19','vvt',[[feed,'Питание','GN-GR'],['A12','Управление','Y-R']],volvoDtcSources.vvt,p.early?'Раннее исполнение':'MY2003–04 · ECM-6410')
 if(!p.early){
  device('Дроссель электронный','6/120','throttle',[['A35','Привод заслонки 1','BL-R'],['A36','Привод заслонки 2','GN-Y'],['A43','Сигнальная масса','W'],['A25','Датчик положения 2','GN'],['A5','Питание датчиков','BN'],['A6','Датчик положения 1','GN-SB']],volvoDtcSources.throttle)
  device('Давление и температура топлива','7/156','fuel',[['A61','Сигнальная масса','BN-SB'],['A59','Температура топлива'],['A58','Питание 5 В','VO-W'],['A19','Давление топлива']],volvoDtcSources.fuel,'ULEV/SULEV · только при наличии датчика')
  device('Клапан VVT второй','8/81','vvt',[[feed,'Питание'],['A13','Управление','GN-W']],main+'#page=47','SULEV · только при наличии второго клапана')
  // 7/173: схема содержит вариант второго датчика; номера его полостей не подтверждены
  // отдельно от основного — не присваиваем произвольные номера.
 }else{
  device('Дроссель ETM отдельный','4/50',null,[['A56','PWM педали'],[unknown,'Цепь ETM · сверить'],['A37','CAN H'],['A55','CAN L'],[ground,'Масса'],[feed,'Питание']],volvoEarlyManual,'Отдельный ETM, раннее исполнение')
 }
 // 2003 TP3966202, лист 46; 4 контакта обоих зондов. Ранний вариант по TP3960202, сверка C-link.
 device('ДК1 до катализатора','7/15',null,[[p.early?'A69':feed,p.early?'Общая цепь питания нагревателя по 53/304 (не выход ЭБУ)':'Питание нагревателя','GN-BN'],['A18','Управление нагревателем','BL-R'],['A41','Сигнал −','Y-W'],['A42','Сигнал +','GN-R']],main+(p.early?'':'#page=47'))
 device('ДК2 после катализатора','7/82','oxygen',[[p.early?'A69':feed,p.early?'Общая цепь питания нагревателя по 53/304 (не выход ЭБУ)':'Питание нагревателя','GN-BN'],['A11','Управление нагревателем','BL'],['A61','Сигнальная масса','BN-SB'],['A24','Сигнал','GN']],volvoDtcSources.oxygen)
 const inject=[16,p.early?34:32,15,33,14],coil=[31,30,29,51,50]
 const injWire=['BL-W','BN-W','Y-W','P-W','VO-W'],coilWire=['BL','BN','Y','P','VO']
 for(let j=0;j<5;j++){
  device('Форсунка '+(j+1),'8/'+(6+j),'inj',[['A70','Общая цепь питания 53/315 от реле (не выход ЭБУ)','GN'],['A'+inject[j],'Управление',injWire[j]]],p.early?volvoDtcSources.inj:main+'#page=37')
  device('Катушка '+(j+1),'20/'+(3+j),'coil',[['A'+coil[j],'Управление',coilWire[j]],['A28','Контроль IDM · общая цепь','R-W'],[ground,'Силовая масса','SB'],[feed,'Питание','GN-W']],volvoDtcSources.coil)
 }
 device('Диагностика утечек топлива','6/67',null,[['B7','Управление насосом','BL-SB'],[feed,'Питание','GN-GR'],['B40','Управление клапаном','GN'],[feed,'Питание','GN-GR']],main+'#page=47','USA/CDN · только при наличии')
 if(p.early)plugs.pop()
  plugs.push({name:'Блок вентилятора охлаждения',title:'4/71 · буквенные контакты на схеме',links:{A1:['АКБ','Силовое питание через 11A/8'],A2:[ground,'Масса 31/2'],B1:[7,'PWM вентилятора от ЭБУ A7']},volvo:true,geometry:null,source:main+'#page=49'})
 device('Главное реле','2/32 · FMA2',null,[[ext,'Обмотка 86'],['B38','Управление обмоткой 85','Y-W'],['АКБ','Клемма 30'],[unknown,'Назначение не подтверждено'],['A70','Выход 87 → питание ЭБУ через предохранитель']],main)
 device('Выключатель стоп-сигнала','3/9',null,[['АКБ','Питание через 11B/12','R'],[unknown,'Назначение не подтверждено'],[unknown,'Назначение не подтверждено'],[unknown,'Назначение не подтверждено'],['B26','Сигнал стоп-сигнала','Y']],main+'#page=38')
 plugs.push({name:'CEM · команда бензонасоса',title:'4/56 · B14 по TP3966202',links:{B14:[volvoNumber('B45'),'Команда реле бензонасоса от ЭБУ','R-SB']},volvo:true,geometry:null,source:main})
 device('Диагностический разъём','17/13 · OBD-II',null,Array.from({length:16},(_,i)=>i===6?['B22','Диагностика C-link через жгут']:i===3||i===4?[ground,'Масса']:i===15?['АКБ','Питание']:[unknown,'Назначение для этого автомобиля не подтверждено']),volvoSignal)
 // Оставшиеся назначения видны слева; не добавляем фиктивный контакт датчика.
}
function drawVolvo(){
 const p=volvoProfiles.get(profile[0]),bar=$('#banks'),shell=$('.shell')
 bar.replaceChildren()
 addEl(bar,'small','A / B · по номерам, расположение гнёзд не подтверждено')
 shell.className='shell volvo-numbered'
 shell.style.maxWidth=''
 shell.replaceChildren()
 for(const [prefix,n,start] of [['A',70,1],['B',50,71]]){
  const block=addEl(shell,'div','');block.className='volvo-bank'
  addEl(block,'small','Колодка '+prefix+' · '+n+' позиций')
  const rows=addEl(block,'div','');rows.className='volvo-grid'
  rows.style.gridTemplateColumns='repeat('+(prefix==='A'?14:10)+', minmax(0,1fr))'
  for(let i=0;i<n;i++){
   const k=start+i,btn=addEl(rows,'button',String(i+1),()=>selectPin(k))
   btn.id='p'+k;btn.setAttribute('aria-label',volvoAddress(k)+' · '+(pins[k]||'Назначение не подтверждено'))
   btn.className=k===num?'on':pins[k]?'':'off'
  }
 }
}
function renderVolvo(){
 const side=$('aside'),p=current,[n,t]=p?.links[key]||[]
 $('main').classList.toggle('split',!!(p||num))
 for(let i=1;i<=120;i++){const b=$('#p'+i);if(b)b.className=i===num?'on':pins[i]?'':'off'}
 side.replaceChildren()
 $('#reset').hidden=false
 let title=num?(pins[num]||'Назначение не подтверждено'):'Выбери контакт ЭБУ'
 let desc=num?'4/46 · '+volvoAddress(num)+' · '+volvoProfiles.get(profile[0]).period:volvoProfiles.get(profile[0]).note
 let badge=num?'ЭБУ '+volvoAddress(num):''
 if(p){
  addEl(side,'strong',p.name)
  addEl(side,'small',p.title)
  const g=p.geometry
  const face=addEl(side,'div','')
  face.className='plug volvo-sensor '+(g?'volvo-'+g.shape:'volvo-unlocated')+(mate&&g?' mate':'')
  if(g?.tab)addEl(face,'i','').className='volvo-tab'
  let rows=g?.rows||[Object.keys(p.links)]
  if(!g&&rows[0].length>6)rows=[rows[0].slice(0,8),rows[0].slice(8)]
  for(const row of rows){
   const el=addEl(face,'div','')
   for(const pin of g&&mate?[...row].reverse():row){
    if(!pin){addEl(el,'span','').className='volvo-unlabeled';continue}
    const k=String(pin),btn=addEl(el,'button',k,()=>choose(p,k))
    btn.className=k===key?'on':p.links[k]&&typeof p.links[k][0]==='number'?'':'off'
    btn.setAttribute('aria-label','Контакт '+k+' · '+(p.links[k]?.[1]||'Нет данных'))
    if(!p.links[k])btn.disabled=true
   }
  }
  if(g){
   const controls=addEl(side,'div','');controls.className='switches'
   addEl(controls,'button',mate?'Ответная часть ⇄':'Вид по чертежу ⇄',flipMate).id='mate'
   addEl(controls,'small','Выступ сверху · защёлка не проверена').className='guide'
   const a=addEl(side,'a','Чертёж разъёма');a.href=g.source;a.className='volvo-ref'
  }else addEl(side,'small','Только номера · форма и защёлка не подтверждены').className='guide'
  if(others.length>1){
   const branch=addEl(side,'div','');branch.className='branch'
   addEl(branch,'button','Ветвь '+(index+1)+' из '+others.length+' →',cycle)
  }
  if(key){
   title=t||'Назначение не подтверждено'
   badge=num?'ЭБУ '+volvoAddress(num):p.name+' · '+key
   desc=p.name+' / '+key+' ↔ '+(typeof n==='number'?'ЭБУ '+volvoAddress(n):n||'Не подтверждено')+' · '+p.title
  }else{title=p.name;desc='Выбери контакт справа · '+p.title}
 }else if(num){addEl(side,'strong',volvoAddress(num));addEl(side,'small',pins[num]?'Нет подтверждённой пары контактов в этой схеме':'Назначение не установлено')}
 $('#badge').textContent=badge
 $('#info').replaceChildren()
 addEl($('#info'),'b',title);addEl($('#info'),'br','');addEl($('#info'),'small',desc)
}
function volvoHelp(){
 const p=volvoProfiles.get(profile[0])
 panel.hidden=false;search.hidden=true;list.replaceChildren()
 addEl(list,'b',profile[1]+' · '+profile[2])
 addEl(list,'p',p.note)
 addEl(list,'p','A1–A70 и B1–B50 — номера клемм ЭБУ. Сетка слева НЕ является видом на гнёзда или на штыри: порядок полостей не подтверждён. Не путать номера ECM с номерами измерительной коробки VIDA.')
 addEl(list,'p','Форма справа только по заводским рисункам. При различии схем и диагностических карт сверяй литые номера. Выступ — элемент корпуса; функция фиксатора не всегда известна. Остальные контакты показаны номерами. Сверять маркировку на корпусе и исполнение автомобиля. Не подавать питание для проверки.')
 for(const [label,url] of [['Таблица сигналов Volvo S80',volvoSignal],['Номер ЭБУ 30622347 G · одобрение 2003','https://www.mee.gov.cn/download/1064963382106.pdf#page=22'],['Заводская схема '+(p.early?'TP3960202':'TP3966202, листы 36–37, 46'),p.early?volvoEarlyManual:volvoManual+'#page=37'],...Object.entries(volvoDtcSources).map(([k,v])=>['Заводская диагностика · '+k,v])]){
  const a=addEl(list,'a',label);a.href=url;a.style.display='block';a.style.color='var(--mint)'
 }
 list.scrollTop=0
}
