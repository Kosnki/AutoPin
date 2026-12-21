// Порядок задаётся в проекции альбома. Ответная часть зеркальна по горизонтали.
const viewState={list:false,mirror:false,large:false,portrait:false}
const ax3406='https://autostol63.ru/granta/standartnoe_granta/razem-k-zhgutu-zadnego-fonarya-lada-kalina---granta---priora.html'
const plate6='https://avtomagazin163.ru/razem-dlya-zadnego-fonarya-2105-2108-21213-niva-60911/'
function connector(item,section){
 const data=item.groups[section],keys=Object.keys(data),name=item.name
 if(category===1){
  if(item===families[7]){
   const rows={'Ш1':['4 8','3 7','2 6','1 5'],'Ш2':['1 2 3 4 5 6 7 8 9 10 11','- 12 13 14 15 16 17 18 19 20 21'],'Ш3':['1 2 3','4 5 6'],'Ш4':['9 17','8 16','7 15','6 14','5 13','4 12','3 11','2 10','1 -'],'Ш5':['4 1','5 2','6 3']}
   if(rows[section])return {rows:rows[section],note:'Вид по схеме блока'}
  }
  return null
 }
 if(/^(Калина|Приора|Гранта)/.test(name)){
  if(!item.refs.includes(ax3406))item.refs.push(ax3406)
  return {rows:['5 6','3 4','1 2'],catch:'tb',key:true,note:'AX3406 · ключи слева'}
 }
 if(name==='Веста'){
  if(keys.length===3)return {rows:['3 1 2'],catch:'b',note:'Защёлка снизу'}
  if(section.includes('P1.'))return {rows:['2 1'],catch:'t',note:'Защёлка сверху'}
  return {rows:['2 1'],catch:'b',note:'Защёлка снизу'}
 }
 if(name==='ВАЗ 2115'){
  const left=section.startsWith('Слева'),outer=section.endsWith('кузов')
  return {rows:[left===outer?'4 3 1 2':'2 1 3 4'],plate:true,note:'По рисунку платы · провода вниз'}
 }
 if(item.kind==='Лампы')return {rows:keys,logical:true,note:'Порядок проводов по рисунку · номера ламп'}
 if(name.includes('фаркопа'))return null
 if(item.kind==='Функции')return {rows:[keys.join(' ')],logical:true,individual:true,note:'Функции ламп · геометрия неизвестна'}
 if(item.kind==='Провода'){
  if(name==='ВАЗ 2105')return {rows:[keys.join(' ')],center:true,logical:true,note:'Цепи по цветам · порядок не подтверждён'}
  if(name.includes('2110')||name.includes('2115'))return {rows:[keys.join(' ')],logical:true,note:'Цепи секции · порядок гнёзд не подтверждён'}
  return {rows:[keys.join(' ')],logical:true,individual:true,note:'Отдельные клеммы по цвету · масса на корпус'}
 }
 if(keys.length===6){
  if(!item.refs.includes(plate6))item.refs.push(plate6)
  const source='https://cargen.ru/catalog/1_remontnye_nabory_elektroprovodki/18543/'
  if(!item.refs.includes(source))item.refs.push(source)
  return {rows:['1 2 3 - 4 5 6'],center:true,note:item.kind==='Порядок'?'Сверху вниз по плате':'Линейная колодка · ориентир по контакту 1'}
 }
 return null
}
function diagramFor(item,section){
 if(item.gazRear?.section===section)return item.gazRear
 if(item.terminalDiagram?.section===section)return item.terminalDiagram
 const back=backs.get(item)
 const plug=back?.plugs.find(o=>o.label===section&&o.label.startsWith('Выводы')===false)
 if(plug){
  const boxes={}
  for(const [n,[x,y,w,h]] of Object.entries(plug.pins)){
   boxes[n]=[viewState.mirror?plug.cols-x-w:x,y,w,h]
  }
  return {boxes,w:plug.cols,h:plug.rows,plug:true,note:'По чертежу блока · штриховка без данных'}
 }
 if(section==='Защита'){
  const base=physical.get(item)
  if(base.h<=base.w||viewState.portrait)return base
  const boxes={}
  for(const [id,[x,y,w,h]] of Object.entries(base.boxes))boxes[id]=[y,base.w-x-w,h,w]
  return {boxes,w:base.h,h:base.w,turned:true,note:'Верх блока слева · поворот на 90°'}
 }
 const c=connector(item,section)
 if(!c)return null
 const boxes={},rows=c.rows.map(s=>s.split(' ')),w=rows[0].length
 rows.forEach((row,y)=>row.forEach((id,x)=>{
  if(id!=='-')boxes[id]=[viewState.mirror?w-1-x:x,y,1,1]
 }))
 return {...c,boxes,w,h:rows.length,plug:true}
}
function diagramView(grid,cells,scheme,selection,choose,terminal){
 const {w,h,boxes,plug}=scheme
 const controls=addEl(grid,'div','');controls.id='tools6'
 const stage=addEl(grid,'div','');stage.id='stage6'
 if(scheme.rearContacts)grid.querySelector('#sections').appendChild(controls)
 else grid.insertBefore(controls,cells)
 grid.insertBefore(stage,cells)
 const mode=viewState
 const redraw=()=>drawBook(part,selection(),terminal?.())
 const action=(label,fn)=>addEl(controls,'button',label,()=>{fn();redraw()})
 action(mode.list?'Схема':'Список',()=>{mode.list=!mode.list;mode.large=false})
 if(mode.list){
  stage.remove()
  cells.classList.add('favorite-list')
  for(const button of [...cells.children])favoriteRow(button,bookFavoriteKey(category,page,part,button.dataset.key))
  sortFavoriteRows(cells)
  const active=cells.querySelector('button[data-key][aria-pressed=true]')
  if(active)cells.scrollTop=active.parentElement.offsetTop-cells.clientHeight/3
  return
 }
 if(scheme.rearContacts)action(mode.large?'Уменьшить':'Увеличить',()=>{mode.large=!mode.large})
 const holder=addEl(stage,'div','');holder.className='holder6'
 const shell=addEl(holder,'div','');shell.className='shell6 '+(plug?'socket6':'box6')
 shell.appendChild(cells);cells.className='physical6'
 const data=page.groups[part]
 const place=(el,[x,y,bw,bh])=>{
  Object.assign(el.style,{left:100*x/w+'%',top:100*y/h+'%',width:100*bw/w+'%',height:100*bh/h+'%'})
 }
 if(plug){
  if(scheme.individual)shell.className+=' individual6'
  if(scheme.center&&!scheme.logical)addEl(shell,'i','').className='divider6'
  if(!scheme.logical)action(mode.mirror?'Ответная ⇄':category===1?'Блок ⇄':scheme.plate?'Плата ⇄':'Коса ⇄',()=>mode.mirror=!mode.mirror)
  const cache='guideLatch:'+page.name+page.version+part
  let latch=scheme.catch||''
  if(!latch&&!scheme.individual){
   try{latch=localStorage.getItem(cache)||''}catch(e){}
   action(latch?'Моя защёлка ↻':'Задать защёлку',()=>{
    try{localStorage.setItem(cache,({t:'r',r:'b',b:'l',l:''})[latch]??'t')}catch(e){}
   })
  }
  for(const s of latch){
   const side=mode.mirror?({r:'l',l:'r'}[s]||s):s
   addEl(shell,'i','').className='latch6 '+side+(scheme.catch?'':' manual6')
  }
  if(scheme.key)for(const y of [15,76]){
   const key=addEl(shell,'i','')
   key.className='key6 '+(mode.mirror?'r':'l');key.style.top=y+'%'
  }
  const msg=(mode.mirror?'Зеркально · ':'')+(scheme.key&&mode.mirror?'AX3406 · ключи справа':scheme.center&&!scheme.logical?(mode.mirror?'№1 справа':'№1 слева')+' · ключ в центре':scheme.note)
  $('#info').textContent=scheme.individual?msg:msg+(!scheme.catch?(latch?' · жёлтым отмечена твоя защёлка':' · защёлка не подтверждена'):' · бирюзовым показан фиксатор')
 }else{
  if(!scheme.rearContacts&&physical.get(page).h>physical.get(page).w)action(mode.portrait?'Повернуть ↶':'Вертикально ↷',()=>mode.portrait=!mode.portrait)
  $('#info').textContent=scheme.rearContacts?scheme.note:(scheme.note||'Вид со стороны предохранителей')+' · сверяй исполнение с крышкой'
 }

 const unknown=[]
 for(const button of [...cells.children]){
  const k=button.dataset.key
  const rect=boxes[k]||boxes[k.replace('*','')]
  if(!rect||k.endsWith('*')&&data[k.slice(0,-1)]){
   button.hidden=true;unknown.push(k);continue
  }
  if(scheme.rearContacts){
   const group=gazRearHolder(page,k,rect,selection(),terminal(),choose)
   button.replaceWith(group)
   place(group,rect)
   continue
  }
  place(button,rect)
  button.className=scheme.studs?'stud6':plug?'pin6':/^[KR]/.test(k)?'relay6':'fuse6'
  if(!plug&&!scheme.rearContacts&&/^F/.test(k))button.firstChild.textContent=k.slice(1)
  if(scheme.individual)button.classList.add('lamp6')
  button.title=data[k][1]
  if(plug&&page.kind==='Лампы')button.classList.add('lamp6')
 }
 for(const [k,rect] of Object.entries(boxes)){
  if(data[k]||data[k+'*'])continue
  const empty=addEl(cells,'span',k.startsWith('Зап.')?'З':k)
  empty.className=['Ш11','X11'].includes(k)?'vacant6 x116':'vacant6'
  if(scheme.studs)empty.classList.add(k.startsWith('F')?'link6':'bus6')
  place(empty,rect)
 }
 if(unknown.length){
  const b=controls.firstChild;b.textContent+=' +'+unknown.length
  $('#info').textContent+=' · ещё в списке'
 }
 function size(){
  const X=stage.clientWidth,Y=stage.clientHeight
  const pad=plug?24:9
  const ratio=plug?1.45:1
  const unit=Math.min((X-pad*2)/w/ratio,(Y-pad*2)/h,plug?72:62)
  const ux=mode.large?Math.max(unit*ratio*1.3,scheme.rearContacts?68:46):Math.min((X-pad*2)/w,Math.max(unit*ratio*2,plug?42:40))
  const uy=mode.large?Math.max(unit*1.3,scheme.rearContacts?60:39):Math.min((Y-pad*2)/h,plug?73:unit*1.45)
  holder.style.width=w*ux+2*pad+'px';holder.style.height=h*uy+2*pad+'px'
  shell.style.inset=pad+'px'
  shell.style.fontSize=Math.min(plug?22:16,ux*.36,uy*.65)+'px'
  for(const el of cells.children){
   const id=el.dataset.key||el.textContent,b=boxes[id.replace('*','')]
   if(b)el.style.fontSize=Math.max(6,Math.min(plug?21:15,uy*b[3]*.63,(ux*b[2]-4)/((id.length+(plug&&!scheme.logical?1:0)-(!plug&&id.startsWith('F')&&el.dataset.key?1:0))*.65)))+'px'
  }
  if(mode.large)shell.classList.add('expanded6')
  if(scheme.rearContacts)cells.style.setProperty('--gaz-pin-size',Math.max(7,Math.min(16,ux*.29,uy*.44))+'px')
  const target=cells.querySelector('button[aria-pressed=true]:not([hidden])')
  if(target){
   const a=target.getBoundingClientRect(),b=stage.getBoundingClientRect()
   if(a.bottom>b.bottom||a.top<b.top)stage.scrollTop+=a.top-b.top-Y/2+a.height/2
   if(a.right>b.right||a.left<b.left)stage.scrollLeft+=a.left-b.left-X/2+a.width/2
  }
 }
 size()
 if(window.ResizeObserver){
  if(diagramView.observer)diagramView.observer.disconnect()
  diagramView.observer=new ResizeObserver(size);diagramView.observer.observe(stage)
 }
}

