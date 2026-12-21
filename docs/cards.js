const wdsCards=new Map()
for(const [i,name,ctrl,period] of [
 [9,'M54 E46','MS43','Без АКПП · до 09.2001'],[10,'M54 E46','MS43','АКПП · до 09.2001'],
 [0,'M54 E46','MS43','Без АКПП · с 09.2001'],[11,'M54 E46','MS43','АКПП · с 09.2001'],
 [1,'M54 E46','MS45','С 03.2003'],[2,'N52 E90','MSV70','Ветка N52 · даты не указаны'],
 [8,'N52K E90','MSV80','328i Sedan · 2011 · rusEFI / ALLDATA'],
 [3,'M57 E46','DDE 4.0','330d · с 03.2001'],[4,'M57TU E46','DDE 5','330d · с 03.2003'],
 ...['E60','E61'].flatMap(body=>['Без EU4','С EU4','TOP'].map((v,j)=>[5+j,(j===2?'M57TU TOP ':'M57TU ')+body,'DDE A2249',v+' · даты не указаны']))
,
 [12,'M57 E38','DDE 4.0','730d · 09.1998–08.1999 · SP11244'],
 [12,'M57 E38','DDE 4.0','730d · 09.1999–02.2000 · SP11481'],
 [12,'M57 E38','DDE 4.0','730d · с 03.2000 · SP13681'],
 [13,'M57 E70','DDE A2249','X5 · M57 · SP24416'],
 [13,'M57TU2 TOP E70','DDE A2249','X5 · TU2 TOP · SP26596']
]){
 const id=7100+wdsCards.size,[code,url,items]=wdsTables[i]
 const n=Object.values(items).reduce((a,v)=>a+v[0],0)
 catalog.push([id,name,ctrl,period,n])
 references[id]=(i===8?'rusEFI · ALLDATA 361163–361166':'BMW WDS · '+code)+' · '+url
 wdsCards.set(id,items)
}
function loadWds(id){
 wdsRotate=wdsMirror=false;wdsPreferred=''
 unit=profile[2].startsWith('DDE')?'DDE':'DME'
 for(const [name,[n,color,rows]] of Object.entries(wdsCards.get(id))){
  const b={name,color,start:addresses.length||1,n}
  banks.push(b)
  for(let j=1;j<=n;j++){
   const k=b.start+j-1
   if(id===7107&&name==='X2415'&&(j===1||j===4))rows[j]=[rows[j][1],'SP11808']
   addresses[k]=name+' '+j
   pins[k]=rows[j]?.join(' · ').replace(/^Not used$/i,'Не используется')||'Нет данных в таблице'
   if((id===7116||id===7117)&&name==='X2413'&&j===25)pins[k]='Вихревые заслонки · X2365/1 по схеме · в таблице не занято'
   if(id===7119&&name==='X2411'&&j===20)pins[k]='X2409/1 · SP26596 · в общей таблице резерв'
   if(id===7118&&name==='X2411'&&j===17)pins[k]='Wastegate · только TU2 TOP по SP26596'
   if(id>=7118&&name==='X2411'&&j===58)pins[k]+=' · SP24960, в SP24409 указан 34'
  }
 }
}
function m57Ends(id,add){
 const old=id<7118,top=id===7119,src=['SP11244','SP11481','SP13681','SP24960','SP24960'][id-7115]
 function link(n,label,p,source=src,shape=false){add(old?'X2413':'X2411',label+' · X'+n,source,p,shape)}
 ;[5,8,7,6,9,3].forEach((pin,i)=>{
  const a=[49,51,50,1,3,2][i]
  add(old?'X2415':'X2411','Форсунка '+(i+1)+' · X'+(2341+i),src,old?[i<3?4:1,pin]:[a+24,a])
 })
 link(2013,'ДПКВ',old?[6,31]:[39,87,15])
 link(6219,'ДПРВ',[0,old?4:62,old?17:14])
 link(2014,'Давление наддува',old?[15,16,14]:[32,80,54])
 link(6217,'ДМРВ',old?[29,0,3,1,2]:[0,47,46,45])
 link(2261,'Давление рампы',old?[20,33,35]:[78,56,30])
 link(2083,'Давление масла',[old?41:10])
 link(2244,'Клапан EGR',[0,old?10:94])
 if(old){
  add('X2414','Вентилятор · X610',src,[0,4,0])
  add('X2414','Сцепление · X121','SP09880',[0,23,0])
  add('X2414','Стоп-сигналы · X78','SP09825',[24,0,28,0])
  link(2283,'Реле накала',[0,0,0,0,0,0,0,0,0,52,12])
  link(2233,'ДТОЖ',[0,0,28,32])
  link(2262,'Регулятор рампы',[0,38])
  link(2264,'Управление турбиной',[0,23])
  add('X2412','Опоры двигателя · X2231',src,[8,0])
  add('X2412','Давление подкачки · X2355',src,[17,9,0,10])
  if(id===7117)add('X2414','Педаль · X11400',src,[7,12,14,8,9,13],'pedal')
  else add('X2414','Педаль · X73',src,[13,9,0,7,8,14,0,12])
  if(id!==7115)link(2365,'Вихревые заслонки',[25,0])
  return
 }
 const sp=top?'SP26596':'SP24416'
 add('X2412','Вентилятор ЭБУ · X6506','SP25020',[19,0])
 add('X2412','Вентилятор · X1797','SP24403',[0,0,0,40])
 add('X2412','Подогрев топлива · X2086','SP24404',[0,0,32,0])
 add('X2412','Стоп-сигналы · X78','SP24406',[0,0,23,36])
 link(2402,'Блок накала',[0,0,0,0,0,70,0,0,0,0,0,68])
 link(6524,'Генератор',[69,0])
 link(2012,'Температура наддува',[83,6],sp)
 link(2015,'ДТОЖ',[82,7])
 link(2381,'Регулятор рампы',[0,72])
 link(2382,'Дозатор',[0,71])
 link(2446,'Давление и температура топлива',[11,77,40,57],'SP24404 / 24405')
 link(2389,'Противодавление ОГ',[33,59,81])
 link(2390,'ОГ до катализатора',[58,8],'SP24960 · PA2249A')
 link(2391,'ОГ до фильтра',[34,9])
 link(62101,'Лямбда-зонд',[36,12,16,0,60,84],'SP24414')
 link(62540,'Состояние масла',[43,86,0],'SP24401')
 link(2365,'Вихревые заслонки',[95,0])
 link(9575,'Дроссель',[0,96,0,0],'SP24410')
 link(2231,'Опоры двигателя',[0,24])
 add('X2412','Педаль · X11400','SP24406',[30,29,56,52,43,39],'pedal')
 if(top){
  link(2407,'Wastegate',[0,17],sp)
  link(2408,'Управление наддувом',[0,93],sp)
  link(2409,'Клапан наддува',[20,0],sp)
 }else link(2353,'Управление наддувом',[0,0,0,93],sp)
}
function wdsEnds(){
 const id=profile[0],ends=[]
 function add(x,name,src,contacts,sta=false){
  const b=banks.find(v=>v.name===x)
  ends.push({name,src,sta,ids:contacts.map(n=>n?b.start+n-1:0)})
 }
 if(id>=7115){m57Ends(id,add);return ends}
 if(id<=7104)add('X60003','ДПКВ · X6203',id===7104?'SP17904':'SP14344',id===7104?[37,3,0]:[21,8,0])
 else if(id===7105){
  const src='SP22402 / 26274 / 26693'
  add('X60005','ДПКВ · X6203',src,[0,30,29])
  add('X60007','ДПРВ I · X6214',src,[11,24,0])
  add('X60007','ДПРВ II · X6224',src,[12,25,0])
 }else if(id===7106){
  const r='rusEFI · 328i'
  add('X60001','Педаль газа',r,[10,23,24,20,11,7])
  add('X60005','ДПКВ',r,[0,30,29])
  add('X60005','Давление впуска',r,[33,32,31])
  add('X60005','Дроссель',r,[37,14,15,36,16,38])
  add('X60007','ДТОЖ',r,[4,17])
  add('X60002','ДК 1 до катализатора',r,[6,10,12,0,18,8])
  add('X60002','ДК 2 до катализатора',r,[7,11,13,0,5,9])
  add('X60002','ДК 1 после катализатора',r,[0,26,23,20])
  add('X60002','ДК 2 после катализатора',r,[0,25,24,19])
 }else if(id===7107){
  add('X2413','ДПКВ · X2013','SP11813',[6,31])
  add('X2413','ДПРВ · X6219','SP11812',[0,4,17])
 }else{
  const sta=id>=7109,src=sta?'SP17766 · STA E60':'SP19132'
  add('X2411','ДПКВ · X2013',src,[39,87,15],sta?'bottom':false)
  add('X2411','ДПРВ · X6219',src,[0,62,14],sta)
 }
 expandWds(id,add)
 return ends
}
function wdsPanel(){
 const side=$('aside'),choices=num?wdsEnds().filter(v=>v.ids.includes(num)):[],e=choices.find(v=>v.name===wdsPreferred)||choices[0]
 side.replaceChildren()
 $('main').classList.toggle('linked',!!num)
 if(!num)return
 if(!e){
  addEl(side,'strong',addresses[num])
  addEl(side,'small',pins[num].split(' · ').pop())
  if(!/резерв|нет данных|не занято/i.test(pins[num]))addEl(side,'small','Нет подтверждённой пары контактов')
  return
 }
 addEl(side,'strong',e.name)
 addEl(side,'small',e.src)
 const wrap=addEl(side,'div','')
 const shape=e.sta
 wrap.className='plug '+(shape===true?'top':shape||'')+(mate?' mirrorMate':'')
 if(!shape&&e.ids.length>=6)wrap.classList.add('longRow')
 if(shape===true)addEl(wrap,'i','')
 let rows=shape==='pedal'?[[4,5,6],[1,2,3]]:shape==='triangle'?[[2],[3,1]]:shape==='circle'?[[3,4],[2,1]]:(shape===true||shape==='bottom')?[[3,2,1]]:[e.ids.map((_,i)=>i+1)]
 if(!shape&&e.ids.length>8)rows=[rows[0].slice(0,6),rows[0].slice(6)]
 for(const keys of rows){
  const row=addEl(wrap,'div','')
  if(shape&&mate)keys.reverse()
  for(const n of keys){
   const k=e.ids[n-1],button=addEl(row,'button',String(n),()=>{wdsPreferred=e.name;selectPin(k)})
   button.disabled=!k
   if(k===num)button.className='on'
  }
 }
 if(shape)addEl(side,'button',mate?'Ответная часть ⇄':shape===true?'Коса · защёлка сверху ⇄':shape==='bottom'?'Коса · защёлка снизу ⇄':'Коса ⇄',flipMate)
 else addEl(side,'small','По номерам · форма условная')
 if(choices.length>1)addEl(side,'button','Ветвь '+(choices.indexOf(e)+1)+' из '+choices.length,()=>{wdsPreferred=choices[(choices.indexOf(e)+1)%choices.length].name;render()})
 if(e.ids.includes(0))addEl(side,'small','Серый · нет привязки к ЭБУ')
}
function expandWds(id,add){
 const n52=id===7105,m45=id===7104
 if(id<=7105){
  const x=n52?'X60005':'X60003',v=n52?'X60007':x
  const inject=n52?[1,2,3,14,15,16]:m45?[13,6,26,7,11,8]:[33,34,35,36,37,38]
  const coil=n52?[1,2,3,4,5,6]:m45?[6,7,4,8,1,9]:[3,2,1,9,8,7]
  inject.forEach((p,i)=>add(v,'Форсунка '+(i+1)+' · X'+(6101+i),n52?'SP22375 / 26268 / 26703':m45?'SP17895':'SP14335',[0,p]))
  coil.forEach((p,i)=>add(n52?'X60006':'X60005','Катушка '+(i+1)+' · X'+(6151+i),n52?'SP21646 / 26272 / 26705':m45?'SP17915':'SP14353',[p,0,0],n52?'triangle':false))
  add(x,'Дроссель · X6390',n52?'SP21644':m45?'SP17900':'SP14341',n52?[37,14,15,36,16,38]:m45?[31,5,42,32,43,15]:[19,7,43,10,44,20])
  add(v,'ДТОЖ · X6236',n52?'SP22378':m45?'SP17906':'SP14348',n52?[4,17]:m45?[28,35]:[24,25])
  add(v,'Термостат · X6279',n52?'SP22378':m45?'SP17905':'SP14347',n52?[0,19]:[0,m45?12:45])
  if(n52){
   add(x,'ДМРВ · X6207','SP21644',[26,25,0,27,28])
   add(x,'Давление · X6042','SP21644',[33,32,31])
   add(x,'DISA 1 · X6540','SP21644',[40,0,0])
   add(x,'DISA 2 · X6541','SP21644',[18,0,0])
  }else{
   add(x,'ДПРВ I · X6214',m45?'SP17908':'SP14345',m45?[0,29,36]:[0,5,18])
   add(x,'ДПРВ II · X6224',m45?'SP17908':'SP14345',m45?[0,30,49]:[0,2,15])
   add(x,'ДМРВ · X6207',m45?'SP17903':'SP14340',m45?[0,0,1,0,14,27]:[17,1,0])
   add(x,'РХХ · X6130',m45?'SP17902':'SP14342',m45?[22,0,23]:[46,0,47])
   add(x,'DISA · X6167',m45?'SP17901':'SP14349',[m45?40:49,0])
   add(x,'ДД · '+(m45?'X62400':'X6240'),m45?'SP17897':'SP14346',m45?[46,33,47,34]:[29,30,31,32],m45?false:'circle')
   if(!m45){
    add(x,'ДТВ · X6205','SP14350',[22,23])
    add(x,'Температура масла · X6238','SP14351',[27,28])
   }
  }
  for(let i=0;i<2;i++)add(v,'VANOS · X'+(6275+i),n52?'SP22402':m45?'SP17909':'SP14343',[0,(n52?[5,18]:m45?[10,9]:[40,41])[i]])
 }
 if(id<=7104||id===7107)add(id===7107?'X2414':'X60004','Педаль · X11400',id===7107?'SP16591':m45?'SP17896':'SP14359',[7,12,14,8,9,13],'pedal')
 if(id===7107){
  add('X2413','ДТОЖ · X2015','SP11815',[28,32])
  add('X2413','Давление рампы · X2261','SP11810',[20,33,35])
  add('X2413','Регулятор · X2262','SP11810',[0,38])
  ;[5,8,7,6,9,3].forEach((p,i)=>add('X2415','Форсунка '+(i+1)+' · X'+(2341+i),'SP11808',[i<3?4:1,p]))
 }
 if(id>=7108){
  const e=id===7108,s=e?'SP19139':'SP17771'
  ;[49,51,50,1,3,2].forEach((p,i)=>add('X2411','Форсунка '+(i+1)+' · X'+(2341+i),e?'SP19140':'SP17772',[p+24,p]))
  add('X2411','Давление рампы · X2261',s,[78,56,30])
  add('X2411','Регулятор · '+(e?'X2262':'X2381'),s,[0,72])
  add('X2411','Дозатор · X2382',s,[0,71])
  add('X2411','ДТОЖ · X2015',e?'SP19153 / 19154':'SP19755 / 22747',[82,7])
  if(e)add('X2412','Педаль · X11400','SP16312',[30,29,56,52,43,39],'pedal')
 }
}
let wdsRotate=false,wdsMirror=false,wdsPreferred=''
function wdsGeometry(b){
 const id=profile[0],x=b.name
 if(id===7106)return
 if(id<=7104||id===7107||(id>=7115&&id<=7117)){
  if(b.n===9)return [[9,7],[6,4],[3,1]]
  if(b.n===24)return [[24,19],[18,13],[12,7],[6,1]]
  if(b.n===52)return [[52,40],[39,27],[26,14],[13,1]]
  if(b.n===40)return [[31,40],[21,30],[11,20],[1,10]]
 }
 if(id===7105){
  if(b.n===6)return [[6,4,2],[5,3,1]]
  if(b.n===12)return [[7,12],[1,6]]
  if(b.n===44)return [[22,1],[44,23]]
  return x==='X60001'?[[14,26],[1,13]]:[[13,1],[26,14]]
 }
 if(id===7108)return b.n===96?[[73,96],[49,72],[25,48],[1,24]]:[[19,7],[32,20],[45,33],[58,46]]
 if(id>=7118&&b.n===58)return [[46,58],[33,45],[20,32],[7,19]]
 if(id>=7109)return b.n===96?[[24,1],[48,25],[72,49],[96,73]]:[[7,19],[20,32],[33,45],[46,58]]
}
function drawWds(){
 const bar=$('#banks'),box=$('.shell'),b=banks[bank],geo=wdsGeometry(b)
 box.style.maxWidth=''
 bar.replaceChildren();box.replaceChildren()
 banks.forEach((v,i)=>addEl(bar,'button',v.name,()=>switchBank(i)).classList.toggle('active',i===bank))
 addEl(bar,'small',profile[3]+(profile[0]>=7115?' · вид условный':''))
 box.className='shell'+(geo?' physical':'')+(geo&&b.n===58?' power58':'')+(geo&&b.n===96?' power96':'')
 const pin=(parent,j)=>{
  const k=b.start+j-1,btn=addEl(parent,'button',String(j),()=>selectPin(k))
  btn.id='p'+k;btn.dataset.empty=String(/резерв|нет данных|не использу/i.test(pins[k]))
  if(b.n===96&&(j-1)%24<4)btn.className='power'
 }
 if(geo){
  box.classList.toggle('approxDde',profile[0]>=7115 && !(profile[0]>=7118&&b.n===58))
  box.classList.toggle('leftLock',profile[0]===7108)
  box.classList.toggle('sixPower',b.n===6)
  box.classList.toggle('round12',b.n===12)
  box.style.setProperty('--scaleX',wdsRotate!==wdsMirror?-1:1)
  box.style.setProperty('--scaleY',wdsRotate?-1:1)
  box.style.maxWidth=Math.min(100,Math.max(34,b.n*2.7))+'%'
  if(b.n===58){
   const group=addEl(box,'div','');group.className='powerGroup'
   for(const j of (profile[0]>=7118?[5,6,3,4,1,2]:profile[0]===7108?[2,1,4,3,6,5]:[1,2,3,4,5,6]))pin(group,j)
  }
  for(const [a,z,c] of geo){
   const row=addEl(box,'div','');row.className='pinBand'
   if(c){for(const j of [a,z,c])pin(row,j);continue}
   for(let j=0;j<=Math.abs(a-z);j++)pin(row,a+Math.sign(z-a)*j)
  }
 }else for(let j=1;j<=b.n;j++)pin(box,j)
 if(geo){
  addEl(bar,'button',wdsMirror?'ЭБУ ⇄':'Коса ⇄',()=>{wdsMirror=!wdsMirror;draw();render()})
  addEl(bar,'button','180°',()=>{wdsRotate=!wdsRotate;draw();render()})
 }else addEl(bar,'span','По номерам')
}
function renderWds(){
 $('main').classList.remove('split')
 $('#reset').hidden=false
 const box=$('.shell')
 box.querySelectorAll('button').forEach(el=>el.classList.toggle('on',el.id==='p'+num))
 const btn=$('#p'+num)
 if(btn&&!wdsGeometry(banks[bank]))box.scrollTop=btn.offsetTop-box.clientHeight/2
 $('#badge').textContent=num?addresses[num]:banks[bank].name
 $('#info').scrollTop=0;$('#info').textContent=num?pins[num]:profile[3]+' · '+banks[bank].color+(wdsGeometry(banks[bank])?(wdsMirror?' · Вид на штыри':' · Вид на гнёзда'):' · По номерам, сторона не установлена')
 wdsPanel()
}
function wdsSearch(){
 const norm=s=>s.toLowerCase().replace(/х/g,'x').replace(/[\s/.-]/g,'')
 const q=norm(search.value)
 list.replaceChildren()
 for(const e of wdsEnds()){
  if(!norm(e.name).includes(q))continue
  const button=addEl(list,'button',e.name,()=>{closeMenu();mate=false;wdsPreferred=e.name;selectPin(e.ids.find(Boolean))})
  favoriteRow(button,favoriteKey('wds-end',profile[0],e.name))
 }
 for(const b of banks){
  if(norm(b.name).includes(q)){
   const button=addEl(list,'button',b.name+' · '+b.n+' конт.',()=>{closeMenu();bank=banks.indexOf(b);draw();clearAll()})
   favoriteRow(button,favoriteKey('wds-bank',profile[0],b.name))
  }
  for(let j=0;j<b.n;j++){
   const k=b.start+j
   const key=pinFavoriteKey(addresses[k])
   if(q?(norm(addresses[k])===q||String(j+1)===q||norm(pins[k]).includes(q)):favoriteKeys.has(key)){
    const el=addEl(list,'button','',()=>{closeMenu();selectPin(k)})
    addEl(el,'b',addresses[k]);addEl(el,'small',pins[k])
    favoriteRow(el,key,!q)
   }
  }
 }
 if(!list.children.length)list.textContent='Совпадений нет'
 sortFavoriteRows(list)
 restoreList('results:'+queryText)
}
