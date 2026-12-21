let reverseState=null
function pinId7(label,k){
 if(label.startsWith('Колодка №')&&backs.get(page)?.figure===16)label=Number(k)<=56?'Выводы F':'Выводы реле'
 if(label==='Силовые')label='Выводы F'
 return label+'/'+k
}
function rail7(root,title,keys,click,notes=()=>'',selected=''){
 const rail=addEl(root,'div','');rail.className='rail7'
 if(title)addEl(rail,'small',title)
 for(const key of keys){
  const btn=addEl(rail,'button',key,()=>click(key))
  if(selected===key)btn.className='lit7'
  const note=notes(key)
  if(note)addEl(btn,'small',' '+note)
 }
 return rail
}
function trace7(id){
 const back=backs.get(page)
 if(!back)return
 const detail=$('#detail')
 if(part==='Защита'){
  const paths=back.links[id]||[]
  if(back.figure===16)addEl(detail,'small','Только блок с нумерацией 1–115 · схема 2190').className='extra7'
  if(paths.length)rail7(detail,'Выводы · '+paths.length,paths,pin=>turn7(id,pin),pin=>back.byPart[id+'@'+pin])
  else addEl(detail,'p','Связи с колодками не указаны').className='hint7'
 }else{
  const path=pinId7(part,id),fuses=back.byPin[path]||[]
  const peers=connected8(path)
  if(peers.length)rail7(detail,'Напрямую по плате',peers,next=>turn7(null,next)).classList.add('jump8')
  if(fuses.length)rail7(detail,'На лицевой стороне',fuses,k=>drawBook('Защита',k),k=>back.byPart[k+'@'+path])
 }
}
function flipSetup7(head,selection){
 const back=backs.get(page)
 if(!back)return
 const button=addEl(head,'button','↻ Оборот',()=>{
  const id=selection()
  if(part==='Защита')turn7(id)
  else turn7(null,pinId7(part,id))
 })
 button.className='flip7'
 head.insertBefore(button,head.children[1]||null)
}
function turn7(key,pin,focus){
 const back=backs.get(page)
 if(!back)return
 if(diagramView.observer)diagramView.observer.disconnect()
 const {byPin,links,byPart,plugs}=back
 const grid=$('#grid'),detail=$('#detail')
 grid.textContent=''
 const bar=addEl(grid,'div','');bar.className='rearBar7'
 const front=()=>drawBook('Защита',key||undefined)
 const reset=()=>{if(focus)turn7(key,pin);else front()}
 reverseState={reset}
 $('#reset').onclick=()=>turn7(null)
 addEl(bar,'button','↶ Лицевая',front).className='flip7'
 const plugFor=p=>plugs.find(o=>p&&pinId7(o.label,p.split('/')[1])===p&&o.pins[p.split('/')[1]])
 const initial=plugFor(pin)
 if(initial&&!initial.w&&!focus)focus=initial
 if(focus)addEl(bar,'button','Все колодки',()=>turn7(key,null))
 else for(const s of plugs.filter(o=>!o.w))addEl(bar,'button',s.label+' сверху',()=>turn7(key,null,s)).className='upper7'
 const canvas=addEl(grid,'div','');canvas.id='rear7'

 function show(p){
  pin=p
  if(p){
   const targets=byPin[p]||[]
   if(!targets.includes(key))key=targets[0]||null
  }
  const paths=links[key]||[]
  const peers=connected8(pin)
  const upper=bar.querySelector('.upper7')
  if(upper)upper.classList.toggle('feed7',paths.concat(peers).some(a=>a.split('/')[0].endsWith('11')))
  for(const b of canvas.querySelectorAll('button[data-pin]')){
   b.classList.toggle('direct8',peers.includes(b.dataset.pin))
   b.classList.toggle('trace7',paths.includes(b.dataset.pin))
   b.setAttribute('aria-pressed',b.dataset.pin===pin)
  }
  detail.textContent=''
  if(pin){
   const [label,num]=pin.split('/')
   const data=page.groups[label]?.[num]
   const detailed=pinDetails8(detail,pin)
   if(!detailed){
    addEl(detail,'small','Контакт колодки')
    addEl(detail,'strong',pin)
   }
   const targets=byPin[pin]||[]
   if(targets.length)rail7(detail,'',targets,k=>drawBook('Защита',k),k=>byPart[k+'@'+pin],key)
   else if(!detailed)addEl(detail,'div','Связь с предохранителем не установлена')
   if(peers.length)rail7(detail,'Напрямую по плате',peers,next=>turn7(null,next,focus?plugFor(next):null)).classList.add('jump8')
   if(!detailed&&data&&!targets.length&&!/^F\d/.test(data[1]))addEl(detail,'small',data[1]).className='extra7'
  }else if(key){
   addEl(detail,'small','Выбор на лицевой стороне')
   addEl(detail,'strong',key)
  }else{
   addEl(detail,'strong','Колодки')
   addEl(detail,'div','Нажми на пин или название колодки для увеличения')
  }
  if(key){
   addEl(detail,'div',page.groups.Защита[key][1])
   if(paths.length)rail7(detail,'Выводы цепи',paths,p=>{
    const target=plugFor(p)
    if(target&&(!target.w||focus&&focus!==target))turn7(key,p,target)
    else show(p)
   },p=>byPart[key+'@'+p],pin)
   else addEl(detail,'p','Связи не указаны')
  }
  detail.scrollTop=0
  $('#badge').textContent=key||'Оборот'
  $('#info').textContent=(focus?focus.label+' · ':'')+(back.figure===16?'Блок на 115 выводов · реле сгруппированы условно':back.figure===56?'Сверху салон · снизу моторный отсек':back.figure===72?'Вид на штыри блока · фиксатор снизу':'Вид на штыри · сверху салон, снизу моторный отсек')+' · '+(peers.length?'голубым — прямые связи':paths.length?'золотым отмечена цепь':'сверь маркировку')
 }
 for(const s of focus?[focus]:plugs.filter(o=>o.w)){
  const group=addEl(canvas,'div','');group.className='jack7 '+s.point
  const big=!!focus
  let {x,y,w,h,rows,cols}=s
  if(big){
   w=Math.min(94,cols*23);h=Math.min(76,rows*32);x=(100-w)/2;y=(100-h)/2+6
  }
  Object.assign(group.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%',gridTemplateColumns:'repeat('+cols+',1fr)',gridTemplateRows:'repeat('+rows+',1fr)'})
  const name=addEl(group,'button',s.label,()=>big?turn7(key,null):turn7(key,pin,s))
  name.className='name7'
  for(const [k,[a,b,c,d]] of Object.entries(s.pins)){
   const address=pinId7(s.label,k)
   const button=addEl(group,'button',k,()=>show(address))
   button.dataset.pin=address;button.className='pole7'
   button.style.gridArea=(b+1)+' / '+(a+1)+' / span '+d+' / span '+c
   button.setAttribute('aria-label',address)
   const info=samaraPins.get(page)?.[address]
   if(info?info.color:byPin[address])button.classList.add('known7')
   if(info)button.setAttribute('aria-label',address+' · '+info.label+' · '+info.color)
  }
 }
 if(focus)canvas.classList.add('big7')
 if(back.figure===56)canvas.classList.add('classic7')
 if(back.figure===16)canvas.classList.add('flat7')
 if(focus&&focus.rows>6)canvas.classList.add('tall7')
 show(pin)
}

