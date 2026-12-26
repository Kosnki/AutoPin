// DaimlerChrysler 2000 WJ factory service manual, 8W-30/31/80. Export 3.1 TD, not 2.7 CRD.
(()=>{
const pdf='https://jdmfsm.info/Auto/Other/Jeep/Jeep%20Grand%20Cherokee%20WJ/2000%20Grand%20Cherokee%20WJ%20Factory%20Service%20Manual/19%20Wiring%20Diagrams.pdf', page=n=>pdf+'#page='+n;
const diag='https://pt.scribd.com/document/260150591/Cherokee-3-1-2000-Grand-P-wjvm';
const a=(g,n)=>g+'/'+n, e=n=>a(n<=52?'C1':'C2',n), r=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i), rev=(a,b)=>r(a,b).reverse();
const D={
Z12:'Масса блока',A142:'Питание после реле ASD',C13:'Управление реле компрессора кондиционера',K159:'Сигнал оборотов двигателя',C90:'Запрос кондиционера',K29:'Сигнал выключателя тормоза',C18:'Сигнал давления кондиционера',K440:'Опорное питание 5 В педали',K151:'Выключатель положения холостого хода',K21:'Температура впускного воздуха',G8:'Сигнал расхода топлива для PCM',L50:'Выход выключателя стоп-сигналов',K255:'Сигнал положения педали акселератора',K167:'Возврат датчика педали',K35:'Управление электроклапаном EGR',K185:'Индикатор предпускового накала',K51:'Управление реле ASD',G3:'Индикатор неисправности MIL',G55:'Сигнал запрета работы двигателя',K70:'Опорное питание 5 В датчика наддува',K22:'Сигнал давления наддува',K252:'Управление реле свечей накаливания №2',K152:'Управление реле свечей накаливания №1',D21:'SCI передача',T24:'Цепь управления реле стартера',F99:'Питание от замка зажигания START/RUN',G7:'Сигнал скорости автомобиля',CONFLICT51:'ВНИМАНИЕ: G7 по таблице и диагностическому руководству 2000 C1/51, схема 8W-30-45 указывает C1/52. Сверить жгут; связь не установлена',CONFLICT52:'ВНИМАНИЕ: G7 по схеме 8W-30-45 C1/52, таблица указывает C1/51. Сверить жгут; связь не установлена',K156:'Температура топлива',K2:'Температура ОЖ №1',K68:'Датчик подъёма иглы (+)',K134:'Датчик положения дозирующей муфты (−)',K57:'Сигнал положения дозирующей муфты',K135:'Датчик положения дозирующей муфты (+)',K140:'Исполнительный механизм дозирования топлива',K121:'Масса датчиков ECM',K67:'Датчик подъёма иглы (−)',K24:'Сигнал ДПКВ',Z3:'Масса ДПКВ',K153:'Электроклапан остановки двигателя',K238:'Регулирование опережения впрыска',K4:'Масса датчиков PCM',K222:'Температура ОЖ №2',K7:'Опорное питание 5 В',A14:'Постоянное питание через предохранитель',K101:'Сигнал положения педали для PCM',G123:'Датчик воды в топливе',T54:'Температура АКПП',K88:'Регулятор давления АКПП',K20:'Управление обмоткой возбуждения генератора',T22:'Муфта блокировки гидротрансформатора',C24:'Управление реле вентилятора',T121:'Электроклапан переключения 3–4',G60:'Давление масла двигателя',T14:'Сигнал датчика выходного вала АКПП',T13:'Масса датчика выходного вала АКПП',T25:'Датчик давления регулятора АКПП',K30:'Управление реле АКПП',K6:'Опорное питание 5 В',V36:'Вакуумный клапан круиз-контроля',V35:'Вентиляционный клапан круиз-контроля',V32:'Питание круиз-контроля',T9:'Выключатель Overdrive OFF',K25:'Температура АКБ',K125:'Цепь питания генератора',K226:'Уровень топлива',D32:'SCI приём',D25:'Шина PCI',V37:'Сигнал кнопки круиз-контроля',Z1:'Масса кузова',F42:'Питание через предохранитель №26 от ASD',F15:'Питание через предохранитель от ASD',F22:'Питание RUN',F32:'Постоянное питание через предохранитель',F33:'Постоянное питание через предохранитель',L1:'Цепь фонарей заднего хода',V30:'Выход выключателя тормоза круиз-контроля',T60:'Питание от реле АКПП',C21:'Цепь выключателей давления кондиционера',C23:'Выход реле вентилятора',A16:'Постоянное питание через предохранитель',Z2:'Масса',Z21:'Масса',D19:'Программирование BCM',D20:'Линия SCI (другая цепь)'};
const E={1:'Z12 BK/TN',2:'A142 DG/OR',5:'C13 DB/OR',6:'K159 GY',8:'C90 LG',9:'K29 WT/PK',10:'C18 DB',11:'K440 VT/WT',12:'K151 WT/RD',13:'K21 BK/RD',18:'G8 LB/BK',20:'L50 WT/TN',23:'K255 WT/DB',24:'K167 BR',27:'Z12 BK/TN',28:'A142 DG/OR',29:'K35 GY/YL',32:'K185 OR/LB',33:'K51 DB/YL',34:'G3 BK/PK',38:'G55 OR/BK',39:'K70 OR/WT',40:'K22 OR/DB',42:'K252 LB/WT',43:'K152 WT',45:'D21 PK',46:'T24 BR/YL',47:'F99 OR',51:'CONFLICT51 G7 WT/OR',52:'CONFLICT52 G7 WT/OR',53:'K156 GY',54:'K2 TN/BK',55:'K68 LG/YL',56:'K134 LB/BK',57:'K57 LG/OR',58:'K135 WT/BK',59:'K140 TN/WT',61:'K121 BK/VT',62:'K67 BR/BK',66:'K140 TN/WT',67:'K24 GY/BK',69:'Z3 BK/OR',77:'K153 OR',79:'K238 VT',80:'K140 TN/WT'};
const P1={2:'A142 DG/OR',4:'K4 BK/LB',6:'T24 BR/YL',8:'K159 GY',16:'K222 TN/RD',17:'K7 OR',18:'G8 LB/BK',22:'A14 RD/WT',23:'K101 WT',27:'G123 DG/WT',31:'Z12 BK/TN',32:'Z12 BK/TN'};
const P2={1:'T54 VT',8:'K88 PK',10:'K20 DG',11:'T22 DG/LB',17:'C24 DB/PK',21:'T121 BK/RD',23:'G60 GY/YL',25:'T14 LG/WT',27:'G7 WT/OR',28:'T13 DB/BK',29:'T25 LG',30:'K30 PK/YL',31:'K6 VT/WT'};
const P3={1:'C90 LG',4:'V36 TN/RD',5:'V35 LG/RD',11:'V32 OR/DG',12:'A142 DG/OR',13:'T9 OR/BK',15:'K25 VT/LG',16:'G55 OR/LG',22:'G3 BK/PK',23:'K185 OR/LB',24:'K29 WT/PK',25:'K125 WT/DB',26:'K226 LB/YL',27:'D21 PK',29:'D32 LG/DG',30:'D25 YL/VT',32:'V37 RD/LG'};
const expand=(obj,fn)=>Object.fromEntries(Object.entries(obj).map(([k,v])=>[fn(+k),v]));
const em=expand(E,e),pm={...expand(P1,n=>a('C1',n)),...expand(P2,n=>a('C2',n)),...expand(P3,n=>a('C3',n))};
const circuit=v=>v?.split(' ')[0], desc=v=>v?(D[circuit(v)]||circuit(v))+' · '+v:'Не используется по заводской таблице';
const assign=m=>Object.fromEntries(Object.entries(m).map(([k,v])=>[k,desc(v)+(m===pm&&k==='C1/6'?' · 8W-30-45 и 8W-31-6; в таблице 8W-80-84 прочерк, проверить жгут':'')]));
const matches=(m,code)=>Object.keys(m).filter(k=>circuit(m[k])===code);
const busGroups=m=>[...new Set(Object.values(m).map(circuit))].map(c=>matches(m,c)).filter(x=>x.length>1);
const mkRows=(rows,fn)=>rows.map(row=>row.map(n=>n==null?null:fn(n)));
const er1=[rev(41,52).concat([null,null]),rev(27,40),rev(15,26).concat([null,null]),rev(1,14)],er2=[r(53,59),r(60,66),r(67,73),r(74,80)],pr=[r(22,32),r(12,21),r(1,11)];
const ec1rows=mkRows(er1,e),ec2rows=mkRows(er2,e);
const ecells=ec1rows.flatMap((row,i)=>row.flatMap((v,j)=>v?[[v,i*3+1,j<12?j+1:13+(j-12)*2,3,j<12?1:2]]:[]));
const eg=[{label:'C1 · 52 · серый',rows:ec1rows,tab:'right',physical:{cols:16,lines:12,height:4,cells:ecells}},{label:'C2 · 28 · серый',rows:ec2rows,tab:'right'}];
const pg=['C1','C2','C3'].map((g,i)=>{const rows=mkRows(pr,n=>a(g,n));return {label:g+' · 32 · '+['чёрный','белый','серый'][i],rows,tabs:['top','bottom'],pinRound:true,physical:{cols:22,lines:3,height:3,cells:rows.flatMap((row,k)=>row.map((v,j)=>[v,k+1,j*2+(k===1?2:1),1,2]))}}});
const geo=(p,rows,shape='rect',tab='top',label='Торец по рисунку')=>({source:page(p),rows,shape,tab,label,sideUnconfirmed:true});
const S=(name,p,rows,codes,shape='rect',tab='top',extra={})=>({name,p,rows,codes,geometry:{...geo(p,rows,shape,tab),...extra}});
const cards=[
S('Педаль акселератора',382,[rev(1,5),rev(6,10)],{2:'K7',3:'K101',4:'K4',5:'K151',7:'K167',8:'K255',10:'K440'}),
S('Датчик наддува и температуры воздуха',486,[[1,2,3,4]],{1:'K121',2:'K21',3:'K70',4:'K22'},'chamfered'),
S('ТНВД — модуль насоса',433,[rev(1,5),rev(6,10)],{1:'K134',2:'K57',3:'K135',4:'K121',5:'K238',6:'K153',7:'K156',8:'K140',9:'F42',10:'F42'}),
S('Датчик температуры ОЖ №1',430,[[1,2]],{1:'K121',2:'K2'},'oval',null),
S('Датчик температуры ОЖ №2',430,[[1,2]],{1:'K4',2:'K222'},'oval',null),
S('Датчик подъёма иглы форсунки',452,[[1,2]],{1:'K67',2:'K68'},'chamfered'),
S('Датчик коленчатого вала',417,[[3,2,1]],{1:'Z3',3:'K24'},'oval'),
S('Электроклапан EGR',427,[['A','B','C','D']],{A:'F15',B:'K35',D:'Z1'},'oval'),
S('Выключатель стоп-сигналов',388,[rev(1,6)],{1:'K29',2:'Z1',3:'V32',4:'V30',5:'L50',6:'F32'},'rect',null),
S('Соленоид блокировки селектора',388,[[1,2]],{1:'K29',2:'F99'},'rect'),
S('Выключатель P/N АКПП',455,[[1,2,3]],{1:'L1',2:'T24',3:'F22'},'chamfered'),
S('Датчик давления кондиционера',382,[[1,2]],{1:'C18',2:'C21'},'oval'),
S('Диагностический разъём DLC',418,[r(1,8),r(9,16)],{2:'D25',4:'Z2',5:'Z21',6:'D32',7:'D21',9:'D19',14:'D20',16:'F33'},'obd',null),
S('Датчик давления масла',430,[[3,2,1]],{1:'K6',2:'G60',3:'K4'},'chamfered'),
S('Датчик температуры АКБ',386,[[1,2]],{1:'K4',2:'K25'},'oval'),
S('Датчик уровня топлива',434,[rev(1,3),rev(4,6)],{3:'K226',4:'K4'}),
S('Генератор',434,[[1,2]],{1:'K125',2:'K20'},'oval'),
S('Датчик выходного вала АКПП',452,[[2,1]],{1:'T13',2:'T14'},'round'),
S('Датчик воды в топливе',488,[[1,2]],{1:'G123',2:'K4'},'oval'),
S('Реле вентилятора радиатора',468,[rev(1,4)],{1:'Z1',2:'C24',3:'C23',4:'A16'}),
S('Сервопривод круиз-контроля',487,[rev(1,4)],{1:'V36',2:'V35',3:'V30',4:'Z1'}),
...[1,2].map(n=>S('Кнопки круиз-контроля №'+n,418,[rev(1,4)],{2:'K4',3:'V37'})),
S('Разъём соленоидов АКПП',485,[r(1,8)],{1:'T60',2:'K6',3:'K4',4:'T25',5:'K88',6:'T121',7:'T22',8:'T54'},'round','top',{pinRound:true,points:[[1,50,16],[2,75,29],[3,80,58],[4,64,78],[5,36,78],[6,20,58],[7,25,29],[8,38,43]],label:'Круглый корпус · по заводскому рисунку'})
];
// For wires shared through splices, one actual cavity is mapped to the first terminal; bus groups propagate the other addresses.
const build=(m,other,otherName,otherGroups)=>{
 const out=[];
 for(const s of cards){
  if(!Object.values(s.codes).some(c=>matches(m,c).length))continue;
  const entries=s.rows.flat().map(n=>{const code=s.codes[n],target=matches(m,code)[0]||null;return [n,target,code?(D[code]||code)+' · '+code+(target&&matches(m,code).length>1?' · общая цепь '+matches(m,code).join(', '):''):'Не используется по заводской таблице']});
  out.push(ecuCard(s.name,'8W-80-'+(s.p-378)+' · 2000 Diesel',entries,s.geometry));
 }

 const absRows=[rev(1,9),[null,...rev(10,16),null],rev(17,25)];
 const absPins={1:'Датчик скорости переднего левого колеса · сигнал · B9 RD',2:'Датчик скорости переднего левого колеса · питание 12 В · B8 RD/DB',3:'Сигнал скорости автомобиля · G7 WT/OR · C103/5, S149, S117',4:'Питание RUN через предохранитель · F20 DB/PK',5:'Датчик скорости заднего левого колеса · сигнал · B4 LG',6:'Датчик скорости заднего левого колеса · питание 12 В · B3 LG/DB',8:'Масса · Z3 BK/OR',9:'Постоянное питание через предохранитель · A20 RD/DB',10:'Шина PCI · D25 YL/VT',12:'Масса · Z1 BK',13:'Проверка G-switch · B43 PK/OR',14:'G-switch №1 · B41 YL/PK',17:'G-switch №2 · B42 TN/WT',18:'Выход выключателя стоп-сигналов · L50 WT/TN · S147, C102/11',19:'Датчик скорости переднего правого колеса · сигнал · B7 WT',20:'Датчик скорости переднего правого колеса · питание 12 В · B6 WT/DB',21:'Красный индикатор неисправности тормозной системы · G9 GY/BK',22:'Датчик скорости заднего правого колеса · питание 12 В · B1 YL/DB',23:'Датчик скорости заднего правого колеса · сигнал · B2 YL',24:'Масса · Z3 BK/OR',25:'Постоянное питание через предохранитель · A10 RD/DG'};
 const absEntries=r(1,25).map(n=>[n,n===3&&m===pm?'C2/27':n===18&&m===em?'C1/20':null,absPins[n]||'Не используется по заводской таблице']);
 out.push(ecuCard('Блок ABS — CAB','8W-80-38 · 8W-30-45 Diesel · 25 гнёзд',absEntries,geo(416,absRows,'oval','right','25 гнёзд · чёрный · торец по рисунку')));
 for(const g of otherGroups){
  const prefix=g.label.split(' ')[0],map=Object.entries(other).filter(([a])=>a.startsWith(prefix+'/')),entries=map.map(([a,v])=>[+a.split('/')[1],matches(m,circuit(v))[0]||null,desc(v)]);
  if(!entries.some(x=>x[1]))continue;
  const rows=g.rows.map(row=>row.map(v=>v==null?null:+v.split('/')[1]));
  out.push(ecuCard(otherName+' · '+prefix,'Связанные цепи двух блоков · по 8W-30',entries,{rows,shape:'rect',tab:g.tab,tabs:g.tabs,pinRound:g.pinRound,sideUnconfirmed:true,source:page(otherName==='PCM'?{C1:462,C2:464,C3:466}[prefix]:{C1:428,C2:429}[prefix])}));
 }
 // DIN labels are schematic terminal identifiers, not physical cavity positions.
 const relays=[
 ['Реле ASD',163,{'85':'A14','86':'K51','30':'A14','87':'A142'}],
 ['Реле компрессора кондиционера',155,{'85':'F15','86':'C13'}],
 ['Реле накала №1',155,{'85':'F15','86':'K152','30':'A105','87':'K154'}],
 ['Реле накала №2',156,{'85':'F15','86':'K252','30':'A110','87':'K254'}],
 ['Реле стартера',172,{'86':'T24'}],
 ['Реле управления АКПП',158,{'86':'K30','30':'A14','87':'T60'}]
 ];
 for(const [name,p,terminals] of relays){if(!Object.values(terminals).some(c=>matches(m,c).length))continue;
 out.push({...ecuCard(name,'8W-'+(p>=172?'31-'+(p-166):'30-'+(p-120))+' · номера выводов DIN, расположение гнёзд не подтверждено',Object.entries(terminals).map(([k,c])=>[k,matches(m,c)[0]||null,(D[c]||c)+' · '+c])),logicalOnly:true});
 }
 // Circuits with no confirmed numerical mating cavity are explicitly logical, not fake pinouts.
 for(const [addr,v] of Object.entries(m)){const code=circuit(v);if(code.startsWith('CONFLICT')){out.push({...ecuCard('Сигнал скорости — конфликт источников','8W-80-50 / 8W-30-45 · сверить физический контакт',[['?',addr,desc(v)]]),logicalOnly:true});continue;}if(out.some(s=>Object.values(s.links).some(([a])=>a===addr||matches(m,code).includes(a))))continue;out.push({...ecuCard(D[code]||code,'Цепь '+code+' · номер ответного контакта не установлен',[['Цепь',addr,desc(v)]]),logicalOnly:true})}
 return out;
};
const note='Экспортный WJ/WG 2000, VM531 3.1 TD, 44RE. ECM и PCM работают вместе; это два разных блока, не взаимозаменяемые исполнения. Заводские виды не подписаны как сторона проводов или гнёзд. Форма и порядок по 8W-80, связи по 8W-30/31; сверить VIN и маркировку. Позиции без назначения в таблице не использовать для подключения. Разночтение: ECM G7 таблица 8W-80-50 и диагностическое руководство 2000 §4.1.1 — C1/51, схема 8W-30-45 — C1/52 — обе позиции отмечены без связи с PCM. PCM C1/6 T24 подтверждён двумя схемами и диагностическим руководством 2000 §4.1.2, но в таблице прочерк; сверить жгут. Для PCM C2/25 сигнал T14, C2/28 масса T13: именно дизель, бензиновый 4.0 меняет их местами (8W-31-9).';
ecuDefine({id:450501,make:'Jeep',name:'Grand Cherokee WJ/WG · 3.1 TD VM531 · 2000 · ECM',ecu:'Bosch ECM · C1 52 + C2 28',sheet:'2000 WJ · 8W-80-50/51',doc:page(428),groups:eg,sideUnconfirmed:true,assignments:assign(em),sensors:build(em,pm,'PCM',pg),buses:busGroups(em),note,sources:[['Схема двигателя 8W-30-32–45',page(152)],['Насос ТНВД, 8W-30-41',page(161)],['Расхождение G7 и T24 — 8W-30-45',page(165)],['Разъём ABS — 8W-80-38',page(416)],['Диагностическое руководство 2000, §4.1.1/4.1.2',diag],['Таблица C2',page(429)]]});
ecuDefine({id:450502,make:'Jeep',name:'Grand Cherokee WJ/WG · 3.1 TD VM531 · 2000 · PCM',ecu:'Chrysler PCM · 3 × 32',sheet:'2000 WJ · 8W-80-84/86/88',doc:page(462),groups:pg,sideUnconfirmed:true,assignments:assign(pm),sensors:build(pm,em,'ECM',eg),buses:busGroups(pm),note,sources:[['Таблица C2',page(464)],['Таблица C3',page(466)],['Схема 44RE, 8W-31-9',page(175)],['T24, 8W-31-6',page(172)],['T24 и G7, 8W-30-45',page(165)],['Разъём ABS — 8W-80-38',page(416)],['Диагностическое руководство 2000, §4.1.1/4.1.2',diag],['Схема двигателя',page(152)]]});
})();
