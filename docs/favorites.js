const favoritesStorageKey='autopin:favorites'
const favoriteKeys=new Set()
try{
 const savedFavorites=JSON.parse(localStorage.getItem(favoritesStorageKey))
 if(Array.isArray(savedFavorites)){
  for(const key of savedFavorites)if(typeof key==='string')favoriteKeys.add(key)
 }
}catch(e){}

function favoriteKey(...parts){return JSON.stringify(parts)}
function bookFavoriteKey(tab,item,...parts){return favoriteKey('book',tab,item.name,item.version,...parts)}
function pinFavoriteKey(pin){return favoriteKey('pin',profile[0],pin)}

function favoriteRow(control,key,onlyFavorite=false){
 const row=document.createElement('div')
 row.className='favorite-row'
 row.dataset.favorite=key
 control.replaceWith(row)
 row.appendChild(control)
 const star=document.createElement('button')
 const name=(control.querySelector('b')||control).textContent.trim()
 star.className='favorite-toggle'
 star.type='button'
 row.appendChild(star)
 function updateStar(){
  const marked=favoriteKeys.has(key)
  star.textContent=marked?'★':'☆'
  star.setAttribute('aria-pressed',String(marked))
  star.setAttribute('aria-label',(marked?'Убрать из избранного: ':'В избранное: ')+name)
  star.title=star.getAttribute('aria-label')
 }
 updateStar()
 star.onclick=()=>{
  const parent=row.parentElement
  const marked=favoriteKeys.delete(key)
  if(!marked)favoriteKeys.add(key)
  try{localStorage.setItem(favoritesStorageKey,JSON.stringify([...favoriteKeys]))}catch(e){}
  if(marked&&onlyFavorite)row.remove()
  else updateStar()
  sortFavoriteRows(parent)
  if(row.isConnected)star.focus({preventScroll:true})
  if(!marked)parent.scrollTop=0
 }
 return row
}

function sortFavoriteRows(parent){
 const rows=[...parent.children].filter(row=>row.dataset.favorite)
 const rank=new Map([...favoriteKeys].map((key,i)=>[key,i+1]))
 rows.forEach((row,i)=>{if(row.dataset.order===undefined)row.dataset.order=i})
 const start=rows[0]?Array.prototype.indexOf.call(parent.children,rows[0]):0
 rows.sort((a,b)=>(rank.get(b.dataset.favorite)||0)-(rank.get(a.dataset.favorite)||0)||a.dataset.order-b.dataset.order)
 for(let i=0;i<rows.length;i++){
  if(parent.children[start+i]!==rows[i])parent.insertBefore(rows[i],parent.children[start+i])
 }
}

function showFavorites(){
 list.replaceChildren()
 for(const key of [...favoriteKeys].reverse()){
  let parts
  try{parts=JSON.parse(key)}catch(e){continue}
  if(!Array.isArray(parts))continue
  const entry=favoriteEntry(parts)
  if(!entry)continue
  const [title,subtitle,open]=entry
  const button=addEl(list,'button','',open)
  addEl(button,'b',title)
  addEl(button,'small',subtitle)
  favoriteRow(button,key,true)
 }
 addEl(list,'p','Пока нет избранного. Нажмите ☆ рядом с нужной схемой, разъёмом или контактом.').className='favorites-empty'
}

function favoriteEntry([type,scope,name,detail,section,contact]){
 if(type==='book'){
  if(!shelf[scope]||!Number.isInteger(scope))return
  const i=shelf[scope].findIndex(item=>item.name===name&&item.version===detail)
  if(i<0)return
  const item=shelf[scope][i]
  if(section===undefined)return [name,detail,()=>openBook(scope,i)]
  const target=(scope===1||scope===instrumentCategory)?unifiedEntry(item,section,contact):item.groups[section]?.[contact]
  if(!target)return
  return [section+' / '+contact,name+' · '+target[1],()=>openBook(scope,i,section,contact)]
 }

 const loom=catalog.find(([id])=>id===scope)
 if(!loom)return
 const [,model,controller,partNumber]=loom
 const context=model+' · '+controller
 if(type==='ecu')return [model,controller+' · '+partNumber,()=>activate(scope)]
 const open=()=>openLoomFavorite(type,scope,name,detail)
 if(typeof name!=='string')return
 if(type==='connector')return [connectorTitle9({name}),context+' · '+detail,open]
 if(type==='pin')return ['Контакт '+name,context,open]
 if(type==='wds-bank'||type==='wds-end')return [name,context,open]
}

function openLoomFavorite(type,id,name,detail){
 activate(id)
 if(type==='connector'){
  const plug=plugs.find(p=>p.name===name&&(p.title===detail||p.sensor?.legacyTitles?.includes(detail)))
  if(plug)choose(plug)
 }else if(type==='pin'){
  for(let i=1;i<=count;i++){
   if(pinName(i)===name&&cavity(i)){selectPin(i);break}
  }
 }else if(type==='wds-bank'){
  const i=banks.findIndex(b=>b.name===name)
  if(i>=0)switchBank(i)
 }else if(type==='wds-end'){
  const end=wdsEnds().find(e=>e.name===name)
  const pin=end?.ids.find(Boolean)
  if(pin){wdsPreferred=end.name;selectPin(pin)}
 }
}
