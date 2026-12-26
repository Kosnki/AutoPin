// Mercedes W204, factory WIS engine and body circuit sheets.
// Contact diagrams are logical (not connector faces) until physical views are verified.
(()=>{
const base='https://charm.li/Mercedes%20Benz/2012/C%20250%20Sedan%20%28204.047%29%20L4-1.8L%20Turbo%20%28271.860%29/Repair%20and%20Diagnosis/Powertrain%20Management/Diagrams/Electrical%20Diagrams/';
const add=(id,name,ecu,sizes,docs,sheet,note,table)=>{
 const sensors=[], assignments={};
 for(const line of table.trim().split('\n')){
  const [code,label,...items]=line.split('|'); const entries=items.join('|').split(';').map(x=>{
   const [key,addr,...description]=x.split(':'); const desc=description.join(':'); const a=addr==='-'?null:addr;
   if(a){if(!assignments[a])assignments[a]=label+' '+code+' · '+desc;else if(!assignments[a].includes(code))assignments[a]+=' / '+code;}
   return [key,a,desc];
  });
  const s=ecuCard(label,code+' · номера WIS',entries);if(code.startsWith('W')||entries.some(([k])=>k==='LIN'||k==='87'))s.logicalOnly=true;sensors.push(s);
 }
 const groups=sizes.map(([b,n])=>({label:'Разъём '+b+' · '+n,rows:ecuRows(n,Math.ceil(n/5),b+'/')}));
 ecuDefine({id,name,make:'Mercedes-Benz',ecu,sheet,doc:base+docs[0],sources:docs.slice(1).map((u,i)=>['Дополнительный лист WIS '+(i+2),base+u]),groups,numberOnly:true,assignments,sensors,note:note+' Электрические номера выводов по WIS; заводской торец и положение защёлок не найдены. Неизвестные гнёзда не считать свободными. Номера разъёмов перед работой сверить с маркировкой ЭБУ.'});
};
add(451004,'W204 · C180/C200 Kompressor · M271 KE','N3/10 · ME-SFI · 96+58',[['M',96],['F',58]],['PE07.61-P-2101FAA%20Common%20Rail%20Diesel%20Injection%20%28CDI%29%20Control%20Unit/','PE07.61-P-2101FAB%20ME-SFI%20%5BME%5D%20Gasoline%20Injection%20and%20Ignition%20System%20Control%20Unit/'],'WIS PE07.61-P-2101-99FAA/FAB','Модификация KE, не CGI. WIS для 204 с M271.910/.950/.952; заголовок индекса FAA ошибочно называет CDI, но собственно схема подписана M271 KE. U24, U943 — только соответствующая комплектация.',`
L5|Датчик положения коленвала|1:M/13:Сигнал · GN;2:M/14:Сигнал · GNWH
B6/15|Датчик впускного распредвала|2:M/32:Сигнал · YEGN;1:M/53:Масса · BNGN;3:-:Питание RDGN · Z7/35z1
B6/16|Датчик выпускного распредвала|2:M/30:Сигнал · PK;1:M/53:Масса · BNGN;3:-:Питание RDGN · Z7/36
A16/1|Датчик детонации 1|1:M/50:Сигнал минус · GN;2:M/18:Сигнал · GNYE
A16/4|Датчик детонации 2|1:M/52:Сигнал минус · RD;2:M/63:Сигнал · RDYE
B17|Датчик температуры впускного воздуха|2:M/78:Сигнал · GYGN;1:M/33:Масса · BNWH
B11/4|Датчик температуры ОЖ|1:M/33:Масса · BNWH;2:M/80:Сигнал · GNRD
M16/7|Привод заслонки компрессора|4:M/11:Двигатель · BKYE;5:M/42:Цепь · GNYE;6:M/36:Цепь · WHYE;2:M/62:Цепь · GYYE;1:M/12:Двигатель · BUYE;3:M/68:Опорное питание · RDYE
S43|Выключатель уровня масла|2:M/90:Сигнал · GYBU;1:-:Масса кузова
B28|Датчик давления|2:M/27:Сигнал · BNBK;1:M/57:Масса · YEBU;3:M/68:Питание · RDYE
B18|Датчик давления наддува|1:-:Провод на данном листе не показан;2:M/85:Сигнал · BNVT;3:M/68:Питание · RDYE
M16/6|Дроссельная заслонка|6:M/76:Цепь · YE;2:M/51:Цепь · VT;3:M/66:Цепь · GY;5:M/77:Цепь · WH;4:M/46:Двигатель · BK;1:M/45:Двигатель · BU
G3/1 x1|Лямбда-зонд после катализатора|4:M/7:Нагреватель · BU;3:M/83:Цепь сигнала · BNBU;2:M/29:Цепь сигнала · BN;1:-:Питание RDGN · Z7/36
B2/5|ДМРВ|1:M/37:Сигнал · YEWH;4:M/10:Цепь · BNYE;3:M/28:Масса · BN;2:-:Питание RDGN · Z7/36;5:-:Назначение на данном листе не показано
G3/2 x1|Лямбда-зонд перед катализатором|1:M/43:Цепь датчика · GYRD;2:M/56:Цепь датчика · GNBU;3:M/25:Цепь датчика · RDGN;4:-:Цепь GYBN · Z7/36;5:M/39:Цепь датчика · GYWH;6:M/44:Цепь датчика · GNBK
Y49/2|Магнит регулировки распредвала|1:M/26:Управление · BNGY;2:-:Питание RDGN · Z7/36
Y49/1|Магнит регулировки распредвала|1:M/73:Управление · BKBN;2:-:Питание RDGN · Z7/36
G2|Генератор|LIN:M/47:LIN C1 · см. PE15.00-P-2101FAC
Y32|Клапан вторичного воздуха|1:M/82:Управление · RDWH;2:-:Питание RDGN
Y62/1|Форсунка 1|1:M/22:Управление · GYBK;2:-:Питание · Z7/35z1
Y62/2|Форсунка 2|1:M/21:Управление · GYBU;2:-:Питание · Z7/35z1
Y62/3|Форсунка 3|1:M/20:Управление · GYGN;2:-:Питание · Z7/35z1
Y62/4|Форсунка 4|1:M/23:Управление · WHBU;2:-:Питание · Z7/35z1
T1/1 x1|Катушка зажигания 1|3:M/1:Управление · BK;1:-:Питание RDBU · Z7/35z2;2:-:Масса BN · W11
T1/2 x1|Катушка зажигания 2|3:M/2:Управление · YE;1:-:Питание RDBU · Z7/35z2;2:-:Масса BN · W11
T1/3 x1|Катушка зажигания 3|3:M/3:Управление · GN;1:-:Питание RDBU · Z7/35z2;2:-:Масса BN · W11
T1/4 x1|Катушка зажигания 4|3:M/4:Управление · BU;1:-:Питание RDBU · Z7/35z2;2:-:Масса BN · W11
N10/1 4I|Передний SAM|4:F/13:Клемма 30 · RDWH;9:F/11:Команда EKP · BURD;8:F/23:Сигнал пуска STR · VT;10:F/1:Клемма 87M · RDBU;5:F/38:CAN C L · BU;7:F/39:CAN C H · BUWH
N10/1 6I|Передний SAM|3:F/52:Клемма 15 · PKRD;2:F/50:Управление главным реле HR · BNOG
N10/1 20M|Передний SAM|8:F/57:Сигнал столкновения · YEBN
N10/1 18M|Передний SAM|18:F/41:CAN E L · GN;9:F/42:CAN E H · GNWH
W16/5|Точки массы кузова|31 F2:F/2:Клемма 31 · BNWH;31 F4:F/4:Клемма 31 · BNWH;31 F6:F/6:Клемма 31 · BNWH
M4/7|Вентилятор охлаждения|4:F/16:Управление · GNBU;1:-:Масса W9 · BN;2:-:Питание RD;3:-:Клемма 87 · BKRD
S40/3|Выключатель сцепления U24|2:F/45:Сигнал · BNVT;1:-:Масса W16/3
B37|Педаль акселератора|3:F/34:Масса · BNYE;2:F/53:Сигнал · VTGN;1:F/21:Опорное питание · BUBN;6:F/49:Сигнал · VTYE;4:F/27:Масса · BNWH;5:-:Не задействован на данном листе
B4/3|Датчик давления бака U943|2:F/29:Сигнал · GYVT;1:F/31:Цепь массы · GYBN / BNGY;3:F/36:Опорное питание · RDGN
Y58/4|Запорный клапан адсорбера U943|2:F/22:Управление · BNGN через X35/6 pin 4;1:-:Питание BKRD
Z7/36|Цепь питания 87|87:F/5:Клемма 87 · вариант U19, сверять схему
Y58/1|Клапан продувки адсорбера|1:F/46:Управление · BKBU;2:-:Питание BKRD
`);
})();
