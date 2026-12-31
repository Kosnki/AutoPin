const $=q=>document.querySelector(q), panel=$('#panel'),search=$('input'),list=$('#list')
let preferred=null,branch=0,ecu=false,num=0,current=null,key='',others=[],index=0
function vaz81Groups(){
 const rows=[[81,63],[62,44],[43,25],[24,6]].map(([a,b])=>Array.from({length:a-b+1},(_,i)=>a-i))
 return [[[1,2],[3],[4,5]],rows]
}
function drawVaz81Face(shell,terminalRenderer,viewModule){
 const groups=vaz81Groups()
 if(viewModule)groups.forEach(g=>g.reverse())
 shell.innerHTML=groups.map(g=>'<div class="group">'+g.map(r=>'<div class="row">'+r.map(terminalRenderer).join('')+'</div>').join('')+'</div>').join('')
}
function draw(){
 if(ecuProfiles.has(profile[0]))return drawEcuMap()
 if(renaultProfiles.has(profile[0]))return drawRenault()
 if(w124Profiles.has(profile[0]))return drawW124()
 if(w221Profiles.has(profile[0]))return drawW221()
 if(tahoeProfiles.has(profile[0]))return drawTahoe()
 if(audiProfiles.has(profile[0]))return drawAudi()
 if(mikasProfiles.has(profile[0]))return drawMikas()
 if(volvoProfiles.has(profile[0]))return drawVolvo()
 if(wdsCards.has(profile[0]))return drawWds()
 if(mitsubishiProfiles.has(profile[0]))return drawMitsubishi()
 if(count===81&&!banks.length){
  $('#banks').replaceChildren()
  return drawVaz81Face($('.shell'),terminal,ecu)
 }
 let groups=vaz81Groups()
 if(count===55)groups=[[[1,19],[20,37],[38,55]].map(([a,b])=>Array.from({length:b-a+1},(_,i)=>a+i))]
 if(count===6)groups=[[[6,5,4,3,2,1]]]
 if(count===55){
  groups[0].reverse()
  if(!ecu)groups[0].forEach(r=>r.reverse())
 }else if(ecu)groups.forEach(g=>g.reverse())
 if(count===6&&ecu)groups[0][0].reverse()
 if(count===88)groups=[[[1,28],[29,55],[56,88]].map(([l,h])=>Array.from({length:h-l+1},(_,i)=>ecu?l+i:h-i))]
 if(banks.length)groups=[bankFace()]
 $('#banks').innerHTML=banks.map((b,j)=>'<button class="'+(j===bank?'active':'')+'" onclick="switchBank('+j+')">'+b.name+' '+(b.role==='Кузов'?'кузов':'мотор')+'</button>').join('')
 $('.shell').innerHTML=groups.map(g=>'<div class="group">'+g.map(r=>'<div class="row">'+r.map(terminal).join('')+'</div>').join('')+'</div>').join('')
}
function switchBank(j){
 if(j===bank)return
 bank=j;draw();clearAll()
}
function setView(value){
 ecu=value
 document.querySelectorAll('nav button').forEach((el,i)=>el.setAttribute('aria-pressed',String(!!i===ecu)))
 $('#face').textContent=(ecuProfiles.get(profile[0])||renaultProfiles.get(profile[0]))?.sideUnconfirmed?'Сторона не указана':ecu?'Вид на штыри':'Вид на гнёзда'
 $('main').classList.toggle('module',ecu)
 draw();render();reveal()
}
function zoom(btn){
 let z=$('.viewport').classList.toggle('zoom')
 btn.textContent=z?'−':'＋'
 reveal()
}
function reveal(){
 const v=$('.viewport'),el=$('#p'+num)
 if(el&&v.classList.contains('zoom'))v.scrollLeft+=el.getBoundingClientRect().left-v.getBoundingClientRect().left-v.clientWidth/2
 else if(el&&ecuProfiles.has(profile[0])&&v.scrollWidth>v.clientWidth){const a=el.getBoundingClientRect(),b=v.getBoundingClientRect();if(a.left<b.left||a.right>b.right)v.scrollLeft+=a.left-b.left-v.clientWidth/2+a.width/2}
}
function clearAll(){
 wdsPreferred=""
 mate=false;preferred=null;branch=0;current=null;num=0;key='';others=[]
 if($('.zoom'))zoom($('.bar button:last-child'))
 render()
}
function selectPin(i){
 if(!cavity(i))return
 if(lancerProfiles.has(profile[0]))return selectLancerPin(i)
 if(banks.length&&!addresses[i].startsWith(banks[bank].name+' ')){
  bank=banks.findIndex(b=>addresses[i].startsWith(b.name+' '));draw()
 }
 num=i;others=[];index=0
 for(const p of plugs)for(const [k,[n]] of Object.entries(p.links)){
 if(n===i||(bus[n]||[]).includes(i))others.push([p,k])
 }
 let match=others.findIndex(([p,k])=>p===preferred&&k===key)
 if(match<0)match=others.findIndex(([p])=>p===preferred)
 index=match>=0?match:branch<others.length?branch:0
 const previous=current
 ;[current,key]=others[index]||[null,'']
 if((mikasProfiles.has(profile[0])||tahoeProfiles.has(profile[0])||audiProfiles.has(profile[0])||w124Profiles.has(profile[0])||w221Profiles.has(profile[0])||renaultProfiles.has(profile[0])||ecuProfiles.has(profile[0]))&&current!==previous)mate=false
 render();reveal()
}
function cycle(){
 index=(index+1)%others.length
 const [next,nextKey]=others[index]
 if(next!==current&&(mitsubishiProfiles.has(profile[0])||volvoProfiles.has(profile[0])||mikasProfiles.has(profile[0])||tahoeProfiles.has(profile[0])||audiProfiles.has(profile[0])||w124Profiles.has(profile[0])||w221Profiles.has(profile[0])||renaultProfiles.has(profile[0])||ecuProfiles.has(profile[0])))mate=false
 current=next;key=nextKey;preferred=current;branch=index;render()
}
function choose(p,k=''){
 if(p.sensor)return chooseLancerSensor(p,k)
 if(current!==p)mate=false
 if(preferred!==p)branch=0
 preferred=p;current=p;key=k;others=[]
 const n=(p.links[k]||[])[0]
 if(typeof n==='number'){selectPin(n);return}
 num=0
 if(n&&mitsubishiProfiles.has(profile[0])){
  const {junctions}=mitsubishiProfiles.get(profile[0])
  if(junctions(n)){
   for(const plug of plugs)for(const [contact,[target]] of Object.entries(plug.links)){
    if(target===n)others.push([plug,contact])
   }
   index=others.findIndex(([plug,contact])=>plug===p&&contact===k)
  }
 }
 render()
 if(bus[n]&&$('.zoom'))zoom($('.bar button:last-child'))
}
// Контуры колодок жгута по рисункам ЭСУД. Ключ корпуса не всегда совпадает с фиксатором.
const guides={
 'Жгут катушек':'right',Катушка:'top',ДК2:'keyed oxygen',ДНД:'lowerkey',
 ДМРВ:'bottom',ДПКВ:'top',ДПДЗ:'top round',ДТОЖ:'top',ДФ:'top',РХХ:'top',КПА:'top',
 ДС:'keyed feet',ДД:'keyed ears',ДК:'keyed oxygen'
}
function render(){
 if(ecuProfiles.has(profile[0]))return renderEcuMap()
 if(renaultProfiles.has(profile[0]))return renderRenault()
 if(w124Profiles.has(profile[0]))return renderW124()
 if(w221Profiles.has(profile[0]))return renderW221()
 if(tahoeProfiles.has(profile[0]))return renderTahoe()
 if(audiProfiles.has(profile[0]))return renderAudi()
 if(mikasProfiles.has(profile[0]))return renderMikas()
 if(volvoProfiles.has(profile[0]))return renderVolvo()
 if(lancerProfiles.has(profile[0]))return renderLancerSensors(lancerProfiles.get(profile[0]))
 if(wdsCards.has(profile[0]))return renderWds()
 let p=current,[n,t]=p&&p.links[key]||[], shared=bus[n]||[]
 $('main').classList.toggle('split',!!(p||num))
 for(let i=1;i<=count;i++){
 let el=$('#p'+i);if(!el)continue
 el.className=i===num?'on':shared.includes(i)?'related':pins[i]?'':'off'
 }
 $('#reset').hidden=false
 let title='Выбери контакт '+unit,desc=count===88?(profile[0]<4000?'M3.1 · образец E36 325i · сверить жгут':profile[0]>5200?'MS41.0 · образец 328i · сверить жгут и номера':'X6000 · E36 VANOS · сверить маркировку DME'):banks.length?'Сверь номер колодки и маркировку крайних пинов':count===6?'БСЗ • 6 выводов по схеме, корпус условный':'Бирюзовый — подключён　 ·　 Серый — не задействован в этой схеме',side='',badge=''
 if(p){
 side=plugFace(p)
 title=key?t||'Нет подключения на схеме':'Выбери контакт справа'
 badge=key?(num?unit+' '+pinName(num):connectorTitle9(p)+' · '+label(p,key)):''
 desc=!key?p.title:!n?'Колодка '+p.name:typeof n==='number'?connectorTitle9(p)+'　↔　контакт '+label(p,key):connectorTitle9(p)+' · '+label(p,key)+'　↔　'+n+(shared.length?' · общая цепь с ЭБУ '+shared.join(', '):' · без прямого вывода ЭБУ')
 if(count===88)desc=p.title+' · '+(key?'контакт '+label(p,key)+' · ':'')+(p.fig?'вид по ETM':'форма условная')+(profile[0]===5220||profile[0]===5225?' · ECE ETM 1998':profile[0]>5200?' · по 328i':profile[0]===3120?' · по 325i':'')
 if(p.adapter&&key)desc='Переходник · проверь совместимость ЭБУ и прошивки'
 if(!mitsubishiProfiles.has(profile[0])&&p.name==='Катушка'&&key&&typeof n==='number')title='Модуль зажигания · '+label(p,key)+(n===5?' · цилиндры 1 и 4':' · цилиндры 2 и 3')
 if(banks.length&&p.name.startsWith('Форсунка'))desc='По цепям · + питание, У управление • '+(num?pinName(num):'от реле')
 if(n==='Сверить по жгуту'){desc='Цепь требует сверки по жгуту.'}
 if(profile[0]===52&&num===48){desc='ТИ 3100.25100.12021, рис.35–37, 41: ДПКВ B и общий ДМРВ/ДПДЗ/ДТОЖ к 48.'}
 }else if(num){
 badge=unit+' '+pinName(num)
 title=pins[num]||(auditUnused[num]?.text||'Назначение не подтверждено')
 desc=count===88?'X6000 · '+profile[2]+' · сверить исполнение':pins[num]?'Цепь жгута без отдельной колодки датчика':count===81&&other[num]?other[num]+' — в других исполнениях':'На выбранной схеме провод отсутствует'
 side='<strong>'+(pins[num]?'Цепь жгута':auditUnused[num]?'Не используется':'Нет подтверждённых данных')+'</strong><small>Пин '+pinName(num)+' · '+profile[1]+'</small>'+(auditUnused[num]?'<a class="ecu-map-ref" href="'+auditUnused[num].url+'">Заводская таблица</a>':'')
 }
 if(mitsubishiProfiles.has(profile[0])){
  const wire=mitsubishiProfiles.get(profile[0]).wires?.[num]
  if(num&&!pins[num]){
   title='Назначение не указано'
   desc='Контакт '+num+' · '+profile[3]
   side=''
  }else if(!p&&!num){
   desc=mitsubishiProfiles.get(profile[0]).note
  }else if(!p&&num){
   desc='Контакт '+num+' · '+profile[3]
  }else if(p&&key&&!p.links[key]){
   title='Цепь не указана в источнике'
  }else if(p&&key&&typeof n==='string'&&!shared.length){
   desc=connectorTitle9(p)+' · контакт '+label(p,key)
  }
  if(p?.mpiTen){
   title=key?(t||'Не указано'):'Выбери контакт реле MPI'
   desc='Ранний 4G63 (1991) · нумерация по схеме A1–A10 · с MD312467 не сверено'
  }
  if(wire)desc+=' · провод '+wire

 }
 $('aside').innerHTML=side
 $('#badge').textContent=badge
 $('#info').innerHTML='<b>'+title+'</b><br><small>'+desc+'</small>'
}
const positions=new Map()
let visibleList='',queryText=''
function saveList(){
 if(visibleList&&!panel.hidden)positions.set(visibleList,list.scrollTop)
 visibleList=''
}
function restoreList(key){
 visibleList=key
 list.scrollTop=positions.get(key)||0
}
function resetResults(){
 queryText=''
 for(const key of positions.keys())if(key.startsWith('results:'))positions.delete(key)
}
function closeMenu(){saveList();panel.classList.remove("picker");$("#heading").textContent="";panel.hidden=true;search.blur();pickerSearchMode="";updatePickerSearchControl()}
function menu(){
 if(page)return bookMenu()
 panel.classList.remove('picker')
 $('#heading').textContent=profile[1]+' · '+(wdsCards.has(profile[0])?banks.length:plugs.length)+' разъёмов'
 search.placeholder='Разъём или номер пина '+unit;panel.hidden=false;search.hidden=false;search.value=queryText;filterList()}
function filterList(){
 if(!panel.classList.contains("picker"))saveList()
 if(!panel.classList.contains("picker"))queryText=search.value
 if(page&&!panel.classList.contains('picker'))return bookResults()
 // Только связи, заново созданные loadData для активного исполнения.
 if(panel.classList.contains('picker')){
  if(pickerSearchMode==='books'||pickerSearchMode==='makes')return filterPickerRows();
  if(pickerSearchMode!=='ecu')return;
  const norm=s=>s.toLowerCase().replace(/[.\s\-–—_]/g,'')
  for(const el of list.children){
   const entry=el.firstElementChild
   if(!entry||entry.dataset.ecuId===undefined)continue;
   const id=Number(entry.dataset.ecuId),keyword=lancerProfiles.has(id)?' Lancer 10 Лансер':tahoeProfiles.has(id)?' Шевроле Chevrolet Тахо Tahoe 900':audiProfiles.has(id)?' Ауди Audi А4 Б5 A4 B5':w124Profiles.has(id)?' Mercedes-Benz Мерседес 124 W124':w221Profiles.has(id)?' Mercedes-Benz Мерседес 221 W221':ecuProfiles.has(id)?(' '+ecuProfiles.get(id).make+' '+({'Ford':'Форд','Chevrolet':'Шевроле','Hyundai':'Хёндай Хендай','Kia':'Киа','Jeep':'Джип Гранд Чероки Grand Cherokee WJ WG VM531','Mercedes-Benz':'Мерседес','Volkswagen':'Фольксваген VW','Skoda':'Шкода Škoda','Opel':'Опель','Toyota':'Тойота','Nissan':'Ниссан','Subaru':'Субару','Lada':'Лада','BMW':'БМВ','Daewoo':'Дэу Деу','Ravon':'Равон','Mitsubishi':'Мицубиси Митсубиси','Honda':'Хонда','Haval':'Хавал','Mazda':'Мазда','УАЗ':'UAZ','UAZ':'УАЗ','Audi':'Ауди','Suzuki':'Сузуки','Chery':'Чери Черри','Geely':'Джили','Lexus':'Лексус','Infiniti':'Инфинити','Renault':'Рено','Volvo':'Вольво','Peugeot':'Пежо','Citroen':'Ситроен Ситроэн','Lifan':'Лифан','Belgee':'Белджи Белги','Datsun':'Датсун','Москвич':'Moskvich','Omoda':'Омода','Jetta':'Джетта','SEAT':'Сеат Сеат','Iveco':'Ивеко','Fuso':'Фусо','Sollers':'Соллерс Солерс','JAC':'Джак','Fiat':'Фиат','Isuzu':'Исузу','Foton':'Фотон'}[ecuProfiles.get(id).make]||'')+' '+(catalog.find(c=>c[0]===id)?.[1]||'')+((ecuProfiles.get(id).make==='Lada'&&/Renault/i.test(catalog.find(c=>c[0]===id)?.[1]||''))?' Рено':'')+' '+({passat:'Пассат',tiguan:'Тигуан',polo:'Поло',transporter:'Транспортер Транспортёр',octavia:'Октавия',rio:'Рио',sportage:'Спортейдж Спортедж Спортаж',x:'Икс Трейл Х Трейл Х-Трейл Икстрейл Икс-Трейл X-Trail XTrail',forester:'Форестер Форэстер'}[(catalog.find(c=>c[0]===id)?.[1]||'').toLowerCase().split(/[^a-z]+/).find(x=>['passat','tiguan','polo','transporter','octavia','rio','sportage','x','forester'].includes(x))]||'')):renaultProfiles.has(id)?' Renault Рено '+(catalog.find(c=>c[0]===id)?.[1]||''):''
   const c=catalog.find(c=>c[0]===id);const toyotaAlias=ecuProfiles.get(id)?.make==='Toyota'?toyotaModelAliases(c?.[1]||''):c&&ecuMake(c)==='BMW'?(' БМВ BMW '+((c?.[1]+' '+c?.[3]).match(/\b[EF]\d{2}\b/gi)||[]).map(x=>x.toUpperCase().replace('E','Е').replace('F','Ф')).join(' ')+(/\bF\d{2}\b/i.test(c?.[1]||'')?' F серия Ф серия':'')):'';
   el.hidden=!search.value.trim().split(/\s+/).every(v=>c&&ecuMake(c)==='BMW'&&/^[eеfф]\d{2}$/i.test(v)?((c[1]+' '+c[3]).match(/\b[EF]\d{2}\b/gi)||[]).some(b=>b.toUpperCase()===v.toUpperCase().replace('Е','E').replace('Ф','F')):norm(entry.textContent+keyword+toyotaAlias+expandedModelAliases(c?.[1]||'')).includes(norm(v)))
  }
  list.scrollTop=0;return
 }
 if(wdsCards.has(profile[0]))return wdsSearch()
 let q=search.value.trim().toLowerCase()
 list.replaceChildren()
 const queryPin=q.replace(/\s/g,'').replace('х','x')
 for(let i=count;i>=1;i--){
  if(!cavity(i))continue
  const address=pinName(i),key=pinFavoriteKey(address)
  if(q){
   const lancerAddress=lancerProfiles.get(profile[0])?.addresses.get(i)
   const addressMatches=(tahoeProfiles.has(profile[0])||audiProfiles.has(profile[0])||w124Profiles.has(profile[0])||w221Profiles.has(profile[0])||renaultProfiles.has(profile[0])||ecuProfiles.has(profile[0]))?(address.toLowerCase().replace(/\s/g,'')===queryPin||address.toLowerCase().split(/[ /]+/).pop()===queryPin||address.toLowerCase().match(/\d+$/)?.[0]===queryPin):mikasProfiles.has(profile[0])?(address.toLowerCase().replace(/\s/g,'')===queryPin||address.toLowerCase().split(' ')[1]===queryPin):volvoProfiles.has(profile[0])?(address.toLowerCase()===queryPin||String(i>70?i-70:i)===queryPin):banks.length?address.toLowerCase().replace(' ','').endsWith(queryPin):
    String(i)===q||(lancerAddress?.toLowerCase()+'/'+i)===queryPin
   if(!addressMatches&&!(pins[i]||'').toLowerCase().includes(q))continue
  }else if(!favoriteKeys.has(key))continue
  const button=addEl(list,'button','',()=>{closeMenu();selectPin(i)})
  addEl(button,'b',unit+' '+address)
  button.append(pins[i]||((mitsubishiProfiles.has(profile[0])||volvoProfiles.has(profile[0])||mikasProfiles.has(profile[0])||tahoeProfiles.has(profile[0])||audiProfiles.has(profile[0])||w124Profiles.has(profile[0])||w221Profiles.has(profile[0])||renaultProfiles.has(profile[0])||ecuProfiles.has(profile[0]))?'Назначение не указано':'Свободно'))
  favoriteRow(button,key,!q)
 }
 for(const i of menuOrder11()){
  const p=plugs[i],title=connectorTitle9(p)
  if(p.hidden9||p.hiddenMenu9||!(title+' '+p.name+' '+p.title).toLowerCase().includes(q))continue
  const button=addEl(list,'button','',()=>{closeMenu();choose(p)})
  addEl(button,'b',title)
  addEl(button,'small',p.title)
  favoriteRow(button,favoriteKey('connector',profile[0],p.name,p.title))
 }
 if(!list.children.length)list.textContent='Совпадений нет'
 sortFavoriteRows(list)
 restoreList('results:'+queryText)
}
function help(){
 helpDetails()
 // Retain the privacy notice without an in-app statistics switch.
 if(!window.AutoPinLaunchStats)return
 addEl(list,'b','Конфиденциальность')
 addEl(list,'p','АвтоПин отправляет один обезличенный сигнал о запуске на собственный счётчик Cloudflare. В базе хранится только количество запусков за день отдельно для Android и веба. Номера пинов, выбранные схемы и личные данные из приложения не передаются. Статистика закрыта; офлайн-запуски будут отправлены при следующем доступном соединении (Android — при следующем входе в приложение).')
 const privacy=addEl(list,'a','Политика конфиденциальности Cloudflare');privacy.href='https://www.cloudflare.com/privacypolicy/';privacy.style.display='block';
}
function helpDetails(){
 if(page)return bookHelp()
 if(ecuProfiles.has(profile[0]))return ecuMapHelp()
 if(renaultProfiles.has(profile[0]))return renaultHelp()
 if(w124Profiles.has(profile[0]))return w124Help()
 if(w221Profiles.has(profile[0]))return w221Help()
 if(tahoeProfiles.has(profile[0]))return tahoeHelp()
 if(audiProfiles.has(profile[0]))return audiHelp()
 if(mikasProfiles.has(profile[0]))return mikasHelp()
 if(volvoProfiles.has(profile[0]))return volvoHelp()
 if(mitsubishiProfiles.has(profile[0]))return mitsubishiHelp()
 if(wdsCards.has(profile[0])){
  panel.hidden=false;search.hidden=true;list.replaceChildren()
  addEl(list,'b',profile.slice(1,4).join(' · '))
  addEl(list,'p','Виды по BMW WDS и BMWTeka STA. Коса — гнёзда, ЭБУ — зеркальный вид. 180° меняет ориентацию. Фиксаторы показаны только при наличии данных. Для остальных показаны только номера. Пропуски не означают свободные контакты.')
  addEl(list,'p',wdsEnds().map(e=>e.name+' · '+e.src).join(' / '))
  addEl(list,'p',references[profile[0]]).style.overflowWrap='anywhere'
  list.scrollTop=0;return
 }
 panel.hidden=false;search.hidden=true
 list.innerHTML='<b>'+profile[1]+' · '+profile[2]+'</b><p>'+profile[3]+'</p><p>Источник • '+(references[profile[0]]||'Diagnoz-Avto.ru / avto / shems_info.php?id='+profile[0])+'</p><p>'+(count===88?'X6000 · ряды 1–28, 29–55 и 56–88. По схеме Perfect Power BMW140, с проводов контакт 1 слева вверху, со стороны гнёзд справа. Формы и ориентация датчиков условны, сверяй литые номера.':banks.length?'Сверь маркировку X1 и X2 либо X1.1 и X1.2. На М74 со стороны блока X1 начинается с M4, X2 с A1. На М86 показана схема выводов 21129 с пропусками. Размеры и форма крепежа условны.':count===81?'Вид на гнёзда косы — 1 и 2 вверху слева. На штырях ЭБУ сверху 4 и 5. Справа по умолчанию колодка косы. Бирюзовый выступ — защёлка или ключ по подписи.':count===55?'Колодка косы по схеме RamBase 55 pin. Вывод 1 снизу справа, 55 сверху слева. На ЭБУ вид зеркальный. Справа типовые формы датчиков, проверь буквы и ключ на своём разъёме.':'Только зажигание карбюраторной 2110. Коммутатор №12, распределитель №18 и катушка №19. Показаны номера выводов, не геометрия.')+'</p><p>Справа нажми «Коса ⇄» для вида на ответную часть. Разворот зеркальный, номера сохраняются. Типовые корпуса и ключи могут отличаться. Если положение фиксатора не подтверждено, «Задать защёлку» ставит личную метку в положении косы. Нажатия меняют сторону и убирают её. Метка сохраняется на устройстве для конкретной проводки. Форма зажимов на основном блоке условная.</p><p>Золотая рамка — общая цепь. S — соединение в жгуте. Ветвь сохраняется при переходе между пинами. Сброс очищает выбор.</p><p>Проверяй номер блока и исполнение косы. Покрыты основные цепи двигателя. Не подавай напряжение на контакты для проверки.</p>'
 for(const [url,label] of auditLegacySources){const a=addEl(list,'a',label);a.href=url;a.style.display='block';a.style.color='var(--mint)'}
 list.scrollTop=0
}
function goBack(){if(!panel.hidden)closeMenu();else if(reverseState)reverseState.reset();else if(page)return false;else if(current||num||$('.zoom'))clearAll();else return false;return true}
document.onkeydown=e=>{if(e.key==='Escape')goBack()}
function toyotaModelAliases(name){return [[/corolla/i,'Королла'],[/auris/i,'Аурис'],[/avensis/i,'Авенсис'],[/camry/i,'Камри Кэмри'],[/rav4/i,'РАВ4'],[/prius/i,'Приус'],[/aqua/i,'Аква'],[/yaris/i,'Ярис'],[/vitz/i,'Витц'],[/land cruiser/i,'Ленд Крузер Лэнд Крузер Крузак'],[/prado/i,'Прадо'],[/hilux/i,'Хайлюкс Хайлакс'],[/hiace/i,'Хайс Хиайс'],[/fortuner/i,'Фортунер'],[/highlander/i,'Хайлендер'],[/celica/i,'Селика'],[/carina/i,'Карина'],[/crown/i,'Краун'],[/majesta/i,'Маджеста'],[/mark ii/i,'Марк 2 Марк II'],[/chaser/i,'Чайзер'],[/cresta/i,'Креста'],[/celsior/i,'Цельсиор'],[/supra/i,'Супра'],[/aristo/i,'Аристо'],[/sprinter/i,'Спринтер']].filter(([r])=>r.test(name)).map(([,s])=>' '+s).join('')}
function expandedModelAliases(name){return [[/4Runner/i,'4Раннер Фораннер'],[/Hilux Surf/i,'Хайлюкс Сурф'],[/Allion/i,'Аллион'],[/Premio/i,'Премио'],[/Ractis/i,'Рактис'],[/CX-30/i,'СХ30 ЦХ30'],[/Mohave/i,'Мохаве'],[/Borrego/i,'Боррего'],[/Carens/i,'Каренс'],[/Rondo/i,'Рондо'],[/Liana/i,'Лиана'],[/Aerio/i,'Аэрио'],[/Malibu/i,'Малибу'],[/Equinox/i,'Эквинокс'],[/Kona/i,'Кона'],[/Navara/i,'Навара'],[/Frontier/i,'Фронтьер'],[/Maxima/i,'Максима'],[/Infiniti/i,'Инфинити'],[/QX70/i,'Ку Икс 70'],[/QX56/i,'Ку Икс 56'],[/QX80/i,'Ку Икс 80'],[/CX-9/i,'СХ9 ЦХ9'],[/CX-3/i,'СХ3 ЦХ3'],[/Pilot/i,'Пилот'],[/Element/i,'Элемент'],[/City/i,'Сити'],[/Alphard/i,'Альфард'],[/Vellfire/i,'Веллфайр'],[/Estima/i,'Эстима'],[/Sienna/i,'Сиенна'],[/Harrier/i,'Харриер'],[/Caldina/i,'Калдина'],[/Crosstrek/i,'Кросстрек'],[/Carnival/i,'Карнивал'],[/Sedona/i,'Седона'],[/Trailblazer/i,'Трейлблейзер Трейл Блейзер'],[/Transit Custom/i,'Транзит Кастом'],[/Tourneo Custom/i,'Турнео Кастом'],[/Transit Connect/i,'Транзит Коннект'],[/Tourneo Connect/i,'Турнео Коннект'],[/Trafic/i,'Трафик'],[/Vivaro/i,'Виваро'],[/Dobl[oò]/i,'Doblo Добло'],[/Expert/i,'Эксперт'],[/Traveller/i,'Тревеллер'],[/Jumpy/i,'Джампи'],[/SpaceTourer/i,'Спейстурер'],[/Scudo/i,'Скудо'],[/Talento/i,'Таленто'],[/Combo/i,'Комбо'],[/Movano/i,'Мовано'],[/Citan/i,'Ситан Цитан'],[/NV200/i,'НВ200'],[/Primastar/i,'Примастар'],[/NV300/i,'НВ300'],[/Caravan/i,'Караван'],[/NV350/i,'НВ350'],[/Town\s?Ace/i,'Таунэйс Таун Айс'],[/Lite\s?Ace/i,'Литайс Лит Айс'],[/Bongo/i,'Бонго'],[/Brawny/i,'Брауни'],[/Daily/i,'Дейли Дэйли'],[/Atlas/i,'Атлас Cabstar Кабстар'],[/Cabstar/i,'Кабстар Atlas Атлас'],[/Canter/i,'Кантер'],[/Dyna/i,'Дюна Дайна'],[/Toyo\s?Ace/i,'Тойоэйс'],[/Transporter/i,'Транспортер'],[/Kangoo/i,'Кангу'],[/Hiace/i,'Хайс Хиайс'],[/Octavia/i,'Октавия'],[/Tour/i,'Тур'],[/A4/i,'А4'],[/A6/i,'А6'],[/B5/i,'Б5'],[/B6/i,'Б6'],[/B7/i,'Б7'],[/C4/i,'С4'],[/C5/i,'С5'],[/Golf/i,'Гольф'],[/Vento/i,'Венто'],[/Bora/i,'Бора'],[/Sharan/i,'Шаран'],[/Touran/i,'Туран'],[/Polo/i,'Поло'],[/Beetle/i,'Битл Жук'],[/Golf Plus/i,'Гольф Плюс'],[/Fabia/i,'Фабия'],[/Roomster/i,'Румстер'],[/Superb/i,'Суперб'],[/A3/i,'А3'],[/Audi 80/i,'Ауди 80'],[/Leon/i,'Леон'],[/Ibiza/i,'Ибица'],[/C[oó]rdoba/i,'Cordoba Кордоба'],[/Toledo/i,'Толедо'],[/Altea/i,'Алтеа'],[/Alhambra/i,'Альхамбра'],[/Passat/i,'Пасат Пассат'],[/Jetta/i,'Джетта'],[/Caddy/i,'Кадди Кэдди'],[/Arrizo/i,'Арризо Аризо'],[/X50/i,'Х50 Икс50'],[/on.DO/i,'он-ДО он до'],[/mi.DO/i,'ми-ДО ми до'],[/Moskvich|Москвич/i,'Москвич Moskvich'],[/Emgrand/i,'Эмгранд'],[/S5/i,'С5 Эс5'],[/VS5/i,'ВС5 ВиЭс5'],[/Atlant/i,'Атлант'],[/Sunray/i,'Санрей Санрэй'],[/Argo/i,'Арго'],[/Ducato/i,'Дукато Дукатo'],[/Boxer/i,'Боксер Боксёр'],[/Jumper/i,'Джампер'],[/Crafter/i,'Крафтер'],[/Master/i,'Мастер'],[/Porter/i,'Портер'],[/Bongo/i,'Бонго'],[/Partner/i,'Партнер Партнёр'],[/Berlingo/i,'Берлинго'],[/ELF/i,'Эльф ЭЛФ'],[/Aumark/i,'Аумарк Аумар'],[/Sollers/i,'Соллерс Солерс'],[/Belgee/i,'Белджи Белжи'],[/Foton/i,'Фотон'],[/Isuzu/i,'Исузу'],[/Datsun/i,'Датсун'],[/Omoda/i,'Омода'],[/Transit/i,'Транзит'],[/Sprinter/i,'Спринтер'],[/Vito/i,'Вито'],[/Viano/i,'Виано'],[/Yeti/i,'Йети'],[/Karoq/i,'Карок'],[/Q3/i,'Ку3'],[/CX-7/i,'СХ-7'],[/Picanto/i,'Пиканто'],[/Seltos/i,'Селтос'],[/Orlando/i,'Орландо'],[/Epica/i,'Эпика'],[/Sunny/i,'Санни'],[/March/i,'Марч'],[/Micra/i,'Микра'],[/Serena/i,'Серена'],[/Stream/i,'Стрим'],[/Wish/i,'Виш'],[/Noah/i,'Ноах Ноа'],[/Voxy/i,'Вокси'],[/Esquire/i,'Эсквайр'],[/Probox/i,'Пробокс'],[/Succeed/i,'Саксид'],[/Delica/i,'Делика'],[/Jimny/i,'Джимни'],[/Samara/i,'Самара'],[/XRAY/i,'Иксрей Икс Рей'],[/Iskra/i,'Искра'],[/Aura/i,'Аура'],[/Nadezhda/i,'Надежда'],[/Oka/i,'Ока'],[/Hunter/i,'Хантер'],[/Pickup/i,'Пикап'],[/Profi/i,'Профи'],[/Simbir/i,'Симбир'],[/Patriot/i,'Патриот'],[/Volga|Волга/i,'Волга Volga'],[/Siber/i,'Сайбер'],[/Gazelle|ГАЗель/i,'Газель Gazelle'],[/Sobol|Соболь/i,'Соболь Sobol'],[/Vesta/i,'Веста'],[/Priora/i,'Приора'],[/Kalina/i,'Калина'],[/Granta/i,'Гранта'],[/Largus/i,'Ларгус'],[/Niva/i,'Нива'],[/Buhanka|Буханка/i,'Буханка Buhanka'],[/\bRX\b/i,'РХ Р Икс RX'],[/superb/i,'Суперб'],[/kodiaq/i,'Кодиак Кодиакъ'],[/terrano/i,'Террано'],[/soul/i,'Соул Сол'],[/pathfinder/i,'Патфайндер Пасфайндер'],[/patrol/i,'Патрол'],[/xc[ -]?60/i,'ХС60 ХС 60 ИксСи60'],[/explorer/i,'Эксплорер Эксплор'],[/i[ -]?30/i,'Ай30 И30'],[/colt/i,'Кольт Колт'],[/swift/i,'Свифт'],[/caddy/i,'Кадди Кэдди'],[/h[ -]?1|starex/i,'Старекс Гранд Старекс Н1 Н 1'],[/odyssey/i,'Одиссей Одисей'],[/atlas/i,'Атлас'],[/m[ -]?6/i,'М6 М 6'],[/tiggo[ -]?8/i,'Тигго8 Тигго 8'],[/solano/i,'Солано'],[/3008/i,'Пежо3008 Пежо 3008'],[/jetta/i,'Джетта Джетта'],[/fabia/i,'Фабия'],[/optima|magentis|\bK5\b/i,'Оптима Маджентис К5 К 5'],[/sonata/i,'Соната'],[/\bA3\b|\bS3\b|\bRS3\b/i,'А3 А 3'],[/vectra/i,'Вектра'],[/galant/i,'Галант'],[/primera/i,'Примера'],[/murano/i,'Мурано'],[/sx[ -]?4/i,'СХ4 СХ 4 ЭсИкс4'],[/kaptur/i,'Каптур'],[/arkana/i,'Аркана'],[/peugeot|\b308\b|\b408\b/i,'Пежо'],[/citro[eë]n|\bC4\b/i,'Ситроен Ситроэн С4 Ц4'],[/xc[ -]?90/i,'ХС90 ХС 90 ИксСи90'],[/tiggo/i,'Тигго Тиго'],[/passat/i,'Пассат Пасат'],[/x[ -]?60/i,'Х60 Х 60 Икс60'],[/niva|нива/i,'Нива'],[/travel/i,'Тревел'],[/creta/i,'Крета Грета'],[/nexia/i,'Нексия'],[/qashqai/i,'Кашкай Кашкаи'],[/lacetti/i,'Лачетти'],[/gentra/i,'Джентра Гентра'],[/outlander/i,'Аутлендер'],[/jolion/i,'Джолион Джулион'],[/rapid/i,'Рапид'],[/cee.?d/i,'Сид Сиид'],[/cr[ -]?v/i,'ЦРВ СРВ'],[/lancer/i,'Лансер Ланцер'],[/almera/i,'Альмера Алмера'],[/patriot|патриот/i,'Патриот УАЗ'],[/aveo/i,'Авео'],[/cx[ -]?5/i,'СХ5 ЦХ5'],[/mazda[ -]?3/i,'Мазда 3'],[/matiz/i,'Матиз'],[/tucson|ix35/i,'Туксон Туссан Тусон АйИкс35'],[/cobalt/i,'Кобальт'],[/cerato/i,'Церато Серато'],[/cruze/i,'Круз'],[/solaris/i,'Солярис'],[/largus/i,'Ларгус'],[/golf/i,'Гольф'],[/mazda[ -]?6|^6\s/i,'Мазда 6'],[/mondeo/i,'Мондео'],[/fusion/i,'Фьюжн Фьюжен Фьюжэн'],[/getz/i,'Гетц Гетз'],[/civic/i,'Цивик Сивик'],[/fit|jazz/i,'Фит Джаз Джазз'],[/freed/i,'Фрид Фред'],[/stepwgn|stepwagon/i,'Степвагон Степвэгон'],[/\bnote\b/i,'Ноут Нот'],[/demio|mazda[ -]?2/i,'Демио Мазда 2'],[/teana/i,'Теана Тиана'],[/juke/i,'Джук Жук'],[/fiesta/i,'Фиеста'],[/kuga/i,'Куга'],[/captiva/i,'Каптива'],[/zafira/i,'Зафира'],[/insignia/i,'Инсигния'],[/touareg/i,'Туарег'],[/\bQ5\b/i,'Ку5 Ку 5'],[/\bQ7\b/i,'Ку7 Ку 7'],[/impreza/i,'Импреза'],[/legacy/i,'Легаси Легаси'],[/outback/i,'Аутбек Аутбэк'],[/pajero\s*sport/i,'Паджеро Спорт'],[/\bL200\b/i,'Л200 Эль200'],[/\bW(?:163|164|166)\b/i,'МЛ ML'],[/sierra/i,'Сиера Сиерра Сьерра'],[/accord/i,'Аккорд Акорд'],[/integra/i,'Интегра'],[/hr[ -]?v|vezel/i,'HR-V Vezel ХРВ ХР-В Везел Везель'],[/elantra/i,'Элантра Елантра'],[/sorento/i,'Соренто'],[/santa\s*fe/i,'Санта Фе Сантафе'],[/grand\s*vitara/i,'Гранд Витара'],[/tiida/i,'Тиида Тида'],[/pajero/i,'Паджеро Пажеро'],[/\basx\b/i,'АСХ АСИКС'],[/\bW(?:210|211|212)\b/i,'Е класс E класс'],[/\bA6\b/i,'А6'],[/corsa/i,'Корса'],[/tiggo\s*7/i,'Тигго 7'],[/coolray/i,'Кулрей Кулрай'],[/monjaro/i,'Монджаро Монжаро'],[/\bF7\b/i,'Ф7']].filter(([r])=>r.test(name)).map(([,s])=>' '+s).join('')}
function ecuMake(c){
 if(ecuProfiles.has(c[0]))return ecuProfiles.get(c[0]).make
 if(renaultProfiles.has(c[0]))return 'Renault'
 if(w124Profiles.has(c[0])||w221Profiles.has(c[0]))return 'Mercedes-Benz'
 if(tahoeProfiles.has(c[0]))return 'Chevrolet'
 if(audiProfiles.has(c[0]))return 'Audi'
 if(mikasProfiles.has(c[0]))return 'ГАЗ'
 if(volvoProfiles.has(c[0]))return 'Volvo'
 if(mitsubishiProfiles.has(c[0]))return 'Mitsubishi'
 return c[4]===88||wdsCards.has(c[0])?'BMW':'ВАЗ'
}
function ecuModels(make){
 if(catalog.some(c=>ecuMake(c)===make)){search.hidden=false;search.placeholder='Мотор, кузов, блок, период'}
 list.replaceChildren()
 const modelList=catalog.filter(c=>ecuMake(c)===make);if(make==='BMW'){const body=c=>{const m=(c[1]+' '+c[3]).match(/\b([EF])(\d{2})\b/i);return m?(m[1].toUpperCase()==='F'?1000:0)+Number(m[2]):9999};modelList.sort((a,b)=>body(a)-body(b)||a[1].localeCompare(b[1])||a[0]-b[0]);}
 if(make==='Honda'){const gen=c=>{const roman=c[1].match(/Civic\s+(XI|IX|VIII|VII|VI|IV|V|III|II|I|X)\b/i)?.[1]?.toUpperCase();return ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI'].indexOf(roman)+1};modelList.sort((a,b)=>gen(a)-gen(b)||a[1].localeCompare(b[1],'en',{numeric:true})||a[0]-b[0]);}
 for(const [id,name,ctrl,part,n] of modelList){
  const button=addEl(list,'button','',()=>activate(id))
  button.dataset.ecuId=id
  button.classList.toggle('selected',id===profile[0])
  addEl(button,'b',name)
  button.append(ctrl)
  addEl(button,'br','')
  const tm=ecuProfiles.get(id);const qualifier=tm&&((tm?.make==='Toyota'&&id>=459100&&id<=459799)||tm?.make==='BMW'||(id>=470100&&id<=658999))?(tm.numberOnly?' · торец не подтверждён':/частичн|partial/i.test(tm.note||'')?' · частичная схема':''):'';
  addEl(button,'small',part+qualifier+' · '+((lancerProfiles.has(id)||tahoeProfiles.has(id)||audiProfiles.has(id)||w124Profiles.has(id)||w221Profiles.has(id)||renaultProfiles.has(id)||ecuProfiles.has(id))?n+' позиций':mitsubishiProfiles.has(id)?'3 колодки':n===120||n===80?'2 колодки':n+' конт.'))
  favoriteRow(button,favoriteKey('ecu',id))
 }
 sortFavoriteRows(list)
 list.scrollTop=0
}
function activate(id){
 $('.shell').className='shell'
 $('.shell').style.maxWidth=''
 $('main').classList.remove('linked')
 if(page||typeof profile==="undefined"||!profile||profile[0]!==id)resetResults()
 leaveBook()
 closeMenu();search.value='';list.textContent='';loadData(id);$('main').classList.toggle('wds',wdsCards.has(id));if(count!==88&&!wdsCards.has(id)&&!mitsubishiProfiles.has(id)&&!volvoProfiles.has(id)&&!mikasProfiles.has(id)&&!tahoeProfiles.has(id)&&!audiProfiles.has(id)&&!w124Profiles.has(id)&&!w221Profiles.has(id)&&!renaultProfiles.has(id)&&!ecuProfiles.has(id))extend9()
 auditLegacyVaz(id)
 $('main').classList.toggle('bmw',count===88&&!w124Profiles.has(id)&&!w221Profiles.has(id)&&!renaultProfiles.has(id)&&!ecuProfiles.has(id))
 $('main').classList.toggle('mitsubishi',mitsubishiProfiles.has(id))
 $('main').classList.toggle('volvo',volvoProfiles.has(id))
 $('main').classList.toggle('mikas',mikasProfiles.has(id))
 $('main').classList.toggle('tahoe',tahoeProfiles.has(id))
 $('main').classList.toggle('audi',audiProfiles.has(id))
 $('main').classList.toggle('w124',w124Profiles.has(id))
 $('main').classList.toggle('w221',w221Profiles.has(id))
 $('main').classList.toggle('renault',renaultProfiles.has(id))
 $('main').classList.toggle('ecu-map',ecuProfiles.has(id))
 const isLancer=lancerProfiles.has(profile[0])
 $('main').classList.toggle('lancer-x',isLancer)
 if(!booting)rememberMake(ecuMake(profile))
 $('#model').textContent=profile[1]+'　⌄'
 $('#controller').textContent=profile[2]
 $('main').classList.toggle('simple',count!==81)
 $('main').classList.toggle('short',count===6)
 $('main').classList.toggle('multi',!!banks.length)
 $('main').classList.toggle('fifty',count===55)
 $('nav').hidden=volvoProfiles.has(id)||!!renaultProfiles.get(id)?.numberOnly||!!ecuProfiles.get(id)?.numberOnly
 $('nav button:first-child').textContent=count===6?'Колодка в косе':banks.length?'Коса':'Колодка ЭБУ в косе'
 $('nav button:last-child').textContent=count===6?'Коммутатор':'ЭБУ'
 $('#face').hidden=count!==81&&count!==55&&count!==88&&!mitsubishiProfiles.has(id)&&!mikasProfiles.has(id)&&!tahoeProfiles.has(id)&&!audiProfiles.has(id)&&!w124Profiles.has(id)&&!w221Profiles.has(id)&&!renaultProfiles.has(id)&&!ecuProfiles.has(id)
 $('#heading').textContent=''
 $('#simpleTitle').hidden=true
 $('#simpleTitle').textContent=count===6?'Коммутатор · выводы по схеме':'ЭБУ · 55 контактов по номерам'
 ecu=false;draw();clearAll();setView(false)
 try{localStorage.setItem('loom',id);if(!booting)localStorage.removeItem('guide')}catch(e){}
}
let saved=60
try{saved=Number(localStorage.getItem('loom'))||60}catch(e){}
let booting=true;activate(saved);booting=false
restoreBook()

