function menuOrder11(){
 const names=plugs.map(connectorTitle9),ids=names.map((_,i)=>i)
 function pack(pattern,after){
  const group=ids.filter(i=>pattern.test(names[i]))
  if(!group.length)return
  const anchor=after&&ids.find(i=>after.test(names[i]))
  if(after&&anchor==null)return
  const first=ids.indexOf(group[0])
  for(const i of group)ids.splice(ids.indexOf(i),1)
  group.sort((a,b)=>names[a].localeCompare(names[b],'ru',{numeric:true}))
  ids.splice(after?ids.indexOf(anchor)+1:first,0,...group)
 }
 pack(/^Форсунка [1-6]$/)
 pack(/^Индивидуальная катушка [1-6]$/)
 pack(/^Модуль зажигания$/,/^Индивидуальная катушка 4$/)
 pack(/^ДК2$/,/^ДК1?$/)
 pack(/^Панель$/,/^Жгут форсунок$/)
 return ids
}
const wire11={Ж:['жёлтый','#ffdc38'],Г:['голубой','#31b6ff'],П:['красный','#fe4343'],Ч:['чёрный','#080b10'],К:['коричневый','#a76741'],З:['зелёный','#28cd78'],Б:['белый','#fff'],О:['оранжевый','#ff922b']}
function pair11(grid,head,cells,detail,selected){
 const tow=page.name.includes('фаркопа'),groups=page.groups
 const right=g=>/^(Прав|Справа|57)/.test(g)
 const family=g=>g.replace(/^(Левый|Правый|Слева|Справа)/,'').replace(/ · (24|25)$/,'').replace(/P([12])\.\d/,'P$1')
 const oda=page.name.includes('Ода')
 const pair=tow?[part,part]:oda?['53','57 · верхняя','57 · нижняя']:Object.keys(groups).filter(g=>family(g)===family(part))
 const split=pair.length===1
 const sides=split?[part,part]:pair
 const single=/210[1236]$/.test(page.name)
 const logical=['Лампы','Функции','Провода'].includes(page.kind)&&!single
 const plate=page.name==='ВАЗ 2105'
 head.textContent=''
 if(!tow&&!oda){
  for(const g of Object.keys(groups).filter(g=>!right(g))){
   if(!split&&Object.keys(groups).length===2)break
   const title=family(g).replace(/^ · /,'').trim()
   addEl(head,'button',title,()=>drawBook(g)).setAttribute('aria-pressed',family(g)===family(part))
  }
 }
 let active=selected,sideIndex=right(part)?1:0
 const flip=tow||(!logical&&!single&&!plate)
 if(flip)addEl(head,'button',(viewState.mirror?'Со стороны проводов':'Лицевая сторона')+' ⇄',()=>{viewState.mirror=!viewState.mirror;drawBook(part,active)})
 if(!head.children.length)addEl(head,'b',single?'Отдельные клеммы':plate?'Вид на дорожки платы':page.kind==='Лампы'?'Позиции ламп на схеме':'Цепи фонаря')
 cells.textContent=''
 cells.className='pair11'
 const cards=['Левый','Правый'].map((name,i)=>{
  const card=addEl(cells,'div','')
  addEl(card,'b',tow?(i?'Розетка':'Вилка'):name)
  return card
 })
 const buttons=[]
 function select(g,id,index){
  active=id;sideIndex=index
  const [code,label]=groups[g][id]
  detail.textContent=''
  addEl(detail,'small',cards[index].firstChild.textContent+(tow?'':' · '+page.name))
  addEl(detail,'strong',id+(code?' · '+code:''))
  addEl(detail,'div',label)
  const color=page.kind==='Провода'?id:code
  if(!tow&&color&&wire11[color[0]]&&[...color].every(c=>wire11[c]))addEl(detail,'p',[...color].map(c=>wire11[c][0]).join(' / '))
  for(const b of buttons)b.setAttribute('aria-pressed',b.dataset.key===id&&(tow||b.dataset.group===g&&+b.dataset.side===index))
  if(!tow){
   part=g
   lampView7(detail,id,k=>select(g,k,index))
  }
  detail.scrollTop=0
 }
 sides.forEach((g,i)=>{
  const index=oda?+right(g):i,card=cards[index],data=groups[g]
  const ids=Object.keys(data)
  const box=addEl(card,'div','')
  function pin(parent,k){
   if(!data[k]){addEl(parent,'i',k==='-'?'':'—');return}
   const [code,label]=data[k]
   const mark=tow&&ids.length===7?code:k
   const b=addEl(parent,'button',mark,()=>select(g,k,index))
   if(mark!==k)b.style.fontSize='2.9vh'
   buttons.push(b);Object.assign(b.dataset,{key:k,group:g,side:index})
   b.setAttribute('aria-label',k+' · '+(mark===k?'':mark+' · ')+label)
   if(!tow){
    const c=page.kind==='Провода'?k:code
    if(c&&wire11[c[0]]&&c.length<=2){
     b.style.setProperty('--wire',wire11[c[0]][1])
     b.style.setProperty('--stripe',wire11[c[1]]?.[1]||wire11[c[0]][1])
    }
    addEl(b,'small',label.split(' · ')[0].replace(/.*противотуманный свет/i,'ПТФ').replace(/.*поворот/i,'Поворот').replace('Стоп-сигнал','Стоп').replace('Задний ход','ЗХ'))
   }
   return b
  }
  if(tow){
   box.className='disc11'+(viewState.mirror?' back11':'')
   const many=ids.length===13
   ids.forEach((k,j)=>{
    const [x,y]=(many?pins13:pins7)[j]
    const b=pin(box,k)
    Object.assign(b.style,{left:(!!index!==viewState.mirror?x:100-x)+'%',top:y+'%',width:many?'19%':'26%'})
   })
   return
  }
  const spec=connector(page,g)
  let rows=spec?.rows||[ids.join(' ')]
  if(single||logical||plate)rows=ids.map(k=>k)
  if(page.kind==='Порядок')rows=ids.map(k=>k)
  box.className=(single?'tabs11':logical?'logic11':'case11')+' '+(spec?.catch||'')+(spec?.key?' keyed11':'')
  if(plate&&index)rows=['Г З ОЧ - Ж П Ч']
  for(const row of rows){
   const line=addEl(box,'div','');line.className='row11'
   const pins=row.split(' ')
   if(flip&&viewState.mirror)pins.reverse()
   for(const k of pins)pin(line,k)
  }
 })
 $('#badge').textContent=tow?'ISO':page.kind
 $('#info').textContent=tow?'Шарнир розетки сверху · номера на корпусе · '+page.version:single?'Клеммы по цвету, без привязки к месту · масса на корпус':logical?'Схема цепей · расположение гнёзд не подтверждено':plate?'Справа плата проводами вниз · слева только цепи по цветам':connector(page,part)?.note||page.version
 if(tow&&!page.refs.includes(towSource7))page.refs.push(towSource7)
 const initial=buttons.find(b=>b.dataset.group===part&&b.dataset.key===selected)||buttons.find(b=>b.dataset.group===part)
 if(selected!==null)initial?.click()
 else addEl(detail,'div','Выбери контакт')
}
function feedback11(){
 panel.hidden=false
 panel.classList.remove('picker')
 search.hidden=true
 $('#heading').textContent='Обратная связь'
 list.textContent=''
 addEl(list,'p','Если вы не нашли нужную вам распиновку, обнаружили ошибку или неточность, напишите мне в соц. сети, и мы добавим нужную вам схему или исправим ошибки')
 for(const [name,url] of [['Telegram','https://t.me/kosnki_kosn'],['VK','https://vk.ru/kosnki_kosn']]){
  const a=addEl(list,'a',name+' · '+url)
  a.href=url
 }
 const phone='89531624322'
 addEl(list,'button','Телефон · '+phone+'  ⧉',async()=>{
  try{
   if(window.Phone11)Phone11.copyNumber()
   else await navigator.clipboard.writeText(phone)
   status.textContent='Номер скопирован'
  }catch(e){status.textContent='Скопируй вручную · '+phone}
 })
 const status=addEl(list,'small','Нажми на номер, чтобы скопировать')
 list.scrollTop=0
}
