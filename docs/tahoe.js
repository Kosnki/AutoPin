const tahoeProfiles=new Map(Array.from({length:8},(_,i)=>{
 const year=2007+i,id=9005307+i,model=year<=2009?'LY5 / LMG':year===2014?'LMG':'LMG / LC9'
 const subtitle=year===2007?'C1 + C2 · 4L60E · ранняя проводка':year===2008?'X1 + X2 · ранний MAF / EOP':year===2009?'Переходные разъёмы MAF / EOP':year<=2011?'VVT · управление насосом по комплектации':'VVT · FPCM'
 return [id,{year,title:'Tahoe GMT900 · 5.3 · '+year,ctrl:'GM E38',part:model+' · '+subtitle}]
}))
for(const [id,p] of tahoeProfiles){catalog.push([id,p.title,p.ctrl,p.part,153]);references[id]=tahoeECM(p.year,1)}
let tahoeActive=null
const tahoeName=b=>(tahoeActive?.year===2007?'C':'X')+b
const tahoeAddress=i=>tahoeName(i>73?2:1)+' '+(i>73?i-73:i)
function loadTahoe(id){
 const p=tahoeProfiles.get(id),table=tahoeTables(p.year)
 tahoeActive={...p,...table};unit='ЭБУ';count=153
 for(const [b,t] of table.tables.entries())for(const [n,c,w,d] of t)pins[(b?73:0)+n]=d+' · цепь '+c+' · '+w
 plugs.push(...tahoeSensors(p.year,table))
}
function tahoeButton(grid,n,col,row,span=1,rspan=1){
 const i=n,b=addEl(grid,'button',String(n>73?n-73:n),()=>selectPin(i));b.id='p'+i;b.className=(pins[i]?'':'off')+(num===i?' on':'')
 b.style.gridColumn=col+' / span '+span;b.style.gridRow=row+' / span '+rspan
 b.setAttribute('aria-label',tahoeAddress(i)+' · '+(pins[i]||tahoeActive.excluded[i]||'Не используется по схеме'))
 if(span>1)b.classList.add('tahoe-power')
}
function drawTahoe(){
 const shell=$('.shell'),bar=$('#banks');bar.replaceChildren()
 addEl(bar,'small','GM E38 · '+(ecu?'ответные штыри, зеркально':'торцы колодок косы · рычаги справа')).className='tahoe-guide'
 shell.className='shell tahoe-shell';shell.style.maxWidth='';shell.replaceChildren()
 for(const b of [1,2]){
  const block=addEl(shell,'div','');block.className='tahoe-bank b'+b
  addEl(block,'small',tahoeName(b)+' · '+(b===1?'73 · чёрная':'80 · серая')).className='tahoe-bank-label'
  const inner=addEl(block,'div','');inner.className='tahoe-body'+(ecu?' tahoe-mirrored':'')
  const grid=addEl(inner,'div','');grid.className='tahoe-grid'
  const c=x=>ecu?21-x:x
  if(b===1){
   for(let p=1;p<=72;p++){
    let row=p<=16?1:p<=32?2:p<=52?3:4
    let pos=row===1?p:row===2?p-16:row===3?p-32:p-52
    tahoeButton(grid,p,c(21-pos),row)
   }
   tahoeButton(grid,73,ecu?18:2,1,2,2)
  }else for(let p=1;p<=80;p++)tahoeButton(grid,p+73,c(20-(p-1)%20),Math.floor((p-1)/20)+1)
  if(!ecu){const lever=addEl(inner,'i','');lever.className='tahoe-lever';lever.setAttribute('title','Рычаг фиксации справа на виде косы')}
 }
}
function drawTahoeSide(side,p){
 addEl(side,'strong',p.name);addEl(side,'small',p.title)
 const g=p.geometry
 const face=addEl(side,'div','');face.className='plug tahoe-sensor '+(g?'tahoe-'+g.shape:'tahoe-numbers')
 if(g?.tab)addEl(face,'i','').className='tahoe-tab '+(g.tab==='right'?(mate?'left':'right'):'top')
 let rows=g?.rows||[Object.keys(p.links)]
 if(!g&&rows[0].length>7)rows=Array.from({length:Math.ceil(rows[0].length/7)},(_,i)=>rows[0].slice(i*7,i*7+7))
 for(const row of rows){
  const line=addEl(face,'div','')
  for(const k of g&&mate?[...row].reverse():row){
   if(k===null){addEl(line,'span','').className='tahoe-empty';continue}
   const l=p.links[k],b=addEl(line,'button',k,l?()=>choose(p,k):undefined)
   b.className=k===key?'on':typeof l?.[0]==='number'?'':'off'
   b.setAttribute('aria-label','Контакт '+k+' · '+(l?.[1]||'Не используется по схеме'));if(!l)b.disabled=true
   if(g?.shape==='fpcm'&&['1','16','32','47'].includes(k))b.classList.add('tahoe-large')
  }
 }
 if(g){
  const controls=addEl(side,'div','');controls.className='switches'
  if(g.shape!=='obd'&&g.shape!=='single')addEl(controls,'button',mate?'Ответная часть ⇄':'Коса ⇄',flipMate).id='mate'
  const gender=mate?(g.gender==='F'?'M':'F'):g.gender
  addEl(controls,'small',(gender==='F'?'Вид на гнёзда':'Вид на штыри')+(g.tab?' · фиксатор '+(g.tab==='right'?(mate?'слева':'справа'):'сверху'):'')).className='guide'
  if(g.note)addEl(side,'small',g.note).className='tahoe-warning'
 }else addEl(side,'small','Электрические номера по схеме · физический торец не подтверждён').className='guide'
 if(p.source){const a=addEl(side,'a','Источник GM');a.href=p.source;a.className='tahoe-ref'}
 if(others.length>1){const branch=addEl(side,'div','');branch.className='branch';addEl(branch,'button','Ветвь '+(index+1)+' из '+others.length+' →',cycle)}
}
function renderTahoe(){
 const p=current,[n,t]=p?.links[key]||[],side=$('aside');$('main').classList.toggle('split',!!(p||num))
 for(let i=1;i<=153;i++){const b=$('#p'+i);if(b){b.classList.toggle('on',i===num);b.classList.toggle('off',!pins[i]&&i!==num)}}
 side.replaceChildren();$('#reset').hidden=false
 let title=num?(pins[num]||tahoeActive.excluded[num]||'Не используется по схеме'):'Выбери контакт ЭБУ',desc=num?'ЭБУ '+tahoeAddress(num)+' · '+tahoeActive.year:'Сверь год выпуска, VIN, RPO и разъём. Серый — не используется в этой схеме.',badge=num?'ЭБУ '+tahoeAddress(num):''
 if(p){
  drawTahoeSide(side,p)
  if(key){title=t||'Не указано';badge=num?'ЭБУ '+tahoeAddress(num):p.name+' · '+key;desc=p.name+' / '+key+' ↔ '+(typeof n==='number'?'ЭБУ '+tahoeAddress(n):n||'Не подтверждено')+' · '+tahoeActive.year}
  else{title=p.name;desc='Выбери контакт справа · '+tahoeActive.year}
 }else if(num){addEl(side,'strong',tahoeAddress(num));addEl(side,'small',pins[num]?'Цепь жгута · отдельный ответный контакт не подтверждён':tahoeActive.excluded[num]||'В выбранном исполнении контакт не используется')}
 $('#badge').textContent=badge;$('#info').replaceChildren();addEl($('#info'),'b',title);addEl($('#info'),'br','');addEl($('#info'),'small',desc)
}
function tahoeHelp(){
 const y=tahoeActive.year;panel.hidden=false;search.hidden=true;list.replaceChildren()
 addEl(list,'b',profile[1]+' · '+profile[2])
 addEl(list,'p','GM E38 73 + 80 позиций; номера C1/C2 в 2007, X1/X2 в поздних руководствах. Заводской торец колодок: X1 ряды 16…1, 32…17, 52…33, 72…53 и отдельно крупный 73 слева; X2 20…1, 40…21, 60…41, 80…61. Рычаг справа на обоих видах косы. Ответные штыри зеркальны. Расположение колодок на экране не изображает расстояние между ними на корпусе.')
 addEl(list,'p','Указаны цепи GM и цвета по таблицам Tahoe 4WD/2WD выбранного модельного года. Более широкие GM таблицы могут содержать выводы для 6.0/6.2, гибрида HP2, другого кузова и двух баков. Они не считаются универсальными для 5.3. Сверяй RPO, номер ЭБУ и жгут; год календарный и модельный могут различаться.')
 addEl(list,'p','2007: ранний MAF, EOP и FTP, кислородные колодки M/F. 2008: FTP с числовыми пинами, полярность колодок ДК меняется. 2009: MAF новая нумерация, EOP таблица торца повторяет 331; диагностическое руководство подтверждает 1 общий, 3 сигнал, но сверить по проводам. 2010+: VVT, EOP 1 сигнал / 3 общий. X2/52 (2199) в общей таблице указан только 6.0: прямую привязку к 5.3 не утверждаем. Функция X1/50 в ранних таблицах названа реле, однако 2008+ SI подтверждает вход FPCM 13 (цепь 465); FPCM только при наличии.')
 addEl(list,'p','Связи по одинаковым цепям GM, включая межжгутовые соединения и общие питания/шины. Общая цепь — не выход ЭБУ. Разъёмы M (штыри) и F (гнёзда) показаны с той стороны, которую GM называет колодкой жгута; на ответной стороне порядок зеркальный. Если торец не подтверждён, показаны только электрические номера. Не подавай напряжение для проверки распиновки.')
 for(const [label,url] of [['Заводская таблица ECM '+tahoeName(1),tahoeECM(y,1)],['Заводская таблица ECM '+tahoeName(2),tahoeECM(y,2)],['GM 2007 SUV: электросхемы и таблицы',tahoeSources.gm07],['GM SI 2008: торцы разъёмов',tahoeSat08],['GM SI 2009: торцы разъёмов',tahoeSat09],['GM SI 2012: торцы разъёмов по названию',tahoeBase(2012)+'#Diagrams/Connector%20Views/Connector%20End%20Views%20By%20Name/'],['GM Upfitter 2014: электрические таблицы',tahoeSources.gm14],['Диагностика EOP 2009: номера выводов',tahoeSources.diagnostics09]]){const a=addEl(list,'a',label);a.href=url;a.style.display='block';a.style.color='var(--mint)'}
 list.scrollTop=0
}
