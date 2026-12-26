/* OEM Toyota NZ/ZZ and hybrid powertrain maps. Only explicitly documented terminals. */
(()=>{
const base='https://www.jdmfsm.info/Auto/Japan/Toyota/';
const y=base+encodeURI('Yaris/XP90 Yaris Vitz (2005-2011)/2005-2008 Yaris KSP90 NCP90 NCP91 NCP92 NCP93 SCP90 Service Manual General (RM00S5E)/rm00s5e/ewd/contents/system/pdf/ECS-1NZ.pdf');
const p20root=base+encodeURI('Prius/XW20 Prius (2003-2009)/2003-2009 Prius NHW20 Service Manual Europe (PZ471-Z01S0-CA)/htmlweb/ewd/ewd560e/');
const p20=p20root+'h_system/print/ecs.pdf', p20g=p20root+'k_connector/k_connector.pdf';
const p30=base+encodeURI('Prius/XW30 Prius (2009-2015)/2014 Prius ZVW30 Service Manual Europe (RM12A6E)/rm12a6e/wiring/ewd/contents/system/pdf/ECS.pdf');
const rng=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const bank=(label,rows,tab,phys)=>({label,rows:rows.map(r=>r.map(n=>n==null?null:label+'/'+n)),...(tab?{tab}:{}),...(phys?{physical:{...phys,cells:phys.cells.map(([n,...r])=>[label+'/'+n,...r])}}:{})});
function banksAB(a,b,late){let rows=[],cells=[];function strip(start,count,row,col,rs,cs){let rr=rng(start,start+count-1);rows.push(rr);rr.forEach((v,i)=>cells.push([v,row,col+i*cs,rs,cs]));}
for(let half=0;half<2;half++){let n=1+half*30,row=1+half*7;strip(n,3,row,1,3,3);strip(n+19,3,row+3,1,3,3);strip(n+3,8,row,11,2,2);strip(n+11,8,row+2,11,2,2);strip(n+22,8,row+4,11,2,2)}
let A=bank(a,rows,'left',{cols:26,lines:13,height:6,cells});rows=[];cells=[];
for(let half=0;half<2;half++){let n=1+half*63,row=1+half*7;if(!late||half===1){strip(n,17,row,1,2,2);strip(n+23,17,row+2,1,2,2);strip(n+17,6,row,36,3,3)}else strip(38,3,row+2,29,2,2);strip(n+46,17,row+4,1,2,2);strip(n+40,6,row+3,36,3,3)}return [A,bank(b,rows,'right',{cols:53,lines:13,height:6,cells})]}
const geom=(doc,page,shape,rows,tab)=>({shape,rows,...(tab?{tab}:{}),sideUnconfirmed:true,label:'Торец по заводскому рисунку',source:doc+'#page='+page});
function define(d,body){let assignments={},sensors=[];const a=(addr,desc)=>{if(!addr)return; if(!assignments[addr])assignments[addr]=desc;else if(!assignments[addr].split('; ').includes(desc))assignments[addr]+='; '+desc};
 const add=(name,ref,entries,g)=>{entries.forEach(([n,addr,desc])=>{if(addr)a(addr,name+' · '+desc)});sensors.push(ecuCard(name,ref+' · заводская схема',entries,g));};
 body(a,add);ecuDefine({...d,make:'Toyota',view:'harness',sideUnconfirmed:true,assignments,sensors});}
function assigns(a,prefix,m){Object.entries(m).forEach(([n,d])=>a(prefix+'/'+n,d))}
const P='Питание по схеме',G='Масса по схеме';
function list(c,name,ref,entries,g){c(name,ref,entries.map((x,i)=>[i+1,Array.isArray(x)?x[0]:null,Array.isArray(x)?x[1]:x]),g)}
const y08=base+encodeURI('Yaris/XP90 Yaris Vitz (2005-2011)/2008-2010 Yaris KSP90 NLP90 NSP90 SCP90 ZSP90 Wiring Diagram Europe (EM00SCE)/ewd/contents/system/pdf/ECS-1NZ-B.pdf');
function yaris(id=459100,late=false,leaded=false){const doc=late?y08:y,A=n=>'A21/'+n,B=n=>'C20/'+n,g=(pg,shape,rows,tab)=>geom(doc,late?({12:15,13:16,14:17}[pg]||pg):pg,shape,rows,tab),r=(pg,n,tab='top')=>g(pg,'oval',[rng(1,n)],tab);
define({id,name:'Yaris/Vitz XP90 · 1NZ-FE · '+(late?'08.2008–2010 TMC H/B':'2005–2008')+(leaded?' · этилированный бензин':''),ecu:'Toyota Denso · A21 / C20',sheet:late?'EM00SCE · ECS-1NZ-B':'RM00S5E · ECS-1NZ',doc,groups:banksAB('A21','C20',true),sources:[['Форма контактов A21/C20 и разъёмов',doc+'#page='+(late?13:12)]],note:(late?'TMC hatchback from Aug. 2008, except TMMF production from Nov. 2008. Отличаются номера контактов выключателя стоп-сигнала. ':'General, ранний жгут. ')+(leaded?'Сноска *2: VAF, без двух HO2 и клапана VVT-i. ':'Сноска *1: неэтилированный бензин, два HO2. ')+'Схема 1NZ-FE/2NZ-FE; опции рынка и коробки сверять. Цепи к катушкам указаны, но нужна отдельная схема зажигания для нумерации их контактов.'},(a,c)=>{
const ap={1:'+B2',2:'+B',3:'+BM',7:'FC',8:'SPD',9:'EOM',10:'IMO',11:'IMI',13:'ACCR',14:'STSW',15:'TACH',20:'BATT',21:'FAN',22:'FAN2',24:'W',27:'TC',28:'IGSW',31:'ELS',32:'EC',33:'ELS3',35:'ST1−',36:'STP',41:'CANH',44:'MREL',48:'STA',49:'CANL',55:'VPA',56:'VPA2',57:'VCPA',58:'VCP2',59:'EPA',60:'EPA2'};if(late)delete ap[9];assigns(a,'A21',ap);
const bp={41:'M−',42:'M+',43:'ME01',44:'E02',45:'E01',47:'HT1B',49:'PRG',50:'ALT',52:'STAR',63:'GE01 — экран',64:'OX1B',65:'THA',67:'VCTA',81:'IGF1',82:'IGT4',83:'IGT3',84:'IGT2',85:'IGT1',86:'E03',87:'EX1B',88:'ETHA',90:'EX1A',91:'ETA',96:'ETHW',97:'THW',99:'G2+',100:'OC1+',104:'E1',105:'#40',106:'#30',107:'#20',108:'#10',109:'HT1A',110:'KNK1',111:'EKNK',112:'OX1A',114:'VTA2',115:'VTA1',116:'E2G',118:'VG',121:'NE−',122:'NE+',123:'OC1−'};if(leaded){for(const k of [47,90,109,112,100,123,86])delete bp[k];bp[64]='VAF';bp[87]='EVAF';bp[117]='VC';}assigns(a,'C20',bp);
for(let i=0;i<4;i++)list(c,'Форсунка '+(i+1),'C'+(4+i),[P,[B(108-i),'Управление #'+(i+1)+'0']],r(12,2,'left'));
list(c,'Датчик температуры ОЖ','C19',[[B(96),'ETHW — масса'],[B(97),'THW — сигнал']],r(12,2));
list(c,'Дроссельная заслонка','C17',[[B(41),'M−'],[B(42),'M+'],[B(91),'ETA — масса'],[B(114),'VTA2'],[B(67),'VCTA — питание'],[B(115),'VTA1']],r(12,6));
list(c,'Расходомер воздуха','C26',[P,[B(116),'E2G'],[B(118),'VG'],[B(65),'THA'],[B(88),'ETHA']],(late?geom(doc,15,'oval',[[1,2,3,4,5]],'top'):r(13,5)));
if(!leaded)list(c,'Лямбда-зонд до катализатора','C36',[[B(109),'HT1A'],P,[B(112),'OX1A'],[B(90),'EX1A']],late?geom(doc,15,'oval',[[1,2],[3,4]],'top'):g(13,'oval',[[1,2],[3,4]]));
if(!leaded)list(c,'Лямбда-зонд после катализатора','D28',[[B(47),'HT1B'],P,[B(64),'OX1B'],[B(87),'EX1B']],g(13,'oval',[[1,2],[3,4]]));
list(c,'Датчик детонации','P1',[[B(111),'EKNK'],[B(110),'KNK1']],(late?geom(doc,16,'oval',[[1,2]],'left'):r(14,2,'left')));
list(c,'Датчик коленвала','C2',[[B(122),'NE+'],[B(121),'NE−']],g(12,'rect',[[1,2]]));
list(c,'Датчик распредвала','C18',[[B(99),'G2+'],[B(121),'Общий NE−']],r(12,2));
if(leaded)list(c,'Переменный резистор VAF','C37',[[B(87),'EVAF'],[B(117),'VC'],[B(64),'VAF']],geom(doc,15,'oval',[[1,2],[null,3]],'top'));
if(!leaded)list(c,'Клапан VVT-i','C24',[[B(100),'OC1+'],[B(123),'OC1−']],(late?geom(doc,15,'oval',[[1,2]],'top'):r(13,2)));
c('Генератор','C9',[[3,B(50),'ALT']],g(12,'rect',[[1,2],[3,4]]));
list(c,'Педаль акселератора','A20',[[A(58),'VCP2'],[A(60),'EPA2'],[A(56),'VPA2'],[A(57),'VCPA'],[A(59),'EPA'],[A(55),'VPA']],(late?geom(doc,13,'oval',[[1,2,3,4,5,6]],'top'):r(12,6)));
c('Иммобилайзер','D23',[...(late?[]:[[11,A(9),'EOM']]),[12,A(10),'IMO'],[13,A(11),'IMI']],g(13,'rect',[[1,2,3,null,4,5],rng(6,16)]));
c('Диагностический разъём DLC3','D15',[[13,A(27),'TC'],[9,A(15),'TACH'],...(late?[]:[[6,A(41),'CANH'],[14,A(49),'CANL']])],g(13,'obd',[rng(9,16).reverse(),rng(1,8).reverse()]));
c('Выключатель стоп-сигнала','A13',[[late?1:4,A(35),'ST1−'],[late?4:1,A(36),'STP'],[2,null,P],[3,null,P]],late?geom(doc,13,'rect',[[1,2],[3,4]],'top'):g(12,'rect',[[1,2],[3,4]]));
c('Реле ACC CUT','D45',[[1,A(13),'ACCR']],(late?geom(doc,16,'rect',[[null,3,null],[null,5,null],[1,4,2]],'left'):g(14,'rect',[[null,3,null],[null,5,null],[1,4,2]])));
c('Блок реле EFI','1A',[[1,A(20),'BATT'],[2,A(44),'MREL'],[4,A(1),'+B2']],g(14,'rect',[rng(1,8)]));
c('Блок реле EFI — общая цепь','1A',[[4,A(2),'+B']],g(14,'rect',[rng(1,8)]));
c('Блок реле','4B',[[9,A(28),'IGSW']]);c('Блок реле топливного насоса','4E',[[5,A(7),'FC']]);
c('Замок зажигания','D8',[[7,A(14),'STSW']],g(13,'rect',[[1,2,3,4],[5,6,7,8]]));
if(late){list(c,'Клапан продувки адсорбера','C3',[[B(49),'PRG'],P],geom(doc,15,'oval',[[1,2]],'top'));c('Комбинация приборов','D1(E)',[[16,A(8),'SPD'],[20,A(41),'CANH'],[21,A(49),'CANL']],geom(doc,15,'rect',[rng(1,12),rng(13,24)],'top'));c('Комбинация приборов LHD','D87(F)',[[4,A(24),'W']],geom(doc,16,'rect',[rng(1,8),rng(9,16)],'top'));c('Комбинация приборов RHD','D87(G)',[[5,A(24),'W']],geom(doc,16,'rect',[rng(1,8),rng(9,16)],'top'));}
});}yaris();yaris(459109,true,false);yaris(459110,true,true);
function prius20(){const A=n=>'E3/'+n,B=n=>'E4/'+n,C=n=>'E5/'+n,D=n=>'E6/'+n,g=(pg,shape,rows,tab)=>geom(p20g,pg,shape,rows,tab),r=(pg,n,tab='top')=>g(pg,'oval',[rng(1,n)],tab);
const bRows=[[1,2,null,3,4,5,6,7],rng(8,19),[20,21,22,23,null,null,24,25,null,null,26,27],[28,29,30,31,null,32,33,null,34,35]];
const dRows=[rng(1,7),rng(8,17),[18,19,20,21,22,23,null,null,24,25],[26,27,null,28,29,null,30,31]];
define({id:459102,name:'Prius II NHW20 · 1NZ-FXE · 2003–2009',ecu:'Toyota Denso · E3/E4/E5/E6',sheet:'EWD560E · Engine Control',doc:p20,groups:[bank('E3',[rng(1,7),rng(8,17),rng(18,27),[28,29,30,31,32,null,33,34]],'top'),bank('E4',bRows,'top'),bank('E5',[[1,2,3,4,null,5,6],rng(7,16),rng(17,27),[28,29,30,null,null,31,32,33,34,35]],'top'),bank('E6',dRows,'top')],sources:[['Connector list — E3–E6 и ответные разъёмы',p20g]],note:'Europe NHW20, заводская схема EWD560E. Педаль акселератора подключена к гибридному блоку, не непосредственно к ECM. Показаны низковольтные цепи двигателя; не высоковольтная часть гибридной системы.'},(a,c)=>{
assigns(a,'E3',{1:'E04 — масса',2:'#10',3:'#20',4:'#30',5:'#40',6:'E02 — масса',7:'E01 — масса',8:'IGT1',9:'IGT2',10:'IGT3',11:'IGT4',14:'OCV−',15:'OCV+',18:'VC',19:'THW',20:'THA',23:'IGF',26:'G2',28:'E2',31:'VTA2',32:'VTA',33:'NE+',34:'NE−'});
assigns(a,'E4',{1:'KNK1',2:'EKNK',3:'ME01',4:'GE01 — экран',5:'M−',6:'M+',7:'HA1A',14:'EVP1',15:'MOPS',22:'A1A−',23:'A1A+',28:'E1 — масса/экран',32:'EVG',33:'VG'});
assigns(a,'E5',{1:'NEO',2:'GO',4:'+B',5:'+BM',6:'BATT',7:'MREL',8:'FAN'});
assigns(a,'E6',{5:'TACH',6:'HT1B',7:'E03',9:'IGSW',10:'FC',14:'TC',18:'W — MIL',22:'OX1B',30:'CANL',31:'CANH'});
for(let i=0;i<4;i++){list(c,'Форсунка '+(i+1),'I'+(5+i),[P,[A(2+i),'#'+(i+1)+'0']],r(6,2,'left'));c('Катушка зажигания '+(i+1),'I'+(1+i),[[2,A(23),'IGF'],[3,A(8+i),'IGT'+(i+1)]],r(6,4))}
list(c,'Электромотор дросселя','T1',[[B(5),'M−'],[B(6),'M+']],r(11,2));
list(c,'Датчик положения дросселя','T2',[[A(18),'VC'],[A(32),'VTA'],[A(31),'VTA2'],[A(28),'E2']],r(11,4));
list(c,'Датчик температуры ОЖ','E1',[[A(28),'E2'],[A(19),'THW']],r(4,2));
list(c,'Клапан VVT-i','C2',[[A(15),'OCV+'],[A(14),'OCV−']],r(3,2));
list(c,'Датчик состава смеси A/F','A6',[[B(7),'HA1A'],P,[B(23),'A1A+'],[B(22),'A1A−']],g(1,'oval',[[1,2],[3,4]]));
list(c,'Лямбда-зонд после катализатора','H9',[[D(6),'HT1B'],P,[D(22),'OX1B'],[A(28),'E2 — общая цепь']],g(5,'oval',[[1,2],[3,4]]));
list(c,'Расходомер воздуха','A5',[P,[B(32),'EVG'],[B(33),'VG'],[A(20),'THA'],[A(28),'E2']],r(1,5));
list(c,'Клапан продувки адсорбера','V1',[[B(14),'EVP1'],P],r(12,2));
list(c,'Датчик коленвала','C7',[[A(33),'NE+'],[A(34),'NE−']],g(3,'oval',[[1,2]]));
list(c,'Датчик распредвала','C1',[[A(26),'G2'],[A(34),'Общий NE−']],g(3,'oval',[[1,2]]));
list(c,'Датчик детонации','K1',[[B(2),'EKNK'],[B(1),'KNK1']],r(7,2));
c('Датчик давления масла','O1',[[1,B(15),'MOPS']],g(9,'round',[[1]]));
c('Гибридный ЭБУ — H12','H12',[[12,C(1),'NEO'],[13,C(2),'GO']],g(5,'rect',bRows,'top'));
c('Гибридный ЭБУ — H10','H10',[[8,D(31),'CANH'],[9,D(30),'CANL']],g(5,'rect',dRows,'top'));
c('Диагностический разъём DLC3','D1',[[9,D(5),'TACH'],[13,D(14),'TC'],[6,D(31),'CANH'],[14,D(30),'CANL'],[16,null,P],[4,null,G],[5,null,G]],g(3,'obd',[rng(9,16).reverse(),rng(1,8).reverse()]));
c('Комбинация приборов','C10',[[26,D(18),'W — MIL']],g(3,'rect',[rng(1,16),rng(17,32)]));
c('Блок предохранителей и реле','3I',[[6,C(7),'MREL'],[5,C(6),'BATT'],[8,C(4),'+B']]);c('Блок реле топливного насоса','3G',[[7,D(10),'FC']]);
});}prius20();
const pv=base+encodeURI('Prius/XW30 Prius (2009-2015)/2012-2020 Prius V ZVW40 Service Manual General (N00280)/N00280/wiring/ewd/contents/system/pdf/');
function prius30(id=459103,v=false,late=false){const doc=v?pv+(late?'ECS-F.pdf':'ECS-B.pdf'):p30,A=n=>'A57/'+n,B=n=>'D28/'+n,g=(pg,shape,rows,tab)=>geom(doc,v?(pg===33?(late?35:37):pg===34?(late?35:37):pg):pg,shape,rows,tab),r=(pg,n,tab='top')=>g(pg,'oval',[rng(1,n)],tab);
define({id,name:v?'Prius V/+ ZVW40 · 2ZR-FXE · '+(late?'с 05.2016':'до 05.2016'):'Prius III ZVW30 · 2ZR-FXE · 2014',ecu:'Toyota Denso · A57/D28',sheet:v?'N00280 · '+(late?'ECS-F':'ECS-B'):'RM12A6E · Engine Control 1–9, 33–34',doc,groups:banksAB('A57','D28',false),sources:[['Форма A57',doc+'#page='+(v?(late?33:36):33)],['Форма D28 и ответных разъёмов',doc+'#page='+(v?(late?35:38):34)]],note:(v?'Toyota Prius V/+ N00280, '+(late?'с 05.2016, Network Gateway ECU с условиями *12/*13. ':'до 05.2016, проводка приборов отличается до и после 11.2014. '):'Toyota Europe RM12A6E 2014, вариант кроме Brazil; ')+'Педаль и управление гибридной трансмиссией относятся к Power Management ECU. Проверить VIN, год и двигатель.'},(a,c)=>{
assigns(a,'A57',{1:'+B2',2:'+B',3:'+BM',4:'CANN',5:'CANL',6:'MREL',7:'TC',8:'FC',10:'WPO',11:'WPI',12:'CANP',13:'CANH',20:'BATT',21:'FANL',22:'FANH',26:'TACH',28:'IGSW',32:'EC',36:'W — MIL',46:'PWMS'});
assigns(a,'D28',{18:'HA1A',19:'ME01',20:'M−',21:'M+',22:'GE01 — экран',23:'IGF1',28:'PRG',36:'OC1+',41:'HT1B',42:'EGR4',43:'EGR3',44:'EGR2',45:'EGR1',46:'E04 — масса',48:'G2O',59:'OC1−',64:'THW',65:'ETHW',69:'PIM',71:'EPIM',72:'VCPM',74:'NE+',76:'G2+',81:'E02',82:'#40',83:'#30',84:'#20',85:'#10',86:'E03',87:'KNK1',88:'VCTA',89:'VTA2',90:'VTA1',93:'ETHA',94:'VG',99:'VCV1',102:'O1B−',103:'A1A+',104:'E1',105:'IGT4',106:'IGT3',107:'IGT2',108:'IGT1',109:'E01',110:'EKNK',111:'ETA',116:'THA',117:'E2G',120:'NE−',122:'G2−',125:'OX1B',126:'A1A−'});
c('Электронасос охлаждения двигателя','D13',[[1,null,P],[2,A(11),'WPI'],[4,A(10),'WPO'],[5,null,G]],g(34,'oval',[[1,2,3],[4,5]],'top'));
for(let i=0;i<4;i++){list(c,'Форсунка '+(i+1),'D'+(14+i),[P,[B(85-i),'#'+(i+1)+'0']],r(34,2,'left'));c('Катушка зажигания '+(i+1),'D'+(23-i),[[2,B(23),'IGF1'],[3,B(108-i),'IGT'+(i+1)]],r(34,4))}
list(c,'Клапан продувки адсорбера','D11',[[B(28),'PRG'],P],r(34,2));
list(c,'Клапан EGR','D10',[[B(42),'EGR4'],P,[B(44),'EGR2'],[B(45),'EGR1'],P,[B(43),'EGR3']],g(34,'oval',[[1,2,3],[4,5,6]],'top'));
list(c,'Датчик состава смеси A/F','D24',[[B(18),'HA1A'],P,[B(103),'A1A+'],[B(126),'A1A−']],g(34,'oval',[[1,2],[3,4]],'top'));
list(c,'Лямбда-зонд после катализатора','D9',[[B(41),'HT1B'],P,[B(125),'OX1B'],[B(102),'O1B−']],g(34,'oval',[[1,2],[3,4]],'top'));
list(c,'Дроссельная заслонка','D4',[[B(20),'M−'],[B(21),'M+'],[B(111),'ETA'],[B(89),'VTA2'],[B(88),'VCTA'],[B(90),'VTA1']],r(34,6));
list(c,'Расходомер воздуха','D5',[[B(116),'THA'],[B(93),'ETHA'],P,[B(117),'E2G'],[B(94),'VG']],r(34,5));
list(c,'Датчик коленвала','D27',[[B(74),'NE+'],[B(120),'NE−']],g(34,'rect',[[1,2]],'top'));
list(c,'Датчик детонации',v?'F1':'G1',[[B(110),'EKNK'],[B(87),'KNK1']],v?geom(doc,late?35:38,'oval',[[1,2]],'left'):r(34,2,'left'));
list(c,'Клапан VVT-i','D25',[[B(36),'OC1+'],[B(59),'OC1−']],r(34,2));
list(c,'Датчик температуры ОЖ','D6',[[B(65),'ETHW'],[B(64),'THW']],r(34,2));
list(c,'Датчик распредвала','D18',[[B(76),'G2+'],[B(122),'G2−'],[B(99),'VCV1']],r(34,3));
list(c,'Датчик разрежения','D3',[[B(69),'PIM'],[B(71),'EPIM'],[B(72),'VCPM']],r(33,4));
c('Диагностический разъём DLC3','L61',[[9,A(26),'TACH'],[13,A(7),'TC']],v?geom(doc,late?36:39,'obd',[rng(9,16).reverse(),rng(1,8).reverse()]):undefined);if(v)c('Комбинация приборов','L27(A)'+(late?'':' · до 11.2014'),[[6,A(36),'W']],geom(doc,late?36:38,'rect',[rng(1,20),rng(21,40)],'top'));
c('Блок реле и предохранителей','1B',[[1,A(20),'BATT'],[2,A(6),'MREL'],[7,A(8),'FC'],[4,A(1),'+B2']]);c('Блок реле и предохранителей — общая цепь','1B',[[4,A(2),'+B']]);
});}prius30();prius30(459115,true,false);prius30(459116,true,true);
function corollaNZ(){const root=base+encodeURI('Corolla/E120 Corolla Matrix Allex Runx (2000-2006)/2001-2007 Corolla NZE120 NZE121 ZZE121 ZZE122 CE120 Service Manual General (RM01J1E)/htmlweb/rm01j1e/ewd/ewd481e/');
const doc=root+'h_system/print/ecs-1nzfe.pdf',gd=root+'k_connector/k_connector.pdf',A=n=>'E13/'+n,B=n=>'E12/'+n,D=n=>'E10/'+n,g=(pg,shape,rows,tab)=>geom(gd,pg,shape,rows,tab),r=(pg,n,tab='top')=>g(pg,'oval',[rng(1,n)],tab);
define({id:459104,name:'Corolla E120 NZE120/NZE121 · 1NZ-FE · 2000–2002 General',ecu:'Toyota Denso · E13/E12/E10',sheet:'EWD481E · 114–119',doc,groups:[bank('E13',[rng(1,13),rng(14,26)],'top'),bank('E12',[rng(1,8),rng(9,16)],'top'),bank('E10',[rng(1,11),rng(12,22)],'top')],sources:[['Connector list — E10/E12/E13, стр.311',gd+'#page=4']],note:'Toyota EWD481E General, 1NZ-FE (не 2NZ-FE) модельных годов по изданию 2000–2002. Сноски для коробки, иммобилайзера и сторон руля влияют на некоторые цепи. В карте только контакты Engine Control, отдельные цепи АКПП не присвоены.'},(a,c)=>{
assigns(a,'E13',{2:'RSD',3:'IGF',4:'ALT',5:'EOM — при иммобилайзере',6:'STP',8:'FAN',9:'EVP1',10:'OCV+',11:'#20',12:'#10',13:'E01',14:'E1',15:'CASE',16:'NE−',17:'NE',18:'G2',19:'IGT4',20:'IGT3',21:'IGT2',22:'IGT1',23:'OCV−',24:'#40',25:'#30',26:'E02'});
assigns(a,'E12',{1:'VC',2:'VG',3:'THA',4:'THW',5:'OX1B',6:'OX1A',7:'GSFC',8:'HT',9:'E2',10:'EVG',11:'VTA',12:'EMPS',13:'KNK1',14:'E03',15:'TC',16:'HT2'});
assigns(a,'E10',{1:'BATT',2:'MREL',4:'ELS2',5:'W',6:'ELS',8:'TACO',9:'SPD',10:'AC',11:'STA',12:'+B',13:'IGSW',14:'FC',15:'THWO',16:'SIL',21:'ACT',22:'NSW'});
for(let i=0;i<4;i++){list(c,'Форсунка '+(i+1),'I'+(5+i),[P,[A([12,11,25,24][i]),'#'+(i+1)+'0']],r(5,2,'left'));c('Катушка зажигания '+(i+1),'I'+(i+1),[[2,A(3),'IGF'],[3,A(22-i),'IGT'+(i+1)]],r(5,4))}
list(c,'Расходомер воздуха','A8',[P,[B(10),'EVG'],[B(2),'VG'],[B(3),'THA'],[B(9),'E2']],r(1,5));
list(c,'Датчик температуры ОЖ','E2',[[B(9),'E2'],[B(4),'THW']],r(3,2));
list(c,'Датчик положения дросселя','T1',[[B(1),'VC'],[B(9),'E2'],[B(11),'VTA']]);
list(c,'Регулятор холостого хода ISC','I9',[[A(2),'RSD'],P,G],r(5,3));
list(c,'Клапан продувки адсорбера','V2',[[A(9),'EVP1'],P]);
list(c,'Клапан VVT-i','C2',[[A(10),'OCV+'],[A(23),'OCV−']],r(2,2));
list(c,'Датчик детонации','K1',[[B(13),'KNK1']]);
list(c,'Датчик коленвала','C3',[[A(17),'NE'],[A(16),'NE−']],r(2,2));
list(c,'Датчик распредвала','C1',[[A(18),'G2'],[A(16),'NE−']],r(2,2));
list(c,'Лямбда-зонд до катализатора','H6',[P,[B(8),'HT'],[A(14),'E1'],[B(6),'OX1A']],g(5,'rect',[[2,1],[4,3]],'top'));
list(c,'Лямбда-зонд после катализатора','H7',[P,[B(16),'HT2'],[A(14),'E1'],[B(5),'OX1B']],g(5,'rect',[[2,1],[4,3]],'top'));
c('Генератор','A12',[[3,A(4),'ALT']]);
c('Выключатель стоп-сигнала','S7',[[1,A(6),'STP'],[2,null,P]]);
c('Датчик SRS','A26',[[23,B(7),'GSFC']]);
c('Комбинация приборов','C7',[[33,D(5),'W'],[10,D(9),'SPD'],[19,D(8),'TACO (при тахометре)']]);
c('Диагностический разъём DLC3','D1',[[4,null,G],[5,A(14),'E1/SG'],[7,D(16),'SIL'],[9,D(8),'TAC'],[13,B(15),'TC'],[16,null,P]],g(3,'obd',[rng(9,16).reverse(),rng(1,8).reverse()]));
c('Реле EFI','EFI',[[1,D(2),'MREL'],[2,null,G],[3,D(12),'+B'],[5,D(1),'BATT — общая цепь до реле']]);
c('Реле топливного насоса','C/OPN',[[2,D(14),'FC'],[1,null,P],[3,null,'Выход к F11/4'],[5,null,P]]);
});}corollaNZ();
function globalZZ(id,motor,at){const doc=base+encodeURI('Corolla/E150 Corolla Auris (2006-2013)/2013 Corolla NZE141 ZZE141 ZZE142 ZRE141 ZRE142 ZRE143 Service Manual General (RM1803E)/rm1803e/ewd/ewd/contents/system/print/ECS-1ZZ.pdf');
const A=n=>'A50/'+n,B=n=>'B31/'+n,g=(pg,shape,rows,tab)=>geom(doc,pg,shape,rows,tab),r=(pg,n,tab='top')=>g(pg,'oval',[rng(1,n)],tab);
const three=motor==='3ZZ-FE',direct=three||at;
define({id,name:'Corolla E150 · '+motor+' · General TMC '+(at?'A/T':'M/T')+' · RM1803E',ecu:'Toyota Denso · A50/B31',sheet:'RM1803E · ECS-1ZZ',doc,groups:banksAB('A50','B31',true),sources:[['A50 / B31 и ответные разъёмы',doc+'#page=12']],note:'Издание 2013 General, TMC Made, неэтилированный бензин, без CNG/FFV. '+(three?'3ZZ-FE, примечание *2 для датчика детонации.':at?'1ZZ-FE A/T, датчик детонации B35 по *2.':'1ZZ-FE M/T, датчик детонации C2 по *3.')+' Дополнительные цепи АКПП и исполнения региональных заводов сверять отдельно; часть определений зависит от даты производства.'},(a,c)=>{
assigns(a,'A50',{2:'+B',3:'+BM',7:'FC',8:'SPD',10:'IMO',11:'IMI',15:'TACH',20:'BATT',24:'W',27:'TC',28:'IGSW',31:'ELS1',32:'EC',33:'ELS2',35:'ST1−',36:'STP',41:'CANH',43:'RFC',44:'MREL',48:'STA',49:'CANL',55:'VPA',56:'VPA2',57:'VCPA',58:'VCP2',59:'EPA',60:'EPA2'});
assigns(a,'B31',{41:'M−',42:'M+',43:'ME01',44:'E02',45:'E01',46:'E04',47:'HT1B',49:'PRG',52:at?'NSW — если применимо по *5':'NSW/STAR — см. варианты на стр.7',63:'GE01 — экран',64:'OX1B',65:'THA',67:'VCTA',81:'IGF1',82:'IGT4',83:'IGT3',84:'IGT2',85:'IGT1',86:'E03',87:'EX1B',88:'ETHA',91:'ETA',96:'ETHW',97:'THW',99:'G2',100:'OC1+',104:'E1',105:'#40',106:'#30',107:'#20',108:'#10',109:'HA1A',110:'KNK1',111:'EKNK',112:'A1A+',113:'A1A−',114:'VTA2',115:'VTA1',116:'E2G',118:'VG',121:'NE−',122:'NE+',123:'OC1−'});
for(let i=0;i<4;i++){list(c,'Форсунка '+(i+1),'B'+(9+i),[P,[B(108-i),'#'+(i+1)+'0']],r(13,2,'left'));c('Катушка зажигания '+(i+1),'B'+(26+i),[[2,B(81),'IGF1'],[3,B(85-i),'IGT'+(i+1)]],r(13,4))}
list(c,'Дроссельная заслонка','B25',[[B(41),'M−'],[B(42),'M+'],[B(91),'ETA'],[B(114),'VTA2'],[B(67),'VCTA'],[B(115),'VTA1']],r(13,6));
list(c,'Расходомер воздуха','B2',[[B(65),'THA'],[B(88),'ETHA'],P,[B(116),'E2G'],[B(118),'VG']],r(13,5));
list(c,'Датчик температуры ОЖ','B58',[[B(96),'ETHW'],[B(97),'THW']],r(14,2));
list(c,'Клапан VVT-i','B23',[[B(100),'OC1+'],[B(123),'OC1−']],r(13,2));
list(c,'Клапан продувки адсорбера','B19',[[B(49),'PRG'],P],r(13,2));
list(c,'Датчик состава смеси A/F','B89',[[B(109),'HA1A'],P,[B(112),'A1A+'],[B(113),'A1A−']],g(14,'oval',[[1,2],[3,4]],'top'));
c('Лямбда-зонд после катализатора','E86',[[1,null,P],[2,B(47),'HT1B'],[3,B(87),'EX1B'],[4,B(64),'OX1B']]);
list(c,'Педаль акселератора','A3',[[A(58),'VCP2'],[A(60),'EPA2'],[A(56),'VPA2'],[A(57),'VCPA'],[A(59),'EPA'],[A(55),'VPA']],r(12,6));
list(c,'Датчик коленвала','B65',[[B(122),'NE+'],[B(121),'NE−']],r(14,2));
list(c,'Датчик распредвала','B68',[[B(99),'G2'],[B(121),'Общий NE−']],r(14,2));
list(c,'Датчик детонации',direct?'B35':'C2',[[B(111),'EKNK'],[B(110),'KNK1']],r(14,2,'left'));
if(at)c('Переключатель P/N','B88',[[4,B(52),'NSW (при *5)'],[5,A(48),'STA']],g(14,'oval',[[null,1,2,3,4],[5,6,7,8,9]],'top'));else c('Замок зажигания','E4',[[1,A(48),'STA']],g(14,'rect',[[1,2,3,4],[5,6,7,8]],'top'));
c('Выключатель стоп-сигнала','A1',[[1,A(36),'STP'],[4,A(35),'ST1− (TMC)'],[2,null,P],[3,null,P]],g(12,'rect',[[1,2],[3,4]],'top'));
c('ЭБУ вентилятора','A41',[[2,A(43),'RFC']],r(12,3));
c('Иммобилайзер','E21',[[12,A(10),'IMO'],[13,A(11),'IMI']],g(14,'rect',[[1,2,3,null,null,4,5],rng(6,16)]));
c('Диагностический разъём DLC3','E11',[[6,A(41),'CANH'],[14,A(49),'CANL'],[9,A(15),'TACH'],[13,A(27),'TC']],g(14,'obd',[rng(9,16).reverse(),rng(1,8).reverse()]));
c('Комбинация приборов','E46',[[20,A(24),'W'],[27,A(41),'CANH'],[28,A(49),'CANL'],[35,A(8),'SPD (при *23/*32)']],g(14,'rect',[rng(1,20),rng(21,40)]));
});}
globalZZ(459105,'1ZZ-FE',true);globalZZ(459106,'1ZZ-FE',false);globalZZ(459107,'3ZZ-FE',false);
function prius11(){const doc=base+encodeURI('Prius/XW10 Prius (1997-2003)/2003 Prius NHW11 Electrical Wiring Diagram USDM (EWD493U).pdf'),A=n=>'E7/'+n,B=n=>'E8/'+n,C=n=>'E9/'+n,D=n=>'E10/'+n,g=(pg,shape,rows,tab)=>geom(doc,pg,shape,rows,tab),r=(pg,n,tab='top')=>g(pg,'oval',[rng(1,n)],tab);
const aRows=[[1,2,null,3,4,5,6,7,8,9],rng(10,21),[22,23,24,25,26,null,27,28,null,29,30,31]],bRows=[[1,2,null,3,4,5,6,7],rng(8,16),[17,18,19,20,21,null,22,23,24]],cRows=[[1,2,3,4,5,6,null,7,8,9],rng(10,19),[20,21,22,null,23,24,25,26,27,28]],dRows=[[1,2,3,4,5,null,6,7],rng(8,15),[16,17,null,18,19,20,21,22]];
define({id:459108,name:'Prius I NHW11 · 1NZ-FXE · 2003 USDM',ecu:'Toyota Denso E7/E8/E9/E10',sheet:'EWD493U · 68–76',doc:doc+'#page=68',groups:[bank('E7',aRows,'top'),bank('E8',bRows,'top'),bank('E9',cRows,'top'),bank('E10',dRows,'top')],sources:[['Connector list — E7/E8/E9/E10',doc+'#page=210'],['Connector list — hybrid ECU, coils, injectors',doc+'#page=212']],note:'USDM 2003 NHW11. Не переносить на NHW10 или NHW20. Цепи низкого напряжения двигателя; гибридный ECU указан только как получатель/источник сигнала, без силовых цепей гибридной трансмиссии.'},(a,c)=>{
assigns(a,'E7',{1:'#30',2:'#40',3:'E03',4:'FAN',6:'+BM',7:'M−',8:'M+',9:'ME01',10:'G2',11:'IGT1',12:'IGT2',13:'IGT3',14:'IGT4',21:'E01',23:'OCV+',24:'OCV−',25:'IGF',28:'KNK1',29:'EVP1',30:'GE01 — экран',31:'E02'});
assigns(a,'E8',{2:'VC',3:'BATT',4:'+B',5:'#10',6:'#20',9:'FC',10:'VG',12:'MOPS',14:'THW',16:'NE+',17:'E1',18:'E2',19:'EVG',21:'VTA2',22:'THA',23:'VTA1',24:'NE−'});
assigns(a,'E9',{6:'TC',8:'SIL',10:'SPHV',11:'TBP',13:'CCV',14:'HCLS',16:'ESTP',18:'HTE−',19:'HTE+',20:'HCC',21:'GO',22:'PTNK',23:'TAM',25:'MREL',27:'ETH−',28:'ETH+'});
assigns(a,'E10',{1:'HT1A',3:'NEO',5:'SPD',6:'W',7:'HT1B',9:'IGSW',11:'OX1B',12:'OX1A',13:'MPX2',14:'MPX1',16:'E1'});
for(let i=0;i<4;i++){list(c,'Форсунка '+(i+1),'I'+(5+i),[P,[[B(5),B(6),A(1),A(2)][i],'#'+(i+1)+'0']],r(212,2,'left'));list(c,'Катушка зажигания '+(i+1),'I'+(i+1),[P,[A(25),'IGF'],[A(11+i),'IGT'+(i+1)],G],r(212,4))}
list(c,'Расходомер воздуха','M1',[P,[B(19),'EVG'],[B(10),'VG'],[B(22),'THA'],[B(18),'E2']],r(214,5));
list(c,'Датчик температуры ОЖ','E1',[[B(18),'E2'],[B(14),'THW']],r(210,2));
list(c,'Клапан продувки адсорбера','V2',[[A(29),'EVP1'],P],r(216,2));
c('Датчик давления масла','O1',[[1,B(12),'MOPS']],g(214,'round',[[1]],'top'));
list(c,'Дроссельная заслонка — мотор','T2',[[A(7),'M−'],[A(8),'M+']]);
list(c,'Датчик положения дросселя','T3',[[B(2),'VC'],[B(23),'VTA1'],[B(21),'VTA2'],[B(18),'E2']]);
list(c,'Клапан переключения потока продувки','V6',[[C(11),'TBP'],P],r(216,2));
list(c,'Клапан перекрытия адсорбера','V5',[[C(13),'CCV'],P],r(216,2));
list(c,'Датчик разрежения HC Absorber','V1',[[B(18),'E2'],[C(14),'HCLS'],[B(2),'VC']],r(216,3));
list(c,'Датчик давления паров топлива','V4',[[B(18),'E2'],[C(22),'PTNK'],[B(2),'VC']],r(216,3));
list(c,'Клапан VVT-i','C2',[[A(23),'OCV+'],[A(24),'OCV−']],r(209,2));
list(c,'Клапан HC Absorber','V3',[P,[C(20),'HCC']],r(216,2));
list(c,'Лямбда-зонд до катализатора','H3',[[D(1),'HT1A'],P,[D(12),'OX1A'],[B(18),'E2']],g(211,'oval',[[1,2],[3,4]],'top'));
list(c,'Лямбда-зонд после катализатора','H9',[[D(7),'HT1B'],P,[D(11),'OX1B'],[D(16),'E1']],g(211,'oval',[[1,2],[3,4]],'top'));
list(c,'Датчик детонации','K1',[[A(28),'KNK1']],r(214,1));
list(c,'Датчик распредвала','C1',[[A(10),'G2'],[B(24),'NE−']],r(209,2));
list(c,'Датчик коленвала','C6',[[B(16),'NE+'],[B(24),'NE−']],g(209,'rect',[[1,2]],'top'));
c('Гибридный ЭБУ — H12','H12',[[10,C(21),'GO']],g(212,'rect',[rng(1,6),rng(7,12),[13,14,15,null,16,17]],'top'));
c('Гибридный ЭБУ — H14','H14',[[6,C(10),'SPHV'],[29,C(18),'HTE−'],[19,C(19),'HTE+'],[28,C(28),'ETH+'],[27,C(27),'ETH−'],[8,C(16),'ESTP']],g(212,'rect',aRows,'top'));
c('Усилитель кондиционера','A8',[[4,D(3),'NEO'],[5,D(22),'ACT']]);a(D(22),'ACT');
c('Диагностический разъём DLC3','D2',[[7,C(8),'SIL'],[13,C(6),'TC'],[16,null,P],[4,null,G],[5,null,G]],g(210,'obd',[rng(9,16).reverse(),rng(1,8).reverse()]));
c('Комбинация приборов','C11',[[4,D(6),'W']],g(209,'rect',[[1,2,3,4,5],[6,7,8,9,10]],'top'));
c('Gateway','G1',[[11,D(14),'MPX1']],g(211,'rect',[rng(1,7),rng(8,14)],'top'));
c('Body ECU','B8',[[16,D(13),'MPX2']],g(209,'rect',[rng(1,10),rng(11,20)],'top'));
c('Реле EFI','EFI',[[1,C(25),'MREL'],[3,B(4),'+B'],[2,null,G],[5,B(3),'BATT — общая цепь до реле']]);
c('Реле топливного насоса','Circuit Opening',[[2,B(9),'FC'],[1,null,P],[3,null,'Выход к F16/3'],[5,null,P]]);
});}prius11();
function aqua(id,rhd,korea){const doc=base+encodeURI('Prius/XW30 Prius (2009-2015)/2011-2020 Prius C NHP10 Service Manual General (N00288)/N00288/wiring/ewd/contents/system/pdf/ECS.pdf'),Blabel=rhd?'C9':'C10',A=n=>'A40/'+n,B=n=>Blabel+'/'+n,g=(pg,shape,rows,tab)=>geom(doc,pg,shape,rows,tab),r=(pg,n,tab='top')=>g(pg,'oval',[rng(1,n)],tab);
const n=(x)=>Array(x).fill(null),aRows=[[...rng(1,8),null,...rng(9,13)],[...rng(14,21),null,...rng(22,26)],[...n(8),null,...rng(27,31)],[...rng(32,41),null,...rng(42,46)],[...rng(47,56),null,...rng(57,60)]];
const bRows=[[...n(17),...rng(16,23),null,...rng(24,30)],[...n(17),...rng(46,53),null,...rng(54,60)],[...rng(61,67),null,...rng(68,75),null,...rng(91,100),null,...rng(101,103)],[...rng(76,82),null,...rng(83,90),null,...rng(123,132),null,...rng(133,135)],[null,...rng(109,114),null,...rng(115,122)]];
define({id,name:'Prius C/Aqua NHP10 · 1NZ-FXE · '+(rhd?'RHD':'LHD')+(korea?' · Korea EVAP':' · General'),ecu:'Toyota Denso A40/'+Blabel,sheet:'N00288 · ECS 1–11, 22–27',doc,groups:[bank('A40',aRows,'left'),bank(Blabel,bRows,'right')],sources:[['A40 корпус',doc+'#page=22'],[Blabel+' корпус',doc+'#page=24']],note:'NHP10 General заводская система. '+(rhd?'Правый руль — C9. ':'Левый руль — C10. ')+(korea?'Сноска *10: модуль проверки герметичности адсорбера для Korea. ':'Без модуля проверки герметичности Korea. ')+'C11 до 12.2013 и C29 с 12.2013 имеют различные корпуса, но подтверждено одинаковое назначение контактов.'},(a,c)=>{
assigns(a,'A40',{1:'BATT',2:'+B',3:'+B2',12:'CANP',13:'CANH',21:'FC',23:'TC',25:'CANN',26:'CANL',27:'W',28:'WPI',29:'WPO',31:'TACH',37:'IGSW',45:'RFC',46:'MREL',50:'EC'});
assigns(a,Blabel,{16:'E1',17:'#20',18:'#30',19:'#40',20:'#10',21:'E02',22:'HT1B',23:'HA1A',25:'EGR4',26:'EGR3',27:'EGR2',28:'EGR1',29:'+BM',30:'M−',51:'E01',52:'E04',54:'IGT4',55:'IGT3',56:'IGT2',57:'IGT1',58:'GE01 — экран',59:'ME01',60:'M+',74:'OC1−',75:'OC1+',76:'PRG',78:'NE+',82:'VV1+',83:'VTA2',84:'VTA1',87:'PIM',90:'THA',91:'VG',92:'E2G',93:'THW',94:'ETHW',102:'IGF1',103:'OX1B',110:'NE−',114:'VV1−',115:'VCTA',116:'ETA',118:'VCPM',119:'EPIM',122:'ETHA',123:'KNK1',124:'EKNK',133:'A1A+',134:'A1A−',135:'EX1B'});
if(korea){assigns(a,'A40',{5:'VPMP',18:'MPMP',34:'VCPP',35:'PPMP',36:'EPPM'});list(c,'Модуль насоса адсорбера','M52',[[A(5),'VPMP'],null,[A(18),'MPMP'],G,P,[A(34),'VCPP'],[A(35),'PPMP'],[A(36),'EPPM']],g(27,'oval',[[1,2,3,4],[5,6,7,8]],'top'))}
for(let i=0;i<4;i++){list(c,'Форсунка '+(i+1),'C'+(1+i),[[B([20,17,18,19][i]),'#'+(i+1)+'0'],P],r(23,2,'left'));c('Катушка зажигания '+(i+1),'C'+(5+i),[[2,B(102),'IGF1'],[3,B(57-i),'IGT'+(i+1)]],r(23,4))}
c('Электронасос охлаждения двигателя','C27',[[1,null,P],[2,A(28),'WPI'],[4,A(29),'WPO'],[5,null,G]],g(25,'oval',[[1,2,3],[4,5]],'top'));
list(c,'Датчик разрежения','C15',[[B(87),'PIM'],[B(119),'EPIM'],[B(118),'VCPM']],r(24,4));
list(c,'Расходомер воздуха','C21',[[B(90),'THA'],[B(122),'ETHA'],P,[B(92),'E2G'],[B(91),'VG']],r(25,5));
list(c,'Клапан EGR','C18',[[B(25),'EGR4'],P,[B(27),'EGR2'],[B(28),'EGR1'],P,[B(26),'EGR3']],g(24,'oval',[[1,2,3],[4,5,6]],'top'));
c('ЭБУ вентилятора','A52',[[2,A(45),'RFC']],r(23,3));
list(c,'Клапан продувки адсорбера','C19',[P,[B(76),'PRG']],r(24,2));
list(c,'Датчик состава смеси A/F','C17',[[B(23),'HA1A'],P,[B(133),'A1A+'],[B(134),'A1A−']],g(24,'oval',[[1,2],[3,4]],'top'));
list(c,'Лямбда-зонд после катализатора','C16',[[B(22),'HT1B'],P,[B(103),'OX1B'],[B(135),'EX1B']],g(24,'oval',[[1,2],[3,4]],'top'));
list(c,'Датчик детонации','E1',[[B(124),'EKNK'],[B(123),'KNK1']],r(25,2,'left'));
list(c,'Датчик коленвала до 12.2013','C11',[[B(78),'NE+'],[B(110),'NE−']],g(24,'rect',[[1,2]],'top'));
list(c,'Датчик коленвала с 12.2013','C29',[[B(78),'NE+'],[B(110),'NE−']],g(25,'rect',[[1,2]],'top'));
list(c,'Датчик распредвала','C13',[[B(82),'VV1+'],[B(114),'VV1−']],r(24,2));
list(c,'Датчик температуры ОЖ','C14',[[B(94),'ETHW'],[B(93),'THW']],r(24,2));
list(c,'Дроссельная заслонка','C12',[[B(30),'M−'],[B(60),'M+'],[B(116),'ETA'],[B(83),'VTA2'],[B(115),'VCTA'],[B(84),'VTA1']],r(24,6));
list(c,'Клапан VVT-i','C20',[[B(75),'OC1+'],[B(74),'OC1−']],r(24,2));
c('Диагностический разъём DLC3','G4 (до 08.2018)',[[13,A(23),'TC'],[9,A(31),'TACH'],[14,A(26),'CANL'],[6,A(13),'CANH']],g(25,'obd',[rng(9,16).reverse(),rng(1,8).reverse()]));
c('Диагностический разъём DLC3','G93 (с 08.2018)',[[13,A(23),'TC'],[9,A(31),'TACH'],[14,A(26),'CANL'],[6,A(13),'CANH']],g(27,'obd',[rng(9,16).reverse(),rng(1,8).reverse()]));
});}
aqua(459111,true,false);aqua(459112,false,false);aqua(459113,false,true);
function prius20US(){const doc=base+encodeURI('Prius/XW20 Prius (2003-2009)/2007 Prius Electrical Wiring Diagram USDM (EM03Q0U).pdf'),term='https://attachments.priuschat.com/attachment-files/2017/01/119037_Terminals_of_ECM_1NZFXE_NHW20_Prius_2004-2009.pdf',A=n=>'E4/'+n,B=n=>'E5/'+n,C=n=>'E6/'+n,D=n=>'E7/'+n;
define({id:459114,name:'Prius II NHW20 · 1NZ-FXE · 2007 USDM',ecu:'Toyota Denso E4/E5/E6/E7',sheet:'EM03Q0U · 128–137; RM1075U 05–35',doc:doc+'#page=95',groups:[bank('E4',[rng(1,7).reverse(),rng(8,17).reverse(),rng(18,27).reverse(),[34,33,null,null,32,31,30,29,28]],'top'),bank('E5',[[7,6,5,4,3,null,2,1],rng(8,19).reverse(),[27,26,null,null,25,24,null,null,23,22,21,20],[35,34,null,33,32,null,31,30,29,28]],'top'),bank('E7',[[6,5,null,4,3,2,1],rng(7,16).reverse(),rng(17,27).reverse(),[35,34,33,32,31,null,null,30,29,28]],'top'),bank('E6',[rng(1,7).reverse(),rng(8,17).reverse(),[25,24,null,null,23,22,21,20,19,18],[31,30,null,29,28,null,27,26]],'top')],sources:[['OEM RM1075U 05–35 — терминалы ECM USDM',term],['Полный USDM EWD',doc]],note:'USDM 2007, отдельные цепи охлаждающего термоаккумулятора CHS и контроля EVAP. Корпус ECM подтверждён ремонтным руководством USDM; ответные разъёмы из этой серии пока по номерам схемы, не копированы с Европы.'},(a,c)=>{
assigns(a,'E4',{1:'E04',2:'#10',3:'#20',4:'#30',5:'#40',6:'E02',7:'E01',8:'IGT1',9:'IGT2',10:'IGT3',11:'IGT4',14:'OCV−',15:'OCV+',18:'VC',19:'THW',20:'THA',23:'IGF',26:'G2',28:'E2',31:'VTA2',32:'VTA',33:'NE+',34:'NE−'});
assigns(a,'E5',{1:'KNK1',2:'EKNK',3:'ME01',4:'GE01 — экран',5:'M−',6:'M+',7:'HA1A',14:'EVP1',15:'MOPS',22:'A1A−',23:'A1A+',28:'E1',32:'EVG',33:'VG'});
assigns(a,'E6',{6:'HT1B',7:'E03',9:'IGSW',10:'FC',14:'TC',18:'W',22:'OX1B',30:'CANL',31:'CANH'});
assigns(a,'E7',{1:'NEO',2:'GO',4:'+B',5:'+BM',6:'BATT',7:'MREL',8:'FAN',13:'MPMP',15:'WPL',18:'TBP',20:'WBAD',23:'WSL2',24:'WSL1',26:'VPMP',30:'PPMP',33:'THW2',34:'PTNK'});
for(let i=0;i<4;i++){list(c,'Форсунка '+(i+1),'I'+(5+i),[P,[A(2+i),'#'+(i+1)+'0']]);c('Катушка зажигания '+(i+1),'I'+(i+1),[[2,A(23),'IGF'],[3,A(8+i),'IGT'+(i+1)]])}
list(c,'Расходомер воздуха','M1',[P,[B(32),'EVG'],[B(33),'VG'],[A(20),'THA'],[A(28),'E2']]);
list(c,'Клапан продувки адсорбера','V1',[[B(14),'EVP1'],P]);
list(c,'Клапан паров топлива','V8',[[D(18),'TBP'],P]);
c('Модуль насоса адсорбера','V7',[[1,D(13),'MPMP'],[2,A(28),'SGND — общая E2'],[3,D(30),'PPMP'],[4,A(18),'VCC — общая VC'],[6,null,G],[8,D(26),'VPMP'],[9,null,P]]);
list(c,'Датчик давления паров топлива','V6',[[A(28),'E2'],[D(34),'PTNK'],[A(18),'VC']]);
c('Клапан охлаждающей жидкости CHS','W5',[[1,D(24),'WSL1'],[2,D(23),'WSL2'],[4,A(18),'VC'],[5,D(20),'WBAD'],[6,A(28),'E2']]);
c('Реле насоса термоаккумулятора CHS','CHS W/P Relay',[[2,D(15),'WPL'],[1,null,P],[3,null,P],[5,null,'Выход к насосу C20/2']]);
list(c,'Мотор дросселя','T2',[[B(5),'M−'],[B(6),'M+']]);
list(c,'Датчик положения дросселя','T3',[[A(18),'VC'],[A(32),'VTA1'],[A(31),'VTA2'],[A(28),'E2']]);
list(c,'Клапан VVT-i','C2',[[A(15),'OCV+'],[A(14),'OCV−']]);
list(c,'Датчик температуры ОЖ','E1',[[A(28),'E2'],[A(19),'THW']]);
list(c,'Датчик температуры термоаккумулятора','C19',[[A(28),'E2'],[D(33),'THW2']]);
list(c,'Датчик состава смеси A/F','A5',[[B(7),'HA1A'],P,[B(23),'A1A+'],[B(22),'A1A−']]);
list(c,'Лямбда-зонд после катализатора','H13',[[C(6),'HT1B'],P,[C(22),'OX1B'],[A(28),'E2 — общая цепь']]);
list(c,'Датчик коленвала','C7',[[A(33),'NE+'],[A(34),'NE−']]);
list(c,'Датчик распредвала','C1',[[A(26),'G2'],[A(34),'NE−']]);
list(c,'Датчик детонации','K1',[[B(2),'EKNK'],[B(1),'KNK1']]);
c('Выключатель давления масла','O1',[[1,B(15),'MOPS']]);
c('Гибридный ЭБУ — H16','H16',[[13,D(2),'GO'],[12,D(1),'NEO']]);c('Гибридный ЭБУ — H14','H14',[[8,C(31),'CANH'],[9,C(30),'CANL']]);
c('Gateway','G1',[[17,C(31),'CANH'],[18,C(30),'CANL']]);
c('Диагностический разъём DLC3','D1',[[13,C(14),'TC'],[6,C(31),'CANH'],[14,C(30),'CANL'],[16,null,P],[4,null,G],[5,null,G]]);
c('Комбинация приборов','C10',[[26,C(18),'W — MIL']]);
c('Блок реле топливного насоса','3G',[[7,C(10),'FC']]);c('Блок реле вентиляторов','3G',[[3,D(8),'FAN']]);c('Блок реле вентилятора №2','FAN2',[[2,D(8),'FAN']]);
});}prius20US();
})();
