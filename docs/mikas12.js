// Соболь 2752, А275. Справочный профиль: заводская схема ГАЗель Бизнес LOW COST А274,
// рис. 9.1/9.2, с ДФ для Евро-5. Не утверждаем тождество жгута 2026 г. и всей серии 9867.
const mikasProfiles=new Map([[2759867,{title:'Соболь 2752 · А275 · 2026',ctrl:'МИКАС 12 · 9867 (сверка)',part:'2.7 бензин · 48 + 32 · справочная схема семейства'}]])
const mikasSource='https://chiptuner.ru/wp-content/docs/next/WD-GAZel-Bisnes-LOWCOST.rar'
const mikasManual='https://chiptuner.ru/wp-content/docs/next/A274-100_A275-100.rar'
const mikasChart='https://www.gazelleclub.ru/forum/topic/69232-raspinovka-mikas-12-mikas-123-polnaia/'
const mikas48='https://www.molex.com/content/dam/molex/molex-dot-com/products/automated/en-us/salesdrawingpdf/643/64320/643203311_sd.pdf'
const mikas32='https://www.molex.com/content/dam/molex/molex-dot-com/products/automated/en-us/salesdrawingpdf/643/64319/643191218_sd.pdf'
const mikasBosch='https://wiki.rusefi.com/OEM-Docs/Bosch/sensors-2-1_bosch_2013_2014.pdf'
const mikasWarning='Справочно: схема семейства EvoTech, не проверена на Соболе 2026. Сверить маркировку ЭБУ и жгут.'
for(const [id,p] of mikasProfiles){catalog.push([id,p.title,p.ctrl,p.part,80]);references[id]=mikasSource}
const mikasCols=['ABCDEFGHJKLM','ABCDEFGH']
const mikasIndex=(size,address)=>(size===48?0:48)+4*mikasCols[size===48?0:1].indexOf(address[0])+Number(address[1])
const mikasAddr=i=>{const bank=i>48?1:0,n=i-(bank?49:1);return (bank?'32':'48')+' '+mikasCols[bank][Math.floor(n/4)]+(n%4+1)}
const mikasMotor={
 A1:'Форсунка 4 · управление −',A2:'Форсунка 2 · управление −',A3:'Форсунка 3 · управление −',A4:'Форсунка 1 · управление −',
 B1:'ДК2 · нагреватель −',B2:'Клапан продувки адсорбера · управление −',B3:'ДК1 · нагреватель −',B4:'ДТОЖ · сигнал',
 C2:'Дроссель · ДПДЗ 2',C3:'Дроссель · ДПДЗ 1',C4:'ДАД/ДНД · опорные 5 В',D1:'Общий аналоговый ДТОЖ и дросселя',D2:'Датчик аварийного давления масла (по схеме LOW COST)',D3:'Общий датчика детонации',D4:'Дроссель · опорные 5 В',
 E1:'Общий ДК1',E2:'Сигнал ДК1',E3:'Датчик детонации · сигнал',F1:'Общий ДК2',F2:'Сигнал ДК2',F4:'ДАД · сигнал давления',G1:'Общий ДПРВ и экраны ДК1/ДК2/ДПКВ/ДД',G2:'ДНД · вход (при наличии; в LOW COST не подключён)',H1:'Общий аналоговый ДАД/ДНД',H2:'ДАД · сигнал температуры воздуха',H4:'Дроссель · мотор −',
 J1:'ДПРВ · сигнал (если установлен)',J2:'ДПКВ · сигнал +',J3:'ДПКВ · сигнал −',J4:'Дроссель · мотор +',L4:'Общий цепи зажигания',M2:'Катушка · цилиндры 2 и 3',M4:'Катушка · цилиндры 1 и 4'
}
const mikasCabin={
 A1:'Управление реле вентилятора − (при ЭММ)',A2:'Управление реле стартера −',A3:'Лампа диагностики − (вывод по таблице, не подключён на LOW COST)',A4:'Тахометр (вывод по таблице, не подключён на LOW COST)',
 B1:'Управление главным реле −',B2:'Датчик уровня охлаждающей жидкости',B3:'Датчик сцепления +',B4:'Управление реле бензонасоса −',C1:'Управление реле кондиционера − (при наличии)',C2:'Стоп-лампы +',C3:'Датчик тормоза +',C4:'Клемма 15/1 · зажигание',D2:'Запрос кондиционера + (при наличии)',
 D4:'Общий датчика 2 педали газа',E1:'Датчик 2 педали газа · 5 В',E2:'Датчик 2 педали газа · сигнал',E3:'CAN L',E4:'Общий датчика 1 педали газа',F1:'Датчик 1 педали газа · 5 В',F2:'Датчик 1 педали газа · сигнал',F3:'CAN H',F4:'K-Line · диагностика',G1:'Сигнал скорости · имп/м',G2:'Клемма 30 · питание АКБ',G4:'Общий выходных каскадов',H3:'Питание после главного реле +12 В'
}
const mikasCorroborated=new Set(['G4','G2','C4','F4','E3','F3'].map(a=>mikasIndex(32,a)))
function loadMikas(id){
 unit='ЭБУ';count=80
 for(const [size,table] of [[48,mikasMotor],[32,mikasCabin]])for(const [a,t] of Object.entries(table))pins[mikasIndex(size,a)]=t
 const m=a=>mikasIndex(48,a),c=a=>mikasIndex(32,a),feed='Главное реле · выход 87',ground='Масса кузова/двигателя',ign='Клемма 15/1',battery='Клемма 30 · через предохранитель'
 // Справа: номера выводов по схеме, без угадывания физического порядка. Только документированные торцы — geometry.
 const add=(name,title,entries,geometry=null)=>{const links={};for(const [k,n,t] of entries)links[k]=[n===feed?c('H3'):n,t+(n===feed?' · общая цепь питания с 32 H3, не выход ЭБУ':'')];plugs.push({name,title,links,geometry,mikas:true})}
 const gmConnector='https://www.gmupfitter.com/wp-content/uploads/2021/05/Canyon_Colorado_Electrical_Body_Builders_Manual_Service_Manual_2015_en_US.pdf'
 const ect={rows:[['1','2']],shape:'kompakt',tab:true,tabText:'Защёлка сверху · Bosch 1928403137',source:gmConnector+'#page=544'}
 const knock={rows:[['1','2']],shape:'kompakt',tab:true,tabText:'Защёлка сверху · Bosch 1928403874',source:gmConnector+'#page=357'}
 const cmp={rows:[['1','2','3']],shape:'oval',tab:true,tabText:'Фиксирующий выступ сверху',source:mikasBosch+'#page=21'} // Bosch вид A со штырей 3–2–1; гнёзда зеркально.
 add('ДПКВ','B74 · Bosch 0 261 210 331',[['1',m('J2'),'Сигнал + · провод 15'],['2',m('J3'),'Сигнал − · провод 34'],['3',m('G1'),'Экран · провод 61']])
 add('ДПРВ','B91 · Bosch 0 232 103 097 · Евро-5 при наличии',[['1',m('G1'),'Общий · провод 82'],['2',m('J1'),'Сигнал · провод 79'],['3',feed,'Питание · провод 45']],cmp)
 add('ДТОЖ','B70 · Bosch 0 280 130 093',[['1',m('B4'),'Сигнал · провод 39'],['2',m('D1'),'Общий · провод 35']],ect)
 add('ДАД + ДТВ','B63 · 110308-0239010',[['1',m('H1'),'Общий · провод 63'],['2',m('H2'),'Датчик температуры воздуха · провод 40'],['3',m('C4'),'Опорные 5 В · провод 32'],['4',m('F4'),'ДАД · сигнал · провод 56']])
 add('Датчик детонации','B92 · Bosch 0 261 231 176',[['1',m('D3'),'Общий · провод 20'],['2',m('E3'),'Сигнал · провод 19']],knock)
 add('Дроссель электронный','B76 · Delphi 28316394',[['1',m('J4'),'Мотор + · провод 66'],['2',m('H4'),'Мотор − · провод 64'],['3',m('C2'),'ДПДЗ 2 · провод 38'],['4',m('D1'),'Общий · провод 35/84'],['5',m('D4'),'Опорные 5 В · провод 99'],['6',m('C3'),'ДПДЗ 1 · провод 24']])
 add('ДК1','B72 · перед нейтрализатором',[['1',feed,'Нагреватель · питание · провод 85'],['2',m('B3'),'Нагреватель − · провод 48'],['3',m('E1'),'Общий сигнала · провод 53'],['4',m('E2'),'Сигнал · провод 18']])
 add('ДК2','B98 · после нейтрализатора',[['1',feed,'Нагреватель · питание · провод 110'],['2',m('B1'),'Нагреватель − · провод 28'],['3',m('F1'),'Общий сигнала · провод 51'],['4',m('F2'),'Сигнал · провод 55']])
 for(const [i,a,w] of [[1,'A4',27],[2,'A2',6],[3,'A3',7],[4,'A1',47]])add('Форсунка '+i,'Y'+(18+i)+' · Delphi 28316657',[['1',m(a),'Управление − · провод '+w],['2',feed,'Общие +12 В · провод 106']])
 add('Жгут форсунок','Межжгутовая колодка · 5 выводов по рис. 9.1',[['1',m('A4'),'Форсунка 1 · 27'],['2',m('A2'),'Форсунка 2 · 6'],['3',m('A3'),'Форсунка 3 · 7'],['4',m('A1'),'Форсунка 4 · 47'],['5',feed,'Общая цепь питания · 106']])
 add('Модуль зажигания','T1 · 54.3705 / эквивалент по маркировке',[['1a',m('M2'),'Обмотка 2–3 · провод 2'],['1b',m('M4'),'Обмотка 1–4 · провод 5'],['В',ign,'Питание от замка · 102']])
 add('Клапан адсорбера','Y46',[['A',m('B2'),'Управление − · 46'],['B',feed,'Питание · 92']])
 add('Датчик давления масла','B2 · 6022.3829-03 · одна клемма',[['1',m('D2'),'Сигнал аварийного давления · 122']],{rows:[['1']],shape:'single',tab:false,tabText:'Одиночная плоская клемма; отдельной защёлки нет на датчике',source:mikasManual})
 add('Педаль газа','B17 · 6 контактов по рис. 9.1/9.2',[['1',c('F1'),'Датчик 1 · 5 В'],['2',c('E1'),'Датчик 2 · 5 В'],['3',c('F2'),'Датчик 1 · сигнал'],['4',c('E4'),'Датчик 1 · общий'],['5',c('D4'),'Датчик 2 · общий'],['6',c('E2'),'Датчик 2 · сигнал']])
 // На LOW COST рис. 9.2 цепи обмоток реле идут на 86; 85 — питающая сторона, не переносить типовую 85/86.
 for(const [name,code,a] of [['Реле бензонасоса','K9','B4'],['Главное реле','K46','B1'],['Реле вентилятора','K36','A1']])add(name,code+' · по схеме LOW COST (при наличии)',[['30','Питающая цепь','Вход силового контакта'],['87',code==='K46'?c('H3'):'К нагрузке','Выход силового контакта'],['85','Питающая цепь','Питание обмотки реле'],['86',c(a),'Управление обмоткой от ЭБУ −']])
 add('Диагностическая колодка','OBD-II · стандартные позиции, проверить разводку CAN на машине',[['4',ground,'Масса кузова'],['5',ground,'Сигнальная масса'],['6',c('F3'),'CAN H · при выводе в OBD'],['7',c('F4'),'K-Line'],['14',c('E3'),'CAN L · при выводе в OBD'],['16',battery,'Питание +12 В']],{rows:[['1','2','3','4','5','6','7','8'],['9','10','11','12','13','14','15','16']],shape:'obd',tab:false,tabText:'Стандартная трапециевидная колодка OBD-II · не все связи подтверждены',source:gmConnector})
 add('Стык моторного и кузовного жгута','X53 · по рис. 9.1',[['1','Цепь датчика давления масла','По кузовному листу; моторный вывод X53/1 не подтверждён'],['2',c('C4'),'Клемма 15/1 · общая цепь'],['3',c('H3'),'Питание после главного реле · общая цепь'],['4','Муфта вентилятора','Электромагнитная муфта (при наличии)'],['5','Генератор','Сигнал генератора'],['6','Компрессор кондиционера','Муфта компрессора (при наличии)']])
 // X53/1 в моторном листе не подписан; связь с D2 не утверждается.
}
function drawMikas(){
 const shell=$('.shell'),bar=$('#banks');bar.replaceChildren();addEl(bar,'small','Справочная схема EvoTech · сверить 9867 / жгут 2026').className='mikas-warning'
 shell.className='shell mikas-shell';shell.style.maxWidth='';shell.replaceChildren()
 // Сторона проводов по таблице Business E5: 48 M…A, 32 A…H; обе 4…1.
 // Виды гнёзд зеркально относительно проводов. Колодки изображены отдельно, не как общий торец.
 for(const size of [48,32]){
  const bi=size===48?0:1,block=addEl(shell,'div','');block.className='mikas-bank b'+size
  addEl(block,'small',size+' · '+(bi?'салон':'мотор'))
  let cols=(bi?'ABCDEFGH':'MLKJHGFEDCBA').split('');if(!ecu)cols.reverse()
  const grid=addEl(block,'div','');grid.className='mikas-grid';grid.style.gridTemplateColumns=cols.map(l=>(bi?'GH':'LM').includes(l)?'1.32fr':'1fr').join(' ')
  for(const row of [4,3,2,1])for(const letter of cols){const a=letter+row,n=mikasIndex(size,a),b=addEl(grid,'button',a,()=>selectPin(n));b.id='p'+n;b.className=(pins[n]?'':'off')+(n===num?' on':'')+(mikasCorroborated.has(n)?' corroborated':'');b.setAttribute('aria-label',mikasAddr(n)+' · '+(pins[n]||'Назначение не подтверждено'));if((bi?'GH':'LM').includes(letter))b.dataset.power='1'}
 }
}
function renderMikas(){
 const p=current,[n,t]=p?.links[key]||[],side=$('aside');$('main').classList.toggle('split',!!(p||num));
 for(let i=1;i<=80;i++){const b=$('#p'+i);if(b){b.classList.toggle('on',i===num);b.classList.toggle('off',!pins[i]&&i!==num)}}
 side.replaceChildren();$('#reset').hidden=false
 let title=num?(pins[num]||'Назначение не подтверждено'):'Выбери контакт ЭБУ',desc=num?'ЭБУ '+mikasAddr(num)+' · '+(mikasCorroborated.has(num)?'Сверено также с данными 9867-04; проверить конкретный блок.':mikasWarning):mikasWarning,badge=num?'ЭБУ '+mikasAddr(num):''
 if(p){
  addEl(side,'strong',p.name);addEl(side,'small',p.title)
  const g=p.geometry,face=addEl(side,'div','');face.className='plug mikas-sensor '+(g?'mikas-'+g.shape:'mikas-numbers')
  if(g?.tab)addEl(face,'i','').className='mikas-tab'
  let rows=g?.rows||[Object.keys(p.links)];if(!g&&rows[0].length>6)rows=[rows[0].slice(0,6),rows[0].slice(6)]
  for(const row of rows){const el=addEl(face,'div','');for(const k of g&&mate?[...row].reverse():row){const b=addEl(el,'button',k,()=>choose(p,k));b.className=k===key?'on':typeof p.links[k]?.[0]==='number'?'':'off';b.setAttribute('aria-label','Контакт '+k+' · '+(p.links[k]?.[1]||'Назначение не подтверждено'));if(!p.links[k])b.disabled=true}}
  if(g){const controls=addEl(side,'div','');controls.className='switches';if(g.shape!=='single'&&g.shape!=='obd')addEl(controls,'button',mate?'Датчик ⇄':'Коса ⇄',flipMate).id='mate';addEl(controls,'small',g.tabText).className='guide';const a=addEl(side,'a','Чертёж/фото');a.href=g.source;a.className='mikas-ref'}
  else addEl(side,'small','Номера по схеме · форма и защёлка не подтверждены').className='guide'
  if(others.length>1){const branch=addEl(side,'div','');branch.className='branch';addEl(branch,'button','Ветвь '+(index+1)+' из '+others.length+' →',cycle)}
  if(key){title=t||'Назначение не подтверждено';badge=num?'ЭБУ '+mikasAddr(num):p.name+' · '+key;desc=p.name+' / '+key+' ↔ '+(typeof n==='number'?'ЭБУ '+mikasAddr(n):n||'Не подтверждено')+' · схема семейства'}else{title=p.name;desc='Выбери контакт справа · '+mikasWarning}
 }else if(num){addEl(side,'strong',mikasAddr(num));addEl(side,'small',pins[num]?'Нет подтверждённого номера ответного контакта':'Назначение не указано')}
 $('#badge').textContent=badge;$('#info').replaceChildren();addEl($('#info'),'b',title);addEl($('#info'),'br','');addEl($('#info'),'small',desc)
}
function mikasHelp(){
 panel.hidden=false;search.hidden=true;list.replaceChildren();addEl(list,'b',profile[1]+' · '+profile[2]);addEl(list,'p',mikasWarning)
 addEl(list,'p','Основной источник — заводские листы 9.1/9.2 для бензинового А274 LOW COST, с ДПРВ для Евро-5; руководство УМЗ А274/А275 подтверждает комплект датчиков. Это не доказательство точной распиновки 9867.3763004-xx 2026. Для 9867-04 дополнительно совпадают 32 G2/G4/C4/F4/E3/F3. 9867-01/11/21/31/41 встречаются в битопливных версиях, 9815-11 — бензиновый А275 Соболь 4×4. Нужен полный номер ЭБУ/идентификатор ПО, чтобы выделить точное исполнение; газовые цепи не переносились. ДПРВ и электромагнитная муфта — при наличии.')
 addEl(list,'p','Колодки 48 и 32: CMC 4 ряда, крупные клеммы L/M и G/H, ориентация по таблице Business E5 (со стороны проводов) и зеркальному виду гнёзд. На рисунке колодки независимы, направляющие условны. Сторону рычага конкретного жгута не подтверждали. Справа ДПРВ, ДТОЖ и ДД — вид по чертежам Bosch и GM для точных номеров корпусов, датчик масла — одиночная клемма, OBD-II — стандартная форма. Остальные — электрические номера, не физический вид; не подключать по предположению.')
 for(const [label,url] of [['Заводские листы 9.1/9.2 ГАЗель Бизнес LOW COST (RAR)',mikasSource],['Руководство УМЗ А274/А275, раздел 5 (RAR)',mikasManual],['Таблица расположения МИКАС 12/12.3 Business E5',mikasChart],['Molex 48 контактов',mikas48],['Molex 32 контакта',mikas32],['Bosch PG 3.8, вид A',mikasBosch+'#page=21'],['Таблица заводских идентификаторов ПО', 'https://icars.pro/proshyvky/proshivki-gaz/serijnye/mikas12'],['Применяемость бензинового Соболя 9815 и битопливных 9867','https://www.chiptunecu.ru/index.php?journal_blog_post_id=43&route=journal2%2Fblog%2Fpost'],['9867-04 — проверочная таблица питания и диагностики','https://carmasters.org/topic/59677-%D0%BC%D0%B8%D0%BA%D0%B0%D1%81-12-98673763-004-01-%D0%B8%D1%89%D1%83-%D1%80%D0%B0%D1%81%D0%BF%D0%B8%D0%BD%D0%BE%D0%B2%D0%BA%D1%83-%D1%8D%D0%B1%D1%83/']]){const a=addEl(list,'a',label);a.href=url;a.style.display='block';a.style.color='var(--mint)'}list.scrollTop=0
}
