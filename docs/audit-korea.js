// Audit Kia/Hyundai — exact OEM connector housing codes cross-matched with reference drawings.
// No cross-model electrical pin transfer. All connections added below are from vehicle-specific ETM.
(()=>{
const kiaETM='https://www.scribd.com/document/803864405/Sportej-Sl-Kia';
const tus='https://www.jdmfsm.info/Auto/Other/Hyundai/Tucson/2010%20Tucson%20LM%20Electrical%20Troubleshooting%20Manual%20%28excerpts%29.pdf';
const tgeo=(code,page,shape,rows,tab='top',pinRound=true)=>({shape,rows,tab,pinRound,view:'harness',label:code+' · номер корпуса совпадает в заводских CV, торец косы',source:tus+'#page='+page});
const R=(a,b)=>Array.from({length:b-a+1},(_,i)=>b-i);
const sources=(d,label,url)=>{d.sources=d.sources||[];if(!d.sources.some(x=>x[1]===url))d.sources.push([label,url]);};
const same={
 CHG14:tgeo('AMP_JPT_03F_B_S2',90,'rect',[[3,2,1]]),
 CHG11:tgeo('AMP_EJWP_04F_B',89,'compact',[[2,1],[4,3]]),
 'CHG13-1':tgeo('SUM_090IIWP_03F_GR_R',89,'oval',[[3,2,1]]),
 'CHG13-2':tgeo('SUM_090IIWP_03F_GR_R',89,'oval',[[3,2,1]]),
 'CHG05-1':tgeo('KET_090WP_02F_B_L',88,'oval',[[2,1]]),
 'CHG05-2':tgeo('KET_090WP_02F_B_L',88,'oval',[[2,1]]),
 CHG17:tgeo('KET_SWP_04M_B',90,'round',[[2,1],[4,3]]),
 CHG16:tgeo('KET_090IIWP_04F_B',96,'oval',[[2,1],[4,3]]),
 CHG20:tgeo('AMP_MTIIWP_06F_B',90,'oval',[[3,2,1],[6,5,4]],'top',false),
 CHG22:tgeo('AMP_MQSWP_06F_B_1',91,'oval',[[3,2,1,null],[null,6,5,4]]),
 CHG25:tgeo('AMP_JPT_04F_B_BOSCH',92,'wide',[[4,3,2,1]]),
 CHG29:tgeo('KET_040WP_03F_B',93,'oval',[[3,2,1]]),
 CHG32:tgeo('KUM_NMWP_01F_B',90,'oval',[[1]],'top',false),
 CHG36:tgeo('KET_250DL_02F_W',93,'rect',[[1],[2]],'top',false),
 CHG39:tgeo('KET_250DL_04F_W',94,'rect',[[2,1],[4,3]],'top',false),
 CHG44:tgeo('AMP_070WP_06F_B',95,'oval',[[6,5,4,3,2,1]]),
 CHG70:tgeo('AMP_EJWP_02F_B',93,'compact',[[2,1]]),
 'CHG01':tgeo('KET_0509WP_10F_B',88,'oval',[[4,3,2,1,null,null],[10,9,8,7,6,5]]),
 'CHG04':tgeo('FCI_MULWP_18F_B_1',88,'round',[[null,4,3,2,1],[9,8,7,6,5],[14,13,12,11,10],[null,18,17,16,15]])
};
const coil=tgeo('KET_090WP_02F_B_L3',90,'oval',[[2,1]]);
const inj=tgeo('KUM_NDWP_02F_B',92,'compact',[[2,1]]);
const abs=tgeo('AMP_ABS_38F_B_A',94,'wide',[R(1,13),R(14,24),R(25,38)],'right',false);
const crd={
 CRD29:same.CHG29,CRD44:same.CHG44,CRD59:same.CHG25,
 CRD39:same.CHG39,CRD36:same.CHG36,
 CRD78:tgeo('AMP_090_03F_B_WP',93,'rect',[[3,2,1]],null), // shape not cross-matched; remove below
 CRD57:tgeo('AMP_JPT_02F_B_CLIP',95,'rect',[[2,1]],null),
 CRD86:tgeo('AMP_JPT_02F_B_CLIP',95,'rect',[[2,1]],null),
 CRD77:tgeo('KUM_NMWP_02F_B',93,'compact',[[2,1]])
};
delete crd.CRD78;
function setg(s,g){if(g&&Object.keys(s.links).every(x=>g.rows.flat().map(String).includes(x)))s.geometry={...g,rows:g.rows.map(r=>r.slice())};}
for(let id=455001;id<=455010;id++){
 const d=ecuProfiles.get(id);if(!d)continue;
 for(const s of d.sensors){
  const c=s.name.match(/(?:CHG|CRD)\d+(?:-\d+)?/)?.[0];if(!c)continue;
  if(id<=455008){
   let g=same[c];if(c.startsWith('CHG18-'))g=coil;if(c.startsWith('CHG24-'))g=inj;
   if(c==='CHG40'||c==='CHG41'){
     // In the vehicle-specific CV20-10, CAN low 14 and high 26; common CAN bus.
     s.links['14']=['K/78','Общая C-CAN Low'];s.links['26']=['K/77','Общая C-CAN High'];
     g=abs;
   }
   setg(s,g);
  }else{
    let g=crd[c];if(c.startsWith('CRD24-')&&c!=='CRD24-1')g=inj;
    setg(s,g);
  }
 }
 if(id<=455008&&/АКП/.test(d.name)){
   // SD313-1 terminal table + Kia CV20-3 exact CHG01/04 assignments. Body geometry from matching connector IDs in Tucson LM CV-17.
   const sel={2:25,8:26,9:27,10:40};
   const sol={2:4,3:7,4:9,5:48,6:5,7:20,8:8,9:53,10:47,11:18,12:32,13:54,14:6,16:17,17:3,18:33};
   for(const [name,code,m] of [['Датчик положения селектора АКПП CHG01','CHG01',sel],['Внутренний жгут АКПП, соленоиды и датчики CHG04','CHG04',sol]]){
    const g=same[code],en=g.rows.flat().filter(x=>x!==null).map(n=>[n,m[n]?'A/'+m[n]:null,m[n]?d.assignments['A/'+m[n]]:code==='CHG01'&&n===4?'Питание от F25 7.5 A':'Не подключено согласно CV20-3']);
    d.sensors.push(ecuCard(name,'Kia ETM CV20-3 · '+code,en,g));
   }
 }
 // Generator FR numbered in Kia CV20-4, multiple auxiliary branches.
 if(id<=455008&&!d.sensors.some(s=>s.name==='Генератор CHG06'))d.sensors.push(ecuCard('Генератор CHG06','Kia ETM CV20-4',[[1,null,'Не используется по CV20-4'],[2,null,'Цепь индикации зарядки, I/P F29 10 A'],[3,'A/14','FR']],tgeo('KET_090IIWP_03F_GR_3',89,'oval',[[3,2,1]])));
 if(id>=455009){d.assignments['K/86']='LIN · SD313-15 обозначает датчик уровня масла, CV20-17 — датчик АКБ; сверить вариант жгута';}
 d.note+=' Аудит CV: для совпадающих точных кодов корпуса проверены рисунки Tucson LM 2010 CV-17…25 и заводской перечень Kia CV20; добавлены подходящие защёлки и форма. Электрические связи взяты только из документа именно Sportage.';
 sources(d,'Kia Sportage ETM — идентификаторы колодок CV20',kiaETM);sources(d,'Hyundai Tucson LM ETM — чертежи совпадающих кодов корпусов (CV-17…25)',tus+'#page=88');
}
})();
// Sportage SL 2.0 T-GDI, individual factory sensor circuit drawings, CHTG-AG/BG.
(()=>{
const base='https://sl.kispmanual.com/images/books/482/';
const geo=(code,fig,shape,rows,tab='top',pinRound=true)=>({shape,rows,tab,pinRound,view:'harness',label:code+' · заводской торец колодки жгута',source:base+'stff110'+fig+'n.gif'});
const rules=[
 [/^ДАД\/ДТВВ$/,geo('CHTG25-1',10,'wide',[[4,3,2,1]])],
 [/^ДАД №2$/,geo('CHTG25-2',10,'wide',[[4,3,2,1]])],
 [/^ДТОЖ$/,geo('CHTG11',12,'compact',[[2,1],[4,3]])],
 [/^ДПРВ впуск$/,geo('CHTG13-1',14,'oval',[[3,2,1]])],
 [/^ДПРВ выпуск$/,geo('CHTG13-2',14,'oval',[[3,2,1]])],
 [/^ДПКВ$/,geo('CHTG14',13,'rect',[[3,2,1]])],
 [/^Датчик детонации$/,geo('CHTG23',15,'oval',[[2,1]])],
 [/^Широкополосный ДК/,geo('CHTG08',17,'oval',[[3,2,1],[6,5,4]],'top',false)],
 [/^ДК после/,geo('E35',17,'compact',[[1,2],[3,4]],null)],
 [/^Датчик давления рампы$/,geo('CHTG40',18,'rect',[[3,2,1]],'top',false)],
 [/^Датчик температуры масла CVVT$/,geo('CHTG28',19,'rect',[[2,1]],null)],
 [/^Педаль акселератора$/,geo('E17',20,'oval',[[6,5,4,3,2,1]])],
 [/^Датчик давления в баке/,geo('F09',21,'rect',[[3,2,1]])],
 [/^Форсунка GDI /,geo('CHTG26-1…4',22,'oval',[[2,1]],'top',false)],
 [/^Клапан продувки адсорбера$/,geo('CHTG21',23,'oval',[[2,1]])],
 [/^Клапан CVVT впуск$/,geo('CHTG05-1',24,'oval',[[2,1]])],
 [/^Клапан CVVT выпуск$/,geo('CHTG05-2',24,'oval',[[2,1]])],
 [/^Регулятор давления топлива$/,geo('CHTG38',25,'oval',[[2,1]],null)],
 [/^Клапан RCV$/,geo('CHTG29',26,'rect',[[2,1]],null)],
 [/^Клапан CCV$/,geo('F31',27,'oval',[[2,1]])],
 [/^Электропривод wastegate/,geo('CHTG39',34,'oval',[[3,2,1],[6,5,4]])],
 [/^Дроссель$/,geo('CHTG12',9,'oval',[[3,2,1,null],[null,6,5,4]])],
];
for(const id of [455016,455017]){
 const d=ecuProfiles.get(id);if(!d)continue;
 for(const s of d.sensors){
  const found=rules.find(([re])=>re.test(s.name));if(found)s.geometry=found[1];
  if(s.name==='ДАД/ДТВВ'){
   // The OEM main circuit and ECU terminal summary agree (3→AG59 signal IAT,4→AG61 ground),
   // the individual MAP/IAT diagrams interchange sensor function and contact numbers. Keep conflicting links inactive.
   s.links['3']=[null,'Противоречие заводских схем: общий ECM stff11006 — AG59 IAT; индивидуальная stff11010 — AG59 масса. Проверить жгут'];
   s.links['4']=[null,'Противоречие заводских схем: общий ECM stff11006 — AG61 масса; индивидуальная stff11010 — AG61 IAT. Проверить жгут'];
   s.title+=' · спорные 3/4 — связи не активированы';
  }
  if(s.name==='ДАД №2')s.links['3']=[null,'Не подключено согласно stff11010'];
  if(s.name==='ДТОЖ')s.links['2']=[null,'Не подключено согласно stff11012'];
  if(s.name.startsWith('Электропривод wastegate'))s.links['2']=[null,'Не подключено согласно stff11034'];
  if(s.name==='Клапан RCV'){
   s.links['1']=[null,'Противоречие: рисунок RCV и общая схема — BG72, таблица — питание'];
   s.links['2']=[null,'Противоречие: рисунок RCV и общая схема — питание, таблица — BG72'];
   s.title+=' · номера спорные, связь не активирована';
  }
 }
 d.sources.push(['Индивидуальные схемы CHTG25-1/2 (обнаружено противоречие)',base+'stff11010n.gif'],['RCV — расхождение таблицы и рисунка',base+'stff11026n.gif']);
 d.note+=' По индивидуальным сервисным схемам CHTG-AG/BG уточнены торцы и фиксаторы датчиков. В MAP/IAT №1 и RCV таблицы противоречат общей схеме; спорные ответные контакты отключены до сверки реального жгута.';
}
})();
// Hyundai Solaris I RB — its own OEM component pages, not borrowed from Rio.
(()=>{
const d=ecuProfiles.get(450301);if(!d)return;
const base='https://carmanuals.ru/imag/hyundai-solaris/hyundai-solaris-';
const geo=(fig,shape,rows,tab='top',pinRound=true)=>({shape,rows,tab,pinRound,view:'harness',label:'Заводской торец колодки жгута Solaris RB',source:base+fig+'.gif'});
const q=(prefix,num)=>prefix+'-principialnaya-elektricheskaya-shema-'+num;
const spec=[
 [/^MAP \/ IAT$/,geo(q(4,99),'wide',[[4,3,2,1]])],
 [/^Датчик температуры ОЖ$/,geo(q(3,9),'compact',[[3,2,1]])],
 [/^Датчик распредвала$/,geo(q(3,14),'trapezoid',[[3,2,1]])],
 [/^Датчик коленвала$/,geo(q(3,30),'trapezoid',[[2,1]])],
 [/^Датчик детонации$/,geo(q(3,19),'trapezoid',[[2,1]],'top',false)],
 [/^ДК до катализатора$/,geo(q(4,35),'compact',[[2,1],[4,3]])],
 [/^ДК после катализатора$/,geo(q(4,35),'oval',[[2,1],[4,3]])],
 [/^Педаль акселератора$/,geo(q(3,46),'wide',[[6,5,4,3,2,1]])],
 [/^Дроссельная заслонка$/,geo(q(5,25),'oval',[[3,2,1,null],[null,6,5,4]])],
 [/^Форсунка /,geo(q(3,43),'compact',[[2,1]])],
 [/^Клапан продувки адсорбера$/,geo(q(3,39),'compact',[[2,1]],'top',false)],
 [/^Клапан CVVT$/,geo(q(3,50),'oval',[[2,1]])]
];
for(const s of d.sensors){
 const f=spec.find(([re])=>re.test(s.name));if(f)s.geometry=f[1];
 if(s.name==='Датчик температуры ОЖ')s.links['2']=[null,'Не подключено по EGG11'];
}
d.sources.push(['Solaris RB — индивидуальная заводская схема APS',base+q(3,46)+'.gif'],['Solaris RB — индивидуальная схема ETC',base+q(5,25)+'.gif']);
d.note+=' Заводские индивидуальные рисунки Solaris RB подтверждают собственную распиновку EGG44 и торцы 15 колодок; защёлки показаны по рисункам.';
})();
// D4HA High Power 2013, specific GSW SD313-62 overall circuit map (not 2010 standard map).
(()=>{
const d=ecuProfiles.get(455013);if(!d)return;
const pic='https://imgv2-1-f.scribdassets.com/img/document/1038358722/original/866ca7b258/1?v=1';
const title='GSW SD313-62 · нумерация по заводской схеме High Power';
const s=(name,old,entries,g=null)=>{const a=ecuCard(name,title,entries.map(([key,pin,label])=>[key,pin,label||(pin?d.assignments[pin]:'Не используется по схеме')]),g);const i=d.sensors.findIndex(x=>x.name===old);if(i>=0)d.sensors[i]=a;else d.sensors.push(a)};
const A=n=>'A/'+n,K=n=>'K/'+n;
[[46,31],[2,17],[1,16],[47,32]].forEach((v,i)=>s('Форсунка '+(i+1)+' CRD24-'+(i+1)+'H','Форсунка '+(i+1),[[1,A(v[0])],[2,A(v[1])]]));
s('Педаль акселератора CRD44','Педаль акселератора',[[1,K(15)],[2,K(53)],[3,K(54)],[4,K(13)],[5,K(74)],[6,K(8)]]);
s('Датчик давления рампы CRD82','Датчик давления рампы',[[1,A(25)],[2,A(40)],[3,A(12)]]);
s('ДПРВ CRD13','ДПРВ',[[1,A(25)],[2,A(44)],[3,A(38)]]);
s('ДПКВ CRD14','ДПКВ',[[1,A(51)],[2,K(40)],[3,null,'Питание по схеме']]);
s('Датчик давления A/C CRD29','Датчик давления A/C',[[1,A(53)],[2,A(57)],[3,K(17)]]);
s('ДТОЖ CRD11','',[[1,A(43)],[3,null,'Масса по схеме']]);
s('Выключатель нейтрали CRD80 · МКП','',[[1,K(83)],[2,null,'Масса']]);
s('Выключатель сцепления CRD36 · МКП','',[[1,null,'Масса'],[2,K(44)]]);
s('Датчик воды в топливе CRD78','',[[1,null,'Питание по схеме'],[2,K(88)],[3,null,'Масса']]);
s('Датчик температуры воздуха CRD57','',[[1,A(51)],[2,K(75)]]);
s('Температура выхлопа CRD77','',[[1,K(9)],[2,A(51)]]);
s('Датчик температуры топлива CRD85','',[[1,A(42)],[2,A(51)]]);
d.note+=' По оригинальному рисунку SD313-62 уточнены ответные контакты форсунок H, педали, датчиков рампы, давления A/C, CMP/CKP, температуры и выключателей; форма High Power не переносилась с обычного D4HA.';
d.sources.push(['GSW SD313-62 — индивидуальные номера ответных контактов High Power',pic]);
})();
// QBR 2016 CV20-8: specific late E125/E129/E124-4 part identifiers; exact cross-housing drawing.
(()=>{
const d=ecuProfiles.get(450306);if(!d)return;
const cv='https://www.scribd.com/document/870553267/Manual-Kia-Etm-Rio-Qbr-7';
const tus='https://www.jdmfsm.info/Auto/Other/Hyundai/Tucson/2010%20Tucson%20LM%20Electrical%20Troubleshooting%20Manual%20%28excerpts%29.pdf';
const spec={'E125':['AMP_JPT_04F_B_BOSCH · 1898000823AS',92,'wide',[[4,3,2,1]]],'E129':['KET_040WP_03F_B',93,'oval',[[3,2,1]]],'E124-4':['KUM_NDWP_02F_B · 1898004015AS',92,'compact',[[2,1]]]};
for(const s of d.sensors){
 const key=Object.keys(spec).find(x=>s.name.endsWith(x));if(!key)continue;
 const [part,page,shape,rows]=spec[key];
 s.geometry={shape,rows,tab:'top',pinRound:true,view:'harness',label:part+' · CV20-8 QBR, точный код корпуса',source:tus+'#page='+page};
}
d.sources.push(['Kia Rio QBR 2016 CV20-8: E125,E129,E124-4',cv],['Tucson LM CV-21/22: совпадающие корпуса',tus+'#page=92']);
d.note+=' Заводской перечень Kia Rio QBR CV20-8 подтвердил точные коды корпусов E125, E129 и E124-4; защёлки сверены с рисунками тех же корпусов.';
})();
