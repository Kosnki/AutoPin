// Toyota Corolla/Auris E150 4ZZ-FE, Toyota EM04FDE, ECS-4ZZ pp. 1–13.
(()=>{
const lateDoc='https://www.jdmfsm.info/Auto/Japan/Toyota/Corolla/E150%20Corolla%20Auris%20%282006-2013%29/2008-2011%20Corolla%20Auris%20ADE150%20NDE150%20NRE150%20ZRE151%20ADE157%20ZRE152%20Wiring%20Diagram%20Europe%20%28EM04FDE%29/ewd/contents/system/pdf/ECS-4ZZ.pdf';
const earlyDoc='https://www.jdmfsm.info/Auto/Japan/Toyota/Corolla/E150%20Corolla%20Auris%20%282006-2013%29/2006-2008%20Corolla%20Auris%20ZZE150%20ZRE151%20ZRE152%20NDE150%20ADE150%20ADE157%20Service%20Manual%20Europe%20%28RM04F0E%29/rm04f0e/ewd/contents/system/pdf/ECS-4ZZ.pdf';
let doc=lateDoc;
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i), ad=(g,n)=>g+'/'+n;
function bank(g,label,n,large,small,width,page){
 const cells=[];for(const [v,r,c,rs,cs] of large)cells.push([ad(g,v),r,c,rs,cs]);
 for(const [a,b,r,start] of small)for(const v of range(a,b))cells.push([ad(g,v),r,start+v-a,1,1]);
 return {label,rows:Array.from({length:Math.ceil(n/width)},(_,i)=>range(i*width+1,Math.min(n,(i+1)*width)).map(v=>ad(g,v))),width,tab:'left',physical:{cols:width,lines:5,height:5,cells}};
}
const A=()=>bank('A','A52 (A) · 40',40,[[1,1,1,2,2],[2,1,3,2,2],[3,1,5,2,2],[20,3,2,1,2],[21,3,4,1,2],[30,4,1,2,2],[31,4,3,2,2],[32,4,5,2,2]],[[4,11,1,8],[12,19,2,8],[22,29,4,8],[33,40,5,8]],15,9);
const B=()=>bank('B','B36 (B) · 81',81,[[1,1,1,2,2],[2,1,3,2,2],[41,3,2,1,2],[61,4,1,2,2],[62,4,3,2,2]],[[3,21,1,6],[22,40,2,6],[42,60,4,6],[63,81,5,6]],24,11);
const geo=(rows,shape,page,tab='top')=>({rows,shape,tab,sideUnconfirmed:true,label:'Торец по рисунку Toyota',source:doc+'#page='+page});
const ov=(n,p=10)=>geo([range(1,n)],'oval',p), rect=(n,p=10)=>geo([range(1,n)],'rect',p), four=(p=10)=>geo([[1,2],[3,4]],'oval',p);
const entriesA={1:'E1 · масса двигателя A2',2:'E03 · масса двигателя A2',4:'IGSW · включение зажигания',6:'MREL · управление главным реле EFI',7:'TC · диагностическая цепь',13:'D · выключатель сцепления круиз-контроля',17:'IMI · сигнал блока транспондера',18:'FC · управление реле C/OPN',20:'E02 · масса двигателя A2',21:'E01 · масса двигателя A2',22:'CANH · шина CAN',24:'STA · сигнал запуска',25:'ELS2 · сигнал нагрузки габаритных огней (TAIL)',27:'IMO · сигнал блока транспондера',28:'W · диагностический индикатор',29:'TACH · выход тахометра',30:'BATT · постоянное питание через EFI MAIN 20 A',32:'+B · питание через реле EFI MAIN',33:'CANL · шина CAN',36:'ELS1 · нагрузка обогревателя заднего стекла/зеркал',37:'STP · сигнал выключателя стоп-сигнала',39:'RFC · управление блоком вентилятора'};
const entriesB={1:'E21 · масса привода дросселя',2:'HT1A · управление нагревателем O2 B1S1',3:'RSD · управление РХХ/дросселем',5:'E11 · возврат сигнала O2 B1S1',6:'OX1A · сигнал O2 B1S1',7:'ES02 · экран цепей датчиков кислорода',16:'IGT2 · команда катушке цилиндра 2',17:'IGT1 · команда катушке цилиндра 1',18:'G1 · сигнал датчика распредвала',19:'VCG1 · питание датчика распредвала',20:'VTA · сигнал положения дросселя',21:'R · сигнал заднего хода',22:'EVP1 · управление клапаном продувки',24:'E12 · возврат сигнала O2 B1S2',25:'OX1B · сигнал O2 B1S2',35:'IGT4 · команда катушке цилиндра 4',36:'IGT3 · команда катушке цилиндра 3',37:'G− · масса датчика распредвала',40:'VC · опорное питание ДПДЗ',41:'HT1B · управление нагревателем O2 B1S2',42:'#3 · форсунка 3',43:'#1 · форсунка 1',44:'#2 · форсунка 2',55:'THW · сигнал температуры ОЖ',56:'KNK2 · низкий опорный сигнал ДД',57:'THA · температура воздуха',58:'VG · сигнал расходомера',59:'ESNE · экран ДПКВ',60:'NE+ · сигнал ДПКВ',61:'OCV− · клапан VVT впуск',62:'OCV+ · клапан VVT впуск',63:'#4 · форсунка 4',76:'E2 · масса ДПДЗ, ДТОЖ и расходомера',77:'KNK1 · сигнал ДД',79:'EVG · масса расходомера',80:'ESKN · экран ДД',81:'NE− · сигнал ДПКВ'};
for(const [id,tmc,early] of [[453020,true,false],[453021,false,false],[453022,true,true],[453023,false,true]]){
 doc=early?earlyDoc:lateDoc;
 const s=[], card=(name,title,entries,geometry)=>s.push(ecuCard(name,title,entries,geometry)), a=n=>ad('A',n), b=n=>ad('B',n), ab=(nums,g,labels)=>nums.map((v,i)=>[i+1,v===null?null:ad(g,v),labels[i]]);
 const t=tmc?'TMC':'не TMC', color=(a,b)=>tmc?a:b;
 const assign=Object.fromEntries([...Object.entries(entriesA).map(([k,v])=>[a(k),v]),...Object.entries(entriesB).map(([k,v])=>[b(k),v])]);assign[a(tmc?8:26)]='SPD · сигнал скорости от комбинации приборов E46/36';
 if(early){assign[b(19)]='VCG · питание датчика распредвала';assign[a(8)]=tmc?'EOM / SPD · конфликт заводских схем стр. 5 и 6; сверить жгут, связь не установлена':'EOM · EGND блока транспондера';}
 for(let i=1;i<=4;i++)card('Катушка зажигания '+i,'B'+(25+i)+' · 4 гн. · '+t,[[1,'Питание IGN / IG2','+B · R'],[2,null,'IGF · провод на схеме 4ZZ-FE не указан'],[3,b([17,16,36,35][i-1]),'IGT'+i+' · '+[color('W-L','W'),color('B','O'),color('L-B','G'),'B'][i-1]],[4,'Масса B3','GND · W-B']],ov(4,i<3?10:11));
 for(let i=1;i<=4;i++)card('Форсунка '+i,'B'+(8+i)+' · '+t,[[1,b([43,44,42,63][i-1]),'Управление · '+[color('V-G','W'),color('Y','W'),color('G','P'),color('LG','L')][i-1]],[2,'Питание через EFI NO. 1','R · общая цепь форсунок']],ov(2));
 card('Клапан VVT впуск','B'+(tmc?'23':'93')+' · '+t,[[1,b(62),'OCV+ · '+color('B','BR')],[2,b(61),'OCV− · '+color('V','R')]],ov(2,tmc?10:11));
 card('Клапан продувки адсорбера','B19',[[1,b(22),'EVP1 · L'],[2,'Питание через EFI','B']],ov(2));
 card('Датчик распредвала','B33',[[1,b(18),'G1 · '+color('W-R','W')],[2,b(37),'G− · '+color('R-B','O')],[3,b(19),(early?'VCG':'VCG1')+' · '+color('B','V')]],geo([[1,2,3]],'rect',11));
 card('Дроссель — клапан холостого хода','B32(A)',[[1,b(3),'RSO/RSD · '+color('B','L')],[2,'Питание через EFI','+B · B'],[3,b(1),'E21 · '+color('W','W-B')]],ov(3,11));
 card('Датчик положения дросселя','B34(B)',[[1,b(40),'VC · '+color('V-W','W')],[2,b(76),'E2 · BR'],[3,b(20),'VTA · '+color('BR','Y')]],ov(3,11));
 card('Датчик температуры ОЖ','B'+(tmc?'58':'92')+' · '+t,[[1,b(76),'E2 · BR'],[2,b(55),'THW · '+color('B','L')]],ov(2,11));
 card('Расходомер воздуха (ДМРВ)','B2',[[1,b(57),'THA · P'],[2,b(76),'E2 · BR'],[3,'Питание через EFI','+B · B'],[4,b(79),'EVG · '+color('B','LG')],[5,b(58),'VG · '+color('V','GR')]],ov(5));
 card('Датчик кислорода B1S1','B15',[[1,b(2),'HT1A · R'],[2,'Питание через EFI','+B · B'],[3,b(6),'OX1A · '+color('BR','W')],[4,b(5),'E11 · '+color('Y','B')]],four());
 card('Датчик кислорода B1S2','B24',[[1,b(41),'HT1B · '+color('P','LG')],[2,'Питание через EFI','+B · B'],[3,b(25),'OX1B · '+color('R','W')],[4,b(24),'E12 · '+color('G','B')]],four());
 card('Датчик коленвала','B65',[[1,b(60),'NE+ · '+color('Y','B')],[2,b(81),'NE− · '+color('L','W')]],ov(2,11));
 card('Датчик детонации','B35',[[1,b(77),'KNK1 · '+color('B','R')],[2,b(56),'KNK2 · '+color('W','G')],[3,b(80),'KNKS · экран · BR']],geo([[1,2,3]],'rect',11));
 card('Выключатель заднего хода','B60',[[1,b(21),'R · R'],[2,'ECU-IG NO. 2 10 A','G']],ov(2,11));
 card('Выключатель стоп-сигнала','A1',[[1,a(37),'STP · L через A45/A46'],[2,'STOP 10 A','W']],{...geo([[1,2],[3,null,4]],'rect',9),points:[[1,28,30],[2,73,30],[3,20,73],[4,81,73]]});
 card('Выключатель сцепления (круиз)','A4',[[1,'ECU-IG NO. 1 10 A','L-B'],[2,a(13),'D · B']],rect(2,9));
 card('Выключатель запуска сцеплением','A5',[[1,a(24),'STA · LG'],[2,'Замок зажигания E4/1','W через A46']],rect(2,9));
 card('Блок вентилятора охлаждения','A41',[[2,a(39),'SI / RFC · R-G']],ov(3,9));
 card('Блок транспондера ключа','E21',[[12,a(27),'EFII/IMO · LG, LG-B через AE2'],[13,a(17),'EFIO/IMI · P'],...(early?[[11,tmc?null:a(8),tmc?'EGND · EOM, конфликт A8 с SPD':'EGND/EOM · W-B']]:[])],geo([[1,2,3,null,null,null,null,null,null,4,5],range(6,16)],'rect',11));
 card('Диагностический разъём DLC3','E11 · общая шина CAN через соединители',[[6,a(22),'CANH · LG через E58/A47'],[14,a(33),'CANL · W через E58/A47'],[13,a(7),'TC · P'],[9,a(29),'TAC · GR']],null);
 card('Монтажный блок моторного отсека','Разъём 1B · реле EFI MAIN и предохранитель',[[1,a(30),'BATT · P'],[2,a(6),'MREL · L'],[3,'Масса A1','Обмотка EFI MAIN · W-B'],[4,a(32),'+B · B']],geo([range(1,8)],'rect',11));
 card('Монтажный блок реле','Разъём 2B · IGN и C/OPN',[[9,a(4),'IGSW · B через A45/A46'],[10,a(18),'FC · O']],null);
 card('Комбинация приборов','E46 · разъём 40 позиций',[[20,a(28),'EFI / W · R-P через AE5'],[36,early&&tmc?null:a(tmc?8:26),early&&tmc?'SPD · конфликт A8 с EOM, связь не подтверждена':'+S / SPD · V'],[27,a(22),'CANH · общая шина'],[28,a(33),'CANL · общая шина']],geo([range(1,20),range(21,40)],'wide',11));
 card('ABS/VSC · сигнальный разъём','A'+(tmc?'51/A66':'67/A68')+' · вариант с/без VSC по рис. 7',[[tmc?'A/25':'C/35',a(22),'CANH · общая шина с VSC'],[tmc?'B/25':'D/26',a(22),'CANH · общая шина без VSC'],[tmc?'A/14':'C/14',a(33),'CANL · общая шина с VSC'],[tmc?'B/14':'D/15',a(33),'CANL · общая шина без VSC']],null);
 ecuDefine({id,make:'Toyota',name:'Corolla E150 · 1.4 4ZZ-FE · '+(early?'2006–08':'2008–11')+' · '+t,ecu:'ЭБУ Toyota · A52/B36',sheet:(early?'EM04F1E · 2006–08':'EM04FDE · 2008–11')+' · 4ZZ-FE',doc,note:(early?'Оригинальный EWD 2006–2008. ':'Дополнение EWD 2008–2011, раздел 4ZZ-FE. ')+(tmc?'Завод TMC (сноска 4).':'Не TMC (сноска 5).')+(early&&tmc?' OEM: A/8 обозначен EOM на стр. 5 и SPD на стр. 6; конфликт не разрешён. ':' ' )+'Для автомобилей Corolla/Auris, оснащённых 4ZZ-FE, см. VIN и рынок. Отдельно сверить вариант ABS/VSC. Нумерация по рисункам стр. 9–13, сторона торца не подписана; положение рычага по рисунку.',sources:[['Зажигание, отдельная схема',doc.replace('ECS-4ZZ.pdf','IS.pdf')]],sideUnconfirmed:true,view:'harness',groups:[A(),B()],assignments:assign,sensors:s});
}
})();
