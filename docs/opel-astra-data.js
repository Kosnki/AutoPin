// Opel Astra H and J — individual factory assignments; no unverified physical orientation.
(()=>{
const pdf='https://www.opel-team-niedersachsen.de/media/files/Schaltplan_Astra_H_MJ08.pdf';
const diag='https://workshop-manuals.com/opel/astra-h/j__engine_and_engine_aggregates/fuel_injection_systems/simtec_75/diagnostic_information_and_procedures/diagnostic_procedures/simtec_75_z_16_xer/c-xx_fault_isolation_procedures/';
const wiring='https://workshop-manuals.com/opel/astra-h/j__engine_and_engine_aggregates/fuel_injection_systems/simtec_75/schematic_and_routing_diagrams/circuit_diagram/';
const itm='https://manuals.plus/m/e29981daadb8995830c82134947e61ca85029fc15fd03a47652a63f50f998f15.pdf#page=9';
const cc='https://elektrotanya.com/sites/default/files/forum/2018/10/opel_ecu_wiring_manual_0.pdf#page=9';
const r=(a,b)=>Array.from({length:b-a+1},(_,n)=>a+n), C=(s,l,es,g)=>ecuCard(s,l,es,g), log=(s,l,es)=>({...C(s,l,es),logicalOnly:true});
const supply='Питание от реле/предохранителя; не выход ЭБУ', ground='Масса двигателя/кузова';
function astraH(id,eng,early=false){
 const h=eng==='Z16XER',a=h?'XC100':'XC4',b=h?'XC101':'XC3',g=h?'XC102':'XC69',A=n=>a+'/'+n,B=n=>b+'/'+n,G=g+'/1P';let ass={},cards=[],buses=[];
 const set=(p,t)=>ass[p]=t;
 const add=(name,doc,entries)=>cards.push(C(name,doc,entries.map(([key,p,fn,col])=>{if(p&&typeof p==='string'&&p.includes('/')){if(!ass[p])set(p,fn+' · '+(col||'')+' · '+name);return [key,p,fn+(col?' · '+col:'')]}return [key,null,fn+(col?' · '+col:'')];})));
 const en=h?'P125121 / P125131':'P124891 / P124901';
 const rowsB=[...r(0,3)].map(i=>r(16*i+1,16*i+16).reverse().map(A));
 // Equipment-maker photograph/drawing confirms B connector 4 staggered rows (16..1 etc.).
 const groups=[{label:a+' · B · 64',rows:rowsB,pinRound:true,physical:{cols:33,lines:6,height:4,cells:rowsB.flatMap((row,i)=>row.map((p,j)=>[p,[1,2,5,6][i],j*2+1+(i%2),1,2]))}},
 {label:b+' · E · номера по схеме',rows:[...r(0,3)].map(i=>r(16*i+1,16*i+16).map(B))},{label:g+' · масса',rows:[[G]]}];
 const bodies={6:'CAN Low · GN',38:'CAN High · BU',10:'Управление реле охлаждения (зависит от A/C/КПП) · RDWH',59:'Управление реле охлаждения (зависит от A/C/КПП) · RDWH',61:'Управление реле охлаждения (вариант A/C/КПП) · RDWH',31:'Питание после K2/FE21 · RD',47:'Питание после K2/FE21 · RD',32:'Постоянное питание через FE22 · RD',64:'Клемма 15 через FE30 · BK',62:'Управление главным реле K2 через XE3/16 · BNYE',52:'Цепь запуска/заряда · STA / 142 · BUWH',60:'Управление реле стартера через XE3/1 · BUBK',57:'Вход сигнала тормоза SLS/4920 · BKYE',45:'Вход сигнала тормоза SLS/4925 · BKYE',16:'Сигнал выключателя сцепления CLS/6615 · BKYE',48:'Управление муфтой кондиционера AC/9708 (зависит от REC) · BNVT',49:'Управление реле бензонасоса KSP/9601 · BNGN'};
 for(const [p,t] of Object.entries(bodies))set(A(p),t);
 set(G,'Масса двигателя (точка 738 по схеме) · BN');
 add('Датчик давления кондиционера B18','P124450 · через XE3/XE1/X26 (при A/C)',[[1,A(39),'Низкая опора','BNBU'],[2,A(23),'Опорные 5 В','BKWH'],[3,A(56),'Сигнал давления','YERD']]);
 add('Педаль акселератора B22','P124240 · через X1/XE2/XE3',[[1,A(25),'5 В второй дорожки','BKWH'],[2,A(24),'5 В первой дорожки','BKWH'],[3,A(54),'Сигнал первой дорожки','BKYE'],[4,A(26),'Низкая опора первой дорожки','BN'],[5,A(27),'Низкая опора второй дорожки','BN'],[6,A(53),'Сигнал второй дорожки','BKYE']]);
 add('Подкапотный блок X125 · XE3','P124240 / P124450 / P125141',[[37,A(26),'Педаль B22/4'],[44,A(54),'Педаль B22/3'],[36,A(24),'Педаль B22/2'],[42,A(25),'Педаль B22/1'],[35,A(53),'Педаль B22/6'],[43,A(27),'Педаль B22/5'],[7,A(39),'Датчик давления A/C B18/1'],[8,A(56),'Датчик давления A/C B18/3'],[10,A(23),'Датчик давления A/C B18/2'],[16,A(62),'Катушка главного реле K2'],[1,A(60),'Цепь стартера'],[28,A(31),'Питание после FE21']]);
 add('Подкапотный блок X125 · XE2','P124240 · педаль',[[5,A(26),'Педаль B22/4'],[19,A(54),'Педаль B22/3'],[4,A(24),'Педаль B22/2'],[17,A(25),'Педаль B22/1'],[3,A(53),'Педаль B22/6'],[18,A(27),'Педаль B22/5']]);
 add('Разъём X1 · салон','P124240',[[1,A(26),'Педаль B22/4'],[3,A(54),'Педаль B22/3'],[2,A(24),'Педаль B22/2'],[5,A(25),'Педаль B22/1'],[6,A(53),'Педаль B22/6'],[4,A(27),'Педаль B22/5']]);
 cards.push(log('Главное реле K2_X125','P125141 · DIN, не нумерация колодки',[[30,null,'АКБ'],[86,null,'Питание обмотки'],[85,A(62),'Управление ЭБУ'],[87,null,'Питание FE21/FE26/FE32']]));
 cards.push(log('FE21 · 20 A','P125141 · общая цепь питания',[[87,A(31),'Питание ЭБУ после реле K2'],['ответвление',A(47),'Питание ЭБУ после реле K2']]));
 // CAN lines to diagnostic socket shared via bus, not point-to-point.
 add('Диагностический разъём X40','HSCAN-H / HSCAN-L · общая CAN-шина',[[6,A(38),'CAN High'],[14,A(6),'CAN Low']]);
 buses.push([A(31),A(47)]);
 // Dual ECU output terminals for single coil terminal. Keep reverse selection explicit as separate branch.
 const coils=[[1,2,6,'BURD'],[17,18,5,'BUWH'],[33,34,4,'BUGN'],[49,50,3,'BUYE']];
 const co=[],co2=[];
 for(let i=0;i<4;i++){const [x,y,z,wire]=coils[i];set(B(x),'Катушка цилиндра '+(i+1)+' · A40/'+z+' (вывод 1 пары) · '+wire);set(B(y),'Катушка цилиндра '+(i+1)+' · A40/'+z+' (вывод 2 пары) · '+wire);co.push([z,B(x),'Управление катушкой цилиндра '+(i+1),wire]);co2.push([z,B(y),'Управление катушкой цилиндра '+(i+1),wire]);buses.push([B(x),B(y)]);}
 co.push([1,null,'Масса', 'BN'],[2,null,'Питание FE30 / X60/5','BK']);
 co2.push([1,null,'Масса','BN'],[2,null,'Питание FE30 / X60/5','BK']);
 add('Модуль зажигания A40',en+' · первая группа пар ЭБУ',co);
 add('Модуль зажигания A40',en+' · вторая группа пар ЭБУ',co2);
 const inj=h?['BNRD','BNWH','BNBK','BNGN']:['BNRD','BNBK','BNVT','BNYE'];
 [64,61,62,63].forEach((p,i)=>add('Форсунка '+(i+1)+' · L2'+String.fromCharCode(65+i),en,[[h?'A':1,null,supply,h?'BNBK':'RDBU'],[h?'B':2,B(p),'Управление форсункой '+(i+1),inj[i]]]));
 add('ДПКВ B30',en,[[1,B(35),'Сигнал положения коленвала','BU'],[2,B(39),'Низкая опора',h?'BN':'BNYE'],[3,B(42),'Общее опорное питание 5 В','BKWH']]);
 add('ДПРВ впуск B28I',en,[[1,B(22),'Сигнал впускного распредвала',h?'YEVT':'BU'],[2,B(24),'Низкая опора',h?'BN':'BNYE'],[3,B(42),'Общее опорное питание 5 В','BKWH']]);
 add('ДПРВ выпуск B28E',en,[[1,B(21),'Сигнал выпускного распредвала',h?'YEVT':'BU'],[2,B(26),'Низкая опора',h?'BN':'BNYE'],[3,B(42),'Общее опорное питание 5 В','BKWH']]);
 if(!early){
 add('ДАД B67',en,[[1,B(45),'Сигнал абсолютного давления','BNGN'],[2,B(51),'Низкая опора','GNWH'],[3,B(42),'Общее опорное питание 5 В','BKWH']]);
 add('ДТВВ B64',en,h?[['A',B(12),'Сигнал температуры воздуха','BNVT'],['B',B(28),'Низкая опора','BN']]:[['A',B(28),'Сигнал температуры воздуха','BKVT'],['B',B(12),'Низкая опора','BNGN']]);
 }else add('ДМРВ B69',en+' · до RC12',[[1,B(28),'Цепь температуры воздуха ДМРВ','BKVT'],[2,B(12),'Цепь низкой опоры / температуры','BNGN'],[3,B(59),'Сигнал расхода воздуха','GNWH'],[4,null,supply,'RDBU']]);
 add('Датчик детонации B65',en,[[1,B(10),'Цепь сигнала детонации','GYBK'],[2,B(27),'Вторая цепь датчика детонации','GYRD']]);
 set(B(42),'Общее 5 В ДПКВ, ДПРВ'+(early?'':', ДАД')+' · BKWH');set(B(44),'Экран провода датчика детонации B65 (не гнездо датчика)');
 add('Дроссельный узел A111',en,[[1,B(9),'Сигнал положения заслонки',h?'BNRD':'BU'],[2,B(41),'Опорное питание датчиков положения',h?'BKWH':'BKWH'],[3,B(31),'Электромотор дросселя · первая пара',h?'RDWH':'BKWH'],[4,B(8),'Второй сигнал положения заслонки',h?'BN':'BU'],[5,B(47),'Электромотор дросселя · вторая пара',h?'BNRD':'BNWH'],[6,B(40),'Низкая опора','BNWH']]);
 // Z18XER diagram shows different motor-wire colors and physical reference: pin 2 is 41 and 4 is 8.
 set(B(32),'Электромотор A111/3 · общий вывод с '+B(31)+' · '+(h?'RDWH':'BKWH'));set(B(48),'Электромотор A111/5 · общий вывод с '+B(47)+' · '+(h?'BNRD':'BNWH'));
 add('Дроссельный узел A111',en+' · дублированные выводы мотора',[[3,B(32),'Мотор · общая цепь с '+B(31)],[5,B(48),'Мотор · общая цепь с '+B(47)]]);
 buses.push([B(31),B(32)],[B(47),B(48)]);
 add('ДТОЖ B39A · двигатель','P124731',[[1,B(60),'Сигнал температуры ОЖ','BURD'],[2,B(25),'Низкая опора',h?'BN':'BNYE']]);
 add('ДТОЖ B39B · радиатор','P124731 · через X60',[[1,A(3),'Сигнал температуры ОЖ 2','BU'],[2,A(28),'Низкая опора',h?'BNGY':'BNBU']]);
 add('Промежуточный разъём X60','P125131 / P124901',[[9,A(3),'ДТОЖ B39B/1'],[10,A(28),'ДТОЖ B39B/2']]);
 add('Лямбда B57 · после катализатора',en,[[1,B(19),'Управление нагревателем',h?'BNGN':'BKBN'],[2,B(29),'Низкий сигнал',h?'BKBN':'BU'],[3,null,supply,'RDBU'],[4,B(11),'Высокий сигнал',h?'GN':'BNYE']]);
 add('Лямбда B166 · до катализатора',en,[[1,B(53),'Управление нагревателем',h?'BNWH':'BKBN'],[2,B(23),'Низкий сигнал',h?'BKBN':'BU'],[3,null,supply,'RDBU'],[4,B(6),'Высокий сигнал',h?'GN':'BNYE']]);
 add('Клапан изменения геометрии впуска Y21',en,h?[[2,B(58),'Управление клапаном','GYRD'],[1,null,supply,'RDBU']]:[[1,B(58),'Управление клапаном','YEVT'],[2,null,supply,'RDBU']]);
 add('Клапан продувки адсорбера Y123',en,h?[[1,B(46),'Управление клапаном','BNRD'],[2,null,supply,'RDBU']]:[[2,B(46),'Управление клапаном','BNWH'],[1,null,supply,'RDBU']]);
 add('Клапан фаз впуска Y164',en,[[1,B(56),'Управление клапаном',h?'BKBN':'BNYE'],[2,null,supply,'RDBU']]);
 add('Клапан фаз выпуска Y162',en,[[1,B(55),'Управление клапаном',h?'BKBN':'BNYE'],[2,null,supply,'RDBU']]);
 add('Управляемый термостат Y158',en,[[1,B(4),'Управление нагревателем термостата',h?'BNRD':'BNYE'],[2,null,supply,'RDBU']]);
 // The Z18XER diagram has instrument level signal on XC3/5; Z16XER similarly but additional instrument circuits.
 set(B(5),'Сигнальная цепь комбинации приборов INS · BUYE');
 set(B(36),'Цепь комбинации приборов INS · '+(h?'BNGN':'BUWH'));set(B(43),'Цепь комбинации приборов INS · '+(h?'BN':'BNYE'));
 const pg=h?306:240, pg2=h?309:243;
 ecuDefine({id,make:'Opel',name:'Astra H · '+eng+' · '+(h?'1.6 16V':early?'1.8 16V · до RC12 · ДМРВ':'1.8 16V · с RC12 · ДАД/ДТВВ'),ecu:'Siemens Simtec 75 · '+a+' / '+b,sheet:'Opel Astra-H MY2008 · '+en,doc:pdf+'#page='+pg,groups,view:'component',sideUnconfirmed:true,assignments:ass,sensors:cards,buses,note:'Разъём '+a+' B — порядок гнёзд по рисунку производителя оснастки, '+b+' E — только номера по схеме (торец и защёлка не подтверждены); '+g+' — отдельная масса. Схема MY2008; '+(!h?'до RC12 ДМРВ, с RC12 ДАД и ДТВВ — не взаимозаменяемы. ':'')+'Показаны только подтверждённые цепи, отдельные сигналы комбинации приборов/реле могут зависеть от комплектации. Две клеммы ЭБУ на один контакт катушки/мотора отображаются отдельными ветвями. Пустые номера не означают свободные гнёзда.',sources:[['Вторая схема',pdf+'#page='+pg2],['Педаль P124240',pdf+'#page=62'],['ДТОЖ P124731',pdf+'#page=201'],['Датчик кондиционера P124450',pdf+'#page=119'],['Главное реле P125141',pdf+'#page=312'],['TIS диагностические цепи Simtec 75 Z16XER',diag+'c-003_crankshaft_sensor_circuit/'],['Рисунок разъёма B (производитель оснастки IoTerminal)',itm],['Фото корпуса B/E (производитель Codecard)',cc],['Opel TIS, схема 1',wiring+'engine_'+eng.toLowerCase()+'_simtec_75___1/'],['Opel TIS, схема 2',wiring+'engine_'+eng.toLowerCase()+'_simtec_75___2/']]});
}
astraH(454001,'Z16XER');astraH(454002,'Z18XER',true);astraH(454003,'Z18XER',false);
const j14='https://workshop-manuals.com/opel/astra-j/engine/engine_control_and_fuel_system_1.4l_%28ldd_ldu_llu_luh_luj%29/';
const j16='https://workshop-manuals.com/opel/astra-j/engine/engine_control_and_fuel_system_1.6l_%28lde_llu%29_1.8l_%282h0%29/';
const jElec='https://workshop-manuals.com/opel/astra-j/engine/engine_electrical/other_information/';
const jForum='https://vxoc.org.uk/forum/showthread.php?tid=282';
const face1='https://www.vxoc.org.uk/Images/vxoc%20astra-j-gtc/Tech%20data/ECU/ECU%20PINOUT/K20%20ECU%20Module%20x1%20(LDD%20or%20LDE).png';
const face2='https://www.vxoc.org.uk/Images/vxoc%20astra-j-gtc/Tech%20data/ECU/ECU%20PINOUT/K20%20ECU%20Module%20x2%20(LDD%20or%20LDE).png';
const X1=n=>'X1/'+n,X2=n=>'X2/'+n;
function jGroups(){
 const a=[r(43,56),r(29,42),r(15,28),r(1,14)].map(row=>row.map(X1));
 const b=[r(1,16).reverse(),r(17,32).reverse(),r(33,52).reverse(),r(53,72).reverse()].map(row=>row.map(X2));
 return [{label:'X1 · 56',rows:a,tab:'left'},{label:'X2 · 73',rows:[[X2(73),null,null,null,...b[0]], [null,null,null,null,...b[1]],b[2],b[3]],tab:'left',physical:{cols:20,lines:4,height:4,cells:[[X2(73),1,1,2,4],...b.flatMap((row,i)=>row.map((p,j)=>[p,i+1,j+1+(i<2?4:0),1,1]))]}}];
}
function astraJ(id,lde){
 const docbase=lde?j16:j14,eng=lde?'LDE':'LDD',name=lde?'A16XER · 1.6 16V':'A14XER · 1.4 16V';
 let a={},s=[];
 function set(fn,p,desc,wire,code){a[fn(p)]=desc+' · '+wire+' · цепь '+code}
 const t1=[
 [2,'Управление реле бензонасоса','GN/GY',465],[3,'Питание защищённое главным реле (1)','RD/BU',5290],[5,'Опорные 5 В педали (1)','BN/RD',1164],[10,'CAN High GMLAN','BU',2500],[11,'CAN Low GMLAN','WH',2501],[12,'Постоянное питание АКБ','RD/WH',140],[14,'Питание зажигания/run-crank','VT/BU',139],[15,'Управление реле вентилятора высокой скорости','BN/YE',473],[16,'Управление главным реле','YE',5991],[19,'Опорные 5 В педали (2)','BN/RD',1274],[20,'Низкая опора педали (1)','BK/VT',1271],[21,'Низкая опора педали (2)','BK/VT',1272],[23,'Низкая опора датчика сцепления','BK/GY',6110],[24,'Низкая опора ДТВВ','BK/VT',2760],[25,'Вход сигнала тормоза','WH/BU',6311],[28,'Сигнал выключателя заднего хода'+(lde?' (MH8)':''),'GN/WH',5007],[29,'Управление реле стартера','VT/RD',447],[32,'Питание датчика сцепления'+(lde?' (MDG)':''),'GY/RD',6109],[33,'Опорные 5 В датчика давления A/C','BN/RD',2700],[36,'Сигнал пробуждения модулей','BU',5985],[38,'Низкая опора датчика уровня топлива','BK/GN',6281],[40,'Сигнал педали (1)','YE/WH',1161],[41,'Сигнал давления A/C','GN',380],[42,'Сигнал педали (2)','GN/WH',1162],[43,'Управление нагревателем термостата','BU',6814],[44,'Управление реле вентилятора низкой скорости','GN/VT',335],[45,'Низкая опора датчика A/C','BK/BN',5514],[46,'Низкая опора ДТОЖ 2','BK/BU',6813],[51,'Сигнал ДМРВ','GN/WH',492],[52,'Сигнал уровня топлива','BU/VT',1589],[53,'Сигнал ДТОЖ 2','YE/BK',3000],[54,'Сигнал температуры воздуха','BN/VT',472],[56,'Сигнал сцепления'+(lde?' (MDG)':''),'YE',6111]
 ];
 if(lde)t1.push([26,'Сигнал парковки/нейтрали КПП (MH8)','WH/GY',1786]);else t1.push([4,'Управление реле муфты компрессора A/C','WH/GY',459]);
 t1.forEach(x=>set(X1,...x));
 const t2=[
 [1,'Активация генератора (L)','BU/WH',225],[3,'Высокий сигнал лямбда 2','GN',1668],[4,'Высокий сигнал лямбда 1','GN',1665],[5,'Сигнал положения заслонки (1)','BN/GN',485],[8,'Сигнал ДАД','GN/WH',432],[9,'Сигнал положения заслонки (2)','BN/BU',486],[10,'Низкий сигнал лямбда 2','BK/GN',1669],[11,'Сигнал ДПРВ выпуск','VT/BK',lde?6264:5273],[12,'Управление форсункой 4','BN/YE',844],[13,'Низкая опора клапана фаз выпуска','BK/VT',6754],[14,'Управление клапаном фаз выпуска','GY/BU',5282],[15,'Низкая опора клапана фаз впуска','BK/BN',6753],[16,'Управление форсункой 2','YE/WH',1745],[18,'Питание ДПКВ 5 В','VT/BU',6270],[20,'Низкий сигнал лямбда 1','BK/GN',1664],[21,'Сигнал скважности генератора (F)','GY',23],[24,'Выключатель давления масла','YE/BU',231],[25,'Сигнал температуры ОЖ','GN/VT',2032],[26,'Сигнал ДПКВ 60X','GN',6271],[27,'Сигнал ДПРВ впуск','YE/VT',6265],[32,'Управление клапаном фаз впуска','VT/BN',5284],[33,'Питание ДПРВ выпуск','GY/YE',6457],[35,'Сигнал детонации','VT/GY',496],[36,'Опорные 5 В ДАД','BN/RD',2704],[39,'Низкая опора ДПРВ выпуск','BK/GY',6267],[40,'Низкая опора ДПРВ впуск','BK/GN',lde?6266:5301],[44,lde?'Управление заслонкой впускного коллектора':'Управление клапаном зарядного канала','BN/GN',lde?5041:134],[45,'Низкая опора ДПКВ','BK/VT',6272],[46,'Управление зажиганием цилиндр 4','YE/BU',2124],[47,'Управление зажиганием цилиндр 2','BU/WH',2122],[49,'Низкая опора зажигания','BK/GY',lde?453:452],[50,'Управление форсункой 1','BN/VT',1744],[51,'Управление форсункой 3','BN/VT',1746],[52,'Управление нагревателем лямбда 2','GN/VT',1423],[54,'Питание ДПРВ впуск','GY/BU',6259],[55,'Низкая опора датчика детонации','BK/YE',1716],[60,'Низкая опора положения заслонки','BK/YE',2752],[62,'Низкая опора ДАД','BK/GN',469],[64,'Низкая опора ДТОЖ','BK/BU',2761],[66,'Управление клапаном продувки адсорбера','GN/BU',428],[68,'Закрытие дросселя','BN/WH',582],[69,'Открытие дросселя','BN/RD',581],[70,'Управление зажиганием цилиндр 1','BU/VT',2121],[71,'Управление зажиганием цилиндр 3','GN/BU',2123],[72,'Управление нагревателем лямбда 1',lde?'WH':'GY/WH',3113],[73,'Масса двигателя','BK',lde?150:450]
 ];
 if(lde)t2.push([31,'Сигнал датчика уровня масла','BN/GN',1174]);else t2.push([56,'Сервисное реле','BN/RD',416]);
 t2.forEach(x=>set(X2,...x));
 const card=(n,d,e,g=null)=>s.push(C(n,'GM SI · '+d,e.map(([k,p,desc])=>[k,p||null,desc||(p?a[p]:null)]),g));
 const supply='Питание от предохранителя; не вывод ЭБУ';
 // DTC P2122 identifies pedal signals at 3 and 6; GM circuit 1274 / 1164 identify reference 2 at pin 1, reference 1 at pin 2.
 card('Педаль акселератора B107','P2122/P2123/P2127/P2128/P2138; цепи 1274/1164/1161/1271/1272/1162',[[1,X1(19)],[2,X1(5)],[3,X1(40)],[4,X1(20)],[5,X1(21)],[6,X1(42)]],{shape:'rounded',rows:[[1],[2],[3],[4],[5],[6]],tab:'top',label:'GM 88953419 / 9115133 · ZFW 6-16',source:'https://xuefer.github.io/GM/regal2014/A164814-3444098.html',view:'harness'});
 card('Датчик давления кондиционера B1','Цепи 5514/2700/380; ZFW 3-34',[[1,X1(45)],[2,X1(33)],[3,X1(41)]],{shape:'round',rows:[[2,1],[3]],tab:'top',label:'GM 9133076 · ZFW 3-34',source:'https://xuefer.github.io/GM/regal2014/A164814-3444098.html',view:'harness'});
 card('ДПКВ B26','P0335/P0336',[[1,X2(18)],[2,X2(45)],[3,X2(26)]]);
 card('ДПРВ выпуск B23','P0340/P0365',[[1,X2(33)],[2,X2(39)],[3,X2(11)]]);
 card('ДПРВ впуск B23','P0340/P0365',[[1,X2(54)],[2,X2(40)],[3,X2(27)]]);
 card('ДАД B74','P0107/P0108',[[1,X2(36)],[2,X2(62)],[3,X2(8)]]);
 card('ДМРВ/ДТВВ B75B','P0102/P0103/P0112/P0113/P0114',[[1,X1(24)],[2,null,ground],[3,X1(54)],[4,null,supply],[5,X1(51)]]);
 card('Дроссель Q38','P1104/P0121/P0123/P0222/P0223/P2135',[['A',X2(68)],['B',X2(69)],['C',X2(60)],['D',X2(5)],['E',null,'Опорные 5 В · вывод ЭБУ в таблице не указан'],['F',X2(9)]]);
 card('ДТОЖ B34','P0117/P0118, GM 2761/2032',[[1,X2(25)],[2,X2(64)]]);
 card('Клапан фаз впуска Q6F','P0010/P0013, цепи 6753/5284',[[1,X2(15)],[2,X2(32)]]);
 card('Клапан фаз выпуска Q6E','P0010/P0013, цепи 6754/5282',[[1,X2(13)],[2,X2(14)]]);
 card('Датчик детонации B68','P0325/P0327/P0328, цепи 496/1716',[[1,X2(35)],[2,X2(55)]]);
 card('Лямбда B52A · до катализатора','P0030/P0131/P0132',[[1,null,supply],[2,X2(72)],[3,X2(20)],[4,X2(4)]]);
 card('Лямбда B52B · после катализатора','P0036/P0137/P0138',[[1,null,supply],[2,X2(52)],[3,X2(10)],[4,X2(3)]]);
 [50,16,51,12].forEach((p,i)=>card('Форсунка '+(i+1)+' · Q17','P0201–P0204',[[lde?'A':1,null,supply],[lde?'B':2,X2(p)]]));
 card('Модуль зажигания T8','P0351–P0354',[['A',null,supply],['B',null,ground],['C',X2(49)],['D',X2(70)],['E',X2(47)],['F',X2(71)],['G',X2(46)]]);
 card('Клапан продувки адсорбера Q12','P0443',[[1,X2(66)],[2,null,supply]]);
 if(lde)card('Клапан впускного коллектора','P0660 LDE подтверждает X2/44',[[1,X2(44)],[2,null,supply]]);
 card('Генератор G13 · X2','P0621/P0622',[[1,X2(1)],[2,X2(21)]]);
 card('Диагностический разъём DLC','GMLAN CAN, через общую шину',[[6,X1(10)],[14,X1(11)]]);
 s.push(log('Главное реле KR75','P0685 / P0560, выводы DIN',[[85,X1(16),'Управление реле по таблице X1/16'],[86,null,'Питание обмотки'],[30,null,'АКБ'],[87,X1(3),'Питание ЭБУ после реле']]));
 const sources=[
 ['GM SI: таблицы разъёмов K20 для Astra J (перепечатка VXOC)',jForum],['Торец X1',face1],['Astra J: заводской каталог ремонтных колодок B107/B1','https://workshop-manuals.com/opel/astra-j/power_and_signal_distribution/wiring_systems_and_power_management/other_information/wiring_harness_repair_astra-j_insignia_meriva-b_and_movano-b/'],['GM SI: торцы ремонтных колодок 9115133/9133076','https://xuefer.github.io/GM/regal2014/A164814-3444098.html'],['Торец X2',face2],['Заводская проверка питания и массы P0560',jElec+'dtc_p0560/'],['Педаль B107: P2122',docbase+'other_information/dtc_p2122_p2123_p2127_p2128_or_p2138_'+eng.toLowerCase()+'/'],['ДПКВ: P0335',docbase+'other_information/dtc_p0335_or_p0336_'+eng.toLowerCase()+'/'],['Дроссель: P0121',docbase+'other_information/dtc_p0121-p0123_p0222_p0223_or_p2135_'+eng.toLowerCase()+'/'],['Клапаны фаз: P0010',docbase+'other_information/dtc_p0010_or_p0013_'+eng.toLowerCase()+'/']
 ];
 ecuDefine({id,make:'Opel',name:'Astra J · '+name,ecu:'ACDelco E83 · '+eng+' · X1/X2',sheet:'Astra J GM SI · '+eng+' · 56 + 73',doc:docbase+'schematic_and_routing_diagrams/engine_controls_schematics_'+eng.toLowerCase()+'/',groups:jGroups(),view:'harness',assignments:a,sensors:s,note:'Таблицы K20 X1/X2 (LDD/LDE) и рисунки колодок по Astra J; X1 повёрнут на 90° для удобства. Для LDE не смешивать исполнения MDG/MH8. Сопоставление ответных контактов по DTC и назначениям заводских цепей. P0601-... на TIS содержит обратную нумерацию X1/X2; использованы таблицы торцов и подтверждение P0560. X2/56 LDE в перепечатке аномален (не внесён). B107 и B1: точная форма и защёлка по совпадающим штатным ремонтным колодкам GM. Прочие разъёмы: номера по схеме, форма не подтверждена; проверять VIN, маркировку ЭБУ и цвета проводов.',sources});
}
astraJ(454004,true);
astraJ(454005,false);
const canDoc='https://www.scribd.com/document/742887920/2010-Opel-Astra-1-6L-at-Data-Communications-EWD';
const e78Draw='https://www.mk3.com/images/uploaded/pdf/IO_TERMINAL_pdf/GM_ECUS.pdf#page=14';
const lujRows1=[r(1,14),r(15,28),r(29,42),r(43,56)].map(row=>row.map(X1));
const lujRows2=[r(1,16),r(17,32),r(33,52),r(53,72)].map(row=>row.map(X2));
const lujAssign={
 'X1/19':'Питание зажигания/run-crank · LUJ P1682/P0560',
 'X1/20':'Постоянное питание · LUJ P0560/P0562',
 'X1/29':'CAN High GMLAN · D-BU · цепь 2500',
 'X1/43':'CAN Low GMLAN · WH · цепь 2501',
 'X1/52':'Управление индикатором MIL · подтверждено DTC P0650',
 'X2/13':'Питание ЭБУ, цепь после главного реле · P1682/P0560/P0562',
 'X2/28':'Питание ЭБУ, цепь после главного реле · P1682/P0560/P0562',
 'X2/73':'Масса ЭБУ · LUJ P0560/P0562'
};
ecuDefine({id:454006,make:'Opel',name:'Astra J · A14NET LUJ · 1.4 Turbo (частично)',ecu:'ACDelco E78 · подтверждённые цепи',sheet:'Astra J GM SI · LUJ · неполная карта',doc:j14+'schematic_and_routing_diagrams/engine_controls_schematics_luj/',groups:[{label:'X1 · 56',rows:lujRows1},{label:'X2 · 73',rows:[[...lujRows2[0],null,null,null,X2(73)],[...lujRows2[1],null,null,null,null],lujRows2[2],lujRows2[3]],physical:{cols:20,lines:4,height:4,cells:[[X2(73),1,17,2,4],...lujRows2.flatMap((row,i)=>row.map((p,j)=>[p,i+1,j+1,1,1]))]}}],view:'component',sideUnconfirmed:true,assignments:lujAssign,buses:[[X2(13),X2(28)]],sensors:[
 C('Диагностический разъём X84','EWD 2296082 · общая CAN-шина',[[6,X1(29),'CAN High · 2500'],[14,X1(43),'CAN Low · 2501']]),
 C('Блок ABS K17','EWD 2296076 · общая CAN-шина',[[12,X1(29),'CAN High · 2500'],[10,X1(43),'CAN Low · 2501']]),
 C('Промежуточный разъём X110 · KL9','EWD 2296076 · со Start/Stop',[[14,X1(29),'CAN High · 2500'],[13,X1(43),'CAN Low · 2501']]),
 C('Промежуточный разъём X110 · без KL9','EWD 2296076 · без Start/Stop',[[8,X1(29),'CAN High · 2500'],[7,X1(43),'CAN Low · 2501']]),
 log('Питание от главного реле KR75','P1682/P0560 · общая цепь, точная колодка не подтверждена',[['Питание 1',X2(13),'Защищённое питание ЭБУ'],['Питание 2',X2(28),'Защищённое питание ЭБУ']])
 ],note:'Частичная карта: только цепи, явно подтверждённые для Astra J LUJ. Торцы X1/X2 по производителю оборудования для E78, защёлка неизвестна, третья колодка и назначение прочих выводов по данному исполнению ещё не подтверждены. Не копировать распиновку Cruze с тем же мотором: жгуты могут отличаться. P0685 упоминает X2/3 и X2/5 как питание вопреки P1682/P0560; спорные адреса не внесены. Сверить маркировку ЭБУ и модельный год.',sources:[['Astra J EWD 2010 · CAN, листы 2296076 и 2296082',canDoc],['GM SI — питание P1682',j14+'other_information/dtc_p1682_luj/'],['GM SI — питание/масса P0560',jElec+'dtc_p0560/'],['GM SI — питание/масса P0562',jElec+'dtc_p0562/'],['GM SI — индикатор MIL P0650',j14+'other_information/dtc_p0650_luj/'],['E78 — торец по производителю оснастки IoTerminal',e78Draw],['Подтверждение модели E78 A14NET в каталоге Alientech','https://www.alientech-to.it/en/news/software-updates/773-aggiornamento-driver-ecm-titanium']]});
})();
