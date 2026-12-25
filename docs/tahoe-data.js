// Chevrolet Tahoe GMT900 5.3L: GM service manuals 2007–2014, factory circuit numbers.
const tahoeSources={
 gm07:'https://www.gmupfitter.com/wp-content/uploads/2021/05/2007_LD_ElectricalUtilitiesSUV.pdf',
 gm11:'https://www.gmupfitter.com/wp-content/uploads/2021/05/2011_LD_ElectricalPickupsChassisCabs_100813.pdf',
 gm12:'https://www.gmupfitter.com/wp-content/uploads/2021/05/2012_LD_ElectricalPickupsChassisCabs_100813.pdf',
 gm13:'https://www.gmupfitter.com/wp-content/uploads/2021/07/2013_LD_ElectricalPickupsChassisCabs_100713.pdf',
 gm14:'https://www.gmupfitter.com/wp-content/uploads/2021/05/2014_Elec_HD_FS_CKTruck_100713.pdf',
 lemon14:'https://lemon-manuals.la/Chevrolet/2014/Tahoe%20LT%2C%204WD/Repair%20and%20Diagnosis%20%28Single%20Page%29/',
 diagnostics09:'https://charm.li/Chevrolet/2009/Tahoe%204WD%20V8-5.3L/Repair%20and%20Diagnosis/Instrument%20Panel%2C%20Gauges%20and%20Warning%20Indicators/Testing%20and%20Inspection/Symptom%20Related%20Diagnostic%20Procedures/Engine%20Oil%20Pressure%20Indicator%20Malfunction/'
}
const tahoeBase=y=>'https://charm.li/Chevrolet/'+y+'/Tahoe%204WD%20V8-5.3L/Repair%20and%20Diagnosis/'
const tahoeECM=(y,b)=>{
 if(y===2014)return tahoeSources.lemon14+'Quick%20Lookups/Wiring%20Diagrams/Wiring%20Systems%20And%20Power%20Management%20-%20Component%20Connector%20End%20Views%20-%20EBCM%20%28JH6%29%20To%20Memory%20Seat%20Module%20%28X4%29/Component%20Connector%20End%20Views/Engine%20Control%20Module%20%28ECM%29%20X'+b+'%20%28except%20HP2%29/'
 const base=tahoeBase(y)+'Diagrams/Connector%20Views/Engine%20Control%20Module/'
 return y===2007?base+'Engine%20Control%20Module%20%28ECM%29%20C'+b+'/':y<2011?base:base+'Engine%20Control%20Module%20%28ECM%29%20X'+b+'/'
}
const tahoeSensor12=name=>tahoeBase(2012)+'Diagrams/Connector%20Views/Connector%20End%20Views%20By%20Name/'+encodeURIComponent(name).replace(/\(/g,'%28').replace(/\)/g,'%29')+'/'
const tahoeSensor07=path=>tahoeBase(2007)+'Diagrams/Connector%20Views/'+path+'/'
const tahoeSensor08=path=>tahoeBase(2008)+'Diagrams/Connector%20Views/'+path+'/'
const tahoeSensor09=path=>tahoeBase(2009)+'Diagrams/Connector%20Views/'+path+'/'
const tahoeSensor10=path=>tahoeBase(2010)+'Diagrams/Connector%20Views/'+path+'/'
// Общие цепи ECM; номер контакта, номер цепи GM, цвет, русское назначение.
// BK чёрный, BN коричневый, BU синий, GN зелёный, GY серый, L/D светлый/тёмный,
// OG оранжевый, PK розовый, PU фиолетовый, RD красный, TN бежевый, WH белый, YE жёлтый.
const tahoeX1common=[
 [1,1786,'OG/BK','Положение АКПП P/N'],[9,6311,'L-BU/WH','Сигнал выключателя педали тормоза'],
 [10,1668,'PU/WH','ДК B1S2 · сигнал HI'],[11,1669,'TN/WH','ДК B1S2 · сигнал LO'],
 [12,380,'OG/BK','Датчик давления хладагента · сигнал'],[13,5514,'TN','Датчик давления хладагента · общий'],
 [16,1589,'PU','Датчик уровня топлива · основной'],[17,473,'D-BU/WH','Управление реле высокой скорости вентилятора'],
 [18,5985,'D-BU','Сигнал пробуждения шины данных'],[19,439,'PK','Питание зажигания'],
 [20,440,'RD/WH','Постоянное питание АКБ'],[23,1272,'PU','Педаль газа · общий датчика 2'],
 [24,890,'D-GN','Давление в баке · сигнал FTP'],[27,2501,'TN','GMLAN CAN −'],[28,2500,'TN/BK','GMLAN CAN +'],
 [29,1161,'D-BU','Педаль газа · сигнал датчика 1'],[30,1271,'BN','Педаль газа · общий датчика 1'],
 [31,6049,'TN/BK','Датчик давления в баке · общий'],[32,1162,'L-BU','Педаль газа · сигнал датчика 2'],
 [33,2709,'GY','Датчик давления в баке · 5 В'],[34,2700,'GY/WH','Датчик давления хладагента · 5 В'],
 [36,1274,'TN','Педаль газа · 5 В датчика 2'],[37,472,'TN/BK','ДТВ · сигнал'],
 [38,2760,'TN','ДТВ · общий'],[41,492,'YE','ДМРВ · сигнал'],[47,1339,'PK/BK','Питание зажигания 1'],
 [49,1671,'TN','ДК B2S2 · сигнал LO'],[52,625,'YE/BK','Управление реле стартера'],
 [56,1164,'WH/BK','Педаль газа · 5 В датчика 1'],[58,335,'D-GN','Управление реле низкой скорости вентилятора'],
 [59,5991,'YE','Управление главным реле двигателя'],[61,1310,'WH','Управление клапаном вентиляции адсорбера'],
 [63,459,'D-GN/WH','Управление реле муфты кондиционера'],[64,3223,'OG/WH','ДК B2S2 · управление нагревателем'],
 [65,3122,'GY/WH','ДК B1S2 · управление нагревателем'],[68,419,'BN/WH','Лампа неисправности MIL'],
 [69,1670,'PU','ДК B2S2 · сигнал HI'],[73,451,'BK/WH','Масса ЭБУ']
]
const tahoeX2common=[
 [2,6270,'PU/WH','ДПКВ · 5 В'],[3,2701,'GY','Дроссель · 5 В'],[5,582,'BN','Дроссель · мотор 2'],[6,581,'YE','Дроссель · мотор 1'],
 [8,428,'D-GN/WH','Управление клапаном продувки адсорбера'],[9,5493,'GY','AFM · соленоид 3 (цилиндр 6)'],
 [10,5491,'D-BU','AFM · соленоид 1 (цилиндр 1)'],[11,5494,'OG','AFM · соленоид 4 (цилиндр 4)'],
 [12,3113,'GY/WH','ДК B1S1 · управление нагревателем'],[13,3212,'L-GN','ДК B2S1 · управление нагревателем'],
 [14,5492,'L-GN/BK','AFM · соленоид 2 (цилиндр 7)'],
 [17,878,'D-BU/WH','Форсунка 8 · управление'],[18,845,'TN/WH','Форсунка 5 · управление'],
 [19,846,'YE/BK','Форсунка 6 · управление'],[20,1744,'TN','Форсунка 1 · управление'],
 [21,410,'YE','ДТОЖ · сигнал'],[22,2761,'TN','ДТОЖ · общий'],[26,496,'D-BU','Датчик детонации 1 · сигнал'],
 [27,1716,'GY','Датчик детонации 1 · обратная линия'],[29,1876,'L-BU','Датчик детонации 2 · сигнал'],
 [30,2303,'GY','Датчик детонации 2 · обратная линия'],[32,23,'GY','Генератор · сигнал нагрузки F'],
 [34,2755,'BK','Датчик давления масла · общий'],[35,2752,'TN','Дроссель · общий'],
 [37,1745,'L-GN/BK','Форсунка 2 · управление'],[38,1746,'PK/BK','Форсунка 3 · управление'],
 [39,844,'L-BU/BK','Форсунка 4 · управление'],[40,877,'OG/BK','Форсунка 7 · управление'],
 [41,2705,'GY','Датчик давления масла · 5 В'],[43,2704,'GY','ДАД · 5 В'],
 [44,6259,'D-BU','ДПРВ · 5 В'],[50,331,'TN/WH','Датчик давления масла · сигнал'],[53,469,'OG/BK','ДАД · общий'],
 [56,1664,'TN','ДК B1S1 · сигнал LO'],[57,1665,'PU/WH','ДК B1S1 · сигнал HI'],[58,432,'L-GN','ДАД · сигнал'],
 [59,1666,'PU','ДК B2S1 · сигнал HI'],[60,1667,'TN','ДК B2S1 · сигнал LO'],[61,25,'BN','Генератор · цепь L / контроль заряда'],
 [63,486,'PU','Дроссель · сигнал положения 2'],[64,6265,'D-BU/WH','ДПРВ · сигнал'],
 [65,485,'D-GN','Дроссель · сигнал положения 1'],[66,6266,'BN','ДПРВ · общий'],
 [68,6271,'WH/BK','ДПКВ · сигнал'],[69,6272,'GY/BK','ДПКВ · общий'],
 [70,2121,'PU','Катушка 1 · управление'],[71,2128,'PU/WH','Катушка 8 · управление'],
 [72,2127,'OG','Катушка 7 · управление'],[73,2122,'OG/WH','Катушка 2 · управление'],
 [74,2126,'L-BU/WH','Катушка 6 · управление'],[75,2125,'D-GN','Катушка 5 · управление'],
 [76,2124,'D-GN/WH','Катушка 4 · управление'],[77,2123,'L-BU','Катушка 3 · управление'],
 [78,2129,'BN','Катушки 1/3/5/7 · общий сигналов'],[79,2130,'BN/WH','Катушки 2/4/6/8 · общий сигналов']
]
function tahoeTables(y){
 const x1=tahoeX1common.map(r=>r.slice()),x2=tahoeX2common.map(r=>r.slice()),excluded={}
 const row=(t,p,c,w,d)=>t.push([p,c,w,d]),ex=(b,p,d)=>excluded[(b===1?0:73)+p]=d
 if(y<=2008){
  row(x1,2,1694,'GY/BK','Сигнал пониженного ряда раздаточной коробки · 4WD NP8/NQH (по RPO)')
  row(x1,51,1465,'TN','Реле дополнительного топливного насоса · только при наличии второго бака')
  row(x1,57,1827,'YE/BK','Скорость автомобиля · вариант JH6/JH7, сверить комплектацию')
  row(x1,71,6399,'OG/BK','Повторённый сигнал скорости выходного вала АКПП TOS')
  if(y===2007)row(x1,70,1937,'L-BU','Датчик уровня топлива · дополнительный бак, при наличии')
  row(x2,33,1174,'BN','Датчик уровня масла · выключатель (при наличии)')
  ex(2,16,'VVT на других моторах L76/L92/LY6; на 5.3 ранних лет не используется')
  ex(2,52,'Обратная цепь VVT 6.0/6.2; на раннем 5.3 не используется')
 }else{
  row(x1,14,5024,'PU/WH','CKP Signal Low · только RPO Y91 в общей таблице; на обычном Tahoe не подтверждено')
  row(x1,48,5039,'WH/BK','CKP Signal High · только RPO Y91; на обычном Tahoe не подтверждено')
  if(y===2009){
   ex(1,51,'Дополнительный насос только LY6 6.0; не 5.3')
   ex(1,57,'Сигнал скорости только LY6 6.0; не 5.3')
   ex(1,70,'Второй датчик уровня только LY6 6.0; не 5.3')
   ex(2,16,'VVT в таблице только 6.0; на 5.3 2009 не используется')
   ex(2,52,'Обратная цепь VVT в таблице только 6.0')
   row(x1,71,'6399 / 821','OG/BK / PU/WH','TOS (M30/M70/MYD без NQH) либо VSS HI (MYD с NQH), по комплектации')
   row(x1,72,822,'L-GN/BK','VSS LO · только MYD с NQH, по комплектации')
  }else{
   row(x1,51,1465,'TN','Реле дополнительного топливного насоса · только при наличии второго бака, кроме NQZ')
   row(x1,70,1937,'L-BU','Датчик уровня заднего бака · при двух баках, кроме NQZ')
   ex(1,57,'Скорость для двигателя L96 6.0; на 5.3 не используется')
   row(x1,71,'6399 / 821','OG/BK / PU/WH','Повторённый TOS или VSS HI — по АКПП/раздатке; общая таблица MYD/NQH/NP0')
   row(x1,72,822,'L-GN/BK','VSS LO · вариант MYD с NQH/NP0, не универсальный для Tahoe')
   row(x2,16,5284,'PU','Управление клапаном изменения фаз VVT')
   ex(2,52,'Цепь 2199 обратной линии VVT: общая таблица маркирует «6.0L»; для 5.3 точный вывод требует сверки')
  }
 }
 if(y===2007)row(x1,50,465,'D-GN/WH','Управление первичным реле бензонасоса')
 else if(y<=2011)row(x1,50,465,'D-GN/WH','Управление насосом · первичное реле / разрешение FPCM при его наличии')
 else row(x1,50,465,'D-GN/WH','Разрешение блока управления бензонасосом FPCM')
 return {tables:[x1,x2],excluded}
}
const tahoeSat08='https://gm.saturn.team/Chevrolet/Tahoe___2WD/2008/91/5/7054/164814'
const tahoeSat09='https://gm.saturn.team/Chevrolet/Tahoe___4WD/2009/99/5/7804/164814'
const tahoeRange=(a,b)=>Array.from({length:Math.abs(a-b)+1},(_,i)=>a+(a>b?-i:i))
const tahoeLetters=s=>s.split('')
// M/F — именно сторона проводки по GM Connector End View (не все колодки косы — гнёзда).
// Для зеркального вида ответной части меняется порядок слева/справа, метки пинов не меняются.
function tahoeSensors(year,table){
 const cards=[],byCircuit=new Map()
 for(const [b,t] of table.tables.entries())for(const [p,c,w,d] of t)if(typeof c==='number')byCircuit.set(c,(b?73:0)+p)
 const src=(late,early=null,mid=null)=>year===2007?(early||tahoeSources.gm07):year===2008?(mid||tahoeSat08):year===2009?tahoeSat09:tahoeSensor12(late)
 const geo=(rows,shape='oval',gender='F',source,tab='top',note='')=>({rows:rows.map(r=>Array.isArray(r)?r:r.split('')),shape,gender,source,tab,note})
 const add=(name,title,entries,geometry,source)=>{const links={};for(const [pin,c,desc] of entries){
  let n=typeof c==='number'?byCircuit.get(c):c
  const txt=desc+(typeof c==='number'?' · цепь '+c:'')
  if(typeof c==='number'&&!n)n='Цепь '+c+' · точный вывод ЭБУ в этом исполнении не подтверждён'
  links[String(pin)]=[n,txt]
 }cards.push({name,title,links,geometry,source:source||geometry?.source,tahoe:true})}
 const nr='Масса кузова/двигателя', ign='Питание через предохранитель зажигания', batt='Постоянное питание через предохранитель'
 let s=src('Accelerator Pedal Position (APP) Sensor',tahoeSensor07('Accelerator%20Pedal%20Position%20Sensor'))
 add('Педаль газа APP','Два независимых канала · 6 контактов',[['A',1272,'Общий канала 2'],['B',1162,'Сигнал канала 2'],['C',1274,'5 В канала 2'],['D',1164,'5 В канала 1'],['E',1161,'Сигнал канала 1'],['F',1271,'Общий канала 1']],geo(['FEDCBA'],'oval','F',s))
 s=src('Throttle Body',tahoeSensor07('Throttle%20Body'))
 add('Электронный дроссель TAC','6 контактов',[['A',582,'Мотор 2'],['B',581,'Мотор 1'],['C',2752,'Общий ДПДЗ'],['D',485,'Сигнал ДПДЗ 1'],['E',2701,'5 В'],['F',486,'Сигнал ДПДЗ 2']],geo(['CBA','FED'],'rounded','F',s))
 s=year<=2008?tahoeSensor08('Air%20Flow%20Meter%2FSensor'):year===2009?tahoeSat09:year===2010?tahoeSensor10('Air%20Flow%20Meter%2FSensor'):tahoeSensor12('Mass Air Flow (MAF)/Intake Air Temperature (IAT) Sensor')
 const maf=year<=2008?[['A',492,'ДМРВ · сигнал'],['B',ign,'Питание · 1839'],['C',451,'Масса · общая цепь с ЭБУ X1/73, не выход ЭБУ'],['D',472,'ДТВ · сигнал'],['E',2760,'ДТВ · общий']]:[['A',2760,'ДТВ · общий'],['B',472,'ДТВ · сигнал'],['C',492,'ДМРВ · сигнал'],['D',ign,'Питание · 1839'],['E',451,'Масса · общая цепь с ЭБУ X1/73, не выход ЭБУ']]
 if(year===2007)s=tahoeSensor07('Air%20Flow%20Meter%2FSensor')
 add('ДМРВ + ДТВ','MAF/IAT · '+(year<=2008?'ранняя':'поздняя')+' нумерация A–E',maf,geo(['EDCBA'],'oval','F',s))
 s=src('Crankshaft Position (CKP) Sensor',tahoeSensor07('Crankshaft%20Position%20Sensor'))
 add('ДПКВ','CKP · 12129946',[['A',6271,'Сигнал'],['B',6272,'Общий'],['C',6270,'5 В']],geo(['ABC'],'oval','F',s))
 s=year<=2008?tahoeSensor08('Camshaft%20Position%20Sensor'):year===2009?tahoeSensor09('Camshaft%20Position%20Sensor'):year===2010?tahoeSensor10('Camshaft%20Position%20Sensor'):tahoeSensor12('Camshaft Position (CMP) Sensor')
 add('ДПРВ','CMP · 12059595 · через промежуточный жгут',[['A',6259,'5 В'],['B',6266,'Общий'],['C',6265,'Сигнал']],geo(['ABC'],'oval','F',s))
 if(year>=2010){
  // GM Component Connector End View: жгут 1 = circuit 5284, 2 = 2199.
  // P0010 использует D/E на промежуточной колодке и 2/1 на самом магните.
  // 2199 в общей таблице ECM X2/52 подписана только 6.0; не перепривязываем к 5.3 без схемы.
  s=year===2010?tahoeSensor10('Camshaft%20Position%20Sensor/Camshaft%20Position%20Actuator%20Solenoid'):tahoeSensor12('Camshaft Position (CMP) Actuator Solenoid Valve')
  add('Соленоид фаз VVT','CMP Actuator · колодка жгута, проверить литые номера',[['1',5284,'Управление · по таблице торца колодки'],['2',2199,'Обратная цепь; X2/52 не подтверждён для 5.3']],geo(['21'],'rounded','F',s,'top','SI P0010 нумерует выводы самого магнита иначе; сравнить колодку, не подавать питание'))
  add('Жгут ДПРВ и VVT','Промежуточный стык · диагностика P0010',[['A',6259,'5 В ДПРВ'],['B',6266,'Общий ДПРВ'],['C',6265,'Сигнал ДПРВ'],['D',5284,'Управление VVT'],['E',2199,'Обратная цепь VVT, связь с выводом ЭБУ не подтверждена']],null,tahoeBase(year===2014?2013:year)+'A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/P0010/')
 }
 s=src('Engine Coolant Temperature (ECT) Sensor',tahoeSensor07('Coolant%20Temperature%20Sensor%2FSwitch%20%28For%20Computer%29'))
 add('ДТОЖ','ECT · 15449028',[['A',2761,'Общий'],['B',410,'Сигнал']],geo(['BA'],'oval','F',s))
 s=year<=2008?tahoeSensor08('Manifold%20Pressure%2FVacuum%20Sensor'):year===2009?tahoeSat09:year===2010?tahoeSensor10('Manifold%20Pressure%2FVacuum%20Sensor'):tahoeSensor12('Manifold Absolute Pressure (MAP) Sensor')
 if(year<=2008)add('ДАД MAP','Ранний 3-пиновый Metri-Pack',[['A',469,'Общий'],['B',432,'Сигнал'],['C',2704,'5 В']],geo(['ABC'],'oval','F',s))
 else add('ДАД MAP','3-контактный F 2.8 Timer 13639747',[['1',2704,'5 В'],['2',469,'Общий'],['3',432,'Сигнал']],geo(['123'],'keyed','F',s))
 for(const [k,c1,c2] of [[1,496,1716],[2,1876,2303]]){
  s=src('Knock Sensor (KS) '+k,tahoeSensor07('Knock%20Sensor'))
  add('Датчик детонации '+k,'KS '+k+' · 15374222',[['A',c1,'Сигнал'],['B',c2,'Обратная линия']],geo(['BA'],'asym','F',s))
 }
 s=year===2007?tahoeSensor07('Oil%20Pressure%20Sensor'):year===2008?tahoeSensor08('Oil%20Pressure%20Sensor'):year===2009?tahoeSources.diagnostics09:year===2010?tahoeSensor10('Oil%20Pressure%20Sensor'):tahoeSensor12('Engine Oil Pressure (EOP) Sensor')
 const eopEarly=[['1',2755,'Общий'],['2',2705,'5 В'],['3',331,'Сигнал']]
 const eopLate=[['1',331,'Сигнал'],['2',2705,'5 В'],['3',2755,'Общий']]
 // 2009 Tahoe diagnostic SI explicitly says #1 low ref, #3 signal; end view has a contradictory duplicate circuit 331.
 // Preserve diagnostic assignments, but show an explicit source conflict; only 2010+ have unambiguous late electrical order.
 if(year===2009)add('Датчик давления масла EOP','2009: конфликт заводской таблицы и схемы; сверить по номерам и проводам',eopEarly,geo([[null,'1',null],['3',null,'2']],'round','F',tahoeSat09,'top','По диагностике 1 = общий, 3 = сигнал; таблица торца повторяет 331. Обязательно сверить жгут.'),s)
 else add('Датчик давления масла EOP',year<=2008?'Ранний круглый корпус 15477863':'Поздний круглый корпус 13589761',year<=2008?eopEarly:eopLate,geo(year<=2008?[['2',null,'1'],[null,'3',null]]:[[null,'1',null],['3',null,'2']],'round','F',s))
 if(year<=2008)add('Датчик уровня масла EOL','При наличии · раннее производство',[['A',1174,'Сигнал уровня масла'],['B',451,'Масса · общая цепь ЭБУ, не выход ЭБУ']],null,year===2007?tahoeSources.gm07:tahoeSat08)
 s=src('Mass Air Flow (MAF)/Intake Air Temperature (IAT) Sensor',tahoeSources.gm07,tahoeSat08)
 for(let k=1;k<=8;k++){
  const inj=[1744,1745,1746,844,845,846,877,878][k-1]
  s=src('Fuel Injector '+k,tahoeSensor07('Fuel%20Injector'))
  add('Форсунка '+k,'Цилиндр '+k+' · 2 контакта',[['A',ign,'Питание · '+(k%2?1039:1239)],['B',inj,'Управление']],geo(['B','A'],'vertical','F',s))
  s=src('Ignition Coil '+k,tahoeSensor07('Ignition%20Coil'))
  add('Катушка зажигания '+k,'Цилиндр '+k+' · 15439568',[['A',nr,'Силовая масса'],['B',k%2?2129:2130,'Общий сигналов катушек'],['C',2120+k,'Управление катушкой'],['D',ign,'Питание катушки']],geo(['DCBA'],'oval','F',s))
 }
 for(const [bank,sensor,lo,hi,heat] of [[1,1,1664,1665,3113],[1,2,1669,1668,3122],[2,1,1667,1666,3212],[2,2,1671,1670,3223]]){
  s=year===2007?tahoeSensor07('Oxygen%20Sensor/Heated%20Oxygen%20Sensor%20%28HO2S%29%20Bank%20'+bank+'%20Sensor%20'+sensor):year===2008?tahoeSat08:year===2009?tahoeSensor09('Oxygen%20Sensor'):year===2010?tahoeSensor10('Oxygen%20Sensor'):tahoeSensor12('Heated Oxygen Sensor (HO2S) - Bank '+bank+' Sensor '+sensor)
  const male=year===2007?sensor===1:sensor===2
  add('ДК B'+bank+'S'+sensor,'HO2S · банк '+bank+' · '+(sensor===1?'до катализатора':'после катализатора')+' · '+(male?'штыри в колодке косы':'гнёзда в колодке косы'),[['A',lo,'Сигнал LO'],['B',hi,'Сигнал HI'],['C',heat,'Управление нагревателем'],['D',ign,'Питание нагревателя · '+(sensor===1?539:1539)]],geo(male?['AC','BD']:['CA','DB'],'rounded',male?'M':'F',s))
 }
 s=src('Evaporative Emissions (EVAP) Canister Purge Solenoid Valve',tahoeSources.gm07,tahoeSensor08('Canister%20Purge%20Solenoid'))
 add('Клапан продувки адсорбера','EVAP Purge',[['A',ign,'Питание · 1839'],['B',428,'Управление']],geo(['AB'],'oval','F',s))
 s=year<=2008?tahoeSat08:year===2009?tahoeSat09:year===2010?tahoeSensor10('Canister%20Vent%20Valve'):tahoeSensor12('Evaporative Emissions (EVAP) Canister Vent Solenoid Valve')
 if(year<=2010)add('Клапан вентиляции адсорбера','EVAP Vent · Metri-Pack 12052643',[['A',1310,'Управление'],['B',batt,'Питание · 1840']],geo(['AB'],'oval','F',s))
 else add('Клапан вентиляции адсорбера','EVAP Vent · 13771883',[['1',1310,'Управление'],['2',batt,'Питание · 1840']],geo(['1','2'],'vertical','F',s))
 s=year===2007?tahoeSensor07('Fuel%20Tank%20Pressure%20Sensor'):year===2008?tahoeSat08:year===2009?tahoeSensor09('Fuel%20Tank%20Pressure%20Sensor'):year===2010?tahoeSensor10('Fuel%20Tank%20Pressure%20Sensor'):tahoeSensor12('Fuel Tank Pressure (FTP) Sensor')
 if(year===2007)add('Датчик давления в баке FTP','Ранний Metri-Pack 12059595',[['A',6049,'Общий'],['B',890,'Сигнал'],['C',2709,'5 В']],geo(['ABC'],'oval','F',s))
 else add('Датчик давления в баке FTP','GT150 13511996 · числовая маркировка (2008 SI содержит также старый рисунок)',[['1',890,'Сигнал'],['2',6049,'Общий'],['3',2709,'5 В']],geo(['321'],'oval','F',s))
 s=src('A/C Refrigerant Pressure Sensor',tahoeSources.gm07)
 add('Датчик давления кондиционера','A/C · 15397275',[['1',5514,'Общий'],['2',2700,'5 В'],['3',380,'Сигнал']],geo([['2',null,'1'],[null,'3',null]],'round','F',s))
 s=src('Valve Lifter Oil Manifold (VLOM) Assembly',tahoeSources.gm07)
 add('Блок соленоидов AFM','VLOM · отключение цилиндров',[['A',5494,'Соленоид 4 · цилиндр 4'],['B',5493,'Соленоид 3 · цилиндр 6'],['C',5491,'Соленоид 1 · цилиндр 1'],['D',5492,'Соленоид 2 · цилиндр 7'],['E',ign,'Питание · 1839']],geo(['ABCDE'],'oval','F',s))
 s=src('Generator X1',tahoeSources.gm07)
 add('Генератор X1','2 контакта · L/F',[['1',25,'Контроль заряда L'],['2',23,'Сигнал нагрузки F']],geo(['12'],'keyed','F',s))
 s=src('Stop Lamp Switch',tahoeSources.gm07)
 add('Выключатель стоп-сигнала','4 контакта',[['A',6311,'Сигнал тормоза'],['B',ign,'Питание · 239'],['C','Цепь 812','Опорное 12 В / подсветка приборов'],['D','Цепь 7062','Нормально замкнутый сигнал']],year>=2008?geo(['DCBA'],'keyed','F',s):null,s)
 s=src('Fuel Pump and Sender Assembly - Front',tahoeSources.gm07)
 add('Насос и датчик уровня топлива','Модуль бака · основной',[['A',year===2007?nr:'FPCM, цепь 1580','Обратная линия насоса (по исполнению)'],['B',6049,'Общий датчика уровня · общая цепь с FTP'],['C',1589,'Сигнал уровня'],['D','Цепь 120','Питание насоса от реле/FPCM']],geo(['DCBA'],'oval','F',s))
 if(year===2007||year>=2010){
  s=src('Fuel Pump and Sender Assembly - Rear (except NQZ)',tahoeSources.gm07)
  add('Датчик уровня топлива · задний бак','Только при двух баках; не универсально для Tahoe',[['A',nr,'Масса'],['B',6049,'Общий датчика уровня'],['C',1937,'Сигнал второго бака'],['D','Цепь 1058','Управление балансировочным насосом']],geo(['DCBA'],'oval','F',s))
 }
 // FPCM в документации 2008/2009 (GM SI) — тот же 465, хотя назван «реле».
 if(year>=2008){
  s=year===2008?tahoeSat08:year===2009?tahoeSat09:tahoeSensor12('Fuel Pump Flow Control Module (without JL1)')
  add('Блок управления насосом FPCM','При наличии · 47 позиций, 15 занятых по GM SI',[
   ['1',nr,'Масса · 2150'],['5','Датчик давления топлива, цепь 7447','Общий датчика давления топлива'],
   ['6',2501,'GMLAN CAN − · общая сеть'],['7',2500,'GMLAN CAN + · общая сеть'],
   ['10','Датчик давления топлива, цепь 7446','Сигнал давления топлива'],
   ['13',465,'Разрешение насоса / реле · вход FPCM'],['15',439,'Питание RUN/CRANK · общая цепь, не выход ЭБУ'],
   ['16','Модуль бензонасоса, цепь 1580','Обратная линия насоса'],['17','Цепь 5986','Разрешение связи'],
   ['21',2501,'GMLAN CAN − · общая сеть'],['22',2500,'GMLAN CAN + · общая сеть'],
   ['32',batt,'Питание АКБ · 1940'],['36','Датчик давления топлива, цепь 7445','Опорное напряжение датчика давления'],
   ['44','Цепь 7443','Экран'],['47','Модуль бензонасоса, цепь 120','Выход FPCM на насос']
  ],geo([tahoeRange(32,47).map(String),[null,...tahoeRange(17,31).map(String),null],tahoeRange(1,16).map(String)],'fpcm','F',s,'right','Рычаг/боковой фиксатор справа на виде косы'))
 }
 s=src('Data Link Connector (DLC)',tahoeSources.gm07)
 add('Диагностический разъём OBD-II','DLC · GMLAN, шина общая с ЭБУ',[
  ['1','Цепь 5060','Низкоскоростная GMLAN'],['4',nr,'Масса кузова · 1050'],['5',nr,'Масса сигнальная · 1851'],['6',2500,'CAN HI · общая шина'],['14',2501,'CAN LO · общая шина'],['16',batt,'Питание · 640']
 ],geo([tahoeRange(1,8).map(String),tahoeRange(9,16).map(String)],'obd','F',s,false))
 // Только 2007 доказан номер клеммы реле первичного насоса в схеме GM SUV.
 if(year===2007)add('Реле бензонасоса','UBEC · схема Fuel Systems D-48',[['30',batt,'Вход силового контакта'],['85',nr,'Масса обмотки'],['86',465,'Управление от ЭБУ'],['87','Насос, цепь 120','Выход на насос']],null,tahoeSources.gm07)
 // Маркировка 85/86 у реле вентиляторов по GM может меняться местами: только логические выводы, не торец.
 if(year===2007){
  add('Реле вентилятора · низкая скорость','UBEC · схема Fan Controls D-47 · 85/86 могут меняться местами',[['85/86',335,'Управление обмоткой от ЭБУ; сверить маркировку реле'],['30',batt,'Силовой вход'],['87','Вентилятор','Силовой выход']],null,tahoeSources.gm07)
  add('Реле вентилятора · высокая скорость','UBEC · схема Fan Controls D-47 · 85/86 могут меняться местами',[['85/86',473,'Управление обмоткой от ЭБУ; сверить маркировку реле'],['30',batt,'Силовой вход'],['87','Вентилятор','Силовой выход']],null,tahoeSources.gm07)
 }
 return cards
}
