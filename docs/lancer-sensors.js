let lancerBranches=new Map()

function loadLancerSensors(data){
 lancerBranches=new Map()
 const family=lancerSensorFamilies[data.sensors.family]
 const devices=new Map()
 for(const [id,sensor] of Object.entries(family.connectors)){
  const terminals=new Map(sensor.contacts.map(([number,role,status])=>[String(number),{role,status,ecu:[]}]))
  const p={name:sensor.id,title:[sensor.name,sensor.condition].filter(Boolean).join(' · '),
   sensor:{...sensor,terminals,legacyTitles:[]},links:{}}
  devices.set(id,p)
  plugs.push(p)
 }
 for(const [number,links] of Object.entries(data.sensors.links)){
  const branches=[]
  for(const [id,contact,address] of links){
   const plug=devices.get(id),pin=String(contact)
   const terminal=plug.sensor.terminals.get(pin)
   terminal.ecu.push({number:Number(number),address})
   plug.links[pin]=[terminal.ecu[0].number,terminal.role]
   branches.push([plug,pin])
  }
  lancerBranches.set(Number(number),branches)
 }
 // Сохраняем старые названия для избранного и трассу, которой нет в дополнении.
 for(const [name,contact,number,title,source] of data.traces){
  const pin=String(contact)
  const branch=lancerBranches.get(number)?.find(([p,k])=>p.name===name&&k===pin)
  if(branch){branch[0].sensor.legacyTitles.push(title);continue}
  if(lancerBranches.has(number)||plugs.some(p=>p.name===name))continue
  const p={name,title,links:{[pin]:[number,pins[number]||title]},sensor:{
   name:title,shape:'unknown',legacySource:data.sources[source],
   terminals:new Map([[pin,{role:pins[number]||title,status:'linked',ecu:[{number,address:data.addresses.get(number)}]}]])
  }}
  plugs.push(p)
  lancerBranches.set(number,[[p,pin]])
 }
 for(const [number,branches] of lancerBranches){
  if(pins[number])continue
  const descriptions=[...new Set(branches.map(([p,k])=>p.sensor.terminals.get(k).role))]
  pins[number]=descriptions.join(' / ')+(branches.every(([p])=>p.sensor.condition)?' · Зависит от комплектации':'')
 }
}

function selectLancerPin(number){
 const choices=lancerBranches.get(number)||[]
 const previous=choices.find(([p,k])=>p===current&&k===key)||
  choices.find(([p])=>p===preferred)
 const conditional=choices.length>1&&choices.some(([p])=>p.sensor.condition)
 const [device,contact]=previous||(!conditional&&choices[0])||[null,'']
 if(current!==device)mate=false
 num=number;current=device;key=contact
 render();reveal()
}

function chooseLancerSensor(device,contact,from=null){
 if(current!==device)mate=false
 preferred=current=device
 key=contact
 const targets=device.sensor.terminals.get(contact)?.ecu||[]
 num=from??targets.find(t=>t.number===num)?.number??targets[0]?.number??0
 render();reveal()
}

const lancerSensorStatus={
 external:'Внешняя цепь',unknown:'Назначение не подтверждено',
 not_wired_in_source:'На этой схеме провод отсутствует'
}
function lancerSensorSourcesFor(parent,sensor){
 const addLink=(label,url)=>{
  if(!url)return
  const a=addEl(parent,'a',label)
  a.href=url
 }
 const source=lancerSensorSources[sensor.source]
 const drawing=lancerSensorSources[sensor.geometrySource]
 addLink('Электросхема',source?.manual_page||sensor.legacySource)
 if(drawing?.figure)addLink('Чертёж разъёма'+(drawing.figure_number?' · '+drawing.figure_number:''),drawing.figure)
 else if(drawing&&drawing!==source)addLink('Источник геометрии',drawing.manual_page)
}

function lancerBranchSelector(side,choices){
 if(choices.length<=1)return
 const select=document.createElement('select')
 select.className='sensor-branches'
 select.setAttribute('aria-label','Разъём и условие подключения')
 addEl(select,'option','Выбери разъём · '+choices.length+' ветви').value=''
 for(const [i,[p,k]] of choices.entries()){
  const option=addEl(select,'option',[p.name+'/'+k,p.sensor.name,p.sensor.condition].filter(Boolean).join(' · '))
  option.value=String(i)
  if(p===current&&k===key)option.selected=true
 }
 select.onchange=()=>{
  if(select.value===''){current=preferred=null;key='';render();return}
  const [device,contact]=choices[Number(select.value)]
  chooseLancerSensor(device,contact,num)
 }
 side.append(select)
}

function lancerSensorFace(side,p){
 const {sensor}=p
 const shape=lancerSensorShapes[sensor.shape]
 const visible=shape?.rows&&shape.status!=='not_for_render'
 addEl(side,'strong',p.name)
 addEl(side,'small',sensor.name)
 if(sensor.condition)addEl(side,'small',sensor.condition).className='sensor-condition'
 const makeContact=(row,pin)=>{
  const terminal=sensor.terminals.get(String(pin))
  const b=addEl(row,'button',String(pin),()=>chooseLancerSensor(p,String(pin)))
  b.className=String(pin)===key?'on':terminal?.ecu.length?'':'off'
  b.setAttribute('aria-pressed',String(pin)===key)
  b.setAttribute('aria-label','Контакт '+pin+(terminal?' · '+terminal.role:''))
  if(!terminal)b.disabled=true
 }
 if(visible){
  const face=addEl(side,'div','')
  face.className='plug lancer-sensor sensor-'+sensor.shape
  if(mate)face.classList.add('sensor-mate')
  const latch=shape.latch
  if(latch.status==='tab_visible_not_mechanically_verified'){
   const tab=addEl(face,'span','')
   tab.className='sensor-tab sensor-tab-'+latch.side
   tab.style.setProperty('--tab-x',100*(mate?1-latch.normalized_center_x:latch.normalized_center_x)+'%')
   tab.title='Выступ на схеме'
  }
  for(const pins of shape.rows){
   const row=addEl(face,'div','')
   for(const pin of mate?[...pins].reverse():pins)makeContact(row,pin)
  }
  const controls=addEl(side,'div','')
  controls.className='switches sensor-orientation'
  const view=addEl(controls,'button',mate?'Колодка жгута ⇄':'Устройство ⇄',flipMate)
  view.id='mate'
  view.setAttribute('aria-label',mate?'Показать сторону устройства':'Показать ответную колодку жгута')
  view.setAttribute('aria-pressed',String(mate))
  addEl(controls,'small',latch.status==='tab_visible_not_mechanically_verified'?
   'Выступ по схеме · защёлка не проверена':'Защёлка не подтверждена').className='guide'
 }else{
  addEl(side,'small','Форма и порядок полостей не подтверждены')
  const rows=addEl(side,'div','')
  rows.className='sensor-contact-list'
  for(const [pin,contact] of sensor.terminals){
   const row=addEl(rows,'div','')
   makeContact(row,pin)
   addEl(row,'span',contact.role)
  }
 }
 if(sensor.notes||sensor.via||shape?.outline_ru){
  const details=addEl(side,'details','')
  details.className='sensor-more'
  addEl(details,'summary','Форма и источники')
  if(shape?.outline_ru)addEl(details,'p',shape.outline_ru+(shape.status==='approximate'?' Форма приблизительная.':''))
  if(shape?.top_orientation_ru)addEl(details,'p',shape.top_orientation_ru)
  if(sensor.via)addEl(details,'p',sensor.via)
  if(sensor.notes)addEl(details,'p',sensor.notes)
  lancerSensorSourcesFor(details,sensor)
 }
}

function renderLancerSensors(data){
 const p=current,side=$('aside')
 const selected=p?.sensor.terminals.get(key)
 const related=new Set(selected?.ecu.map(t=>t.number))
 const choices=lancerBranches.get(num)||[]
 $('main').classList.toggle('split',!!(p||num))
 for(const [i] of data.addresses){
  const button=$('#p'+i)
  if(button)button.className=i===num?'on':related.has(i)?'related':pins[i]?'':'off'
 }
 side.replaceChildren()
 lancerBranchSelector(side,choices)
 if(p)lancerSensorFace(side,p)
 else if(num&&!choices.length){
  addEl(side,'strong','Ответный разъём')
  addEl(side,'small','Связь в предоставленной схеме не указана')
 }
 $('#reset').hidden=false
 const address=num?data.addresses.get(num)+'/'+num:''
 $('#badge').textContent=address?'ЭБУ '+address:p&&key?p.name+'/'+key:''
 const info=$('#info')
 info.replaceChildren()
 const status=selected&&lancerSensorStatus[selected.status]
 const targets=selected?.ecu.map(t=>t.address+'/'+t.number).join(' · ')
 const title=selected?.role||(num?pins[num]||'Назначение не подтверждено':p?'Выбери контакт справа':'Выбери контакт ЭБУ')
 const line=selected?[p.name+'/'+key,targets?'ЭБУ '+targets:status,p.sensor.condition].filter(Boolean).join(' · '):
  [address,p? p.sensor.condition:choices.length?'Выбери разъём и подходящее исполнение':!num?'Серый контакт — назначение не подтверждено':''].filter(Boolean).join(' · ')
 addEl(info,'b',title)
 addEl(info,'br','')
 addEl(info,'small',line)
}
