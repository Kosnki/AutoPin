const misc=[]
function reference(name,version,url,groups,kind='Контакты',refs=[]){
 misc.push({name,version,url,groups,kind,refs})
}
const tow='https://farkop-center.by/blog/podkluchenie-rozetki-farkopa-na-7-i-13-kontaktov-shema-i-instrukciya'
const seven={1:['L','Левый поворот · жёлтый'],2:['54G','Задний противотуманный свет · синий'],3:['31','Масса · белый'],4:['R','Правый поворот · зелёный'],5:['58R','Правый габарит · коричневый'],6:['54','Стоп-сигналы · красный'],7:['58L','Левый габарит · чёрный']}
reference('Розетка фаркопа','7 контактов · ISO 1724',tow,{Розетка:seven})
reference('Розетка фаркопа','13 контактов · ISO 11446',tow,{Розетка:{...seven,3:['31','Масса для 1–8 · белый'],8:['','Задний ход'],9:['+12 В','Постоянное питание · масса 13'],10:['+12 В','Коммутируемое питание · масса 11'],11:['31','Масса питания 10'],12:['','Резерв или распознавание прицепа · сверить исполнение'],13:['31','Масса питания 9']}},'Контакты',['https://es-farkop.ru/upload/iblock/851/629z8o10h3hw0ktf1sa6abf3ezwlu31e.pdf'])
const oda='https://www.iz-article.ru/ekektr2126_8.php'
function lamps(name,version,url,order,kind='Контакты',ids=[]){
 const groups={}
 for(let right=0;right<2;right++){
 const set=groups[right?'Правый':'Левый']={}
 const labels={t:'Габарит',f:'Задний противотуманный свет',s:'Стоп-сигнал',g:'Масса',r:'Задний ход',b:right?'Правый поворот':'Левый поворот'}
 order.split(' ').forEach((pair,i)=>{
 let [fn,color='']=pair.split(':')
 if(fn==='-')return
 color=color.split('/')[right]||color.split('/')[0]
 let key=ids.length?ids[right]+'.'+(i+1):kind==='Провода'?color:i+1
 set[key]=[kind==='Провода'?'':color,labels[fn]]
 })
 }
 reference(name,version,url,groups,kind)
}
const rearClassic='t:ЖЧ/Ж b:ГЧ/Г s:П'
for(const [n,id,pos,extra] of [[1,22,58,''],[2,11,55,''],[3,10,72,''],[5,16,62,' r:З f:ОЧ g:Ч'],[6,20,67,' r:З']])
 lamps('ВАЗ 210'+n,'Задние фонари · №'+pos+(n===5?'':' · масса на корпус'),diag(id),rearClassic+extra,'Провода')
lamps('ВАЗ 2104','Задние фонари · №70',diag(13),'t f b g r s')
lamps('ВАЗ 2107','Задние фонари · №71',diag(23),'g s t f r b')
lamps('ВАЗ 2108 · 2109 · 21099','Задние фонари · №75',diag(32),'t f b r g s')
const five11=misc.find(m=>m.name==='ВАЗ 2105')
five11.refs.push('https://twokarburators.ru/provoda-zadnih-fonarey-2105/')
five11.groups.Правый=Object.fromEntries(['Г','З','ОЧ','Ж','П','Ч'].map(k=>[k,five11.groups.Правый[k]]))
const sectionSource='https://www.vazbook.ru/10/2110/electrics/light/zamena-lampy-zadnego-naruzhnogo-fonarya'
function splitLights(name,url,version,sedan){
 const groups={}
 for(const [side,suffix] of [['Слева','Ч'],['Справа','']]){
 const body=groups[side+' · кузов']={['Г'+suffix]:['','Поворот'],Ч:['','Масса']}
 const lid=groups[side+' · крышка']={З:['','Задний ход'],Ч:['','Масса']}
 body[sedan?'Ж'+suffix:'Габарит']=['',sedan?'Габарит':'Габарит · цвет уточнить по жгуту']
 const brake=sedan?lid:body,fog=sedan?body:lid
 brake.П=['','Стоп-сигнал']
 fog.ПТФ=['','Противотуманный свет · цвет уточнить по жгуту']
 }
 reference(name,version,url,groups,'Провода',sedan?[sectionSource]:[])
}
splitLights('ВАЗ 2110 · 2112',diag(45),'Седан и хэтчбек · фонари',true)
reference('ВАЗ 2111','Универсал · задние фонари',sectionSource,{'Наружная':{Масса:['','Масса'],Поворот:['','Указатель поворота'],Стоп:['','Стоп-сигнал'],Габарит:['','Габаритный свет']},'Внутренняя':{Масса:['','Масса'],'ЗХ':['','Задний ход'],ПТФ:['','Задний противотуманный свет']}},'Функции')
lamps('ВАЗ 2113 · 2114','Фонари · порядок сверху вниз','https://twokarburators.ru/provoda-zadnih-fonarey-vaz-2114/','t:ЖЧ/Ж f:КЧ,ОЧ b:ГЧ/Г r:З g:Ч s:П','Порядок')
const sections15={}
for(const side of ['Слева','Справа']){
 sections15[side+' · кузов']={1:['Ж','Габарит'],2:['Г','Указатель поворота'],3:['П','Стоп-сигнал'],4:['Ч','Масса']}
 sections15[side+' · крышка']={2:['ОЧ','Задний противотуманный свет'],3:['З','Задний ход'],4:['Ч','Масса']}
}
reference('ВАЗ 2115','Задние фонари · две секции','https://twokarburators.ru/provoda-zadnih-fonarey-vaz-2115/',sections15,'Контакты',['https://twokarburators.ru/wp-content/uploads/2019/09/image1542.png'])
for(const [name,v,url] of [['Калина · 1118','лист 14',kal],['Приора · 2170','№9 и 10',diag(77)],['Приора 2','только при совпадении жгута 2170',diag(77)]])
 lamps(name,'Фонари · '+v,url,'f:ОЧ t:Ж/К b:ГЧ/Г r:З s:П g:Ч')
lamps('Гранта · 2190','Фонари · 21900-3724210-00',gr,'f:ОЧ t:Ж/К b:ГЧ/Г - s:П g:Ч')
misc[misc.length-1].groups.Правый[1]=['З','Задний ход']
const vg={}
for(const [title,lines] of Object.entries({
 'Левый наружный':['P1.2 1041 1042','P2.1 1040 1011 1002'],
 'Правый наружный':['P1.1 1047 1048','P2.2 1045 1027 1046'],
 'Левый внутренний':['P1.3 1008 1031','P2.1 1017 1010'],
 'Правый внутренний':['P1.4 1009 1007','P2.2 1026 1028']
})){
 lines.forEach((line,i)=>{
 const [code,g,p,s]=line.split(' ')
 const slots=vg[title+' · '+code]={1:['Ч','Масса · '+g],2:i?['Г','Габарит · '+p]:s===undefined&&title.includes('внутр')?['Б','Задний ход · '+p]:['О','Поворот · '+p]}
 if(s)slots[3]=[s==='1046'?'ГБ':'Б','Стоп-сигнал · '+s]
 })
}
reference('Веста','Задние фонари · 8450008719',vest,vg)
lamps('Нива · 21213','Задние фонари · №58',diag(88),'t f g b r s')
// Порядок на рисунке не задаёт вид на лицевую часть разъёма.
function lampRows(n,order){
 const d={}
 for(const fn of order){
 const [id,text]=({t:[n<50?1:2,'Габарит'],f:[n<50?2:1,'Противотуманный свет'],s:[5,'Стоп-сигнал'],b:[n<50?4:3,'Поворот'],r:[n<50?3:4,'Задний ход']})[fn]
 d[n+'.'+id]=['',text+' · позиция '+(Object.keys(d).length+1)+' сверху на схеме']
 }
 return d
}
reference('ИЖ Ода · 2126','Задние фонари · рис. 7-16',oda,{'53':lampRows(53,'fbtrs'),'57 · верхняя':lampRows(57,'srf'),'57 · нижняя':lampRows(57,'tb')},'Лампы')
reference('ИЖ Фабула · 21261','Задние фонари · рис. 7.1а',fab,{'Левый · 24':lampRows(24,'tbsrf'),'Правый · 25':lampRows(25,'frsbt')},'Лампы')
misc.splice(2,misc.length-2,...misc.slice(2).sort((a,b)=>a.name.localeCompare(b.name,'ru')))


