// Ford / GM / Hyundai / Kia: раздельные заводские профили; неизвестные контакты не объявляются пустыми.
const ecuProfiles=new Map();
const ecuRange=(a,b,p='')=>Array.from({length:b-a+1},(_,i)=>p+(a+i));
const ecuRows=(n,w,p='')=>Array.from({length:Math.ceil(n/w)},(_,i)=>ecuRange(i*w+1,Math.min(n,(i+1)*w),p));
function ecuDefine(d){
 d.id=Number(d.id);if(!['Ford','Chevrolet','Hyundai','Kia','Jeep','Mercedes-Benz','Volkswagen','Skoda','Opel','Toyota','Nissan','Subaru','Lada','BMW','Daewoo','Ravon','Mitsubishi','Honda','Haval','Mazda','УАЗ','UAZ','Audi','Suzuki','Chery','Geely','Renault','Volvo','Peugeot','Citroen','Lifan','Lexus','ВАЗ','ГАЗ','СеАЗ','Belgee','Datsun','Москвич','Omoda','Jetta','Sollers','JAC','Fiat','Isuzu','Foton','SEAT','Iveco','Fuso','Infiniti'].includes(d.make))throw Error('ECU make '+d.make);d.addresses=d.groups.flatMap(g=>g.rows.flat()).filter(a=>a!==null&&a!==undefined&&a!=='').map(String);d.n=d.addresses.length;
 if(new Set(d.addresses).size!==d.n||ecuProfiles.has(d.id))throw Error('ECU duplicate addresses/profile '+d.id);
 d.assignments=d.assignments||{};d.sensors=d.sensors||[];d.unused=d.unused||[];
 ecuProfiles.set(d.id,d);catalog.push([d.id,d.name,d.ecu,d.sheet,d.n]);references[d.id]=d.doc;
}
function ecuAddress(i,id=profile[0]){return ecuProfiles.get(Number(id))?.addresses[i-1]||String(i)}
function ecuIndex(a,id=profile[0]){const n=ecuProfiles.get(Number(id))?.addresses.indexOf(String(a));return n>=0?n+1:null}
function loadEcuMap(id){
 const d=ecuProfiles.get(Number(id));unit='ЭБУ';count=d.n;banks=[];addresses=[];bank=0;
 for(const [a,t] of Object.entries(d.assignments)){const i=ecuIndex(a,id);if(!i)throw Error('ECU '+d.id+' '+a);pins[i]=t}
 for(const s of d.sensors){const links={};for(const [k,[a,t]] of Object.entries(s.links)){const i=a===null?null:ecuIndex(a,id);const desc=t||(i?pins[i]:null)||(typeof a==='string'?a:'Назначение не подтверждено');if(i){if(!pins[i])pins[i]=s.name+' · '+desc;links[k]=[i,desc]}else links[k]=[a,desc]}const g=s.geometry||(!/12P|12[- ]?конт/i.test(s.name+' '+s.title)&&(d.id<540000||/OBD|J1962|16P|16[- ]?конт/i.test(s.name+' '+s.title))&&/диагностическ|OBD|DLC/i.test(s.name)&&!/шлюз|gateway|J533/i.test(s.name+' '+s.title)&&Object.keys(links).every(k=>/^([1-9]|1[0-6])$/.test(k))?{shape:'obd',rows:[ecuRange(1,8),ecuRange(9,16)],label:'SAE J1962 · трапециевидный порт',source:'https://www.te.com/en/product-348822-2.html'}:null);const geometry=g&&Object.keys(links).every(k=>g.rows.flat().map(String).includes(k))?g:null;plugs.push({...s,links,geometry,ecuMap:true})}
 for(const group of d.buses||[]){const indices=group.map(a=>ecuIndex(a,id));for(const i of indices)bus[i]=indices.filter(x=>x!==i)}
}
function drawEcuMap(){
 const d=ecuProfiles.get(Number(profile[0])),shell=$('.shell'),bar=$('#banks');bar.replaceChildren();const shown=d.view==='harness'?!ecu:ecu;
 // Niva Bosch M7.9.7 uses the same 81-cavity housing as VAZ.
 // Reuse the VAZ face, but map cavity numbers to the Niva profile's own indices.
 if(d.vaz81||[470101,470102].includes(d.id)){
  shell.className='shell';shell.style.maxWidth='';shell.style.removeProperty('--ecu-min-width')
  return drawVaz81Face(shell,a=>{
   const i=ecuIndex(a),desc=pins[i]||(d.unused.includes(String(a))?'Не используется в данном исполнении':'Назначение не подтверждено')
   const b=document.createElement('button');b.id='p'+i;b.textContent=String(a);b.setAttribute('onclick','selectPin('+i+')');b.title=a+' · '+desc;b.setAttribute('aria-label',b.title)
   return b.outerHTML
  },ecu)
 }
 if(d.numberOnly)$('#face').textContent='Нумерация по схеме';
 if(d.sideUnconfirmed&&!d.numberOnly){$('nav button:first-child').textContent='Зеркально';$('nav button:last-child').textContent='По рисунку';$('#face').textContent='Сторона не указана'}
 addEl(bar,'small',d.sheet+' · '+(d.numberOnly?'Номера по схеме, вид торца не подтверждён':d.sideUnconfirmed?'Торец по рисунку · сторона не подписана':(d.faceLabel||'Расположение по заводскому рисунку'))).className='ecu-map-note';
 if(!d.numberOnly&&d.groups.some(g=>g.numberOnly))addEl(bar,'small',' · Пунктир: только номера, форма не подтверждена').className='ecu-map-note';
 shell.className='shell ecu-map-shell '+(d.numberOnly?'ecu-map-number-only':'')+(d.stack?' ecu-map-stack':'');shell.style.maxWidth='';shell.replaceChildren();
 const wideToyota=(d.make==="Toyota"&&d.id>=459100&&d.id<=459799)||d.make==="BMW"; const newDense=d.id>=470100&&d.id<=698999;
 const displayCols=g=>g.physical?.displayCols|| (d.make==='Lexus'&&g.physical?.cols>32?Math.ceil(g.physical.cols/4):(g.physical?.cols||Math.max(...g.rows.map(r=>r.length)))); const widths=d.groups.map(g=>(wideToyota||d.id>=473100)&&g.physical?displayCols(g):Math.max(...g.rows.map(r=>r.length)));
 const denseWidth=(d.stack?Math.max(...widths):widths.reduce((x,y)=>x+y,0))*((wideToyota||newDense)?24:16)+d.groups.length*14+18;
 shell.style.setProperty('--ecu-min-width',Math.max(0,denseWidth)+'px');
 if(denseWidth>560)addEl(bar,'small',' · Прокрутка ↔').className='ecu-map-scroll-note';
 for(const g of d.numberOnly||shown?d.groups:[...d.groups].reverse()){
  const block=addEl(shell,'div','');block.className='ecu-map-bank'+(g.numberOnly?' ecu-map-bank-number-only':'');block.style.flex=String(g.width||Math.max(...g.rows.map(r=>r.length)));if(wideToyota||newDense){const cols=(wideToyota||d.id>=473100)?displayCols(g):Math.max(...g.rows.map(r=>r.length));block.style.minWidth="calc("+cols+" * clamp(21px,1.96vw,25px) + 10px)";}
  addEl(block,'small',g.label+(g.numberOnly&&!/только номера/i.test(g.label)?' · только номера':'' )).className='ecu-map-bank-title';const grid=addEl(block,'div','');grid.className='ecu-map-grid'+(g.pinRound?' ecu-map-round-pins':'');const cols=Math.max(...g.rows.map(r=>r.length));grid.style.gridTemplateColumns='repeat('+cols+',minmax(0,1fr))';
  function makePin(raw){const a=raw===''||raw===undefined?null:raw;const i=a===null?null:ecuIndex(a);if(!i){const space=addEl(grid,'i','');space.className='ecu-map-empty';return space}
   const localLabel=newDense&&String(a).startsWith(String(g.label)+'-')?String(a).slice(String(g.label).length+1):null;const b=addEl(grid,'button',localLabel??(String(a).includes('/')?String(a).split('/').pop():String(a).replace(/^[A-Za-z0-9]+[ .:-](?=[A-Za-z0-9])/ ,'')),()=>selectPin(i));b.id='p'+i;if(d.id>=520000&&b.textContent.length>=4)b.style.fontSize=b.textContent.length===4?'clamp(6px,.75vw,9px)':'clamp(5px,.65vw,8px)';b.className=(pins[i]?'':'off');b.title=String(a)+' · '+(pins[i]||(d.unused.includes(String(a))?'Не используется в данном исполнении':'Назначение не подтверждено'));b.setAttribute('aria-label',b.title);return b}
  if(g.physical&&!d.numberOnly&&!g.numberOnly){const P=g.physical,orig=shown;grid.classList.add('ecu-map-physical');grid.style.gridTemplateColumns='repeat('+P.cols+',minmax(0,1fr))';grid.style.gridTemplateRows='repeat('+P.lines+',minmax(0,1fr))';grid.style.setProperty('--pinrows',P.height||5);for(const [a,r,c,rs,cs] of P.cells){const b=makePin(a);b.style.gridColumn=(orig?c:P.cols-c-cs+2)+' / span '+cs;b.style.gridRow=r+' / span '+rs}}
  else for(const srcRow of g.rows){const row=[...srcRow,...Array(cols-srcRow.length).fill(null)];for(const raw of d.numberOnly||g.numberOnly||shown?row:[...row].reverse())makePin(raw)}
  for(const t of g.numberOnly?[]:(g.tabs||[g.tab].filter(Boolean))){const tab=addEl(block,'i','');tab.className='ecu-map-lever '+(['left','right'].includes(t)?(shown?t:t==='left'?'right':'left'):t);tab.title='Выступ корпуса по рисунку'}
 }
}
function renderEcuMap(){
 const p=current,[n,t]=p?.links[key]||[],side=$('aside'),d=ecuProfiles.get(Number(profile[0])),knownUnused=num&&d.unused.includes(ecuAddress(num));$('main').classList.toggle('split',!!(p||num));
 for(let i=1;i<=count;i++){const b=$('#p'+i);if(b){b.classList.toggle('on',i===num);b.classList.toggle('off',!pins[i]&&i!==num)}}
 side.replaceChildren();$('#reset').hidden=false;let title=num?(pins[num]||(knownUnused?'Не используется в данном исполнении':'Назначение не подтверждено')):'Выбери контакт ЭБУ',desc=num?'ЭБУ '+ecuAddress(num)+' · '+ecuProfiles.get(Number(profile[0])).sheet:'Номера и соединения по заводским схемам; сверить модельный год/VIN.',badge=num?'ЭБУ '+ecuAddress(num):'';
 if(p){addEl(side,'strong',p.name);addEl(side,'small',p.title);const g=p.geometry,face=addEl(side,'div','');face.className='plug ecu-map-sensor '+(g?'ecu-map-'+g.shape:'ecu-map-numbers')+(g?.pinRound?' ecu-map-round-pins':'');const mirror=g?.view==='component'?!mate:mate;for(const t of g?.tabs||[g?.tab].filter(Boolean))addEl(face,'i','').className='ecu-map-latch '+(t==='side'?(mirror?'left':'right'):t==='left'?(mirror?'right':'left'):t==='right'?(mirror?'left':'right'):t);
 let rows=g?.rows||[Object.keys(p.links)];if(rows.length>4)face.classList.add('ecu-map-many-rows');if(!g&&rows[0].length>8)rows=Array.from({length:Math.ceil(rows[0].length/8)},(_,i)=>rows[0].slice(i*8,(i+1)*8));
 if(g?.points){face.classList.add('ecu-map-positional');if(g.aspect){face.style.aspectRatio=String(g.aspect);face.style.width='min(95%, 270px)'}for(const [raw,x,y] of g.points){const k=String(raw),b=addEl(face,'button',k,()=>choose(p,k));b.className=String(k)===String(key)?'on':typeof p.links[k]?.[0]==='number'?'':'off';b.style.left=(mirror?100-x:x)+'%';b.style.top=y+'%';if(g.pointWidth)b.style.width=g.pointWidth+'%';if(g.pointHeight)b.style.height=g.pointHeight+'%';if(g.pointShape==='rect')b.style.borderRadius='0.18em';b.setAttribute('aria-label','Контакт '+k+' · '+(p.links[k]?.[1]||'Назначение не подтверждено'));}}else for(const row of rows){const el=addEl(face,'div','');for(const raw of g&&mirror?[...row].reverse():row){if(raw===null||raw===''){addEl(el,'i','').className='ecu-map-empty';continue}const k=String(raw);const b=addEl(el,'button',k,()=>choose(p,k));b.className=String(k)===String(key)?'on':typeof p.links[k]?.[0]==='number'?'':'off';b.setAttribute('aria-label','Контакт '+k+' · '+(p.links[k]?.[1]||'Назначение не подтверждено'));if(!p.links[k])b.disabled=true}}
 if(g){const controls=addEl(side,'div','');controls.className='switches';addEl(controls,'button',g.shape==='obd'?(mate?'Штекер ⇄':'Гнездо ⇄'):(g.sideUnconfirmed?(mate?'Зеркально ⇄':'По рисунку ⇄'):(mate?'Датчик ⇄':'Коса ⇄')),flipMate).id='mate';addEl(controls,'small',g.tabs?.length?(g.label||'Торец по рисунку')+' · фиксаторы сверху и снизу':g.tab?(g.label||'Торец по рисунку')+' · защёлка '+({top:'сверху',bottom:'снизу',left:mirror?'справа':'слева',right:mirror?'слева':'справа',side:mirror?'слева':'справа'}[g.tab]||'по рисунку'):(g.label||'Торец по рисунку · защёлка не подтверждена')).className='guide';const a=addEl(side,'a',g.shape==='obd'?'Чертёж стандарта':'Заводской рисунок');a.href=g.source||ecuProfiles.get(Number(profile[0])).doc;a.className='ecu-map-ref'}else addEl(side,'small',(p.logicalOnly||/физические номера.*не подтверждены|номера ответных контактов не подтверждены/i.test(p.title))?'Назначения цепей · номера и форма не подтверждены':'Номера по схеме · форма и защёлка не подтверждены').className='guide';
 if(others.length>1){const branch=addEl(side,'div','');branch.className='branch';addEl(branch,'button','Ветвь '+(index+1)+' из '+others.length+' →',cycle)}
 if(key){title=t||'Назначение не подтверждено';badge=num?'ЭБУ '+ecuAddress(num):p.name+' · '+key;desc=p.name+' / '+key+' ↔ '+(typeof n==='number'?'ЭБУ '+ecuAddress(n):n||(/не использу|не подключ|резерв/i.test(t||'')?'Нет соединения по схеме':'Не подтверждено'))}else{title=p.name;desc='Выбери контакт справа'}
 }else if(num){addEl(side,'strong',ecuAddress(num));addEl(side,'small',pins[num]?'Нет подтверждённого номера ответного контакта':knownUnused?'Заводская таблица: не используется':'Назначение не указано')}
 $('#badge').textContent=badge;$('#info').replaceChildren();addEl($('#info'),'b',title);addEl($('#info'),'br','');addEl($('#info'),'small',desc)
}
function ecuMapHelp(){
 const d=ecuProfiles.get(Number(profile[0]));panel.hidden=false;search.hidden=true;list.replaceChildren();addEl(list,'b',profile[1]+' · '+profile[2]);addEl(list,'p',d.sheet+'. '+d.note+' Сверить VIN, код мотора, маркировку ЭБУ и провода. Серые позиции не доказаны свободными.');
 addEl(list,'p','Исполнения ЭБУ различаются по модели, ЭБУ, коробке, нормам токсичности и электрическому жгуту. Совпадение корпуса не означает одинаковые назначения. Форма справа показана, только если подтверждён торец; при неизвестной геометрии показаны номера без привязки к форме. Общая цепь питания/массы не означает выход питания из ЭБУ. Не подавать напряжение на контакты для проверки.');
 for(const [label,url] of [[d.make==='Lada'?'Источник выбранного исполнения':'Заводская схема выбранного исполнения',d.doc],...(d.sources||[])]){const a=addEl(list,'a',label);a.href=url;a.style.display='block';a.style.color='var(--mint)'}list.scrollTop=0
}
const ecuCard=(name,title,entries,geometry=null)=>({name,title,links:Object.fromEntries(entries.map(([k,a,t])=>[String(k),[a===null?null:String(a),t]])),geometry});
