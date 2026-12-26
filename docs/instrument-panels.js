const instrumentCategory=4

function instrumentPanel(name,version,url,connectors,refs=[],harnessLinks={}){
 const groups=Object.fromEntries(Object.entries(connectors).map(([connector,pins])=>[
  connector,Object.fromEntries(Object.entries(pins).map(([id,label])=>[id,['',label]]))
 ]))
 return {name,version,kind:'Приборная панель',url,refs,groups,harnessLinks}
}

function showInstrumentLink(detail,panel,connector,id){
 const pin=panel.harnessLinks[connector+'/'+id]
 if(!pin)return
 const link=addEl(detail,'div','')
 link.className='panel-junction'
 addEl(link,'b','Разъём «Панель»')
 addEl(link,'div',connector.split(' · ')[0]+'/'+id+' → контакт '+pin+' стыка жгутов')
 addEl(link,'small','Для жгута с 9-контактным стыком').className='panel-junction-note'
 const housing=addEl(link,'div','')
 housing.className='plug'
 housing.setAttribute('aria-label','Разъём «Панель», контакт '+pin)
 for(const row of panelJunction9.layout.split('/')){
  const line=addEl(housing,'div','')
  for(const number of row)addEl(line,'span',number).classList.toggle('on',number===pin)
 }
}

const lada2104Cluster='https://www.vazbook.ru/05/2104/electrics/device/schitok-priborov-modeli-2107-snyatie-i-zamena-lamp'
const clusterReference='https://2shemi.com/raspinovka-pribornoj-paneli-vaz/'
const samaraWiring='https://www.vazbook.ru/15/2114/electrics/schemes/shema-elektrooborudovaniya-avtomobilya-vaz-2114'
const samaraCluster='https://2shemi.com/wp-content/uploads/rasnipova-priborov-vaz-49.jpg'
const lowSamara='https://twokarburators.ru/raspinovka-kombinacyi-priborov-2108-2109/'
const tachCoil='Вход тахометра от катушки зажигания · для карбюраторной версии'
const chokeLamp='Лампа воздушной заслонки · для карбюраторной версии'
const tachEcu='Низковольтный вход тахометра от ЭБУ'
const engineLamp='Лампа Check Engine от ЭБУ'

const samaraInstrumentPanel=instrumentPanel('ВАЗ 2113 · 2114 · 2115','Две 13-контактные колодки',clusterReference,{
  'X1 · белая':{
   1:'Масса',2:tachEcu,3:tachCoil,4:'Постоянное питание через F3',
   5:'Датчик температуры охлаждающей жидкости',6:'Габаритное освещение через F10',
   7:'Свободный в показанном исполнении',8:engineLamp,9:'Цепь контроллера ЭСУД',
   10:'Питание после замка зажигания через F16',11:'Выключатель стояночного тормоза',
   12:'Вывод D+ генератора',13:'Датчик аварийного давления масла'
  },
  'X2 · красная':{
   1:'Датчик наружной температуры',2:'Питание после замка зажигания через F16',
   3:'Масса',4:'Регулятор яркости подсветки',5:'Правый указатель поворота',
   6:'Левый указатель поворота',7:'Датчик уровня тормозной жидкости',
   8:'Бортовой компьютер',9:'Датчик скорости',10:'Датчик уровня топлива',
   11:'Дальний свет через F14',12:'Цепь выключателя аварийной сигнализации · зависит от исполнения',
   13:'Клемма 50 замка зажигания'
  }
 },[samaraCluster,samaraWiring],{'X1 · белая/2':'5','X1 · белая/8':'2'})

const instrumentPanels=[
 samaraInstrumentPanel,
 instrumentPanel('ВАЗ 2110 · 2111 · 2112','Колодки X1 и X2 · по 13 контактов',clusterReference,{
  'X1 · белая':{
   1:'Масса',2:tachEcu,3:tachCoil,4:'Постоянное питание через F6',5:'Датчик температуры охлаждающей жидкости',
   6:'Габаритное освещение через F1',7:chokeLamp,8:engineLamp,9:'Питание через F19',
   10:'Питание через F19',11:'Стояночный тормоз',12:'Вывод D генератора',13:'Датчик аварийного давления масла'
  },
  'X2 · красная':{
   1:'Клемма W датчика уровня топлива',2:'Питание через F19',3:'Масса',4:'Выключатель освещения приборов',
   5:'Правый указатель поворота',6:'Левый указатель поворота',7:'Уровень тормозной жидкости',
   8:'Маршрутный компьютер',9:'Датчик скорости',10:'Клемма Т указателя топлива',
   11:'Дальний свет через F3',12:'Выключатель аварийной сигнализации',13:'Клемма 50 замка зажигания'
  }
 }),
 instrumentPanel('ВАЗ 2108 · 2109 · 21099','Низкая панель 2108',lowSamara,{
  'Белая колодка':{
   2:'Датчик температуры охлаждающей жидкости',4:'Подсветка приборов',5:'Масса приборов и подсветки',
   7:'Лампа резерва топлива',8:'Масса вольтметра',9:'Питание вольтметра от замка зажигания',
   12:'Питание от замка зажигания',13:'Датчик уровня топлива'
  },
  'Красная колодка':{
   1:'Лампа дальнего света',2:'Лампа обогрева заднего стекла',4:'Цепь указателей поворота',
   5:'Датчик аварийного давления масла',6:'Датчик уровня тормозной жидкости',
   8:'Лампа заднего противотуманного света',9:'Лампа наружного освещения',10:'Масса контрольных ламп',
   11:'Вывод 10 выключателя аварийной сигнализации',12:chokeLamp,13:'Вывод 61 генератора'
  }
 }),
 instrumentPanel('ВАЗ 2107 · 2104 со щитком 2107','Щиток с указателем давления масла',clusterReference,{
  'X1 · белая, 6 контактов':{
   1:'Датчик уровня топлива',2:'Указатели поворота',3:'Минус вольтметра',
   4:'Лампа резерва топлива',5:'Общий плюс',6:'Плюс вольтметра'
  },
  'X2 · белая, 8 контактов':{
   1:'Лампа заднего противотуманного света',2:'Лампа дальнего света',3:'Лампа габаритных огней',
   4:'Свободный',5:'Лампа заряда аккумулятора',6:'Лампа уровня тормозной жидкости',
   7:'Свободный',8:'Лампа стояночного тормоза'
  },
  'X3 · оранжевая':{
   1:'Масса',2:'Тахометр',3:'Подсветка',4:'Датчик указателя давления масла',
   5:'Лампа аварийного давления масла',6:'Датчик температуры охлаждающей жидкости'
  }
 },[lada2104Cluster]),
 instrumentPanel('ВАЗ 2107 · 2104 со щитком 2107','Щиток с эконометром',clusterReference,{
  'X1 · белая, 6 контактов':{
   1:'Датчик уровня топлива',2:'Указатели поворота',3:'Минус вольтметра',
   4:'Лампа резерва топлива',5:'Общий плюс',6:'Плюс вольтметра'
  },
  'X2 · белая, 8 контактов':{
   1:'Лампа габаритных огней',2:'Лампа дальнего света',3:'Лампа аварийного давления масла',
   4:'Свободный со стороны панели',5:'Лампа заряда аккумулятора',
   6:'Лампа воздушной заслонки для карбюраторной версии; лампа Check Engine для инжекторной версии',
   7:'Свободный',8:'Лампа стояночного тормоза'
  },
  'X3 · оранжевая':{
   1:'Масса',2:'Вход тахометра · используется контакт 2 или 4 в зависимости от щитка',
   3:'Подсветка',4:'Альтернативный вход тахометра, если контакт 2 свободен',
   5:'Свободный',6:'Датчик температуры охлаждающей жидкости'
  }
 },[lada2104Cluster]),
 instrumentPanel('Лада Калина 1117 · 1118 · 1119','Комбинация VDO · 32 контакта',clusterReference,{
  'Колодка VDO':{
   1:'Электроусилитель руля',2:'Лампа аварийной сигнализации',3:'Датчик аварийного давления масла',
   4:'Выключатель стояночного тормоза',5:'Иммобилизатор',6:'Блок подушек безопасности',
   7:'Наружное освещение',8:'Правый указатель поворота',9:'Левый указатель поворота',10:'Линия к ЭБУ',
   11:'Датчик износа колодок · по исполнению',12:'Датчик ремней безопасности · по исполнению',
   13:'Противобуксовочная система · по исполнению',14:'Клавиша RESET',15:'Уровень тормозной жидкости',
   16:'Блок АБС',17:'Дальний свет',18:'Регулятор подсветки',19:'Масса',20:'Клемма 30 · питание от аккумулятора',
   21:'Клемма 15 · питание после замка зажигания',22:'Сигнал расхода топлива',
   23:'Клавиша БК «вперёд»',24:'Клавиша БК «назад»',25:'Минус датчика наружной температуры',
   26:'Плюс датчика наружной температуры',27:'Датчик уровня топлива',28:'Датчик скорости',
   29:'Датчик температуры охлаждающей жидкости',30:'Низковольтный вход тахометра',
   31:'Служебная диагностика панели',32:'Клемма L регулятора генератора'
  }
 })
]

const nivaCluster='https://www.niva-faq.msk.ru/tehnika/elektro/panel/sc.htm'
const prioraCluster='https://2shemi.com/shema-vaz-2170-vaz-21728-lada-priora/'
const izhCluster='https://amperof.ru/avto/priborka-iz-oda.html'
const vestaCluster='https://lada-vesta.com.ru/html/e005.html#s1'

instrumentPanels.push(
 instrumentPanel('Лада Приора 2170 · 2171 · 2172','32 контакта · исполнение с отдельными сигналами',prioraCluster,{
  'Колодка комбинации':{
   1:'Электроусилитель руля',2:'Лампа аварийной сигнализации',3:'Датчик давления масла',
   4:'Стояночный тормоз',5:'Противоугонное устройство',6:'Блок подушек безопасности',
   7:'Наружное освещение',8:'Правый поворотник',9:'Левый поворотник',10:'Линия к блоку управления двигателем',
   11:'Индикация отключения подушки пассажира',12:'Индикация ремней безопасности',
   13:'Линия к блоку АБС',14:'Кнопка подрулевого переключателя',15:'Уровень тормозной жидкости',
   16:'Линия к блоку АБС',17:'Дальний свет',18:'Подсветка щитка',19:'Масса',
   20:'Постоянное питание от аккумулятора',21:'Питание после замка зажигания',22:'Сигнал расхода топлива',
   23:'Подрулевой переключатель',24:'Подрулевой переключатель',
   25:'Датчик наружной температуры',26:'Датчик наружной температуры',27:'Датчик уровня топлива',
   28:'Датчик скорости',29:'Датчик температуры охлаждающей жидкости',30:'Сигнал тахометра',
   31:'Диагностика щитка',32:'Клемма регулятора генератора'
  }
 }),
 instrumentPanel('Нива 21213 · 21214','Владимирская комбинация · два разъёма',nivaCluster,{
  'X1 · красная':{
   2:'Клемма 15 выключателя зажигания',3:tachCoil,4:'Подсветка комбинации',5:tachEcu,6:'Масса',
   7:'Клемма 50 выключателя зажигания',8:'Стояночный тормоз',9:'Реле ремней безопасности',
   10:'Клемма V датчика уровня топлива',11:'Блокировка дифференциала',12:'Аварийное давление масла',
   13:'Уровень тормозной жидкости'
  },
  'X2 · белая':{
   2:'Дальний свет',3:'Наружное освещение',5:'Реле-прерыватель указателей поворота',
   6:'Цепь контрольной лампы заряда',8:'Задний противотуманный свет',9:'Обогрев заднего стекла',
   10:'Клемма 15 выключателя зажигания',11:'Клемма Т датчика уровня топлива',
   12:'Вывод лампы Check Engine (по схеме платы)',13:'Датчик температуры охлаждающей жидкости'
  }
 },['https://www.niva-faq.msk.ru/tehnika/elektro/panel/sc_4.gif']),
 {
  ...samaraInstrumentPanel,
  name:'ИЖ 2126 «Ода»',
  version:'Щиток типа ВАЗ 2113–2115',
  url:izhCluster,
  refs:[samaraCluster],
  harnessLinks:{}
 },
 instrumentPanel('Лада Веста','20-контактная комбинация по руководству',vestaCluster,{
  'Разъём комбинации':{
   1:'Выход индикатора непристёгнутого ремня · не используется',2:'Резерв',
   3:'Выключатель стояночного тормоза',4:'Датчик уровня тормозной жидкости',
   5:'Правый подрулевой переключатель',6:'Правый подрулевой переключатель',
   7:'Клемма 15 выключателя зажигания',8:'Масса',9:'Клемма 30 аккумулятора',
   10:'Датчик ремня заднего левого пассажира · не используется',
   11:'Датчик аварийного давления масла · не используется',
   12:'Датчик ремня заднего среднего пассажира · не используется',
   13:'Датчик ремня заднего правого пассажира · не используется',
   14:'Выключатель стояночного тормоза · не используется',15:'Датчик наружной температуры (−)',
   16:'Датчик наружной температуры (+)',17:'Датчик уровня топлива (−)',18:'Датчик уровня топлива (+)',
   19:'Шина CAN-H',20:'Шина CAN-L'
  }
 },['https://lada-vesta.com.ru/img/567537ed.png'])
)

const okaCluster='https://www.vazbook.ru/Oka/1111/electrics/device/osobennosti-ustroystva-kontrolnyh-priborov'
instrumentPanels.push(instrumentPanel('ВАЗ 1111 «Ока»','Колодки Б и П · схема со стороны платы',okaCluster,{
 'Б':{
  1:'Масса',2:'Лампа подсветки приборов',3:'Лампа указателей поворота',
  4:'Питание после замка зажигания',5:'Лампа дальнего света',6:'Лампа габаритных огней'
 },
 'П':{
  1:'Клемма Т датчика уровня топлива',2:'Датчик температуры охлаждающей жидкости',
  3:'Контрольная лампа стояночного тормоза и уровня тормозной жидкости',
  4:'Лампа разряда аккумулятора',5:'Датчик аварийного давления масла',6:'Клемма W датчика уровня топлива'
 }
},['https://www.vazbook.ru/img/vaz_1111/0988.webp','https://www.vazbook.ru/img/vaz_1111/0989.webp']))

const samaraInstrumentLayouts={
 'X1 · белая':['1 8 9 10 11 12 13','1 2 3 4 5 6 7'],
 'X2 · красная':['7 6 5 4 3 2 1','13 12 11 10 9 8 1']
}
const nivaInstrumentLayouts={
 'X1 · красная':['1 2 3 4 5 6 7','1 8 9 10 11 12 13'],
 'X2 · белая':['13 12 11 10 9 8 1','7 6 5 4 3 2 1']
}

function showInstrumentConnector(cells,panel,connector){
 const controls=new Map([...cells.children].map(button=>[button.dataset.key,button]))
 const layout=panel.layouts?.[connector]
 const ids=[...controls.keys()]
 const rows=layout?layout.map(row=>row.split(' ')):[]
 if(!layout){
  const columns=panel.columns||7
  for(let i=0;i<ids.length;i+=columns)rows.push(ids.slice(i,i+columns))
 }
 cells.replaceChildren()
 cells.className='instrument-connector'

 const housing=addEl(cells,'div','')
 housing.className='instrument-housing'
 const name=connector.toLowerCase()
 if(name.includes('красная'))housing.dataset.color='red'
 else if(name.includes('белая')||name.includes('светлая'))housing.dataset.color='white'
 else if(name.includes('оранжевая'))housing.dataset.color='orange'
 const columnCount=Math.max(...rows.map(row=>row.length))
 housing.style.setProperty('--pin-cols',columnCount)
 housing.classList.toggle('many-pins',columnCount>10)
 housing.setAttribute('role','group')
 housing.setAttribute('aria-label',connector)
 const terminals=new Map()
 rows.forEach((row,y)=>row.forEach((id,x)=>{
  const previous=terminals.get(id)
  if(previous){
   previous.style.gridRowEnd='span 2'
   return
  }
  const terminal=controls.get(id)||addEl(housing,'span',id)
  if(!controls.has(id))terminal.title='Назначение контакта не подтверждено'
  terminal.style.gridColumn=x+1
  terminal.style.gridRow=y+1
  housing.appendChild(terminal)
  terminals.set(id,terminal)
 }))
 addEl(cells,'small',panel.auditConnectorNote||(layout?'Расположение выводов по рисунку в источнике.':'Условный вид. Сверяйте обозначения и расположение на корпусе.')).className='instrument-orientation'
 $('#info').textContent=layout?'Выберите вывод на схеме колодки.':'Выберите вывод по его обозначению.'
}

samaraInstrumentPanel.layouts=samaraInstrumentLayouts
instrumentPanels.find(panel=>panel.name==='ИЖ 2126 «Ода»').layouts=samaraInstrumentLayouts
instrumentPanels.find(panel=>panel.name.startsWith('Нива')).layouts=nivaInstrumentLayouts

const cluster2101='https://www.autoprospect.ru/vaz/2101-zhiguli/11-1-2-skhema-ehlektrooborudovaniya-avtomobilya-vaz-2101-vaz-2102.html'
const cluster2103='https://diagnoz-avto.ru/avto/shems_info.php?id=10'
const cluster2105='https://www.vazbook.ru/05/2105/electrics/device/shema-elektrooborudovaniya-avtomobiley'
const cluster2106='https://2shemi.com/shema-vaz-2106/'
const cluster2104Detail='https://2shemi.com/shema-vaz-2104/'
const illumination='Питание лампы подсветки'
const ignitionFeed='Питание после замка зажигания'
const ground='Масса'
const oilWarning='Датчик контрольной лампы аварийного давления масла'
const coolantSender='Датчик указателя температуры охлаждающей жидкости'
const fuelSender='Датчик указателя уровня топлива'
const fuelReserve='Датчик лампы резерва топлива'
const chargeLamp='Цепь контрольной лампы заряда аккумулятора'

const classicPanels=[
 instrumentPanel('ВАЗ 2101 · 2102','Общий щиток по руководству ВАЗ-2101 и ВАЗ-2102',cluster2101,{
  'Светлая колодка':{
   1:ground,2:illumination,3:'Контрольная лампа указателей поворота',
   4:ignitionFeed,5:'Контрольная лампа дальнего света',6:'Контрольная лампа наружного освещения'
  },
  'Красная колодка':{
   1:fuelSender,2:coolantSender,3:'Контрольная лампа стояночного тормоза и уровня тормозной жидкости',
   4:chargeLamp,5:oilWarning,6:fuelReserve
  }
 },['https://www.autoprospect.ru/vaz/2101-zhiguli/images/7-1.jpg',
     'https://www.autoprospect.ru/vaz/2101-zhiguli/11-6-kontrolnye-pribory.html']),
 instrumentPanel('ВАЗ 2103','Отдельные приборы · обозначения проводов по схеме',cluster2103,{
  'Спидометр':{
   VN:'Зелёно-чёрный · контрольная лампа дальнего света',BN:'Бело-чёрный · масса',
   B:'Белый · подсветка',A:'Голубой · контрольная лампа указателей поворота',
   G:'Жёлтый · контрольная лампа наружного освещения'
  },
  'Тахометр':{
   BN:'Бело-чёрный · масса',M:'Коричневый · сигнал от катушки зажигания, карбюраторная версия',
   N:'Чёрный · контрольная лампа заряда аккумулятора',B:'Белый · подсветка',
   C:'Оранжевый · питание после замка зажигания',
   HR:'Серо-красный · лампа воздушной заслонки, карбюраторная версия',
   Розовый:'Цепь контрольной лампы стояночного тормоза и уровня тормозной жидкости'
  },
  'Указатель давления масла':{
   B:'Белый · подсветка',C:'Оранжевый · питание после замка зажигания',BN:'Бело-чёрный · масса',
   HN:'Серо-чёрный · датчик указателя давления масла',H:'Серый · датчик лампы аварийного давления масла'
  },
  'Указатель температуры':{
   B:'Белый · подсветка',C:'Оранжевый · питание после замка зажигания',BN:'Бело-чёрный · масса',
   V:'Зелёный · датчик температуры охлаждающей жидкости'
  },
  'Указатель уровня топлива':{
   B:'Белый · подсветка',C:'Оранжевый · питание после замка зажигания',BN:'Бело-чёрный · масса',
   S:'Розовый · датчик указателя уровня топлива',HR:'Серо-красный · датчик лампы резерва топлива'
  }
 },['https://diagnoz-avto.ru/avto/img_shems/electro_vaz2103_obch.jpg']),
 instrumentPanel('ВАЗ 2104 · 2105','Штатный щиток модели 2105 · выводы указателей',cluster2105,{
  'Спидометр':{
   Б:illumination,БЧ:ground,Г:'Голубой · лампа указателей поворота',
   Ж:'Жёлтый · лампа наружного освещения'
  },
  'Комбинация указателей':{
   Б:illumination,
   БЧ:ground,
   'Ш4/1':ignitionFeed,
   'Ш5/1':coolantSender,
   'Ш5/7':oilWarning,
   'Ш5/4':fuelReserve,
   'Ш5/2':fuelSender,
   КБ:chargeLamp
  }
 },[cluster2104Detail,'https://2shemi.com/wp-content/uploads/vaz-2104sx-12.jpg',
     'https://2shemi.com/wp-content/uploads/sxema-vaz-2105-1.jpg',
     'https://www.vazbook.ru/05/2104/electrics/device/schitok-priborov-modeli-2105-snyatie-i-zamena-lamp']),
 instrumentPanel('ВАЗ 2106','Отдельные приборы · цвет провода вместо номера вывода',cluster2106,{
  'Спидометр':{
   Б:illumination,БЧ:ground,ЗЧ:'Зелёно-чёрный · лампа дальнего света',
   Г:'Голубой · лампа указателей поворота',К:'Коричневый · лампа наружного освещения в показанном исполнении'
  },
  'Тахометр':{
   Б:illumination,БЧ:ground,О:ignitionFeed,
   К:'Коричневый · сигнал от катушки зажигания, карбюраторная версия',
   Ч:chargeLamp,СГ:chokeLamp,РЧ:'Цепь контрольной лампы стояночного тормоза'
  },
  'Указатель давления масла':{
   Б:illumination,БЧ:ground,О:ignitionFeed,СЧ:'Серо-чёрный · датчик указателя давления масла',С:oilWarning
  },
  'Указатель температуры':{
   Б:illumination,БЧ:ground,О:ignitionFeed,З:coolantSender
  },
  'Указатель уровня топлива':{
   Б:illumination,БЧ:ground,О:ignitionFeed,Р:fuelSender
  }
 },['https://2shemi.com/wp-content/uploads/electro_vaz2106-16.jpg',
     'https://www.autoprospect.ru/vaz/2106-zhiguli/16-15-kontrolnye-pribory.html'])
]
instrumentPanels.push(...classicPanels)

const tenInstrumentPanel=instrumentPanels.find(panel=>panel.name.startsWith('ВАЗ 2110'))
tenInstrumentPanel.layouts={
 'X1 · белая':['1 2 3 4 5 6 7','1 8 9 10 11 12 13'],
 'X2 · красная':['1 2 3 4 5 6 7','1 8 9 10 11 12 13']
}

instrumentPanels.find(panel=>panel.name.startsWith('ВАЗ 2101')).columns=2
instrumentPanels.find(panel=>panel.name.startsWith('Лада Веста')).columns=10
instrumentPanels.find(panel=>panel.name.startsWith('ВАЗ 1111')).layouts={
 Б:['4 1','5 2','6 3'],
 П:['3 6','2 5','1 4']
}
instrumentPanels.find(panel=>panel.name.startsWith('Лада Приора')).layouts={
 'Колодка комбинации':[
  '16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1',
  '32 31 30 29 28 27 26 25 24 23 22 21 20 19 18 17'
 ]
}
