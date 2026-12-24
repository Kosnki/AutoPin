const lancerProfiles=new Map()
// Отдельный диапазон идентификаторов сохраняет адреса избранного прежних схем.
const lancerIds={
 '4A91_early':41001,'4A92':41002,'4B10_early':41003,'4B11_early':41004,
 '4B10_late':41005,'4B11_late':41006,'4J10':41007,'4B11T_Ralliart':41008,
 '4B11T_Evolution':41009,BWC:41010,'4N13':41011,'4B12_MMNA':41012,'4B11_MMNA':41013
}
for(const [key,data] of Object.entries(lancerData)){
 const id=lancerIds[key]
 const {left,right,note}=lancerGeometries[data.geometry]
 const labels=key.startsWith('4B11T_')?['ECU-64','ECU-48']:[left.connector,right.connector]
 const connectors=[left,right].map((connector,i)=>({...connector,label:labels[i]}))
 const addresses=new Map()
 for(const c of connectors)for(const number of [...c.rows,...(c.power||[])].flat())addresses.set(number,c.label)
 const model=key==='4B11T_Evolution'?'Lancer Evolution X':key==='4B11T_Ralliart'?'Lancer X Ralliart':'Lancer X'
 const details=[data.applications,...(data.partNumbers||[])].join(' · ')
 lancerProfiles.set(id,{...data,connectors,addresses,geometryNote:note})
 mitsubishiProfiles.set(id,{note:data.note,junctions:()=>false})
 catalog.push([id,model+' · '+data.title,labels.join(' / '),details,addresses.size])
}

const lancerPinStatus={conditional:'Зависит от комплектации',partial:'Назначение уточнено частично'}
function loadLancer(id){
 const data=lancerProfiles.get(id)
 count=Math.max(...data.addresses.keys())
 for(const [number,description,status] of data.pins)pins[number]=description+(lancerPinStatus[status]?' · '+lancerPinStatus[status]:'')
 const targets=new Map()
 for(const [name,contact,number,title,source] of data.traces){
  if(!targets.has(name))targets.set(name,{title,links:{},source})
  targets.get(name).links[contact]=[number,pins[number]||title]
 }
 for(const [name,{title,links,source}] of targets){
  const order=Object.keys(links).join(' ')
  mitsubishiPlug(name,title,order,links,'')
  const target=plugs[plugs.length-1]
  target.faceNote='Подтверждённые номера · расположение условное'
  target.source=data.sources[source]
 }
}

function drawLancer(data){
 $('#banks').replaceChildren()
 const shell=$('.shell')
 const drawRows=(rows,cls='')=>'<div class="lancer-pin-bank '+cls+'">'+rows.map(row=>
  '<div class="row">'+(ecu?row:[...row].reverse()).map(terminal).join('')+'</div>').join('')+'</div>'
 const groups=ecu?data.connectors:[...data.connectors].reverse()
 shell.innerHTML=groups.map(c=>{
  const regular=drawRows(c.rows)
  const power=c.power?drawRows(c.power,'lancer-power'):''
  return '<div class="ecu-connector" style="--columns:'+(c.rows[0].length+(c.power?5:0))+'"><small>'+
   c.label+'</small><div class="lancer-banks">'+(ecu?power+regular:regular+power)+'</div></div>'
 }).join('')
}

function lancerHelp(data){
 panel.hidden=false;search.hidden=true;list.replaceChildren()
 addEl(list,'b',profile[1])
 addEl(list,'p',profile[3])
 addEl(list,'p',data.note)
 addEl(list,'p',data.geometryNote)
 addEl(list,'p','ЭБУ — вид со стороны контактов блока. Колодка в косе — зеркальный вид на гнёзда. Размеры условные. Серый контакт — назначение не подтверждено. Справа показаны только подтверждённые связи, форма ответного разъёма условная.')
 const record=data.pins.find(([n])=>n===num)
 const refs=[...new Set([...(record?.[3]||[]).map(i=>data.sources[i]),...(current?.source?[current.source]:[]),...data.sources])]
 refs.forEach((url,i)=>{
  const a=addEl(list,'a','Источник '+(i+1)+' · '+new URL(url).hostname)
  a.href=url
 })
 list.scrollTop=0
}
