const w221Profiles=new Map(w221Records.map(p=>{
 const banks=p.geometry==='me97'?[['M',96],['F',58]]:p.geometry==='me272'?[['M',96],['F',58]]:p.geometry==='me275'?[['1.',9],['2.',24],['3.',52],['4.',40],['5.',9]]:p.geometry==='diesel'?[['M',96],['F',58]]:[['M',96],['F',58]];
 const addresses=[];for(const [b,n] of banks)for(let k=1;k<=n;k++)addresses.push(b+k);
 return [p.id,{...p,banks,addresses}];
}));
for(const [id,p] of w221Profiles){catalog.push([id,p.title,p.ctrl,p.part,p.addresses.length]);references[id]=p.sources[0]}
let w221Active=null
const w221Address=i=>w221Active?.addresses[i-1]||String(i)
const w221Fixed={
 'G3/5':{rows:[['2','1'],['3','4']],shape:'round'},
 'G3/6':{rows:[['2','1'],['3','4']],shape:'round'},
 'B4/3':{rows:[['3','2','1']],shape:'oval',tab:'top'},
 'B37':{rows:[['3','2','1'],['6','5','4']],shape:'oval'},
 'X26':{rows:[['5','6','7','8'],['1','2','3','4']],shape:'rounded',tab:'top'}
}
function loadW221(id){
 const p=w221Profiles.get(id);w221Active=p;unit='ЭБУ';count=p.addresses.length;
 for(const [code,name,mappings] of p.cards){
  const links={};
  for(const [k,a] of mappings){
   const i=p.addresses.indexOf(a)+1;
   if(i<1)continue;
   const fn=w221Role(p.id,a,code,k);const desc=(fn?fn+' · ':'')+name+' · '+code+' · контакт '+k
   links[k]=[i,desc];if(!pins[i])pins[i]=desc;else if(!pins[i].includes(code))pins[i]+=' / '+code;
  }
  let geometry=w221Geometry(p,code);
  if(geometry&&Object.keys(links).some(k=>!geometry.rows.flat().includes(k)))geometry=undefined
  if(Object.keys(links).length){w221Supplement(p.id,code,links);plugs.push({name,title:code,links,geometry,source:p.sources[/^(F|[45]\.)/.test(mappings[0]?.[1])?p.sources.length-1:p.sources.length===3&&['G3/4','G3/3','Y130','Y16/2','B11/4','B28/5','B28/6','B17/8'].includes(code)?1:0]});}
 }
}
function w221Button(grid,a,col,row,span=1,rspan=1){
 const i=w221Active.addresses.indexOf(a)+1;if(i<1)return;
 const b=addEl(grid,'button',a.replace(/^[MF]/,'').replace(/^[1-5]\./,''),()=>selectPin(i));b.id='p'+i;b.className=(pins[i]?'':'off')+(num===i?' on':'')
 b.style.gridColumn=col+' / span '+span;b.style.gridRow=row+' / span '+rspan;if(w221Active.geometry==='me97'&&/^F[1-6]$/.test(a))b.classList.add('w221-large')
 b.setAttribute('aria-label',a+' · '+(pins[i]||w221Missing(a)))
}
function drawW221(){
 const shell=$('.shell'),bar=$('#banks');bar.replaceChildren();
 const physical=['me97','me272','me275'].includes(w221Active.geometry)
 addEl(bar,'small',physical?(w221Active.geometry==='me272'?'Торец семейства ME9.7 · ':'Торец по WIS · ')+(ecu?'ЭБУ':'Коса · зеркально'):'Электрическая нумерация WIS · физический торец не подтверждён').className='w221-guide'
 shell.className='shell w221-shell'+(physical?'':' w221-logical');shell.style.maxWidth='';shell.replaceChildren()
 for(const [bank,n] of w221Active.banks){
  const block=addEl(shell,'div','');block.className='w221-bank';
  addEl(block,'small',bank.replace('.','')+' · '+n+(physical?'':' · логическая нумерация')).className='w221-bank-label'
  const inner=addEl(block,'div','');inner.className='w221-body'
  const grid=addEl(inner,'div','');grid.className='w221-grid';
  const cols=w221Active.geometry==='me275'?(n===9?3:n/4):physical&&bank==='F'?16:Math.ceil(n/4);grid.style.gridTemplateColumns='repeat('+cols+',minmax(0,1fr))';
  const c=x=>physical&&!ecu?cols+1-x:x;
  if(w221Active.geometry==='me275'){for(let j=1;j<=n;j++){const row=Math.floor((j-1)/cols)+1,pos=(j-1)%cols+1;w221Button(grid,bank+j,c(cols+1-pos),row)}}else if(physical&&bank==='F'){
   for(let j=7;j<=58;j++){let row=Math.floor((j-7)/13)+1,pos=(j-7)%13+1;w221Button(grid,bank+j,c(pos+3),5-row)}
   for(let j=1;j<=6;j++){let rr=3-Math.floor((j-1)/2);w221Button(grid,bank+j,c((j-1)%2+1),rr)}
  }else for(let j=1;j<=n;j++){let row=Math.floor((j-1)/cols)+1,pos=(j-1)%cols+1;w221Button(grid,bank+j,c(pos),physical?5-row:row)}
 }
}
function drawW221Side(side,p){
 addEl(side,'strong',p.name);addEl(side,'small',p.title)
 const g=p.geometry,face=addEl(side,'div','');face.className='plug w221-sensor '+(g?'w221-'+g.shape:'w221-numbers')
 if(g?.tab)addEl(face,'i','').className='w221-tab '+g.tab
 let rows=g?.rows||[Object.keys(p.links)];if(!g&&rows[0].length>7)rows=Array.from({length:Math.ceil(rows[0].length/7)},(_,i)=>rows[0].slice(i*7,i*7+7))
 for(const row of rows){const line=addEl(face,'div','');for(const k of g&&mate?[...row].reverse():row){const l=p.links[k],b=addEl(line,'button',k,l?()=>choose(p,k):undefined);b.className=k===key?'on':typeof l?.[0]==='number'?'':'off';if(!l)b.disabled=true;b.setAttribute('aria-label','Контакт '+k+' · '+(l?.[1]||'Связь с ЭБУ не указана'))}}
 if(g){const controls=addEl(side,'div','');controls.className='switches';addEl(controls,'button',mate?'Ответная часть ⇄':'Коса ⇄',flipMate).id='mate';addEl(controls,'small',g.tab?'Фиксатор '+(g.tab==='bottom'?'снизу':'сверху'):'Торец WIS · защёлка не подтверждена').className='guide'}
 else addEl(side,'small','Электрические номера WIS · форма / защёлка не подтверждены').className='guide'
 if(p.source){const a=addEl(side,'a','Источник WIS');a.href=p.source;a.className='w221-ref'}
 if(others.length>1){const branch=addEl(side,'div','');branch.className='branch';addEl(branch,'button','Ветвь '+(index+1)+' из '+others.length+' →',cycle)}
}
function renderW221(){
 const p=current,[n,t]=p?.links[key]||[],side=$('aside');$('main').classList.toggle('split',!!(p||num))
 for(let i=1;i<=count;i++){const b=$('#p'+i);if(b){b.classList.toggle('on',i===num);b.classList.toggle('off',!pins[i]&&i!==num)}}
 side.replaceChildren();$('#reset').hidden=false
 let title=num?(pins[num]||w221Missing(w221Address(num))):'Выбери контакт ЭБУ',desc=num?'ЭБУ '+w221Address(num):'Сверь двигатель, исполнение и номер блока.',badge=num?'ЭБУ '+w221Address(num):''
 if(p){drawW221Side(side,p);if(key){title=t||'Не указано';badge=num?'ЭБУ '+w221Address(num):p.name+' · '+key;desc=p.title+' / '+key+' ↔ '+(typeof n==='number'?'ЭБУ '+w221Address(n):n||'Не подтверждено')}else{title=p.name;desc='Выбери контакт справа'}}
 else if(num){addEl(side,'strong',w221Address(num));addEl(side,'small','Отдельный ответный контакт не подтверждён.')}
 $('#badge').textContent=badge;$('#info').replaceChildren();addEl($('#info'),'b',title);addEl($('#info'),'br','');addEl($('#info'),'small',desc)
}
function w221Missing(a){const m=a.match(/^([MF])(\d+)$/);return m&&w221Active.nc?.[m[1]]?.includes(+m[2])?'NC · не подключено по данной схеме':'Назначение не подтверждено'}
function w221Help(){
 panel.hidden=false;search.hidden=true;list.replaceChildren();addEl(list,'b',profile[1]+' · '+profile[2]);
 addEl(list,'p','Адреса заводской электросхемы Mercedes WIS. M — моторная колодка, F — автомобильная. Для ME2.7.2 применяются цифровые колодки. Серые выводы: нет подтверждённого назначения или NC по WIS. Не считать свободными без проверки документа по VIN.')
 addEl(list,'p','Ветви общих цепей питания/массы через соединительные муфты не означают, что ЭБУ подаёт питание. Указана только прослеженная часть схемы. Схемы США и международные различаются. При отсутствии торцевого чертежа показана электрическая нумерация, а не физическая форма. Не подавайте напряжение для проверки.')
 for(const url of w221Active.sources){const a=addEl(list,'a','Заводская схема WIS');a.href=url;a.style.display='block';a.style.color='var(--mint)'}
 list.scrollTop=0
}
function w221Geometry(p,code){
 const old=[221273,221156,221275,221272,221270].includes(p.id);
 if(old&&['G3/5','G3/6','X26'].includes(code))return w221Fixed[code];
 if(code==='B37')return w221Fixed.B37;
 if(code==='B4/3'&&p.id!==221642&&p.id!==221272&&p.id!==221270)return w221Fixed[code];
 if(code==='M4/7')return{rows:[['4','3'],['2','1']],shape:'rounded'};
 if(code==='Y58/4'&&old)return{rows:[['2','1']],shape:'oval'};
 if(code==='X30/21'&&old)return{rows:[['1','2','3']],shape:'rounded'};
 if(code==='X30/30'&&[221273,221275,221272,221156,221270].includes(p.id))return{rows:[['1','2','3']],shape:'rounded'};
 if(code==='N118 2'&&[221272,221642,221156].includes(p.id))return{rows:[['5','6','7','8'],['1','2','3','4']],shape:'rounded',tab:'bottom'};
}
const w221Froles={
 221273:'15:15;19:AIR;31:START;27:HR;2:31;4:31;6:31;3:87ME1;5:87;16:87;45:RV;57:AAV;43:EGS;24:−;9:SIG;22:+5V;17:EKP;23:PWG+;11:PWG2-0;50:PWG2-1;37:PWG1-1;10:PWG1-0;54:CAN E L;41:CAN E H;55:CAN C L;42:CAN C H;51:Crash',
 221156:'2:31;4:31;6:31;19:SLP;5:87;3:87;31:STR;27:HRL;16:30;45:AKF;43:LUES;15:15;8:EKP;17:PWM;10:SP1M;37:SP1S;23:USP1;50:SP2S;11:SP2M;41:CAN E H;54:CAN E L;55:CAN C L;42:CAN C H;57:AAV;22:+5V;24:SIG;9:−;52:Crash',
 221278:'44:STR+;15:15;27:HR;33:IS_SAM;16:30g;57:STR−;1:87;3:87;5:87;18:LUES;43:PV;11:+5V;25:SSP2;49:SSP2S;36:SP1S;24:SP1;2:31;4:31;6:31;42:CAN C H;55:CAN C L;54:CAN E L;41:CAN E H;17:EKPR;21:Crash;58:AKV;34:DST;10:+5V;23:M_Sensor;31:LKR',
 221642:'19:VSSAM;2:31;4:31;6:31;1:87/1;3:87/1;16:PERMBAT;15:15;8:STRTH;32:STRTL;27:MRLY;20:FAN;45:CACV;5:87/2;33:EMC2;17:EKP;42:CAN C H;55:CAN C L;54:CAN E L;41:CAN E H;12:+5V;47:APP2;23:APP2 ground;24:APP1 ground;34:APP1;22:EXTS3;21:GND;39:CAN I H;52:CAN I L;51:Crash',
 221272:'23:PWG+;11:PWG2-0;50:PWG2-1;37:PWG1-1;10:PWG1-0;2:31;4:31;6:31;17:EKP LAUF;43:EGS;32:RV;40:CAN I H;53:CAN I L;54:CAN E L;41:CAN E H;55:CAN C L;42:CAN C H;52:Crash;15:15;19:SLP;27:HR;3:87;5:87;16:UDB;31:50;30:TNA'
};
function w221Role(id,a,code,k){
 let bank=id===221157?221278:id;
 if(a.startsWith('F')&&w221Froles[bank]){
  const r=w221Froles[bank].split(';').map(e=>e.split(':')).find(([n])=>n===a.slice(1))?.[1];
  if(r==='31')return 'Масса (31)';if(r==='15')return 'Зажигание (15)';if(r==='30'||r==='30g'||r==='PERMBAT')return 'Питание '+r;if(r?.startsWith('87'))return 'Питание через главное реле '+r;if(r)return 'Цепь '+r;
 }
 if(code.startsWith('T1/'))return 'Управление зажиганием';
 if(code.startsWith('Y62y'))return 'Управление форсункой';
 if(code.startsWith('Y76y'))return 'Цепь форсунки';
 if(code.startsWith('B6/')&&k==='2')return 'Сигнал ДПРВ';
 if(code.startsWith('Y49/'))return 'Управление фазами ГРМ';
 if(code.startsWith('W34'))return 'Масса (31)';
 if(code.startsWith('G2'))return 'Управление генератором';
 if(code.startsWith('X30/'))return 'Шина CAN';
}
function w221Supplement(id,code,links){
 const add=(k,t)=>{if(!links[k])links[k]=['Цепь жгута, не вывод ЭБУ',t]};
 if(/^T1\/\d+$/.test(code)){
  if([221278,221157].includes(id)){add('1','Масса через Z6z2');add('2','Масса двигателя W11');add('3','Питание (87), через жгут')}
  else if([221273,221156,221272,221270].includes(id)){add('1','Питание (87), через жгут');add('2','Масса через соединительную муфту');add('3','Масса двигателя W11')}
 }
 if(code.startsWith('Y62y')){for(const k of ['1','2'])add(k,'Питание через цепь 87 жгута')}
 if(code.startsWith('Y49/')){for(const k of ['1','2'])add(k,'Питание через цепь 87 жгута')}
 if(['G3/5','G3/6'].includes(code)){add('1','Питание нагревателя через цепь 87 жгута')}
 if(code==='M4/7'){add('1','Масса');add('2','Силовое питание через предохранитель');add('3','Питание управляющей цепи')}
 if(code==='Y58/4'||code==='Y58/1'){for(const k of ['1','2'])add(k,'Питание через цепь 87 жгута')}
 if(code==='B37'){if(id!==221156&&id!==221275)add('2','Не подключён по данной схеме')}
}
