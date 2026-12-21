// Листы 2–3 описывают клеммы держателей, а XP 25/229 — стыки жгутов.
const gazRearSource='https://www.galantmotors.ru/document/shema/gazel/Next/Gazel_Next_schema.php'
const gazRearSheet=n=>new URL('Gazel_Next_image_'+n+'.jpg',gazRearSource).href

function gazRearBlock(item,sheet,pins,variants){
 const section='Оборот'
 const {w,h,boxes:front}=physical.get(item)
 const boxes={}
 const group=item.groups[section]={}
 for(const [id,[x,y,width,height]] of Object.entries(front)){
  boxes[id]=[w-x-width,y,width,height]
  if(item.groups.Защита[id])group[id]=['',item.groups.Защита[id][1]]
 }
 item.gazRear={section,w,h,boxes,pins,variants,sheet,rearContacts:true,
  note:'Сторона проводов · нажми клемму · расположение клемм внутри держателей условное'}
 item.refs.push(gazRearSource,gazRearSheet(sheet))
}

const gazBattery=['К','+12 В от силового блока F41, вставка 2 (90 А)']
const gazGround=['Ч','Масса кузова']
const gazIgnition=['Ж','Плюс при включении зажигания, клемма 15/1']
const gazUnswitched=['Г','Постоянный плюс от F41, вставка 2 (90 А)']
const gazAccessory=['О','Плюс клеммы 15/2 выключателя приборов и стартера']
const gazLoadRelay=['Кч','Питание с выхода 87 реле разгрузки K3']
const gazUnwired=['','Отходящий провод на листе не показан']
function gazFuse(input,output){
 return {'Вход':input,'Выход':output}
}

gazRearBlock(gazNextBlocks[0],2,{
 '+12 В':{'Питание':gazBattery},
 F1:gazFuse(gazBattery,['ФЧ','Клемма 30 реле противотуманных фар K4']),
 F2:gazFuse(gazBattery,['О','Сигналы торможения']),
 F3:gazFuse(gazBattery,['С','Клеммы 30 и 86 реле звуковых сигналов K3']),
 F4:gazFuse(gazBattery,['Г','Клемма 30 реле подогрева топлива K9']),
 F5:gazFuse(gazBattery,['К','Предпусковой подогреватель']),
 F6:gazFuse(gazBattery,['КЖ','Клемма 30 выключателя приборов и стартера']),
 F7:gazFuse(gazBattery,['КБ','Антиблокировочная система тормозов']),
 F8:gazFuse(gazBattery,gazUnwired),
 F9:gazFuse(['Ж','Выход 87 реле ближнего света K6'],['ЖЧ / Ж','Левая фара ближнего света и сигнализатор ближнего света']),
 F10:gazFuse(['Ж','Выход 87 реле ближнего света K6'],['КчЖ','Правая фара ближнего света']),
 F11:gazFuse(['З','Выход 87 реле дальнего света K5'],['З / ЗЧ','Левая фара дальнего света и сигнализатор дальнего света']),
 F12:gazFuse(['З','Выход 87 реле дальнего света K5'],['ЗК','Правая фара дальнего света']),
 F13:gazFuse(['КчБ','Вывод 58 модуля управления светом'],['ЧБ','Габаритные огни левого борта']),
 F14:gazFuse(['КчБ','Вывод 58 модуля управления светом'],['КчБ','Габаритные огни правого борта']),
 F15:gazFuse(['ОЧ','Клемма 15/2 выключателя приборов и стартера'],['О','Фонари заднего хода']),
 F17:gazFuse(gazBattery,['Ф','Питание салонного реле отопителя K2, клемма 30']),
 F18:gazFuse(gazBattery,['Б','Антиблокировочная система тормозов']),
 F19:gazFuse(gazBattery,gazUnwired),
 K2:{
  30:['Кч','Клемма 50 выключателя приборов и стартера'],
  85:['Г','Линия системы управления двигателем'],
  86:['Ф','Линия системы управления двигателем'],
  87:['КчС','Клемма 86 реле стартера K10']
 },
 K3:{
  30:['С','Питание от F3'],
  85:['ЧК','Выключатель звукового сигнала'],
  86:['С','Перемычка к 30, питание от F3'],
  87:['Кч / Кч','Звуковые сигналы']
 },
 K4:{
  30:['ФЧ','Питание от F1'],
  85:gazGround,
  86:['Ж','Управление от модуля светотехники'],
  87:['Ф','Противотуманные фары']
 },
 K5:{
  30:gazBattery,
  85:gazGround,
  86:['ЗС','Подрулевой переключатель поворотов и света фар'],
  87:['З','Питание F11 и F12, дальний свет']
 },
 K6:{
  30:gazBattery,
  85:gazGround,
  86:['ГЧ','Подрулевой переключатель поворотов и света фар'],
  87:['Ж','Питание F9 и F10, ближний свет']
 },
 K8:{
  30:['З','Клемма 31b салонного реле K1 через XP 25/229-Ч, контакт 23'],
  85:['КЧ','Перемычка к 87'],
  86:['ЖЧ','Перемычка к 88'],
  87:['КЧ','Вывод 31b моторедуктора стеклоочистителя, контакт 3'],
  88:['ЖЧ','Питание цепи укладки щёток через XP 25/229-Ч, контакт 22 (лист 7)']
 },
 K9:{
  30:['Г','Питание от F4'],
  85:gazGround,
  86:['Ж','Включение от клеммы 15/2'],
  87:['О','Подогреватель топлива']
 },
 K10:{
  30:gazBattery,
  85:gazGround,
  86:['КчС','Клемма 87 реле блокировки стартера K2'],
  87:['Ф','Втягивающее реле стартера']
 }
},{
 F2:'Лист 2 указывает 10 А, на вашей крышке 7,5 А. Назначение совпадает.',
 F8:'Вентилятор указан на крышке. На листе 2 показан вход на общей шине, выход на вентилятор отсутствует.',
 F13:'На листе 2 номинал 10 А, на вашей крышке 7,5 А.',
 F14:'На листе 2 номинал 10 А, на вашей крышке 5 А.',
 F15:'На листе 2 номинал 10 А, на вашей крышке 7,5 А.',
 F16:'Место компрессора указано на крышке. На листе 2 позиция 16 показана без проводов.',
 F19:'Резерв по крышке. На листе 2 показан вход с общей шины.',
 K1:'Реле компрессора есть на крышке, его цепей на листе 2 нет.',
 K7:'Реле вентилятора есть на крышке, его цепей на листе 2 нет.',
 K8:'На листе 2 цепь клеммы 88 подписана 15/1. На листе 7 показано питание через салонный F42:13 от 15/2. Сверьте цепь на машине.'
})

gazRearBlock(gazNextBlocks[1],3,{
 FЛ1:gazFuse(['ЗБ','Модуль управления светотехникой'],['Г','Дневные ходовые огни']),
 FЛ2:gazFuse(['СБ','Модуль управления светотехникой'],['Р','Задние противотуманные огни']),
 FЛ3:gazFuse(gazIgnition,['Б','Указатели поворота']),
 FЛ4:gazFuse(gazIgnition,['Ж','Комбинация приборов, датчик скорости и пульт отопителя']),
 FЛ5:gazFuse(gazIgnition,['Кч','Система управления двигателем']),
 FЛ6:gazFuse(gazIgnition,['РБ','Антиблокировочная система тормозов']),
 FЛ7:gazFuse(gazUnswitched,['С','Прикуриватель и розетка']),
 FЛ8:gazFuse(gazUnswitched,['Ф / Р','Центральный замок и магнитола по позиции 11 листа']),
 FЛ9:gazFuse(gazUnswitched,['КГ','Модуль управления светотехникой']),
 FЛ10:gazFuse(gazUnswitched,['КО','Внутреннее освещение']),
 FЛ11:gazFuse(gazUnswitched,['ЗЧ','Аварийная световая сигнализация по позиции 8 листа']),
 FЛ12:gazFuse(gazUnswitched,['КС','Комбинация приборов, колодка диагностики и пульт подогревателя']),
 FП1:gazFuse(gazAccessory,['ЖЧ / ЖЧ','Клемма 15 реле стеклоочистителя K1 и цепь укладки щёток']),
 FП2:gazFuse(gazAccessory,['О / ФБ','Клемма 86 реле отопителя K2 и модуль управления светотехникой']),
 FП3:gazFuse(gazAccessory,['З','Электропривод зеркал']),
 FП4:gazFuse(gazLoadRelay,['К','Стеклоподъёмники']),
 FП5:gazFuse(gazLoadRelay,['КБ','Обогрев зеркал']),
 FП6:gazFuse(gazLoadRelay,['Ж','Обогрев сиденья водителя']),
 FП7:gazFuse(gazLoadRelay,gazUnwired),
 FП8:gazFuse(gazLoadRelay,gazUnwired),
 FП9:gazFuse(gazUnswitched,['К','Клемма 30 реле блокировки дифференциала K5']),
 FП10:gazFuse(gazUnswitched,gazUnwired),
 FП11:gazFuse(gazUnswitched,gazUnwired),
 K1:{
  j:['КчЧ','Переключатель стеклоочистителя'],
  15:['ЖЧ','Питание от FП1 (позиция 13 листа)'],
  S:['БЧ','Переключатель стеклоочистителя'],
  86:['О','Переключатель стеклоочистителя и насос омывателя'],
  '31b':['З','Клемма 30 подкапотного реле K8 через XP 25/229-Ч, контакт 23'],
  31:gazGround
 },
 K2:{
  30:['Ф','Подкапотный F17 через серый стык жгутов XP 25/229-С, контакт 1'],
  85:gazGround,
  86:['О','Управляющий плюс 15/2 по схеме'],
  87:['ФБ','Переключатель отопителя']
 },
 K3:{
  30:gazBattery,
  85:gazGround,
  86:gazAccessory,
  87:['Кч','Линия питания правого ряда 16–20 на листе 3']
 },
 K4:{
  30:['Ч','Масса, соединение с 85'],
  85:gazGround,
  86:['КО','Выключатель подогревателя'],
  87:['С','Линия предпускового подогревателя']
 },
 K5:{
  30:['К','Питание от FП9 (позиция 21 листа)'],
  85:gazGround,
  86:['Р','Выключатель блокировки дифференциала'],
  87:['КчС / КчС','Муфта блокировки и сигнализатор выключателя']
 }
},{
 FЛ3:'Лист 3 указывает 10 А, на вашей крышке 7,5 А.',
 FЛ4:'На крышке указан расширенный список потребителей. Здесь приведены цепи с листа 3.',
 FЛ8:'Сопоставление по назначению. Центральный замок и магнитола стоят на позиции 11 листа. Проводку в позиции Л8 нужно сверить на машине.',
 FЛ11:'Сопоставление по назначению. Аварийная сигнализация стоит на позиции 8 листа. Проводку в позиции Л11 нужно сверить на машине.',
 FЛ12:'Лист 3 указывает 5 А, на вашей крышке 7,5 А и дополнительные потребители.',
 FП4:'Позиция 16 на листе 3 имеет номинал 25 А, на вашей крышке 30 А.',
 FП7:'На листе 3 позиция 19 показана с питанием от реле разгрузки, но без выхода на дополнительный отопитель.',
 FП8:'На крышке указан резерв 15/2. На листе 3 это позиция 20, выход не показан.',
 FП10:'На крышке это позиция для бензиновой версии. На листе 3 позиция 22 показана без выходного провода.',
 FП11:'На крышке резерв +12 В. На листе 3 позиция 23 показана без выходного провода.',
 FП12:'На листе 3 позиция 24 показана без подключений.',
 K4:'Лист 3 называет его «реле подогревателя». Сопоставлено по месту рядом с реле блокировки дифференциала. Сверьте исполнение отопителя.',
 K6:'Реле звуковых сигналов для бензиновой версии. На листе 3 это реле отсутствует.',
 K7:'Второе реле разгрузки есть на крышке, на листе 3 показано одно.'
})

function gazRearContacts(item,id){
 const known=item.gazRear.pins[id]
 if(id==='+12 В')return ['Питание']
 if(known&&id[0]!=='F')return Object.keys(known)
 if(id[0]==='F')return ['Вход','Выход']
 return ['30','87','85','86']
}

function gazRearRole(item,id,pin){
 if(id[0]==='F')return pin==='Вход'?'Питание до предохранителя':'Цепь после предохранителя'
 if(item.gazRear.sheet===3&&id==='K1'&&pin==='86')return 'Управление стеклоочистителем и омывателем'
 return ({
  30:'Общий силовой контакт',87:'Выход переключаемой цепи',
  88:'Второй контакт переключаемой цепи',85:'Управление · обмотка реле',86:'Управление · обмотка реле',
  15:'Питание реле',31:'Масса', '31b':'Цепь укладки щёток',j:'Управление стеклоочистителем',S:'Вход управления'
 })[pin]||'Питание блока'
}

function gazRearHolder(item,id,[,,width,height],selected,terminal,choose){
 const holder=document.createElement('div')
 holder.className='gaz-rear-holder'
 holder.dataset.key=id
 holder.setAttribute('role','group')
 holder.setAttribute('aria-label',id+' · '+item.groups.Защита[id][1])
 holder.classList.toggle('gaz-rear-selected',id===selected)
 const title=addEl(holder,'b',id)
 title.className='gaz-rear-id'
 const row=addEl(holder,'div','')
 row.className='gaz-rear-contacts'
 const pins=gazRearContacts(item,id)
 const fuse=id[0]==='F'
 holder.classList.toggle('gaz-rear-horizontal',fuse&&width>height)
 const columns=fuse?(width>height?2:1):height<1.2?pins.length:Math.min(pins.length,pins.length>4?3:2)
 row.style.setProperty('--gaz-cols',columns)
 for(const pin of pins){
  const key=fuse?(pin==='Вход'?'Вх':'Вых'):pin
  const b=addEl(row,'button',key,()=>choose(id,pin))
  b.type='button'
  b.dataset.key=id
  b.dataset.pin=pin
  b.setAttribute('aria-label',id+' · '+pin+' · '+gazRearRole(item,id,pin))
  b.setAttribute('aria-pressed',id===selected&&pin===terminal)
  b.classList.toggle('gaz-rear-control',id[0]==='K'&&['85','86','j','S','31','31b'].includes(pin))
  b.classList.toggle('gaz-rear-unknown',!item.gazRear.pins[id]?.[pin]?.[0])
 }
 return holder
}

function gazRearDetails(detail,item,id,pin,choose){
 const {pins,variants,sheet}=item.gazRear
 const note=variants[id]
 if(pin){
  const [wire,description]=pins[id]?.[pin]||['','Назначение провода для этой клеммы на листе не указано.']
  addEl(detail,'strong',id+' · '+pin)
  addEl(detail,'div',gazRearRole(item,id,pin)).className='gaz-rear-role'
  addEl(detail,'div',description)
  if(wire)addEl(detail,'p','Код цвета на схеме · '+wire).className='gaz-rear-wire'
 }else{
  addEl(detail,'strong',id)
  const row=addEl(detail,'div','')
  row.className='gaz-rear-detail-contacts'
  for(const key of gazRearContacts(item,id))addEl(row,'button',key,()=>choose(id,key))
 }
 if(note)addEl(detail,'p',note).className='gaz-rear-note'
 const links=addEl(detail,'p','')
 links.className='gaz-rear-sources'
 const sheets=(sheet===2&&id==='K8')||(sheet===3&&id==='K1')?[sheet,7]:[sheet]
 for(const n of sheets){
  const source=addEl(links,'a',n===7?'Лист 7 · Стеклоочиститель':'Лист '+n+' · Galant Motors')
  source.href=gazRearSheet(n)
  source.target='_blank'
  source.rel='noopener noreferrer'
 }
}
