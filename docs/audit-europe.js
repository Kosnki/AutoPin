// AutoPin: isolated Europe audit. Electrical assignments unchanged unless separately sourced below.
(()=>{
const ab='https://abrites.com/contentmedia/download/ecu-programming-tool-user-manual#page=';
const weixy='https://www.auto-chips.com/u_file/2410/03/file/Mercedes-BenzFullTestPlatformProProductManualV10.pdf#page=7';
const vagPrins='https://www.prinsautogas.com/sites/default/files/media/members/technical-system-info/vsi-2-di/vsi-2-di%20semi-dedicated%20iv/VAG%202.0%20CAWA_B%20-%20CCTA%20-%20CCZ_A_B_C_D%202618700%20VSI-2.0%20di.pdf#page=17';
const r=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
function geometry(d,small,large,ns,nl,source,extra,labelBig,labelSmall){
 // Abrites and WEIXY ECU male views: large power terminals in three pairs; centre gap between small rows.
 const S=n=>small+'/'+n,L=n=>large+'/'+n;
 const sr=[ns*3+1,ns*2+1,ns+1,1].map(a=>r(a,a+ns-1).map(S));
 const lr=[nl*3+7,nl*2+7,nl+7,7].map(a=>r(a,a+nl-1).map(L));
 const sc=sr.flatMap((row,i)=>row.map((a,j)=>[a,[1,3,7,9][i],j+1,2,1]));
 const lc=lr.flatMap((row,i)=>row.map((a,j)=>[a,[1,3,7,9][i],j+6,2,1]));
 for(const [a,y,x] of [[5,1,1],[6,1,3],[3,5,1],[4,5,3],[1,9,1],[2,9,3]])lc.push([L(a),y,x,2,2]);
 const groups=[{label:labelSmall||small,rows:sr,physical:{cols:ns,lines:10,height:5,cells:sc}},{label:labelBig||large,rows:[...lr,r(1,6).map(L)],physical:{cols:nl+5,lines:10,height:5,cells:lc}}];
 const a=groups.flatMap(g=>g.rows.flat());if(a.length!==d.addresses.length||a.some(k=>!d.addresses.includes(k)))throw Error('Europe geometry address mismatch '+d.id);
 Object.assign(d,{groups,numberOnly:false,sideUnconfirmed:false,view:'component',faceLabel:'Торец ЭБУ · нумерованный чертёж производителя'});
 d.sources=[...(d.sources||[]),['Нумерованный торец (только геометрия)',source],...(extra||[])];
 d.note=(d.note||'')+' Уточнение аудита: геометрия ЭБУ подтверждена отдельно, сторона штырей; защёлка жгута не установлена.';
}
const vag=(id,small,large,source,extra)=>geometry(ecuProfiles.get(id),small,large,15,22,source,extra);
vag(451210,'T60','T94',ab+'102',[['Alientech: Passat B7 CDAA/CDAB MED17.5.2','https://alientech-japan.com/wordpress/wp-content/uploads/2017/03/Supported-Vehicle-List.pdf#page=114'],['VW Passat B7 · руководство обслуживания','https://www.ifixit.com/Document/U1jQEMsIi4O2ZGNd/VW-Passat-B7-maintenance-eng.pdf']]);
for(const id of [451211,451242,451243,451400])vag(id,'T60','T94',ab+'106',[['Prins · точное применение CAWA/B, CCTA, CCZ A/B/C/D',vagPrins]]);
vag(451806,'T60a','T94a',ab+'103',[['Bosch · Octavia 1Z 90 кВт 2008–2013 MED17.5.5','https://www.bosch-repair-service.com/en/engine-control-unit/bosch/med17-5-5-0261s04393001/']]);
vag(451807,'T60a','T94a',ab+'106',[['Octavia BZB 1Z0907115J MED17.5 · фактический ECU','https://www.dyno-chiptuningfiles.com/original-ecu-files-database/bosch-med175-379030/']]);
vag(451809,'T60a','T94a',ab+'66',[['Alientech · 2010 Octavia CFHC EDC17C46','https://alientech-japan.com/wp/wp-content/uploads/2017/03/Supported-Vehicle-List.pdf#page=100']]);
// Mercedes uses 96 regular cavities left and 58 mixed on right.
geometry(ecuProfiles.get(451004),'M','F',24,13,weixy,[['Mercedes WIS: M271 KE / SIM271KE2.0','https://emdi.app/bg/documents/gf0761p000112cw']],'Разъём F · 58','Разъём M · 96');
// W221: independent exact ECU family sources, render common verified 154-face arrangement.
// Existing W221 rendering did not mirror the order of the two banks on harness side.
const w221Sources=new Map([
 [221156,['https://charm.li/Mercedes%20Benz/2008/CL%20550%20%28216.371%29%20V8-5.5L%20%28273.961%29/Repair%20and%20Diagnosis/Technical%20Service%20Bulletins/All%20Technical%20Service%20Bulletins/Computers%2FControls%20-%20ME%20%209.7%20Control%20Unit%20Software%20Info./','https://www.auto-chips.com/u_file/2410/08/file/BENZProtesterproductmanual.pdf#page=8']],
 [221278,[ab+'106',ab+'107',ab+'108']],
 [221157,[ab+'106',ab+'107',ab+'108']],
 [221642,['https://www.bosch-repair-service.com/en/engine-control-unit/bosch/edc17cp46-0281016656001/',ab+'49']],
 [221272,['https://www.bosch-repair-service.com/en/engine-control-unit/bosch/me17-7-0261s06836001/',ab+'84']]
]);
for(const [id,refs] of w221Sources){const d=w221Profiles.get(id);d.geometry='me97';d.auditFace=true;d.sources=[...d.sources,...refs]}
const oldW221Draw=drawW221;
drawW221=function(){const d=w221Active;if(!d?.auditFace&&!['me97','me272'].includes(d?.geometry))return oldW221Draw();
 const shell=$('.shell'),bar=$('#banks');bar.replaceChildren();
 addEl(bar,'small','Торец ЭБУ · '+(ecu?'штырьки':'коса · зеркально')+' · защёлка жгута не подтверждена').className='w221-guide';
 shell.className='shell w221-shell';shell.style.maxWidth='';shell.replaceChildren();
 for(const [bank,n] of ecu?d.banks:[...d.banks].reverse()){
  const block=addEl(shell,'div','');block.className='w221-bank';
  addEl(block,'small',bank+' · '+n).className='w221-bank-label';
  const inner=addEl(block,'div','');inner.className='w221-body';
  const grid=addEl(inner,'div','');grid.className='w221-grid';const cols=bank==='F'?17:24;
  grid.style.gridTemplateColumns='repeat('+cols+',minmax(0,1fr))';grid.style.gridTemplateRows='repeat(10,minmax(0,1fr))';
  const pin=(j,c,row,span=1)=>w221Button(grid,bank+j,ecu?c:cols-c-span+2,row,span,2);
  if(bank==='F'){for(let j=7;j<=58;j++){const row=Math.floor((j-7)/13);pin(j,(j-7)%13+5,[9,7,3,1][row])}for(const [j,row,c] of [[5,1,1],[6,1,3],[3,5,1],[4,5,3],[1,9,1],[2,9,3]])pin(j,c,row,2)}
  else for(let j=1;j<=96;j++)pin(j,(j-1)%24+1,[9,7,3,1][Math.floor((j-1)/24)])
 }
};
// Confirmed AEB 8-pin harness view, factory diagnostics N24-018? (direct figure inspected).
const aeb=ecuProfiles.get(451200);
const aebTh=aeb.sensors.find(s=>s.name==='Дроссельный узел J338');
aebTh.geometry={shape:'oval',rows:[[2,4,6,8],[1,3,5,7]],source:'https://charm.li/images/IMP66Q313/euro590/84679071/',view:'harness',label:'Торец колодки AEB по заводскому рисунку · защёлка отдельно не установлена'};
aeb.sources=[...(aeb.sources||[]),['VW AEB · проверка дросселя и торец 8 контактов',aebTh.geometry.source]];
// Factory CCTA test chart, T60/27,59,13, independently matches intermediate T6bu/1,2,3 in Passat 140/10.
const g336='https://charm.li/Volkswagen/2009/GTI%20%281K1%29%20L4-2.0L%20Turbo%20%28CCTA%29/Repair%20and%20Diagnosis/Powertrain%20Management/Computers%20and%20Control%20Systems/Testing%20and%20Inspection/Component%20Tests%20and%20General%20Diagnostics/Intake%20Manifold%20Runner%20Position%20Sensor%2C%20Checking/';
const g336Face='https://charm.li/images/IMP67Q313/euro640/227466124/';
const g336Table='https://charm.li/images/IMP67Q313/euro640/236796433/';
for(const id of [451242,451243]){
 const d=ecuProfiles.get(id),s=d.sensors.find(s=>s.title.startsWith('T3be'));
 s.links['1']=['T60/27','Опорное питание, через T6bu/1'];s.links['2']=['T60/59','Сигнал положения заслонок, через T6bu/2'];
 s.title='T3be · 140/10 · номера уточнены заводской таблицей CCTA';
 d.assignments['T60/27']='G336 · опорное питание через T6bu/1';d.assignments['T60/59']='G336 · сигнал через T6bu/2';
 d.note+=' Повтор T3be/1 на 140/10 разрешён по таблице проверки CCTA и цепям T6bu/1–3.';
 s.geometry={shape:'oval',rows:[[1,2,3]],tab:'top',source:g336Face,view:'harness',label:'VW N24-1648 · вид на гнёзда'};
 d.sources.push(['G336 CCTA · заводская таблица проверки',g336],['G336 · таблица T60/27,59,13',g336Table]);
}
const tiguan=ecuProfiles.get(451400);const tg=tiguan.sensors.find(s=>s.name==='Потенциометр заслонок G336');
if(tg&&tg.links['1']?.[0]==='T60/27'&&tg.links['2']?.[0]==='T60/59')tg.geometry={shape:'oval',rows:[[1,2,3]],tab:'top',source:g336Face,view:'harness',label:'VW N24-1648 · вид на гнёзда'};

// AEB exact staggered terminal-side drawing AD42344 (Autodata print p758), also shows wire-side mirror.
const autoAEB='https://cdn.hackaday.io/files/403741727361216/volkswagen_bosch-motronic_mp9.0_ecu_pindata.pdf#page=40';
const T80=n=>'T80/'+n;
const aebSmall=[r(74,80).reverse(),r(67,73).reverse(),r(60,66).reverse(),r(53,59).reverse()];
const aebBig=[r(41,52).reverse(),[...r(29,40).reverse(),28,27],r(15,26).reverse(),[...r(3,14).reverse(),2,1]];
const cellsSmall=aebSmall.flatMap((row,i)=>row.map((n,j)=>[T80(n),i+1,2*j+1+i%2,1,2]));
const cellsBig=aebBig.flatMap((row,i)=>row.map((n,j)=>[T80(n),i+1,j<12?2*j+1+i%2:27+2*(j-12),1,2]));
aeb.groups=[{label:'T80 · 28',rows:aebSmall.map(row=>row.map(T80)),physical:{cols:15,lines:4,height:4,cells:cellsSmall}},{label:'T80 · 52',rows:aebBig.map(row=>row.map(T80)),physical:{cols:30,lines:4,height:4,cells:cellsBig}}];
Object.assign(aeb,{numberOnly:false,view:'harness',sideUnconfirmed:false,faceLabel:'Коса · точный торец AD42344'});
aeb.sources.push(['Autodata · Passat AEB/ADR 1996–99, торцы AD42344/AD42345',autoAEB]);
aeb.note+=' Точный торец колодок подтверждён рисунком AD42344; защёлка жгута не указана.';
// Factory W124 diagnostic sockets: actual pin-face, with independent 16-pole vs 38-pole identification.
const dia16='https://www.500eboard.co/forums/misc/Manuals/Servicev3.2/W124/w124CD1/Program/ETM/data_link.pdf#page=1';
const dia38='https://www.w124performance.com/docs/mb/W124/400E-500E_Intro_to_Service.pdf#page=63';
const dia9='https://www.w124performance.com/docs/mb/diagnostics/DTC_Baum_Generic_Code_List_2001.pdf#page=13';
const p16=[[1,16,16],[3,29,16],[2,16,30],[4,29,30],...r(5,16).map((n,i)=>[n,43+(i%4)*15,16+Math.floor(i/4)*34])];
const p38=[];for(const [a,b,y,offset] of [[1,3,14,0],[4,9,25,0],[10,16,37,0],[17,19,49,-18],[20,22,49,18],[23,29,62,0],[30,35,73,0],[36,38,86,0]]){const nums=r(a,b);for(let i=0;i<nums.length;i++)p38.push([nums[i],50+(i-(nums.length-1)/2)*11+offset,y])}
const p9=[[1,15,51],[2,22,32],[3,37,17],[4,63,17],[5,78,32],[6,85,51],[7,68,80],[8,50,84],[9,32,80]];
for(const [id,d] of w124Profiles){
 for(const s of d.sensors){
  if(s.geometry||!['X11','X11/4'].includes(s.title)||!/диагност/i.test(s.name))continue;
  const type=s.title==='X11'?9:[1241191,1241192].includes(id)?38:16;
  const pts=type===9?p9:type===38?p38:p16;const source=type===9?dia9:type===38?dia38:dia16;
  s.geometry={shape:type===16?'compact':'round',rows:[pts.map(p=>String(p[0]))],points:pts,diagnostic:type,source,label:'Заводской торец диагностической розетки '+type+' контактов; остальные цепи не показаны'};
  d.sources=[...(d.sources||[]),['Диагностическая розетка '+type+' контактов',source]];
 }
}
const oldW124Render=renderW124;
renderW124=function(){
 oldW124Render();const g=current?.geometry;if(!g?.diagnostic)return;
 const face=$('aside .w124-sensor');if(!face)return;
 face.replaceChildren();face.style.width=g.diagnostic===38?'min(95%,30vh)':'min(95%,28vh)';face.style.aspectRatio=g.diagnostic===16?'1.4':'1';face.style.height='auto';
 if(g.diagnostic===16)face.style.clipPath=mate?'polygon(0 0,100% 0,100% 47%,67% 47%,67% 100%,0 100%)':'polygon(0 0,100% 0,100% 100%,33% 100%,33% 47%,0 47%)';
 for(const [n,x,y] of g.points){
  const k=String(n),b=addEl(face,'button',k,()=>choose(current,k));b.style.position='absolute';b.style.left=(mate?100-x:x)+'%';b.style.top=y+'%';b.style.transform='translate(-50%,-50%)';b.style.width=g.diagnostic===38?'9%':'13%';b.style.height=g.diagnostic===38?'9%':'13%';b.style.borderRadius='50%';b.style.fontSize=g.diagnostic===38?'clamp(7px,2.4vh,12px)':'clamp(9px,2.9vh,15px)';b.className=k===String(key)?'on':typeof current.links[k]?.[0]==='number'?'':'off';b.disabled=!current.links[k];b.setAttribute('aria-label','Контакт '+k+' · '+(current.links[k]?.[1]||'Назначение не подтверждено'));
 }
 const btn=$('#mate');if(btn)btn.textContent=mate?'Штекер ⇄':'Гнездо ⇄';
};

// AEB exact factory drawings N24-0433 (harness), A24-0090 (injectors).
const ectFace='https://charm.li/images/IMP66Q313/euro590/179895316/';
aeb.sensors.find(s=>s.name==='ДТОЖ G62/G2').geometry={shape:'square',rows:[[2,1],[4,3]],tab:'right',source:ectFace,view:'harness',label:'VW N24-0433 · квадратный корпус'};
const injFace='https://charm.li/images/IMP66Q313/euro590/514795306/';
for(const s of aeb.sensors.filter(s=>/^Форсунка [1-4]$/.test(s.name)))s.geometry={shape:'compact',rows:[[1,2]],tab:'top',source:injFace,view:'harness',label:'VW A24-0090 · вид на гнёзда'};
aeb.sources.push(['G62 AEB · проверка, торец',ectFace],['AEB · форсунки, торец',injFace]);
// W203: SIM4LKE (not early SIM4LE), tool maker diagram uses own bank names; WIS calls 58 = 1, 96 = 2.
geometry(ecuProfiles.get(451001),'2','1',24,13,'https://forobd2tool.com/wp-content/download/MB%20Key%20OBD2/mb-key-obd2-key-programmer-user-manual.pdf#page=60',[['Alientech · 2005 M271.948 SIM4LKE','https://www.tuned2race.com/wp-content/uploads/2018/11/Kess-and-KTag-list.pdf#page=477']],'Разъём 1 · 58','Разъём 2 · 96');
// 68-position MSA15 body, direct face view with pin ends of three rows marked (secondary source, geometry only).
const msa=ecuProfiles.get(451246),T68=n=>'T68/'+n;
msa.groups=[{label:'T68',rows:[r(46,68).map(T68),r(24,45).map(T68),r(1,23).map(T68)]}];
Object.assign(msa,{numberOnly:false,view:'component',sideUnconfirmed:false,faceLabel:'Торец MSA15/12, 3 ряда · фиксация не подтверждена'});
msa.sources=[...(msa.sources||[]),['MSA15/12 · торец блока (расположение крайних контактов, геометрия)','https://pics.tdiclub.com/members/tdiNAPKIN/TDI-Tuning.pdf#page=3'],['Подтверждение MSA15 AFN с T68','https://community.dieselschrauber.org/en/viewtopic.php?t=3163']];
msa.note+=' Для 68-контактного MSA15 показаны три ряда по схеме расположения, защёлка не установлена.';
// Fix actual X11/4 38 middle split, leave central key clear.
for(const p of p38)if(p[0]>=17&&p[0]<=19)p[1]-=10;else if(p[0]>=20&&p[0]<=22)p[1]+=10;

// Passat AWM is factory ME7.5 121; exact matching 81+40 keyed header verified by ME7.5 bench diagram and VAG factory end views of common header.
const awm=ecuProfiles.get(451240),T121=n=>'T121/'+n;
const awmR1=[r(6,24).reverse(),r(25,43).reverse(),r(44,62).reverse(),r(63,81).reverse()];
const awmR2=[r(106,113),r(98,105),r(90,97),r(82,89)];
const awmC1=awmR1.flatMap((row,i)=>row.map((n,j)=>[T121(n),[1,3,7,9][i],7+j,2,1]));
for(const [n,y,x] of [[4,1,1],[5,1,5],[3,5,3],[1,9,1],[2,9,5]])awmC1.push([T121(n),y,x,2,2]);
const awmC2=awmR2.flatMap((row,i)=>row.map((n,j)=>[T121(n),[1,3,7,9][i],j+1,2,1]));
for(const [n,y,x] of [[119,1,10],[120,1,14],[121,1,18],[117,5,12],[118,5,16],[114,9,10],[115,9,14],[116,9,18]])awmC2.push([T121(n),y,x,2,2]);
awm.groups=[{label:'T81 · T121/1–81',rows:[...awmR1,r(1,5)].map(row=>row.map(T121)),physical:{cols:25,lines:10,height:5,cells:awmC1}},{label:'T40 · T121/82–121',rows:[...awmR2,r(114,121)].map(row=>row.map(T121)),physical:{cols:19,lines:10,height:5,cells:awmC2}}];
Object.assign(awm,{numberOnly:false,sideUnconfirmed:false,view:'component',faceLabel:'Торец общего VAG 121-pin · ME7.5'});
awm.sources=[...(awm.sources||[]),['VW factory: AWM Motronic ME7.5 121','https://workshop-manuals.com/volkswagen/passat/l4-1.8l_turbo_%28awm%29/powertrain_management/relays_and_modules_powertrain_management/relays_and_modules_computers_and_control_systems/engine_control_module/component_information/application_and_id/control_module_identification_and_equipment/page_4044/'],['ME7.5 common 81/40 face','https://ecupinouts.com/en/me75/'],['VAG OEM end view S97-4401 same 81/40 terminal design','https://www.originalanleitungen.de/mwdownloads/download/link/id/6257#page=5'],['Actual replacement 121-way ME7 header compatibility · rusEFI','https://wiki.rusefi.com/Hellen121VAG/']];
awm.note+=' Общий торец VAG 121 (81+40) подтверждён для ME7.5; положение фиксатора конкретной колодки AWM не проверено.';
// Stagger the middle row of the 68-way MSA header by half pitch, preserving stable numeric addresses.
msa.groups[0].physical={cols:46,lines:3,height:3,cells:msa.groups[0].rows.flatMap((row,i)=>row.map((n,j)=>[n,i+1,2*j+1+(i===1?1:0),1,2]))};

// Autodata AEB specific diagnostic table pp.758–760 resolves roles of existing MAF terminals, and identifies one further ECU-side circuit (remote terminal not established).
const mfa=aeb.sensors.find(s=>s.name==='ДМРВ G70');
mfa.links['2'][1]='Опорная масса расходомера · жёлтый';mfa.links['4'][1]='Сигнал расходомера · зелёный';
aeb.assignments['T80/12']='ДМРВ G70 · опорная масса';aeb.assignments['T80/13']='ДМРВ G70 · сигнал';
aeb.assignments['T80/19']='Цепь комбинации приборов (Autodata AD42344, стр. 759; номер ответного контакта не установлен)';
aeb.sources.push(['Autodata AEB/ADR · таблица цепей p759–760','https://cdn.hackaday.io/files/403741727361216/volkswagen_bosch-motronic_mp9.0_ecu_pindata.pdf#page=41']);
})();
