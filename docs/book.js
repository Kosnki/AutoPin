let page=null,category=0,part='',selectedMake=''
installUnifiedBooks(window.autoPinBookEntries||[])
const shelf=[null,[...families,...gazNextBlocks,...unifiedNewBlocks],misc,null,instrumentPanels]
const carSections=[[0,'ЭБУ'],[1,'Монтажный блок'],[instrumentCategory,'Приборная панель']]
try{selectedMake=localStorage.getItem('autopin:make')||''}catch(e){}
const noCarData='Информация отсутствует, но вы можете запросить добавление нужной распиновки через обратную связь.'
function addEl(parent,tag,value,click){
 const e=document.createElement(tag);e.textContent=value
 if(click)e.onclick=click
 parent.appendChild(e);return e
}
function bookMake(item){
 if(item.make)return item.make
 if(gazNextBlocks.includes(item))return 'ГАЗ'
 return /^ИЖ(?:\s|$)/.test(item.name)?'ИЖ':'ВАЗ'
}
function carMakes(){
 const brands=new Set([...catalog.map(ecuMake),...shelf[1].map(bookMake),...instrumentPanels.map(bookMake)])
 return [...brands].sort((a,b)=>Number(/^[A-Z]/i.test(a))-Number(/^[A-Z]/i.test(b))||a.localeCompare(b,'ru'))
}
function rememberMake(make){
 selectedMake=make
 try{localStorage.setItem('autopin:make',make)}catch(e){}
}
function emptyCarList(){
 addEl(list,'p',noCarData).className='car-empty'
 addEl(list,'button','Обратная связь',feedback11)
}
// The model picker shares an input with the ECU/pin menus, so make its mode explicit.
// This also prevents a model/part search from being interpreted as an ECU id.
let pickerSearchMode='';
const pickerMakeAliases={
 'BMW':'БМВ Bayerische Motoren Werke','ВАЗ':'VAZ АвтоВАЗ Жигули','Lada':'Лада АвтоВАЗ',
 'ГАЗ':'GAZ Горьковский автозавод','УАЗ':'UAZ Ульяновский автозавод','КамАЗ':'KamAZ Камаз',
 'ПАЗ':'PAZ Павловский автобус','Урал':'Ural','ИЖ':'IZH Ижмаш','СеАЗ':'SeAZ Серпуховский',
 'Москвич':'Moskvich AZLK АЗЛК','Sollers':'Соллерс Солерс','Datsun':'Датсун',
 'Mercedes-Benz':'Мерседес Mercedes','Volkswagen':'Фольксваген VW','Skoda':'Шкода Škoda',
 'Ford':'Форд','Chevrolet':'Шевроле','Hyundai':'Хёндай Хендай','Kia':'Киа','Jeep':'Джип',
 'Opel':'Опель','Toyota':'Тойота','Nissan':'Ниссан','Subaru':'Субару','Daewoo':'Дэу Деу',
 'Ravon':'Равон','Mitsubishi':'Мицубиси Митсубиси','Honda':'Хонда','Haval':'Хавал','Mazda':'Мазда',
 'Audi':'Ауди','Suzuki':'Сузуки','Chery':'Чери Черри','Geely':'Джили','Lexus':'Лексус',
 'Renault':'Рено','Volvo':'Вольво','Peugeot':'Пежо','Citroen':'Ситроен Ситроэн','Lifan':'Лифан',
 'Belgee':'Белджи Белги','Omoda':'Омода','Jetta':'Джетта','SEAT':'Сеат','Iveco':'Ивеко',
 'Fuso':'Фусо','JAC':'Джак','Fiat':'Фиат','Isuzu':'Исузу','Foton':'Фотон'
};
const pickerModelAliases=[
 [/Patriot|Патриот/i,'Patriot Патриот'],[/Pickup|Пикап/i,'Pickup Пикап'],[/Hunter|Хантер/i,'Hunter Хантер'],[/Profi|Профи/i,'Profi Профи'],[/Simbir|Симбир/i,'Simbir Симбир'],[/Буханка|Buhanka|Bukhanka|(?:^|\D)452(?:\D|$)/i,'Буханка Buhanka Bukhanka УАЗ452'],
 [/Niva|Нива/i,'Niva Нива'],[/Travel|Тревел/i,'Travel Тревел'],[/Legend|Легенд/i,'Legend Легенд'],[/Granta|Гранта/i,'Granta Гранта'],[/Kalina|Калина/i,'Kalina Калина'],[/Priora|Приора/i,'Priora Приора'],[/Vesta|Веста/i,'Vesta Веста'],[/Largus|Ларгус/i,'Largus Ларгус'],[/Iskra|Искра/i,'Iskra Искра'],[/Aura|Аура/i,'Aura Аура'],[/XRAY|Иксрей|Хрей/i,'XRAY Иксрей Хрей'],[/Samara|Самара/i,'Samara Самара'],[/Ока|Oka/i,'Ока Oka'],
 [/Газель|Gazelle|Gazel/i,'Газель ГАЗель Gazelle Gazel'],[/Соболь|Sobol/i,'Соболь Sobol'],[/Валдай|Valdai/i,'Валдай Valdai'],[/Волга|Volga/i,'Волга Volga'],[/Бизнес|Business/i,'Бизнес Business'],[/Next|Некст/i,'Next Некст'],[/Компас|Compass/i,'Компас Compass'],[/Вектор|Vector/i,'Вектор Vector'],
 [/Compact|Компакт/i,'Compact Компакт'],[/Touring|Туринг/i,'Touring Туринг'],[/Coupe|Купе/i,'Coupe Купе'],[/Roadster|Родстер/i,'Roadster Родстер']
];
function pickerNormalize(value){return String(value??'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9]/g,'')}
function pickerCodeNormalize(value){return pickerNormalize(value).replace(/[авекмнорстухфгз]/g,ch=>({а:'a',в:'b',е:'e',к:'k',м:'m',н:'h',о:'o',р:'p',с:'c',т:'t',у:'y',х:'x',ф:'f',г:'g',з:'z'}[ch]||ch))}
function pickerAliasText(value){return pickerModelAliases.filter(([pattern])=>pattern.test(value)).map(([,aliases])=>aliases).join(' ')+(typeof expandedModelAliases==='function'?' '+expandedModelAliases(value):'')}
function pickerMakeText(make){return [make,pickerMakeAliases[make]||''].join(' ')}
function pickerBookText(item,tab){
 const entry=unifiedBooks.get(item),make=bookMake(item),legacy=entry?.legacyMake;
 const combinations=[make,...(pickerMakeAliases[make]||'').split(/\s+/).filter(Boolean)].map(alias=>alias+' '+item.name);
 return [...combinations,pickerMakeText(make),legacy?pickerMakeText(legacy):'',item.name,item.version,entry?.partNumber,item.partNumber,item.kind,tab===1?'Монтажный блок Предохранители Реле':'Приборная панель Комбинация приборов Щиток приборов',pickerAliasText(item.name+' '+item.version)].filter(Boolean).join(' ');
}
function pickerMatch(text,query){
 const key=pickerNormalize(text),codes=pickerCodeNormalize(text);
 return query.trim().split(/\s+/).filter(Boolean).every(token=>{
  const term=pickerNormalize(token);if(!term)return true;
  if(/^[eеfфgг]\d{2}$/i.test(token)&&/(?:BMW|БМВ)/i.test(text))return (text.match(/(?:^|[^a-zа-я0-9])([eеfфgг]\d{2})(?!\d)/gi)||[]).some(body=>pickerCodeNormalize(body)===pickerCodeNormalize(token));
  return key.includes(term)||(/\d/.test(token)&&codes.includes(pickerCodeNormalize(token)));
 });
}
let pickerClearControl=null;
function updatePickerSearchControl(){
 if(!pickerClearControl){
  pickerClearControl=document.createElement('button');pickerClearControl.type='button';pickerClearControl.textContent='×';pickerClearControl.className='picker-search-clear';pickerClearControl.setAttribute('aria-label','Очистить поиск');pickerClearControl.title='Очистить поиск';pickerClearControl.onclick=()=>{search.value='';filterList();search.focus()};search.after(pickerClearControl);
 }
 pickerClearControl.hidden=search.hidden||!panel.classList.contains('picker')||!['makes','books'].includes(pickerSearchMode)||!search.value;
}
function configurePickerSearch(mode,placeholder){
 pickerSearchMode=mode;search.hidden=false;search.placeholder=placeholder;updatePickerSearchControl();
}
function filterPickerRows(){
 const rows=[...list.children].filter(row=>row.dataset.pickerSearch!==undefined),query=search.value;
 let hits=0;for(const row of rows){row.hidden=!pickerMatch(row.dataset.pickerSearch,query);if(!row.hidden)hits++}
 let empty=list.querySelector('.picker-no-results');
 if(rows.length&&!hits){if(!empty){empty=addEl(list,'p','Совпадений нет. Измените запрос или выберите другую марку.');empty.className='picker-no-results car-empty';empty.setAttribute('role','status')}empty.hidden=false}
 else if(empty)empty.hidden=true;
 updatePickerSearchControl();list.scrollTop=0;
}
function models(tab=category,make=selectedMake,pickMake=false){
 saveList()
 const makes=$('#makes'),tabs=$('#tabs')
 makes.replaceChildren()
 tabs.replaceChildren()
 list.replaceChildren()
 panel.hidden=false;panel.classList.add('picker')
 search.blur();search.value='';search.hidden=true;pickerSearchMode='';updatePickerSearchControl()
 $('#heading').textContent='Выбор схемы'
 const car=tab!==2&&tab!==3
 if(make&&make!==selectedMake)rememberMake(make)
 addEl(tabs,'button',selectedMake||'Автомобиль',()=>models(car?tab:0,selectedMake,true)).setAttribute('aria-pressed',car)
 addEl(tabs,'button','Прочее',()=>models(2)).setAttribute('aria-pressed',tab===2)
 addEl(tabs,'button','Избранное',()=>models(3)).setAttribute('aria-pressed',tab===3)
 if(car&&(pickMake||!selectedMake)){
  configurePickerSearch('makes','Поиск марки автомобиля')
  for(const name of carMakes()){const b=addEl(list,'button',name,()=>models(car?tab:0,name));b.dataset.pickerSearch=pickerMakeText(name)}
  return restoreList('makes')
 }
 if(car)for(const [id,title] of carSections)
  addEl(makes,'button',title,()=>models(id,selectedMake)).setAttribute('aria-pressed',id===tab)
 if(!tab){
  pickerSearchMode='ecu';ecuModels(selectedMake)
  if(!list.children.length)emptyCarList()
  return restoreList('models0'+selectedMake)
 }
 if(tab===3){
  showFavorites()
  return restoreList('favorites')
 }
 if(car&&(tab===1||tab===instrumentCategory))configurePickerSearch('books','Модель, марка, вариант, номер детали')
 let items=shelf[tab].map((item,i)=>[item,i])
 if(tab===1){const [spec]=items.splice(specIndex,1);items.splice(4,0,spec)}
 if(car)items=items.filter(([item])=>bookMake(item)===selectedMake||unifiedBooks.get(item)?.legacyMake===selectedMake)
 if(tab===instrumentCategory)items.sort(([a],[b])=>a.name.localeCompare(b.name,'ru',{numeric:true}))
 items.forEach(([item,i])=>{
  const b=addEl(list,'button','',()=>openBook(tab,i))
  b.dataset.profile=i
  if(item===page)b.className='selected'
  addEl(b,'b',item.name)
  addEl(b,'span',item.version)
  addEl(b,'br','')
  const entry=unifiedBooks.get(item)
  const caption=entry?.partNumber||item.kind||(samaraPins.has(item)?'↻ Оборот · '+Object.keys(samaraPins.get(item)).length+' позиций · цвета проводов':backs.has(item)?'↻ Оборот · связи с выводами':Object.keys(item.groups).length>1?'Защита и часть выводов колодок':'Без выводов колодок')
  const rearStatus=tab===1&&entry?(Object.keys(item.groups).some(g=>g!=='Защита'&&Object.keys(item.groups[g]||{}).length)?' · Оборот: есть назначения':' · Оборот: не подтверждён'):''
  addEl(b,'small',caption+rearStatus)
  const row=favoriteRow(b,bookFavoriteKey(tab,item));if(pickerSearchMode==='books')row.dataset.pickerSearch=pickerBookText(item,tab)
 })
 if(tab===2)list.prepend(list.children[misc.indexOf(adapter9)])
 if(car&&!items.length)emptyCarList()
 sortFavoriteRows(list)
 restoreList('models'+tab+(car?selectedMake:''))
}
function leaveBook(){
 unifiedBoardObserver?.disconnect()
 document.body.classList.remove('unified-reading')
 reverseState=null;page=null;category=0
 document.body.classList.remove('reading')
 $('#book').hidden=true
 $('.primary').textContent='Разъёмы　⌄'
 $('#reset').onclick=clearAll
}
function restoreBook(){
 let last
 try{last=JSON.parse(localStorage.getItem('guide'))}catch(e){}
 if(last&&shelf[last[0]]&&shelf[last[0]][last[1]])openBook(...last)
}
function openBook(tab,i,groupName,selected){
 if(page!==shelf[tab][i])resetResults()
 closeMenu()
 viewState.portrait=viewState.mirror=viewState.large=viewState.list=false;category=tab;page=shelf[tab][i]
 if(tab===1||tab===instrumentCategory)rememberMake(bookMake(page))
 document.body.classList.add('reading')
 $('#book').hidden=false
 $('#model').textContent=page.name+'　⌄'
 $('#controller').textContent=[page.version,unifiedBooks.get(page)?.partNumber].filter((v,i,a)=>v&&(i===0||!a[0]?.includes(v))).join(' · ')
 $('.primary').textContent='Поиск　⌄'
 $('#reset').hidden=false
 $('#reset').onclick=()=>{Object.assign(viewState,{list:false,mirror:false,large:false,portrait:false});drawBook(page.groups.Защита?'Защита':part,null)}
 drawBook(groupName,selected)
}
function drawBook(name,selected,terminal){
 if((category===1||category===instrumentCategory)&&unifiedDraw(name,selected))return
 return drawBookLegacy(name,selected,terminal)
}
function drawBookLegacy(name,selected,terminal){
 unifiedBoardObserver?.disconnect()
 document.body.classList.remove('unified-reading')
 reverseState=null
 $('#reset').hidden=false
 $('#reset').onclick=()=>{Object.assign(viewState,{list:false,mirror:false,large:false,portrait:false});drawBook(page.groups.Защита?'Защита':part,null)}
 if(name!==part)viewState.list=viewState.large=false
 const keys=Object.keys(page.groups).sort((a,b)=>a==='Защита'?-1:b==='Защита'?1:a.localeCompare(b,'ru',{numeric:true}))
 part=keys.includes(name)?name:keys[0]
 try{localStorage.setItem('guide',JSON.stringify([category,shelf[category].indexOf(page),part]))}catch(e){}
 const grid=$('#grid'),detail=$('#detail')
 grid.textContent=detail.textContent=''
 detail.classList.toggle('instrument-detail',category===instrumentCategory)
 const head=addEl(grid,'div','')
 head.id='sections'
 if(keys.length===1)addEl(head,'b',page.kind||'Предохранители и реле')
 else keys.forEach(v=>addEl(head,'button',v,()=>drawBook(v)).setAttribute('aria-pressed',v===part))
 const cells=addEl(grid,'div','');cells.id='cells'
 if(category===2&&page!==adapter9){
  diagramView.observer?.disconnect()
  return pair11(grid,head,cells,detail,selected)
 }
 const data=page.groups[part],protection=part==='Защита'
 const ids=Object.keys(data)
 cells.className=ids.length<=6?'few':ids.length<=13?'some':''
 const rear=page.gazRear?.section===part
 const kind=protection?'Предохранители и реле':page.kind||'Выводы колодки'
 let picked,pickedTerminal
 function choose(id,pin){
  picked=id
  pickedTerminal=pin
  const [code,label]=data[id]
  detail.textContent=''
  if(rear){
   addEl(detail,'small',id+' · '+label)
   gazRearDetails(detail,page,id,pin,choose)
  }else if(!pinDetails8(detail,part+'/'+id)){
   addEl(detail,'small',page.terminalDiagram?.section===part?'Резьбовые клеммы':part+'  /  '+kind)
   addEl(detail,'strong',id+(code?'  ·  '+code+(protection?' А':''):''))
   addEl(detail,'div',label)
  }
  if(!page.kind&&!protection){
   const fuse=page.groups.Защита[code||label.split(/[ /]/)[0]]
   if(fuse)addEl(detail,'p',fuse[1])
  }
  for(const entry of cells.querySelectorAll("button[data-key]"))entry.setAttribute('aria-pressed',
   entry.dataset.key===id&&(!entry.dataset.pin||entry.dataset.pin===pin))
  if(rear)for(const holder of cells.querySelectorAll('.gaz-rear-holder'))
   holder.classList.toggle('gaz-rear-selected',holder.dataset.key===id)
  if(protection&&page.gazRear)addEl(detail,'button','↻ Оборот',()=>drawBook(page.gazRear.section,id)).className='gaz-rear-jump'
  if(category===instrumentCategory)showInstrumentLink(detail,page,part,id)
  trace7(id);if(protection)partNote8(detail,id);if(page===adapter9)highlight9(id);else lampView7(detail,id,choose)
  detail.scrollTop=0
 }
 ids.forEach(id=>{
  const b=addEl(cells,'button','',()=>choose(id));b.dataset.key=id
  const code=data[id][0]
  addEl(b,'b',id)
  if(code)addEl(b,'small',code+(protection?' А':''))
  if(page.harnessLinks?.[part+'/'+id])addEl(b,'small','ЭБУ')
  if(protection)b.style.setProperty('--amp',({'5':'#d7ad84','7,5':'#db9565','10':'#ff797b','15':'#7abaff','20':'#ffda79','30':'#7ce4ae'})[code]||'#b8c5d2')
 })
 $('#badge').textContent=page.kind||'Блок'
 $('#info').textContent=({'Приборная панель':'Номера выводов по источнику. Расположение гнёзд показано условно.',Лампы:'Номера ламп на электросхеме. Нумерация пинов колодки не установлена.',Порядок:'Позиции по описанию, сверху вниз. Сверь ориентацию платы.',Провода:'Обозначения проводов и цепей. Расшифровка цветов в ⓘ.',Функции:'Обзор функций. Распиновка для этих кузовов не подтверждена.',Контакты:'Сверяй номера по маркировке корпуса. Сетка не передаёт форму разъёма.'})[page.kind]||(protection?'Основные цепи. Сверь исполнение и номинал с крышкой блока.':'Показаны известные выводы по маркировке, без привязки к расположению.')
 if(selected!==null)choose(ids.includes(selected)?selected:ids[0],terminal)
 else addEl(detail,'div',rear?'Выбери контакт внутри реле или предохранителя':'Выбери контакт или элемент')
 flipSetup7(head,()=>picked)
 const active=cells.querySelector('[aria-pressed=true]')
 if(selected&&active)cells.scrollTop=active.offsetTop-cells.clientHeight/3
 if(page===adapter9){
   head.innerHTML='<b>Жгут ИКЗ</b><b>Модуль зажигания</b>'
   head.style.justifyContent='space-between'
   adapterView9(cells);if(picked)highlight9(picked);return
 }
 if(category===instrumentCategory){
  diagramView.observer?.disconnect()
  showInstrumentConnector(cells,page,part)
  return
 }
 const scheme=diagramFor(page,part)
 if(diagramView.observer)diagramView.observer.disconnect()

 if(scheme){
  if(selected&&(!scheme.boxes[selected.replace('*','')]||selected.endsWith('*')&&data[selected.slice(0,-1)]))viewState.list=true
  diagramView(grid,cells,scheme,()=>picked,choose,()=>pickedTerminal)
 }
 const currentTab=head.querySelector('[aria-pressed=true]')
 if(currentTab)head.scrollLeft=currentTab.offsetLeft-head.clientWidth/3
}
function bookMenu(){
 panel.hidden=false;search.hidden=false;search.value=queryText
 $('#heading').textContent='Поиск'
 search.placeholder='Номер, секция или цепь'
 bookResults()
}
function bookResults(){
 list.textContent=''
 const norm=t=>t.toLowerCase().replace(/ё/g,'е').replace(/^ф(?=\d)/,'f').replace(/^к(?=\d)/,'k')
 const q=norm(search.value.trim())
 if((category===1||category===instrumentCategory)&&(!page.gazRear||unifiedBooks.get(page)?.noLegacyBack||unifiedBooks.get(page)?.excluded.size)){
  for(const [name,ids] of unifiedRows(page,unifiedItemType(page,category)))for(const id of ids){
   const [code,label]=unifiedEntry(page,name,id)||['',bookUnknown]
   const compact=t=>norm(String(t)).replace(/\s+/g,'').replace(/х/g,'x').replace(/ш/g,'x')
   const target=compact(name.split(' · ')[0]+'/'+id)
   const addr=compact(q)
   const extra=samaraPins.get(page)?.[name+'/'+id]
   if(q&&!([name,id,code,label,name+' / '+id,extra?.color||'',extra?.harness||'',extra?.note||''].some(x=>norm(String(x)).includes(q))||target.includes(addr)))continue
   const b=addEl(list,'button','',()=>{closeMenu();drawBook(name,id)})
   addEl(b,'b',name+' / '+id);addEl(b,'span',(code?code+(name==='Защита'?' А':'')+' · ':'')+label)
   favoriteRow(b,bookFavoriteKey(category,page,name,id))
  }
  if(!list.children.length)list.textContent='Совпадений в этой схеме нет'
  sortFavoriteRows(list);return restoreList('results:'+queryText)
 }
 for(const [name,data] of Object.entries(page.groups))for(const [id,[code,label]] of Object.entries(data)){
 const extra=samaraPins.get(page)?.[name+'/'+id]
 const rearPins=page.gazRear?.section===name?Object.values(page.gazRear.pins[id]||{}).flat():[]
 const addr=q.match(/^[шхx]\s*(\d+)\s*[/.-]\s*(\d+)$/)
 if(extra&&addr){
  if(name.slice(1)!==addr[1]||id!==addr[2])continue
 }else if(![name,id,code,label,...rearPins,extra?.color||'',extra?.harness||'',extra?.note||'',extra?'ш'+name.slice(1):'',extra?'х'+name.slice(1):'',extra?'x'+name.slice(1):''].some(x=>norm(x).includes(q)))continue
 const b=addEl(list,'button','',()=>{closeMenu();drawBook(name,id)})
 addEl(b,'b',name+' / '+id);addEl(b,'span',(code?code+(name==='Защита'?' А':'')+' · ':'')+label)
 favoriteRow(b,bookFavoriteKey(category,page,name,id))
 }
 if(!list.children.length)list.textContent='Совпадений в этой схеме нет'
 sortFavoriteRows(list)
 restoreList('results:'+queryText)
}
function bookHelp(){
 panel.hidden=false;search.hidden=true
 $('#heading').textContent='О схеме'
 list.textContent=''
 addEl(list,'b',page.name+' · '+page.version)
 addEl(list,'p',page.description||$('#info').textContent)
 if(page.gazRear)addEl(list,'p','Обозначения Galant: Б — белый, Г — голубой, Ж — жёлтый, З — зелёный, К — красный, Кч — коричневый, О — оранжевый, Р — розовый, С — серый, Ф — фиолетовый, Ч — чёрный. Второй код обозначает цвет полосы.')
 else addEl(list,'p','Цвета проводов по схеме могут отличаться. Ч — чёрный, Б — белый, Г — голубой, З — зелёный, Ж — жёлтый, О — оранжевый, П — красный, К — коричневый, Р — розовый, С — серый, Ф — фиолетовый. Вторая буква обозначает полосу.')
 if(category===1||category===instrumentCategory)addEl(list,'p','Лицевая сторона показывает элементы защиты, оборот — разъёмы/выводы. Все подтверждённые разъёмы панели показаны одновременно. Неизвестные позиции отделены номерами или списком, цвета корпуса только по источнику. Золотой — выбранный контакт или связь; связь через реле не обязательно прозванивается напрямую.')
 else addEl(list,'p','Увеличение открывает прокрутку. Цифры без буквы на блоке обозначают предохранители F. Серые заштрихованные места не описаны в этом исполнении. В списке доступны и позиции без точной привязки. Зеркальный вид — ответная часть. Для личной метки нажимай «Моя защёлка» до нужной стороны или снятия метки.')
 if(!unifiedBooks.get(page)?.noLegacyBack&&!unifiedBooks.get(page)?.excluded.size&&backs.get(page)?.figure===16)addEl(list,'p','Назначение пар клемм дано по альбому 2190, лист 15. Для 1118 и 2170 это сопоставление по совпадающей нумерации на чертежах. Проверяй исполнение и цепь. Релейная часть дана списком групп, без геометрии.')
 if(!unifiedBooks.get(page)?.noLegacyBack&&!unifiedBooks.get(page)?.excluded.size&&backs.has(page))addEl(list,'p','Оборот показывает выводы блока. Нажми на название колодки для увеличения. Бирюзовый — выбранный пин, золотой — связанные выводы. Цепи через реле не обязательно прозваниваются напрямую. Показаны известные ответвления без общих шин. Сверяй индекс блока.')
 if(category===1)addEl(list,'p','F — предохранитель, K — реле. Номер Ш или X указывает колодку. Перечислены связанные цепи, внутри блока возможны реле и перемычки. Пропущенные контакты могут быть подключены.')
 if(!unifiedBooks.get(page)?.noLegacyBack&&!unifiedBooks.get(page)?.excluded.size)help8()
 addEl(list,'b','Источники')
 for(const url of [page.url,...page.refs])addEl(list,'p',url).className='source'
 list.scrollTop=0
}
