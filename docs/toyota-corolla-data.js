/* Toyota Corolla E120/E150: EWD481E, EWD518E, EWD583E, EM04F-1E, EM04FDE.
   Only OEM numbering/specific configurations are used; unspecified terminals are not known to be empty. */
(()=>{
const base='https://www.jdmfsm.info/Auto/Japan/Toyota/Corolla/';
const e12=base+encodeURI('E120 Corolla Matrix Allex Runx (2000-2006)/2001-2007 Corolla NZE120 NZE121 ZZE121 ZZE122 CE120 Service Manual General (RM01J1E)/htmlweb/rm01j1e/ewd/');
const e15e=base+encodeURI('E150 Corolla Auris (2006-2013)/2006-2008 Corolla Auris ZZE150 ZRE151 ZRE152 NDE150 ADE150 ADE157 Service Manual Europe (RM04F0E)/rm04f0e/ewd/contents/system/pdf/ECS-1ZR.pdf');
const e15l=base+encodeURI('E150 Corolla Auris (2006-2013)/2008-2011 Corolla Auris ADE150 NDE150 NRE150 ZRE151 ADE157 ZRE152 Wiring Diagram Europe (EM04FDE)/ewd/contents/system/pdf/ECS-1ZRFE.pdf');
const a12=(n)=>'E7/'+n,b12=(n)=>'E6/'+n,c12=(n)=>'E8/'+n,d12=(n)=>'E9/'+n;
const a15=n=>'A50/'+n,b15=n=>'B31/'+n;
const rng=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const bank=(label,rows,tab,phys)=>({label,rows:rows.map(r=>r.map(n=>n==null?null:label+'/'+n)),...(tab?{tab}:{}),...(phys?{physical:{...phys,cells:phys.cells.map(([n,...r])=>[label+'/'+n,...r])}}:{})});
const bE120=()=>[
 bank('E6',[[1,2,3,4,5,null,6,7],rng(8,15),[16,17,null,18,19,20,21,22]],'top'),
 bank('E7',[[1,2,3,4,5,6,null,7,8,9],rng(10,19),[20,21,22,null,23,24,25,26,27,28]],'top'),
 bank('E8',[[1,2,null,3,4,5,6,7],rng(8,16),[17,18,19,20,21,null,22,23,24]],'top'),
 bank('E9',[[1,2,null,3,4,5,6,7,8,9],rng(10,21),[22,23,24,25,26,null,27,28,null,29,30,31]],'top')
];
// Physical drawings show large terminals to left of A50 and right of B31, with a separation between both halves.
function bE150(late){
 let cells=[],rows=[];
 function strip(start,count,row,col,rs,cs){let rr=rng(start,start+count-1);rows.push(rr);rr.forEach((v,i)=>cells.push([v,row,col+i*cs,rs,cs]));}
 for(let half=0;half<2;half++){let n=1+half*30,row=1+half*7;
  strip(n,3,row,1,3,3);strip(n+19,3,row+3,1,3,3);
  strip(n+3,8,row,11,2,2);strip(n+11,8,row+2,11,2,2);strip(n+22,8,row+4,11,2,2);}
 let A=bank('A50',rows,'left',{cols:26,lines:13,height:6,cells});
 rows=[];cells=[];
 for(let half=0;half<2;half++){let n=1+half*63,row=1+half*7;
  if(!late||half===1){strip(n,17,row,1,2,2);strip(n+24-1,17,row+2,1,2,2);strip(n+17,6,row,36,3,3);}
  else strip(38,3,row+2,29,2,2);
  strip(n+46,17,row+4,1,2,2);strip(n+40,6,row+3,36,3,3);
 }
 return [A,bank('B31',rows,'right',{cols:53,lines:13,height:6,cells})];
}
function geom(shape,rows,tab,source,pinRound=false){return{shape,rows,tab,sideUnconfirmed:true,label:'Торец по заводскому рисунку',source,...(pinRound?{pinRound:true}:{})}}
function define({id,name,ecu,groups,sheet,doc,sources,body,note,sideUnconfirmed=true}){
 const assignments={},sensors=[];
 function p(n,t){if(!n)return; if(assignments[n]&&assignments[n]!==t){if(!assignments[n].split('; ').includes(t))assignments[n]+='; '+t;}else assignments[n]=t;}
 function c(name,ref,entries,g){let arr=entries.map(([k,a,t])=>{if(a)p(a,name+' · '+t);return[k,a,t]});sensors.push(ecuCard(name,ref+' · заводская схема',arr,g));}
 body(c,p);
 ecuDefine({id,make:'Toyota',name,ecu,groups,sheet,doc,sources,view:'harness',sideUnconfirmed,assignments,sensors,note});
}
const g12=(num,shape,rows,tab='top',round=false)=>geom(shape,rows,tab,e12+'connector/'+num+'.pdf',round);
function e120(id,period,motor,option){
 const early=period===0,mid=period===1,three=motor==='3ZZ-FE',rhd=option==='RHD',unleaded=option==='unleaded';
 const doc=e12+(early?'ewd481e/h_system/print/ecs-1zzfe.pdf':mid?'ewd518e/m_overall/print/03.pdf':'ewd583e/m_overall/print/03.pdf');
 const years=['08.2000–08.2002','09.2002–03.2004','04.2004–'][period];
 const o2=three||unleaded,ov=three||unleaded;
 // EWD518E/583E are general market. EWD481E has additional pre-Oct 2001 / unleaded variants.
 const e03=c12(8);
 const title='Corolla E120 · '+motor+' · '+years+' · '+(rhd?'RHD':three?'LHD':unleaded?'неэтилированный бензин':'до 10.2001 / этилированный бензин');
 define({id,name:title,ecu:'Denso · E7(A)/E6(B)/E8(C)/E9(D)',groups:bE120(),
 sheet:early?'EWD481E · 102–107':mid?'EWD518E · 94–95':'EWD583E · 108–110',doc,sources:[['E7(A) · 90980-11637',e12+'connector/90980-11637.pdf'],['E6(B) · 90980-11638',e12+'connector/90980-11638.pdf'],['E8(C) · 90980-11476',e12+'connector/90980-11476.pdf'],['E9(D) · 90980-11421',e12+'connector/90980-11421.pdf'],['Ранняя полная схема катушек и датчиков',e12+'ewd481e/h_system/print/ecs-1zzfe.pdf'],['Питание и масса катушек',e12+'ewd481e/h_system/print/sis.pdf'],['RM821E 05-241–242: торец ЭБУ и проверка выводов',e12.replace(/ewd\/$/,'')+'rm/rm821e/m_05_0241.pdf']],
 note:'Toyota Corolla General; отдельная карта по периоду производства и условиям сносок заводского документа. '+(early&&!three&&unleaded?'1ZZ-FE на неэтилированном бензине с 10.2001. ':!early&&!three&&unleaded?'1ZZ-FE: варианты рынка, указанные в сноске 2 (518E) / 9 (583E), сверять применяемость. ':rhd?'Вариант с H7 согласно RHD 3ZZ-FE. ':'')+' Карта цепей двигателя; АКПП, иммобилайзер и опции могут добавлять цепи. При неизвестной модификации сверить маркировку. Вид стороны торца в листинге не подписан.',
 body(c,p){
 [[a12(21),'MREL — управление EFI Relay · B-W'],[b12(1),'BATT — постоянное питание через EFI · R-W'],[b12(8),'IGSW — зажигание'],[b12(16),'+B — питание от EFI Relay · B'],[a12(11),'STA — сигнал стартера'],[a12(13),'NSW — P/N (только A/T)'],[b12(17),'THWO — температура ОЖ на комбинацию приборов'],[a12(20),'ELS2 — нагрузка обогревателя'],[a12(10),'ELS — наружное освещение'],[a12(8),'F/PS — аварийное отключение топлива (SRS, если установлен)'],[d12(22),'FAN — реле вентилятора №2/кондиционер'],[b12(21),'ACT — кондиционер'],[b12(18),'AC — кондиционер'],[d12(21),'E01 — масса двигателя · W-B'],[d12(31),'E02 — масса двигателя · W-B'],[c12(17),'E1 — масса ЭБУ · BR'],[b12(22),'EC — масса кузова · W-B'],[b12(5),'EOM — масса иммобилайзера (при наличии)']].forEach(x=>p(...x));
 if(three||unleaded){p(e03,early?'E03 — масса по RM821E 05-241; EWD481E стр.103 указывает E9/8. Не подтверждено без сверки жгута.':'E03 — масса двигателя (исполнения по сноскам) · W-B');if(early)p(d12(8),'E03 — на EWD481E стр.103; RM821E 05-241 указывает E8/8. Не подтверждено без сверки жгута.');}
 if(!early){p(a12(17),'KSW — цепь выключателя ключа при иммобилайзере');p(b12(2),'IMLD — индикатор иммобилайзера');}
 c('Реле EFI','EFI Relay',[[1,a12(21),'MREL, управление · B-W'],[2,null,'Масса · W-B'],[3,null,'Выход питания EFI'],[5,null,'Вход питания EFI']]);
 c('Реле топливного насоса','C/OPN Relay',[[1,null,'Питание зажигания'],[2,b12(3),'FC — управление · G-R'],[3,null,'Выход к F11/4 · B-R'],[5,null,'Вход питания EFI']]);
 [1,2,3,4].forEach((n,i)=>c('Форсунка '+n,'I'+(5+i),[[1,d12(n),'#'+n+'0 — управление · '+['Y','B','W','L'][i]],[2,null,'Питание IG2 · B-W']],g12('90980-11875','oval',[[1,2]],'left')));
 // I1–I4 are fully identified by EWD481E pg 102–103 and connector index; same IGT/IGF labels confirmed in supplements.
 [10,11,12,13].forEach((n,i)=>c('Катушка зажигания '+(i+1),'I'+(i+1),[[1,null,'Питание IG2 · B-W'],[2,d12(25),'IGF — подтверждение зажигания · L-Y'],[3,d12(n),'IGT'+(i+1)+' — управление · '+['R-L','Y-G','GR','W'][i]],[4,null,'Масса двигателя · W-B']],g12('90980-11885','oval',[[1,2,3,4]])));
 c('Расходомер воздуха (ДМРВ)','A8',[[1,null,'Питание EFI · B'],[2,c12(1),'EVG — сигнальная масса расходомера L-W'],[3,c12(11),'VG — сигнал расхода · G'],[4,c12(22),'THA — температура воздуха · Y-B'],[5,c12(18),'E2 — масса датчиков через J10/J11 · BR']],g12('90980-11317','oval',[[1,2,3,4,5]]));
 c('Датчик температуры ОЖ','E2',[[1,c12(18),'E2 — масса датчиков · BR'],[2,c12(14),'THW — сигнал · W']],g12('90980-10737','rect',[[1,2]]));
 c('Датчик положения дросселя','T1',[[1,c12(2),'VC — опорное питание · Y'],[2,c12(18),'E2 — масса · BR'],[3,c12(23),'VTA — сигнал положения · LG']],g12('90980-11261','oval',[[1,2,3]]));
 c('Регулятор холостого хода ISC','I9',[[1,d12(18),(early?'RSD':'RSO')+' — управление · B-L'],[2,null,'Питание EFI · B'],[3,null,'Масса двигателя · W-B']],g12('90980-11145','oval',[[1,2,3]]));
 c('Клапан продувки адсорбера','V2',[[1,c12(4),'EVP1 — управление · L-B'],[2,null,'Питание EFI · B']],g12('90980-11156','oval',[[1,2]]));
 c('Датчик коленвала','C3',[[1,c12(16),'NE+ · B'],[2,c12(24),'NE− · W']],g12('90980-10947','oval',[[1,2]]));
 c('Датчик распредвала','C1',[[1,c12(15),'G2 · B'],[2,c12(24),'Общая цепь NE− через J10/J11 · W']],g12('90980-10947','oval',[[1,2]]));
 c('Датчик детонации','K1',[[1,d12(27),'KNK1 · W через EA1/1; B со стороны ЭБУ']],g12('90980-11166','oval',[[1]]));
 if(ov)c('Клапан VVT-i','C2',[[1,d12(24),'OCV+ · Y'],[2,d12(23),'OCV− · B-Y']],g12('90980-11162','oval',[[1,2]]));
 if(o2)c('Лямбда-зонд до катализатора','H6',[[1,null,'Питание нагревателя · B'],[2,c12(3),'HT — управление нагревателем · P'],[3,c12(17),'Сигнальная масса через J12/J13 · BR'],[4,c12(12),'OX — сигнал · R']],g12('90980-10794','rect',[[2,1],[4,3]]));
 if(rhd&&three)c('Лямбда-зонд после катализатора','H7',[[1,null,'Питание нагревателя · B'],[2,a12(16),'HT2 — управление нагревателем · P-L'],[3,c12(17),'Сигнальная масса через J12/J13 · BR'],[4,a12(25),'OX2 — сигнал · W']],g12('90980-11399','rect',[[2,1],[4,3]]));
 if(!three&&!unleaded)c('Переменный резистор VAF (с 10.2001, кроме неэтилированного бензина)','V1',[[1,c12(18),'E2 · BR'],[2,c12(2),'VCC · Y'],[3,c12(12),'VAF — коррекция · L']],g12('90980-10902','oval',[[1,2],[null,3]]));
 c('Выключатель давления ГУР','P2 (при наличии)',[[1,a12(14),'PS · L-R']],g12('90980-11428','round',[[1]],'top',true));
 c('Выключатель стоп-сигнала','S7',[[1,a12(6),'STP — сигнал через жгут'],[2,null,'Питание F-STOP']],g12('90980-11118','rect',[[1,2],[3,4]]));
 c('Диагностический разъём DLC3','D1',[[4,null,'CG — масса кузова'],[5,c12(17),'SG — сигнальная масса'],[7,b12(11),'SIL — диагностика'],[9,a12(27),'TAC — тахометр'],[13,a12(5),'TC — диагностика'],[16,null,'BAT — питание OBD']],g12('90980-11665','obd',[rng(9,16).reverse(),rng(1,8).reverse()],null));
 c('Комбинация приборов','C7',[[33,b12(15),'W — лампа Check Engine'],...(early?[[10,a12(22),'SPD — скорость'],[19,a12(27),'TACH — тахометр (при наличии)']]:[])]);if(!early)p(a12(22),'SPD — скорость от комбинации приборов');
 if(!early){c('Усилитель транспондерного ключа (с дистанционным замком)','T3(A)',[[3,a12(26),'RXCK'],[4,a12(7),'CODE · P'],[5,a12(15),'TXCT']]);c('Усилитель транспондерного ключа (без дистанционного замка)','T4(B)',[[1,a12(15),'TXCT'],[2,a12(7),'CODE · P'],[4,a12(26),'RXCK']]);}
 }});
}
e120(453001,0,'3ZZ-FE','LHD');e120(453002,0,'3ZZ-FE','RHD');e120(453003,0,'1ZZ-FE','unleaded');e120(453004,0,'1ZZ-FE','noO2');
e120(453005,1,'3ZZ-FE','LHD');e120(453006,1,'3ZZ-FE','RHD');e120(453007,1,'1ZZ-FE','unleaded');
e120(453008,2,'3ZZ-FE','LHD');e120(453009,2,'3ZZ-FE','RHD');e120(453010,2,'1ZZ-FE','unleaded');
function e150(id,motor,late,af){
 const doc=late?e15l:e15e;
 const B=(early,after)=>b15(late?after:early);
 const A=(early,after)=>a15(late?after:early);
 const g=(page,shape,rows,tab='top',round=false)=>geom(shape,rows,tab,doc+'#page='+page,round);
 const four= [[1,2],[3,4]],line=n=>[rng(1,n)];
 define({id,name:'Corolla E150 · '+motor+' · '+(late?(af?'08.2010– · A/F':'09.2008– · O2'):'10.2006–08.2008')+' · Europe',ecu:'Denso · A50/B31 · '+(late?'60 + 89 нумерованных':'60 + 126'),groups:bE150(late),sheet:late?'EM04FDE · 1–17':'EM04F-1E · 1–17',doc,sources:[['A50 — торец',doc+'#page=11'],['B31 — торец',doc+'#page=13'],['Датчики и разъёмы',doc+'#page=12'],['Питание и масса катушек',doc.replace(/ECS-[^/]+\.pdf$/,'IS.pdf')]],
 note:'Седан/хэтчбек (Corolla/Auris), европейская схема. '+(late?'С 09.2008 — новая нумерация; B31 позиции X 1–37 не нумеруются. '+(af?'Только версия с A/F датчиком с 08.2010. ':'Версия с обычным датчиком O2, не применять к A/F. '):'До 09.2008 — исходная нумерация. ')+' Комплектация, TMC/не TMC, трансмиссия и Entry & Start влияют на разводку. Цвета с вариантами разделены /, не подменять цветом номер контакта. Неизвестные позиции не объявлены свободными.',body(c,p){
 [[a15(20),'BATT — постоянное питание · P'],[a15(2),'+B — питание EFI MAIN · B'],[a15(1),'+B2 — питание EFI MAIN · B'],[a15(3),'+BM — питание ETCS · B'],[A(28,27),'IGSW — зажигание · B'],[a15(44),'MREL — управление реле EFI MAIN · L'],[A(7,19),'FC — управление реле C/OPN · '+(late?'BE':'O')],[A(33,50),'ELS2 — нагрузка обогревателя · B'],[a15(31),'ELS1 — габаритные огни · G'],[a15(32),'EC — масса ЭБУ · W-B'],[B(63,40),'GE01 — экран/масса · BR'],[B(46,41),'E04 — масса двигателя · W-B (в поздних только A/F)'],[B(86,81),'E03 — масса двигателя · W-B'],[B(44,45),'E02 — масса двигателя · W-B'],[B(43,44),'ME01 — масса привода'],[B(45,46),'E01 — масса двигателя · BR/W-B'],[B(104,105),'E1 — масса ЭБУ · BR'],[a15(48),'STA — сигнал стартера · LG'],[a15(25),'NSW — сигнал P/N (с 09.2008 при соответствующей КПП)'],[A(14,29),'STSW — команда пуска Entry & Start · W-G'],[A(52,51),'STAR — цепь пуска Entry & Start · W']].forEach(([n,t])=>{if(n===a15(25)&&!late)return;if(late&&!af&&n===b15(41))return;if(!late&&n===a15(52))n=b15(52);p(n,t)});
 c('Датчик распредвала впуска (VVT)','B21',[[1,B(99,94),'G2+ — сигнал · R/W'],[2,B(98,118),'G2− · W/B/R'],[3,B(70,119),'VCV1 — питание · BR-R/V']],g(13,'oval',line(3)));
 c('Датчик распредвала выпуска (VVT)','B20',[[1,B(76,98),'EV1+ — сигнал · R/Y/V'],[2,B(75,120),'EV1− · W/G'],[3,B(117,121),'VC/VCV1 — питание · BR-R/V']],g(late?13:12,'oval',line(3)));
 c('Клапан VVT впуска','B23',[[1,B(100,74),'OC1+ · B/BR'],[2,B(123,96),'OC1− · V-Y/R']],g(13,'oval',line(2)));
 c('Клапан VVT выпуска','B22',[[1,B(60,75),'OE1+ · BR-R/R-B/R'],[2,B(61,97),'OE1− · P']],g(13,'oval',line(2)));
 c('Датчик коленвала','B13',[[1,B(122,93),'NE+ · R/G'],[2,B(121,117),'NE− · G/R']],g(late?13:12,'oval',line(2),'top',true));
 c('Датчик детонации','D1',[[1,b15(111),'EKNK · W/G (через BD1/1)'],[2,b15(110),'KNK1 · B/R (через BD1/2)']],g(late?14:13,'oval',line(2),'left'));
 [0,1,2,3].forEach(i=>{
 c('Форсунка '+(i+1),'B'+(9+i),[[1,null,'Питание IG2 · R'],[2,B(108-i,86-i),'#'+(i+1)+'0 — управление · '+['V/W','Y/V','G/P','LG/L'][i]]],g(late?13:12,'oval',line(2),'left'));
 c('Катушка зажигания '+(i+1),'B'+(26+i),[[1,null,'+B — питание IGN'],[2,B(81,82),'IGF1 — обратная связь · Y'],[3,B(85-i,109-i),'IGT'+(i+1)+' — управление · '+['W-L/W/GR','B','L-B/G','B/LG'][i]],[4,null,'GND — масса · W-B']],g(13,'oval',line(4)));
 });
 c('Дроссельный узел','B25',[[1,B(41,42),'M− — мотор · L/R'],[2,B(42,43),'M+ — мотор · P/G'],[3,B(91,90),'ETA — масса · BR'],[4,B(114,112),'VTA2 — положение · R-G/GR'],[5,B(67,89),'VCTA — питание · Y/W'],[6,B(115,113),'VTA1 — положение · LG/Y']],g(13,'oval',line(6)));
 c('Датчик педали акселератора','A3',[[1,a15(58),'VCP2 — питание 2 · B'],[2,a15(60),'EPA2 — масса 2 · O/BE'],[3,a15(56),'VPA2 — сигнал 2 · Y'],[4,a15(57),'VCPA — питание 1 · P'],[5,a15(59),'EPA — масса 1 · R'],[6,a15(55),'VPA — сигнал 1 · L']],g(11,'oval',line(6)));
 c('Расходомер воздуха','B2',[[1,B(65,87),'THA — температура · P'],[2,b15(88),'ETHA — масса датчика температуры · BR-W/BR'],[3,null,'Питание EFI · B'],[4,B(116,92),'E2G — сигнальная масса · B/LG'],[5,B(118,69),'VG — расход · V/GR']],g(12,'oval',line(5)));
 c('Датчик температуры ОЖ','B3',[[1,B(96,65),'ETHW — масса датчика · BR/P'],[2,B(97,64),'THW — температура · B/L']],g(late?13:12,'oval',line(2)));
 c('Клапан продувки адсорбера','B19',[[1,B(49,62),'PRG — управление · L-B/B'],[2,null,'Питание EFI · B']],g(late?13:12,'oval',line(2)));
 c('Лямбда-зонд после катализатора','B24',[[1,B(47,63),'HT1B — нагреватель · P/LG'],[2,null,'Питание EFI · B'],[3,B(64,80),(af?'O1B':'OX1B')+' — сигнал · G/B/W'],[4,B(87,79),'EX1B — сигнальная масса · LG-B/GR/R']],g(13,'rect',four));
 if(af)c('Датчик состава смеси (A/F) до катализатора',late?'B129':'B89',[[1,B(109,104),'HA1A — нагреватель · R'],[2,null,'Питание EFI · B'],[3,B(112,103),'A1A+ · Y'],[4,B(113,126),'A1A− · L']],g(14,'rect',four));
 else c('Лямбда-зонд до катализатора','B15',[[1,B(109,104),'HT1A — нагреватель · G'],[2,null,'Питание EFI · B'],[3,B(112,103),'OX1A — сигнал · W'],[4,B(90,102),'EX1A — сигнальная масса · BR/Y']],g(late?13:12,'rect',four));
 c('Выключатель стоп-сигнала','A1',[[1,a15(36),'STP — сигнал · L'],[2,null,'Питание STOP · W'],[3,null,'Питание EFI · B'],[4,a15(35),'ST1− · R']],g(11,'rect',four));
 c('Блок вентилятора охлаждения','A41',[[2,a15(43),'RFC — управление · R-G']],g(11,'oval',line(3)));
 if(late)c('Генератор','B14 (вариант с PTC)',[[3,b15(52),'ALT — M · L/P (с PTC)']],g(13,'rect',four));
 c('Датчик заднего хода',late?'B5 (M/T)':'B5 (MMT)',[[1,B(53,76),'R — сигнал · R'],[2,null,'Питание ECU-IG No.2 · G']],g(late?13:12,'oval',line(2)));if(!late)c('Датчик заднего хода','B60 (кроме MMT/A/T)',[[1,b15(53),'R — сигнал · R'],[2,null,'Питание ECU-IG No.2 · G']],g(13,'oval',line(2)));if(!late)c('Датчик диапазона АКПП','B88 (A/T)',[[1,b15(53),'R — сигнал · R'],[2,null,'Питание ECU-IG No.2 · G']],g(13,'oval',[[null,1,2,null,3,4],[5,6,null,7,8,9]]));
 c('DLC3 — диагностический разъём','E11',[[13,A(27,41),'TC — диагностика · P'],[9,a15(15),'TAC — тахосигнал · GR'],[6,A(41,8),'CANH — общая шина'],[14,A(49,9),'CANL — общая шина']],g(late?14:13,'obd',[rng(9,16).reverse(),rng(1,8).reverse()],null));
 c('Комбинация приборов','E46',[[20,a15(24),'W — EFI Check Engine · R/P'],[36,A(8,38),'SPD — скорость · V'],[27,A(41,8),'CANH — общая шина'],[28,A(49,9),'CANL — общая шина']],g(14,'rect',[rng(1,20),rng(21,40)]));
 if(!late)c('ECU Multi-mode Manual Transmission (если есть)','A34',[[1,a15(5),'CAN+ · R'],[2,a15(4),'CAN− · W'],[10,a15(39),'NEO — скорость двигателя · Y-B']]);
 c('Усилитель транспондера (без Entry & Start)','E21',[[12,a15(10),'IMO · LG'],[13,a15(11),'IMI · P'],...(!late?[[11,a15(9),'EOM · W-B']]:[])]);
 c('Блок ID Code (Entry & Start)','E22',[[5,a15(10),'IMO · LG'],[6,a15(11),'IMI · P'],...(!late?[[7,a15(9),'EOM · W-B']]:[])]);
 if(!late)c('Выключатель ограничителя скорости','Y1(B) / E6(A)',[[4,a15(23),'PWR — ASL через E6/11 · GR'],[6,null,'ECC — масса через E6/2 · BR']]);
 }});
}
e150(453011,'1ZR-FE',false,false);e150(453012,'2ZR-FE',false,true);e150(453013,'1ZR-FE',true,false);e150(453014,'1ZR-FE',true,true);
})();
