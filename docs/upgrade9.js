const adapter9={name:'ИКЗ → Модуль зажигания',version:'Переходник · 5 → 3',kind:'Переходник',url:'Схема пользователя · фото 4–6',refs:[],groups:{'Разъёмы':{}}}
const circuit9={'1b':['1','4'],'1a':['2','3'],'15':['5']}
for(const [port,pair] of Object.entries(circuit9)){
 const line='ИКЗ '+pair.join(' + ')+' ↔ '+port
 const text=port==='15'?'Питание от зажигания':port==='1b'?'Цилиндры 1 и 4 · ЭБУ 5 и 4':'Цилиндры 2 и 3 · ЭБУ 1 и 2'
 for(const k of [...pair,port])adapter9.groups.Разъёмы[k]=['',line+' · '+text]
}
misc.push(adapter9)
function connectorTitle9(p){
 if(/^Катушка [1-6]$/.test(p.name))return 'Индивидуальная катушка '+p.name.slice(-1)
 return p.name==='Катушка'?'Модуль зажигания':p.name
}
const panelJunction9={
 layout:'123/456/789',
 title:'9 контактов · ВАЗ 2114',
 purposes:['Спидометр','Минус лампы Check Engine','Расход топлива · маршрутный компьютер','Концевик водительской двери · АПС','Тахометр','Плюс лампы Check Engine и реле стартера','Минус реле стартера','Плюс от замка зажигания','Уровень топлива']
}
function extend9(){
 for(const p of plugs){
  if(/^Катушка [1-6]$/.test(p.name)||p.name==='Катушка'){
   for(const [n] of Object.values(p.links))if(typeof n==='number'&&pins[n])pins[n]=pins[n].replace(/^Катушка( зажигания)?/i,connectorTitle9(p))
  }
 }
 const base=plugs.find(p=>p.name==='Панель')
 if(base){
  const legacy=count===55
  const p16=legacy?{name:'Панель',layout:'12/34/567/89A/BCD/EFG',links:{},title:'16 · сравнение с Я7.2'}:base
  if(!legacy)p16.title='16 контактов · коса ЭБУ'
  const p9={name:'Панель',title:panelJunction9.title,layout:panelJunction9.layout,guide:'top',links:{}}
  const cross=['6','7','5','','9','F','G','3','E']
  cross.forEach((k,i)=>{
   const info=panelJunction9.purposes[i]+' · '+(k?'16-конт. №'+parseInt(k,21):'нет пары на фото')
   if(legacy&&k)p16.links[k]=['Сравнение',panelJunction9.purposes[i]+' · 9-конт. №'+(i+1)]
   p9.links[i+1]=[p16.links[k]?.[0]||'АПС',info]
  })
  if(legacy)base.title='8 контактов · штатная'
  const variants=legacy?[p16,p9,base]:[p16,p9]
  for(const p of variants)p.variants9=variants
  if(legacy){base.hiddenMenu9=true;plugs.unshift(p16)}
  p9.hidden9=true;plugs.push(p9)
 }
 const loom=plugs.find(p=>p.name==='Жгут катушек')
 if(count===81&&loom&&[5,1,2,4].every((v,i)=>loom.links[i+1]?.[0]===v)){
  bus['ИКЗ 1+4']=[5,4];bus['ИКЗ 2+3']=[1,2]
  plugs.push({name:'Модуль зажигания',title:'Через переходник ИКЗ',layout:'BPA',guide:'top',adapter:true,links:{A:['ИКЗ 2+3','1a · ИКЗ 2+3 · ЭБУ 1 и 2'],B:['ИКЗ 1+4','1b · ИКЗ 1+4 · ЭБУ 5 и 4'],P:loom.links[5]}})
 }
}
function nextPanel9(){
 const a=current.variants9,p=a[(a.indexOf(current)+1)%a.length]
 const links=['','6','7','5','','9','F','G','3','E']
 const target=current.layout==='123/456/789'?links[key]:p.layout==='123/456/789'&&links.indexOf(key)>0?String(links.indexOf(key)):''
 choose(p,current.layout==='1234/5678'||p.layout==='1234/5678'?'':target||'')
}
function adapterView9(cells){
 cells.className='adapter9'
 const terminals=[...cells.querySelectorAll('button')]
 const lines=[
  ['1b','M25 85.2 H35 V32.4',1],['1b','M25 32.4 H49 V25 H75',4],
  ['1a','M25 50 H46 V67.6',3],['1a','M25 67.6 H54 V75 H75',2],
  ['15','M25 14.8 H62 V50 H75',5]
 ]
 cells.innerHTML='<svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">'+lines.map(([id,d,pin])=>'<path class="gap9" d="'+d+'"/><path data-pin="'+pin+'" data-line="'+id+'" d="'+d+'"/>').join('')+'</svg>'
 for(const [x,y,port] of [[35,32.4,'1b'],[46,67.6,'1a']]){
  const dot=addEl(cells,'i','')
  dot.className='joint9';dot.dataset.line=port
  dot.style.left=x+'%';dot.style.top=y+'%'
 }
 for(const [side,order] of [['left',['5','4','3','2','1']],['right',['1b','15','1a']]]){
  const housing=addEl(cells,'div','')
  housing.className='housing9 '+side+'9'
  housing.setAttribute('aria-label',side==='left'?'ИКЗ · защёлка слева':'Модуль · защёлка справа')
  for(const key of order)housing.appendChild(terminals.find(el=>el.dataset.key===key))
 }
 $('#info').textContent='Вид на гнёзда · точки — соединения. ИКЗ · 1 белый, 2 зелёный, 3 серый, 4 жёлтый, 5 красный. Проверь совместимость ЭБУ и прошивки.'
}
function highlight9(id){
 const port=Object.keys(circuit9).find(k=>k===id||circuit9[k].includes(id))
 for(const el of document.querySelectorAll('#cells button'))el.classList.toggle('linked9',el.dataset.key===port||circuit9[port].includes(el.dataset.key))
 for(const el of document.querySelectorAll('#cells [data-line]'))el.classList.toggle('active9',el.dataset.line===port)
}
