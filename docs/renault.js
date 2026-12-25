// Renault: раздельные заводские профили; неизвестные контакты не объявляются пустыми.
const renaultProfiles=new Map();
const renaultRange=(a,b,p='')=>Array.from({length:b-a+1},(_,i)=>p+(a+i));
const renaultRows=(n,w,p='')=>Array.from({length:Math.ceil(n/w)},(_,i)=>renaultRange(i*w+1,Math.min(n,(i+1)*w),p));
function renaultDefine(d){
 d.id=Number(d.id);d.addresses=d.groups.flatMap(g=>g.rows.flat()).filter(a=>a!==null&&a!==undefined&&a!=='').map(String);d.n=d.addresses.length;
 if(new Set(d.addresses).size!==d.n||renaultProfiles.has(d.id))throw Error('Renault duplicate addresses/profile '+d.id);
 d.assignments=d.assignments||{};d.sensors=d.sensors||[];
 renaultProfiles.set(d.id,d);catalog.push([d.id,d.name,d.ecu,d.sheet,d.n]);references[d.id]=d.doc;
}
function renaultAddress(i,id=profile[0]){return renaultProfiles.get(Number(id))?.addresses[i-1]||String(i)}
function renaultIndex(a,id=profile[0]){const n=renaultProfiles.get(Number(id))?.addresses.indexOf(String(a));return n>=0?n+1:null}
function loadRenault(id){
 const d=renaultProfiles.get(Number(id));unit='ЭБУ';count=d.n;banks=[];addresses=[];bank=0;
 for(const [a,t] of Object.entries(d.assignments)){const i=renaultIndex(a,id);if(!i)throw Error('Renault '+d.id+' '+a);pins[i]=t}
 for(const s of d.sensors){const links={};for(const [k,[a,t]] of Object.entries(s.links)){const i=a===null?null:renaultIndex(a,id);const desc=t||(i?pins[i]:null)||(typeof a==='string'?a:'Назначение не подтверждено');if(i){if(!pins[i])pins[i]=s.name+' · '+desc;links[k]=[i,desc]}else links[k]=[a,desc]}const g=s.geometry||(/^225(?:\b|$)/.test(s.title)&&/диагностическ|OBD/i.test(s.name)&&Object.keys(links).every(k=>/^([1-9]|1[0-6])$/.test(k))?{shape:'obd',rows:[renaultRange(1,8),renaultRange(9,16)],label:'SAE J1962 · трапециевидный порт',source:'https://www.te.com/en/product-348822-2.html'}:null);const geometry=g&&Object.keys(links).every(k=>g.rows.flat().map(String).includes(k))?g:null;plugs.push({...s,links,geometry,renault:true})}
 for(const group of d.buses||[]){const indices=group.map(a=>renaultIndex(a,id));for(const i of indices)bus[i]=indices.filter(x=>x!==i)}
}
function drawRenault(){
 const d=renaultProfiles.get(Number(profile[0])),shell=$('.shell'),bar=$('#banks');bar.replaceChildren();
 if(d.numberOnly)$('#face').textContent='Нумерация по схеме';
 if(d.sideUnconfirmed){$('nav button:first-child').textContent='Зеркально';$('nav button:last-child').textContent='По рисунку';$('#face').textContent='Сторона не указана'}
 addEl(bar,'small',d.sheet+' · '+(d.numberOnly?'Номера по схеме, вид торца не подтверждён':d.sideUnconfirmed?'Торец по рисунку · сторона не подписана':'Расположение по заводскому рисунку')).className='renault-note';
 shell.className='shell renault-shell '+(d.numberOnly?'renault-number-only':'')+(d.stack?' renault-stack':'');shell.style.maxWidth='';shell.replaceChildren();
 for(const g of d.numberOnly||ecu?d.groups:[...d.groups].reverse()){
  const block=addEl(shell,'div','');block.className='renault-bank';block.style.flex=String(Math.max(...g.rows.map(r=>r.length)));
  addEl(block,'small',g.label).className='renault-bank-title';const grid=addEl(block,'div','');grid.className='renault-grid';grid.style.gridTemplateColumns='repeat('+Math.max(...g.rows.map(r=>r.length))+',minmax(0,1fr))';
  for(const row of g.rows)for(const a of d.numberOnly||ecu?row:[...row].reverse()){
   const i=a===null?null:renaultIndex(a);if(!i){addEl(grid,'i','').className='renault-empty';continue}
   const b=addEl(grid,'button',String(a).replace(/^[A-Za-z0-9]+[ /.-](?=[A-Za-z0-9])/,''),()=>selectPin(i));b.id='p'+i;b.className=(pins[i]?'':'off');b.title=String(a)+' · '+(pins[i]||'Назначение не подтверждено');b.setAttribute('aria-label',b.title)
  }
  if(g.tab){const tab=addEl(block,'i','');tab.className='renault-lever '+((ecu?g.tab==='left':g.tab==='right')?'left':'right');tab.title='Выступ корпуса по рисунку'}
 }
}
function renderRenault(){
 const p=current,[n,t]=p?.links[key]||[],side=$('aside');$('main').classList.toggle('split',!!(p||num));
 for(let i=1;i<=count;i++){const b=$('#p'+i);if(b){b.classList.toggle('on',i===num);b.classList.toggle('off',!pins[i]&&i!==num)}}
 side.replaceChildren();$('#reset').hidden=false;let title=num?(pins[num]||'Назначение не подтверждено'):'Выбери контакт ЭБУ',desc=num?'ЭБУ '+renaultAddress(num)+' · '+renaultProfiles.get(Number(profile[0])).sheet:'Номера и соединения по заводским схемам; сверить модельный год/VIN.',badge=num?'ЭБУ '+renaultAddress(num):'';
 if(p){addEl(side,'strong',p.name);addEl(side,'small',p.title);const g=p.geometry,face=addEl(side,'div','');face.className='plug renault-sensor '+(g?'renault-'+g.shape:'renault-numbers');if(g?.tab)addEl(face,'i','').className='renault-latch '+(g.tab==='side'?(mate?'left':'right'):g.tab==='left'?(mate?'right':'left'):g.tab==='right'?(mate?'left':'right'):g.tab);
 let rows=g?.rows||[Object.keys(p.links)];if(!g&&rows[0].length>8)rows=Array.from({length:Math.ceil(rows[0].length/8)},(_,i)=>rows[0].slice(i*8,(i+1)*8));
 for(const row of rows){const el=addEl(face,'div','');for(const raw of g&&mate?[...row].reverse():row){if(raw===null||raw===''){addEl(el,'i','').className='renault-empty';continue}const k=String(raw);const b=addEl(el,'button',k,()=>choose(p,k));b.className=String(k)===String(key)?'on':typeof p.links[k]?.[0]==='number'?'':'off';b.setAttribute('aria-label','Контакт '+k+' · '+(p.links[k]?.[1]||'Назначение не подтверждено'));if(!p.links[k])b.disabled=true}}
 if(g){const controls=addEl(side,'div','');controls.className='switches';addEl(controls,'button',g.shape==='obd'?(mate?'Штекер ⇄':'Гнездо ⇄'):(mate?'Датчик ⇄':'Коса ⇄'),flipMate).id='mate';addEl(controls,'small',mate&&g.tab==='side'?(g.label||'').replace('справа','слева'):(g.label||'Торец по рисунку')).className='guide';const a=addEl(side,'a',g.shape==='obd'?'Чертёж стандарта':'Заводской рисунок');a.href=g.source||renaultProfiles.get(Number(profile[0])).doc;a.className='renault-ref'}else addEl(side,'small','Номера по схеме · форма и защёлка не подтверждены').className='guide';
 if(others.length>1){const branch=addEl(side,'div','');branch.className='branch';addEl(branch,'button','Ветвь '+(index+1)+' из '+others.length+' →',cycle)}
 if(key){title=t||'Назначение не подтверждено';badge=num?'ЭБУ '+renaultAddress(num):p.name+' · '+key;desc=p.name+' / '+key+' ↔ '+(typeof n==='number'?'ЭБУ '+renaultAddress(n):n||'Не подтверждено')}else{title=p.name;desc='Выбери контакт справа'}
 }else if(num){addEl(side,'strong',renaultAddress(num));addEl(side,'small',pins[num]?'Нет подтверждённого номера ответного контакта':'Назначение не указано')}
 $('#badge').textContent=badge;$('#info').replaceChildren();addEl($('#info'),'b',title);addEl($('#info'),'br','');addEl($('#info'),'small',desc)
}
function renaultHelp(){
 const d=renaultProfiles.get(Number(profile[0]));panel.hidden=false;search.hidden=true;list.replaceChildren();addEl(list,'b',profile[1]+' · '+profile[2]);addEl(list,'p',d.sheet+'. '+d.note+' Сверить VIN, код мотора, маркировку ЭБУ и провода. Серые позиции не доказаны свободными.');
 addEl(list,'p','Исполнения K4J 1.4 и K4M 1.6 различаются по модели, ЭБУ, коробке, нормам токсичности и электрическому жгуту. Совпадение корпуса не означает одинаковые назначения. Форма справа показана, только если подтверждён торец; при неизвестной геометрии показаны номера без привязки к форме. Общая цепь питания/массы не означает выход питания из ЭБУ. Не подавать напряжение на контакты для проверки.');
 for(const [label,url] of [['Заводская схема выбранного исполнения',d.doc],...(d.sources||[])]){const a=addEl(list,'a',label);a.href=url;a.style.display='block';a.style.color='var(--mint)'}list.scrollTop=0
}
const renaultCard=(name,title,entries,geometry=null)=>({name,title,links:Object.fromEntries(entries.map(([k,a,t])=>[String(k),[a===null?null:String(a),t]])),geometry});
