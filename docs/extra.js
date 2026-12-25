// Дополнительные схемы. Идентификатор профиля не является номером ЭБУ.
catalog.push(
 [28,'Классика · 21067','М73 · 8V','21067-1411020-21/22',81],
 [72,'Приора · 21126','M7.9.7 · Евро-3','21126-1411020-10/11/12',81],
 [153,'Калина · 11183','M7.9.7 · Евро-3','21114-1411020 · рис. 2.5-01',81],
 [223,'Нива · 21214','M7.9.7 · Евро-3','21214-1411020-10 · рис. 4-03',81],
 [7467,'Гранта · 21126 МКП','М74 · Евро-4','21126-1411020-67',80],
 [7490,'Гранта · 21126 АКП','М74 · Евро-4','21126-1411020-90',80],
 [86,'Веста · 21129','М86 · Евро-5','Comfort AT · 21803-0000013-51',120])
const references={153:'ТИ 3100.25100.12026, лист 53',223:'ТИ 3100.25100.12026, лист 223',7467:'ТИ 3100.25100.12052, рис. 2.5-02 и раздел 2.6',7490:'ТИ 3100.25100.12052, рис. 2.5-01 и раздел 2.6',86:'ТИ 3100.25100.12056, рис. 2.5-01 и раздел 2.6'}
let banks=[],addresses=[],bank=0
function pinName(i){return ecuProfiles.has(profile[0])?ecuAddress(i):renaultProfiles.has(profile[0])?renaultAddress(i):w124Profiles.has(profile[0])?w124Address(i):w221Profiles.has(profile[0])?w221Address(i):tahoeProfiles.has(profile[0])?tahoeAddress(i):audiProfiles.has(profile[0])?audiAddress(i):mikasProfiles.has(profile[0])?mikasAddr(i):volvoProfiles.has(profile[0])?volvoAddress(i):banks.length?addresses[i]:String(i)}
function vehicle(id){
 const pri=id===72,kal=id===153,niv=id===223,old=id===28
 modern(pri?61:59)
 const find=name=>plugs.find(p=>p.name===name)
 plugs=plugs.filter(p=>['ДПКВ','ДПДЗ','ДМРВ','ДТОЖ','ДФ','ДД','ДС','ДК','ДК2','РХХ','КПА','ДНД','Катушка','Жгут форсунок','Жгут катушек'].includes(p.name)||/^(Катушка|Форсунка) /.test(p.name))
 const ground=pri?'S7':kal?'S5':niv?'S7':'S4',sensor=pri?'S4':kal?'S3':niv?'S6':'S4'
 const feed=pri?'S6':kal?'S2':niv?'S10':'S1',ign=pri?'S5':kal?'S9':niv?'S5':'S2'
 const common=pri?'S2':kal?'S8':niv?'S9':'S3'
 bus={[feed]:[44,63],[ign]:[13],[common]:[3,61,80]}
 if(old)bus.S4=[35,36,51,53]
 else if(kal){bus.S5=[35,51,53];bus.S3=[36]}
 else if(niv){bus.S6=[35,36,53];bus.S7=[51]}
 else{bus.S7=[17,35,53];bus.S4=[36,51]}
 for(const p of plugs){
  for(const [k,l] of Object.entries(p.links)){
   if(l[1]===power)l[0]=feed
   if(l[1]===mass)l[0]=['ДС','ДФ'].includes(p.name)?ground:p.name==='ДТОЖ'&&pri?ground:sensor
   if(l[1].includes('зажигания')&&typeof l[0]==='string')l[0]=ign
   if(l[0]===59)l[1]='Сигнал скорости'
   if(l[0]===32)l[1]='Опорное питание +5 В'
  }
 }
 find('Жгут форсунок').title='Колодка №'+(pri?28:kal?27:niv?10:26)
 find('Жгут форсунок').links.E=[feed,power]
 if(pri){
  find('Жгут катушек').title='Колодка №27'
  find('Жгут катушек').links[5]=[ign,'Питание зажигания']
  find('ДПДЗ').links[1]=[17,'Масса ДПДЗ • S7']
 }else find('Катушка').links.P=[ign,'Питание зажигания']
 if(pri||old){
  if(pri){
   find('Жгут катушек').links[5]=[feed,power]
   for(let i=1;i<=4;i++)find('Катушка '+i).links[3]=[feed,power]
  }else find('Катушка').links.P=[feed,power]
 }
 if(old){
  plugs=plugs.filter(p=>!['ДД','ДФ','ДНД'].includes(p.name))
  const m=find('ДМРВ')
  m.layout='1/2/3/4/5';m.guide=''
  m.links={1:[feed,power],2:[33,'Опорное питание ДМРВ'],3:[37,'Расход воздуха'],4:[40,'Температура впуска'],5:[sensor,mass]}
 }else{
  const d=find('ДНД')
  d.layout= niv?'123':'321';d.guide='keyed feet'
  d.links={1:[pri?'S8':kal?'S7':'S1','Опорное питание ДНД'],2:[kal?'S6':pri?'S7':'S3',mass],3:[42,'Сигнал неровной дороги']}
 }
 if(kal){
  find('ДС').layout='123';find('ДС').guide='bottom'
  find('ДС').links[3][0]='S3'
  find('ДК').links.C[0]='S3'
  find('ДД').links={1:[20,'Детонация • 1'],2:[19,'Детонация • 2']}
 }
 if(niv)find('ДД').links={1:[19,'Детонация • 1'],2:[20,'Детонация • 2']}
 pins={}
 for(const p of plugs)for(const [n,t] of Object.values(p.links))if(typeof n==='number'&&!pins[n])pins[n]=t
 for(const [s,ns] of Object.entries(bus))for(const n of ns)pins[n]=(s===feed?power:s===ign?'Зажигание':'Масса')+' • '+s
 Object.assign(pins,{8:'Тахометр',12:'Постоянное питание',14:'Главное реле',31:'Лампа Check Engine',50:'Реле стартера',70:'Реле насоса'})
 if(pri)bus.S8=[32]
 if(kal){bus.S6=[17];bus.S7=[32]}
 if(niv){bus.S1=[32];bus.S3=[17]}
 if(!old)pins[10]='Расход топлива'
 if(!pri)pins[71]='Диагностика K-Line'
 else pins[71]='K-Line • перечёркнуто на схеме №72, проверить исполнение'
 pins[kal?29:68]='Реле вентилятора'
 if(!old)pins[32]='Опорное питание ДПДЗ и ДНД'
 if(old)plug('OBD-II','Диагностика №9','GFEDCBA9/87654321',{4:['S3','Масса'],5:['S4','Масса'],7:[71,'K-Line'],G:['АКБ','Питание']})
}
// Уникальный индекс хранится только внутри программы. На экране всегда адрес с именем колодки.
function splitData(id){
 const v=id===86, auto=id===7490
 const letters='ABCDEFGHJKLMN'
 addresses=['']
 function add(name,cols,h,role){
  const grid=Array.from({length:h},(_,r)=>[...letters.slice(0,cols)].map(c=>addresses.push(name+' '+c+(r+1))-1))
  banks.push({name,grid,role})
 }
 if(v){add('X1.1',11,5,'Кузов');add('X1.2',13,5,'Двигатель')}
 else{add('X1',12,4,'Двигатель');add('X2',8,4,'Кузов')}
 const engine=v?1:0,body=1-engine
 function code(k,b=engine){
  const i=addresses.indexOf(banks[b].name+' '+k)
  if(i<1)throw Error('Адрес '+k)
  return i
 }
 function device(name,title,keys,signals,b=engine){
  const layout=keys.length>5?keys.slice(0,3)+'/'+keys.slice(3):keys
  const links={}
  signals.forEach(([a,t],j)=>{if(a!=='@Резерв')links[keys[j]]=[a.startsWith('@')?a.slice(1):code(a,b),t]})
  plug(name,title,layout,links)
 }
 function lines(b,map){for(const [k,t] of Object.entries(map))pins[code(k,b)]=t}
 const p=['@Реле',power],m=['@Масса','Масса'],s='Сигнал ',g='Масса ',ref='+5 В • '
 device('ДПКВ','Датчик коленвала','12',[[v?'B5':'A1','ДПКВ • 1'],[v?'B4':'B1','ДПКВ • 2']])
 device('ДД','Детонация','12',[[v?'H2':'A3','Детонация • 1'],[v?'H3':'B3','Детонация • 2']])
 device('ДТОЖ','Температура ОЖ','12',[[v?'J5':'G1',g+'ДТОЖ'],[v?'J3':'D3',s+'ДТОЖ']])
 device('Дроссель','Электронный дроссель','123456',v?[['A1','Мотор +'],['A4','Мотор −'],['G2','ДПДЗ 1'],['F5',g+'ДПДЗ'],['E3',ref+'ДПДЗ'],['G3','ДПДЗ 2']]:[['M4','Мотор +'],['K1',ref+'ДПДЗ'],['E1',g+'ДПДЗ'],['L4','Мотор −'],['J2','ДПДЗ 2'],['K2','ДПДЗ 1']])
 device('Педаль','Акселератор','123456',(v?['E2','D2','D5','D4','E5','E4']:['B4','A4','C4','A3','D4','A2']).map((k,i)=>[k,['+5 В • 2','+5 В • 1','Масса 1','Сигнал 1','Масса 2','Сигнал 2'][i]+' • педаль']),body)
 device('Тормоз','Выключатель педали','1234',[['@Питание','Клемма 30'],[v?'C5':'C3','Тормоз • контакт 2'],['@Питание','Клемма 15'],[v?'C4':'C2','Тормоз • контакт 4']],body)
 for(let i=0;i<2;i++){
  const name='ДК'+(i+1), keys=v?(i?['H5','H4','A3']:['G5','G4','A2']):(i?['D1','J3','K4']:['H2','K3','C4'])
  const [a,b,c]=keys.map((k,j)=>[k,[g,s,'Нагреватель '][j]+name])
  device(name,i?'После нейтрализатора':'До нейтрализатора',v?'1234':'ABCD',v?[a,b,c,p]:[b,p,a,c])
 }
 for(let i=0;i<4;i++){
  const n=i+1
  device('Форсунка '+n,'Цилиндр '+n,'+У',[p,[(v?['B2','C2','C3','D2']:['F4','G4','H4','J4'])[i],'Впрыск • цилиндр '+n]])
  device('Катушка '+n,'Зажигание • цилиндр '+n,'123',[[(v?['N5','N4','N3','N2']:['L1','M2','M1','M3'])[i],'Катушка • цилиндр '+n],m,p])
 }
 device('Давление масла','Выключатель','1',[[v?'K4':'D4','Давление масла']])
 if(v){
  device('ДАД','Давление и температура','1234',[['J5',g+'ДАД и ДТОЖ'],['J2','Температура впуска'],['F3',ref+'ДАД'],['J4','Давление во впуске']])
  device('ДФ','Датчик фаз','123',[['C5',g+'электроники'],p,['E4','Датчик фаз']])
  device('Хладагент','Датчик давления','123',[['F5',g+'датчика'],['D3',ref+'датчик'],['F4','Давление хладагента']],body)
  lines(body,{A5:'Зажигание',F2:'Муфта кондиционера',H2:'Вентилятор 1',H3:'Вентилятор 2',H4:'CAN H',H5:'CAN L',J2:'Продувка адсорбера',J3:'Главное реле',J4:'Реле насоса',J5:'Запрос кондиционера',K3:power,L3:power,K4:'Масса',K5:'Масса',L4:'Масса'})
  lines(engine,{C4:'LIN',D4:'CAN H',D5:'CAN L',F2:'Клапан заслонки впуска'})
 }else{
  device('ДФ','Датчик фаз • по сигналам','−С+',[['H1',g+'электроники'],['G2','Сигнал фаз'],p])
  device('ДМРВ','Расход воздуха','ABCDE',[['C2','Температура воздуха'],['@Резерв','Не подключён'],['C3','Расход воздуха'],p,['F1','Масса ДМРВ']])
  lines(engine,{E4:'Продувка адсорбера',F2:'Вход скорости',F3:'Генератор DFM',G2:'Сигнал фаз',H1:'Масса электроники',H3:'Генератор LT'})
  lines(body,{A1:'Муфта кондиционера',B1:'Реле стартера',C1:'Вентилятор 1',D1:'Вентилятор 2',D2:'CAN L',D3:'Запрос кондиционера',E1:'Главное реле',E3:'Выход скорости',F1:'CAN H',F2:'Зажигание',F3:'Давление хладагента',F4:'Тахометр',G1:'Реле насоса',G2:'Масса',G3:'Масса',G4:'Масса зажигания',H1:power,H2:power,H4:'Диагностика вентиляторов'})
  pins[code(auto?'E2':'B3',body)]=auto?'Соленоид селектора АКП':'Выключатель сцепления'
 }
}

