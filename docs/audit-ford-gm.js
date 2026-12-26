// Audit of factory connector faceviews; no geometry imported by name similarity.
(()=>{
const ford3='https://navody.ford-focus.cz/Ford_Focus_manualy/mk3/FF3_el_schemata.pdf';
const ford2='https://navody.ford-focus.cz/Ford_Focus_manualy/mk2/FF2_el_schemata_2007.pdf';
const ford9='https://navody.ford-focus.cz/Ford_Focus_manualy/mk2/FF2_el_schemata_2009.pdf';
const put=(ids,title,rows,shape,tab,source,pg,label,extra={})=>{
 for(const id of ids){const d=ecuProfiles.get(id),s=d?.sensors.find(s=>s.title===title);if(!s||s.geometry)continue;
 const keys=rows.flat().map(String);if(!Object.keys(s.links).every(k=>keys.includes(k)))throw Error(id+' '+title+' invalid geometry');
 s.geometry={shape,rows:rows.map(r=>r.map(k=>k===null?null:String(k))),tab,source:source+'#page='+pg,label,view:'harness',...extra};
 }
};
const f=(ids,title,rows,shape,tab,p,part,extra)=>put(ids,title,rows,shape,tab,ford3,p,'Ford C346 · '+part,extra);
f([450107,450108,450109,450110],'C2E901',[[1],[2],[3],[4],[5],[6]],'rounded','left',127,'6L2T-14A464-CA');
f([450107],'C2CA30',[[1],[2],[3],[4]],'rect','left',127,'3M5T-14489-RDA');
f([450107],'C2E904',[[1],[2],[3],[4]],'rect','left',127,'1L2T-14489-GB');
f([450107],'C2E903',[[2],[1]],'rect',null,127,'4S7T-14489-VAA · защёлка не установлена');
f([450107],'C1EN06',[[3],[2],[1]],'oval','right',127,'XW4T-14A624-AJB');
f([450107],'C1EC01-A',[[1,null],[null,4],[2,null]],'trapezoid','left',127,'3M5T-14A464-NCB',{points:[['1',45,23],['4',72,50],['2',45,77]]});
f([450107],'C1ET46-B',[[1]],'oval','left',98,'F65B-14A464-CA');
f([450109],'C1ET46-D',[[1],[2]],'oval','left',98,'6M5T-14A464-HBA');
f([450110],'C1ET46-C',[[1],[2]],'oval','left',98,'6M5T-14A464-HBA');
f([450109],'C1E825-D',[[1],[2],[3]],'oval','left',98,'6M5T-14A464-ACA');
f([450110],'C1E825',[[1],[2],[3]],'oval','left',98,'6M5T-14A464-ACA');
f([450109],'C1ET71A',[[1],[2],[3],[4]],'rounded','left',98,'AU5T-14A464-EA');
f([450110],'C1ET05',[[2],[1]],'oval','right',98,'6M5T-14A464-BBA');
for(let i=205;i<=208;i++)f([450110],'C1E'+i+'B',[[2],[1]],'rect','left',96,'97AG-14A464-KBA');

put([450111],'C592',[[1],[2]],'rounded','right',ford2,107,'Ford 1L2T-14A464-RSA');
put([450115],'C638/C639',[[2],[1]],'rounded','right',ford2,108,'Ford XW4T-14A464-EAA');
put([450115],'C639/C638',[[2],[1]],'rounded','right',ford2,108,'Ford XW4T-14A464-EAA');
// These two codes have separate alternatives; do not extend a C953 or C655 drawing to C958/C656.
put([450114],'C833',[[1],[2],[3],[4],[5],[6]],'oval','left',ford9,122,'Ford 6M5T-14A464-DFA');
put([450118],'C648',[[1],[2],[3],[4],[5],[6]],'oval','top',ford9,115,'Ford 3M5T-14A464-GFA');
for(const id of [450101,450102,450103,450104,450105,450106,450111,450112,450113,450114,450115,450116,450117]){
 const s=ecuProfiles.get(id)?.sensors.find(s=>s.title==='C648');if(s?.geometry&&JSON.stringify(s.geometry.rows)==='[["1"],["2"],["3"],["4"],["5"],["6"]]'){s.geometry.tab='top';s.geometry.label='Ford 3M5T-14A464-GFA'}
}
const ford10='https://navody.ford-focus.cz/Ford_Focus_manualy/mk2/FF2_el_schemata_2010.pdf';
put([450118],'C996',[[4],[3],[2],[1]],'rounded','left',ford10,124,'Ford 5W9T-14A464-AA');
put([450118],'C995',[[6,5],[4,3],[2,1]],'oval','left',ford10,124,'Ford 6G9T-14A464-XDA');

const gm=(id,title,rows,shape,tab,image,label)=>{
const s=ecuProfiles.get(id)?.sensors.find(s=>s.title===title);
if(!s||s.geometry)return;if(!Object.keys(s.links).every(k=>rows.flat().map(String).includes(k)))throw Error(id+' '+title);
s.geometry={rows:rows.map(r=>r.map(String)),shape,tab,view:'harness',source:'https://lemon.dogeware.me/images25/'+image+'/',label};
};
gm(450208,'K35 Ignition Coil Module',[['G','F','E','D','C','B','A']],'oval','top','GM2474734','GM PPI0000888 / 13355825');
gm(450210,'B107 Accelerator Pedal Position Sensor',[[1],[2],[3],[4],[5],[6]],'rounded','top','GM3401773','GM 13821248 / 13289880');
gm(450210,'Q13 Evaporative Emission Vent Solenoid Valve',[[1],[2]],'rounded','top','GM2422378','Molex MX150 34062-0028');

// Astra J: model/engine-specific GM service tests, not Cruze electrical clones.
const W='https://workshop-manuals.com/opel/astra-j/';
const rev=W+'body_systems/lighting/diagnostic_information_and_procedures/miscellaneous/reverse_lamps_malfunction_mt/';
const brake=W+'engine/cruise_control/other_information/dtc_p0572_or_p0573/';
const cool=W+'engine/engine_cooling/diagnostic_information_and_procedures/miscellaneous/dtc_p00b3_or_p00b4/';
const fuel=W+'driver_information_and_entertainment/displays_and_gauges/other_information/dtc_p0461-p0464/';
const oil=W+'driver_information_and_entertainment/displays_and_gauges/other_information/dtc_p0520/';
const therm=W+'engine/engine_cooling/diagnostic_information_and_procedures/miscellaneous/dtc_p0597-p0599/';
const starter=W+'engine/engine_electrical/other_information/dtc_p0615_p0616_or_p0617/';
const clutch=W+'transmission/transaxle/manual_transmission_f40-6/diagnostic_information_and_procedures/miscellaneous/dtc_p0806-p0808/';
const lddCkp=W+'engine/engine_control_and_fuel_system_1.4l_%28ldd_ldu_llu_luh_luj%29/other_information/dtc_p0335_or_p0336_ldd/';
const gnd='Масса кузова/двигателя', feed='Питание через предохранитель, точная колодка не подтверждена';
const add=(d,name,title,ents,source,logicalOnly=false)=>{
 const s=ecuCard(name,title,ents.map(([k,a,t])=>[k,a,t||(a?d.assignments[a]:null)]));if(logicalOnly)s.logicalOnly=true;d.sensors.push(s);d.sources.push([title,source]);return s;
};
for(const id of [454004,454005]){
 const d=ecuProfiles.get(id);
 add(d,'ДТОЖ B34B · радиатор','GM SI · P00B3/P00B4',[[1,'X1/53'],[2,'X1/46']],cool);
 add(d,'Датчик уровня топлива B46','GM SI · P0461–P0464 · датчик внутри модуля бака',[[1,'X1/52'],[2,'X1/38']],fuel);
 add(d,'Выключатель давления масла B37','GM SI · P0520',[[1,'X2/24']],oil);
 add(d,'Нагреватель термостата E41','GM SI · P0597–P0599 · тр. между X1/43 и E41/1',[[1,'X1/43'],[2,null,feed]],therm);
 add(d,'Реле стартера KR27','GM SI · P0615–P0617 · DIN, торец не установлен',[[85,'X1/29'],[86,null,gnd],[30,null,'АКБ'],[87,null,'Соленоид стартера M64']],starter,true);
 add(d,'Датчик положения педали сцепления B25B','GM SI · P0806–P0808 · только МКПП', [['A','X1/23'],['B','X1/56'],['C','X1/32']],clutch);
 add(d,'Выключатель заднего хода B16','GM SI · MT, лишь МКПП',[[1,'X1/28'],[2,null,gnd]],rev);
}
// LDD diagnostic explicitly reverses signal/ref at B26 compared with LDE.
const ldd=ecuProfiles.get(454005), ck=ldd.sensors.find(s=>s.name==='ДПКВ B26');
ck.links={'1':['X2/26',ldd.assignments['X2/26']],'2':['X2/45',ldd.assignments['X2/45']],'3':['X2/18',ldd.assignments['X2/18']]};
ck.title='GM SI · P0335/P0336 LDD · LDE отличается';ldd.sources.push(['LDD ДПКВ: 1 сигнал, 2 низкая опора, 3 5 В',lddCkp]);
// Same actual sensor OEM parts, not just same engine family: Astra J LDE and J300 LXV/2H0.
const lde=ecuProfiles.get(454004);
const epc='https://nemigaparts.com/es/cat_spares/epc/vauxhall/p10/p1/4/';
const cruzepc='https://nemigaparts.com/cat_spares/epc/chevrolet/kep/00/rp00-012/';
for(const [name,part,source] of [['ДПРВ впуск B23','55565708','92230983'],['ДПРВ выпуск B23','55565709','92230982']]){
 const s=lde.sensors.find(x=>x.name===name);s.geometry={rows:[['3','2','1']],shape:'oval',tab:'top',source:'https://vnx.su/avto/gm-tis-2005-2012/ru/documents_2012/cruze/sm-t/'+source+'.ru.html',view:'harness',label:'GM '+part+' · совпадение EPC Astra J/Cruze'};
}
lde.sources.push(['EPC Astra J LDE: ДПРВ 55565708/55565709',epc],['EPC Cruze LXV/2H0: те же ДПРВ',cruzepc]);
const luj=ecuProfiles.get(454006);
luj.assignments['X1/33']='Вход сигнала тормоза от BCM · Astra J LUJ P0572/P0573';
luj.sources.push(['LUJ вход тормоза X1/33, не датчик напрямую',brake]);
// Factory identifies X3/1 even though full X3 geometry is not established.
luj.groups.push({label:'X3 · только подтверждённый контакт',rows:[['X3/1']]});luj.addresses.push('X3/1');luj.n=luj.addresses.length;
const cat=catalog.find(c=>c[0]===luj.id);if(cat)cat[4]=luj.n;
luj.assignments['X3/1']='Выключатель заднего хода · МКПП · Astra J LUJ B16/1';
add(luj,'Выключатель заднего хода B16','GM SI · LUJ MT · точный X3/1',[[1,'X3/1'],[2,null,gnd]],rev);
luj.note=luj.note.replace('третья колодка и назначение прочих выводов по данному исполнению ещё не подтверждены','третья колодка X3: доказан только контакт 1 (МКПП), расположение и число мест не подтверждены; прочие выводы ещё не подтверждены');

// Cruze SI mistranslates the 2071 throttle 5V reference as door intrusion in the end-view table;
 // the same factory K20 X2/39 table provides the actual engine-circuit function.
const q38=ecuProfiles.get(450204).sensors.find(s=>s.title.startsWith('Q38 '));
q38.links['2']=['X2/39','Опорное питание 5 В · цепь 2071 · D-GN/YE; в таблице торца ошибочная подпись'];
const vvtSource={2010:'https://charm.li/images/DM14Q313/gm81/831628271/',2011:'https://charm.li/images/DM14Q313/gm81/791661953/',2012:'https://charm.li/images/DM14Q313/gm81/832687591/',2013:'https://charm.li/images/DM14Q313/gm81/790049287/',2014:'https://lemon.dogeware.me/images25/GM2760248/'};
const prevTahoeTables=tahoeTables;
tahoeTables=function(year){
 const t=prevTahoeTables(year);
 if(vvtSource[year]){
  t.tables[1].push([52,2199,'TN','Низкая опора клапана фаз VVT · X112/E · по схеме Tahoe 5.3 (несмотря на подпись 6.0 в общей таблице)']);
  delete t.excluded[125];
 }
 return t;
};
const prevTahoeSensors=tahoeSensors;
tahoeSensors=function(year,table){
 const cards=prevTahoeSensors(year,table);
 for(const p of cards){
  if(vvtSource[year]&&p.name==='Соленоид фаз VVT'){
   p.links['1']=[125,'Низкая опора · цепь 2199 TN · X112/E · X2/52'];p.links['2']=[89,'Управление · цепь 5284 PU · X112/D · X2/16'];p.title='CMP Actuator · по схеме и P0010; в таблице SI перепутаны номера цепей';
   p.geometry.note='Схема Tahoe 5.3, P0010 и цвета проводов подтверждают 1=2199 TN низкая опора, 2=5284 PU управление. В таблице торца SI номера цепей перепутаны; проверить литые номера и провода.';
  }
  if(vvtSource[year]&&p.name==='Жгут ДПРВ и VVT'){
   p.links['E']=[125,'Низкая опора VVT · цепь 2199 TN · X2/52'];p.source=vvtSource[year];
   p.title='Промежуточный стык X112 · точные связи по заводской схеме Tahoe 5.3';
  }
  if(year<=2008&&p.name==='Датчик уровня масла EOL'){
   const source=year===2007?'https://gm.saturn.team/Chevrolet/Tahoe___4WD/2007/87/10/6451/156630#tab15-1745641':'https://lemon.dogeware.me/Chevrolet/2008/Tahoe%20Base%2C%206.2%208/Repair%20and%20Diagnosis%20%28Single%20Page%29/Quick%20Lookups/Electrical%20Component%20Locations/Wiring%20Systems%20And%20Power%20Management%20-%20Component%20Connector%20End%20View%202%20Of%205/Engine%20Oil%20Level%20%28EOL%29%20Switch%20%28Early%20Production%29/';
   p.geometry={rows:[['A','B']],shape:'oval',gender:'F',tab:'top',source,note:'GM 12052641 / 12102747'};
   p.source=source;
  }
  if(year===2007&&p.name==='Выключатель стоп-сигнала'){
   p.source='https://gm.saturn.team/Chevrolet/Tahoe___4WD/2007/87/5/6361/52680#tab89-1706433';
   p.geometry={rows:[['D','C','B','A']],shape:'keyed',gender:'F',tab:'top',source:p.source,note:'GM 15466671 / 19149301'};
  }
 }
 return cards;
};
})();
