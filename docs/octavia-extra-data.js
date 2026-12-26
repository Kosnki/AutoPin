/* Škoda Octavia II 1Z and III 5E current-flow diagrams. Each profile is tied to its source edition.
   Right-hand connector numbers are electrical references, not invented face views. */
(()=>{
const A7='https://drive.google.com/file/d/1Joqvlux43ZoqdCPVgUOdxa2og4MgKK-I/view',A7face='https://drive.google.com/file/d/1zwRxrrtmJePv8tHRvn5SiZEkhokj6xWM/view',A5face='https://www.originalanleitungen.de/mwdownloads/download/link/id/6257#page=5',A5motFace='https://www.originalanleitungen.de/mwdownloads/download/link/id/6262';
const a=(l,n)=>l+'/'+n, range=(i,j)=>Array.from({length:Math.abs(j-i)+1},(_,k)=>i+(j>=i?k:-k));
function bank(label,rows,tab,pc=null){return {label,rows:rows.map(r=>r.map(n=>n==null?null:a(label,n))),...(tab?{tab}:{}),...(pc?{physical:{...pc,cells:pc.cells.map(c=>[a(label,c[0]),...c.slice(1)])}}:{})}}
function b94(){let r=[[...range(94,73),6,5],[...range(72,51),4,3],[...range(50,29),null,null],[...range(28,7),2,1]],c=[];for(let i=0;i<4;i++)r[i].slice(0,22).forEach((n,j)=>c.push([n,i*3+1,j+1,2,1]));for(let i=0;i<3;i++){let p=6-i*2;c.push([p,i*4+1,24,3,2],[p-1,i*4+1,26,3,2])}return bank('T94a',r,null,{cols:27,lines:12,height:4,cells:c})}
const b60=()=>bank('T60a',[range(60,46),range(45,31),range(30,16),range(15,1)],null);
function b81(){let rr=[range(81,63),range(62,44),range(43,25),range(24,6)],cc=[];rr.forEach((r,i)=>r.forEach((n,j)=>cc.push([n,i*3+1,j+6,2,1])));cc.push([1,1,1,3,2],[2,1,4,3,2],[3,5,2,3,2],[4,9,1,3,2],[5,9,4,3,2]);return bank('T81a',[...rr,[1,2,3,4,5]],'left',{cols:24,lines:12,height:4,cells:cc})}
function b40(){let rr=[range(82,89),range(90,97),range(98,105),range(106,113)],cc=[];rr.forEach((r,i)=>r.forEach((n,j)=>cc.push([n,i*3+1,j+1,2,1])));cc.push([114,1,10,3,2],[115,1,13,3,2],[116,1,16,3,2],[117,5,11,3,2],[118,5,14,3,2],[119,9,10,3,2],[120,9,13,3,2],[121,9,16,3,2]);return bank('T40b',[...rr,[114,115,116,117,118,119,120,121]],'right',{cols:17,lines:12,height:4,cells:cc})}
function b105(){return bank('T105a',[range(105,85),range(84,64),range(63,43),range(42,22),range(21,1)],null)}
function b91(){let rows=[range(7,23),range(24,40),range(41,57),range(58,74),range(75,91)],cells=[];rows.forEach((r,i)=>r.forEach((n,j)=>cells.push([n,i*3+1,j+6,2,1])));for(let i=0;i<3;i++)cells.push([i*2+1,i*5+1,1,4,2],[i*2+2,i*5+1,3,4,2]);return bank('T91a',[...rows,[1,2,3,4,5,6]],null,{cols:22,lines:15,height:5,cells})}
const shapes={simos:()=>[b81(),b40()],mot:()=>[b94(),b60()],diesel91:()=>[b105(),b91()]};
function profile(id,name,ecu,shape,sheet,doc,sources,body,sideUnconfirmed=false){
 const assignments={},sensors=[],buses=[];
 const p=(n,desc)=>{if(assignments[n]&&assignments[n]!==desc)assignments[n]+='; '+desc;else assignments[n]=desc};
 const c=(name,ref,page,entries)=>{let formatted=entries.map(([pin,adr,desc,color])=>{let t=desc+(color?' · '+color:'');if(adr)p(adr,name+' · '+t);return [pin,adr||null,t]});sensors.push(ecuCard(name,ref+' · '+page+' · номера по заводской схеме',formatted))};
 const standard=(pins,ref,labels)=>pins.map((n,i)=>[i+1,ref+'/'+n,labels[i]]);
 body(c,p,buses,standard);
 ecuDefine({id,make:'Skoda',name,ecu,groups:shapes[shape](),view:'harness',sideUnconfirmed,sheet,doc,sources,assignments,sensors,buses,note:'Назначения подтверждены по указанным заводским схемам. Карта частичная: неизвестные контакты не считаются свободными. Для ответных колодок указаны заводские номера, но физический вид и защёлка не установлены. Сверить VIN, код мотора и исполнение КПП.'});
}
profile(451802,'Octavia III / A7 · 1.4 TSI CHPA · 01.2013– · без Start/Stop','J623 · T94a/T60a · 7L3','mot','4 · 12.2014',A7+'#page=86',[['Торец J623 804/64',A7face+'#page=131'],['Схема 4/8–22',A7+'#page=93']],(c,p)=>{
 const b=n=>a('T60a',n),d=n=>a('T94a',n);
 c('Датчик положения распредвала впуска G40','T3f','4/8',[[1,b(2),'Опорное 5 В через D190','ws/ge'],[2,b(21),'Сигнал','br/ge'],[3,b(6),'Масса датчика','gn/vi']]);
 c('Датчик положения распредвала выпуска G300','T3m','4/8',[[1,b(3),'Опорное 5 В D141, дорожка 198','ge/rt'],[2,b(7),'Сигнал','sw/ws'],[3,null,'Масса датчика, дорожка 89; не выводить номер без трассировки','gn/vi']]);
 c('Датчик частоты вращения G28','T3g','4/8',[[1,b(4),'Опорное 5 В, дорожка 204','ws'],[2,b(5),'Сигнал','rt'],[3,b(20),'Масса датчика','ge']]);
 c('Температура ОЖ на выходе G83','2 контакта','4/8',[[1,d(74),'Сигнал','gr/ge'],[2,d(31),'Масса датчика','sw/gn']]);
 c('Вентилятор J293','T4n','4/8',[[3,d(11),'Управление','ge/vi']]);
 c('Педаль акселератора G79/G185','T6h','4/10',[[1,d(66),'Опорное 5 В G185','gr/sw'],[2,d(64),'Опорное 5 В G79','ge/gn'],[3,d(34),'Масса G79','gr/rt'],[4,d(35),'Сигнал G79','ws/gr'],[5,d(32),'Масса G185','gr/bl'],[6,d(76),'Сигнал G185','br/gr']]);
 c('Педаль тормоза F/F47','T4d','4/10',[[1,d(78),'Сигнал F47','ws/gn'],[2,null,'Масса','br'],[3,d(62),'Сигнал через D73','sw/rt'],[4,null,'Питание','ws/rt']]);
 c('Педаль сцепления G476','T5h','4/10 (МКПП)',[[1,null,'Масса','br'],[2,d(42),'Сигнал','ws/rt'],[4,d(85),'Цепь сцепления','vi/ws'],[5,null,'Питание','sw/vi']]);
 c('Дроссель J338','T6g','4/12',[[1,b(39),'Сигнал G187','bl/gn'],[2,b(19),'Опорное 5 В','ws/gr'],[3,b(1),'Электродвигатель +','sw/vi'],[4,b(23),'Сигнал G188','gn/gr'],[5,b(16),'Электродвигатель −','bl/vi'],[6,b(11),'Масса датчиков','vi/br']]);
 c('Датчик детонации G61','2 контакта','4/13',[[1,b(56),'Цепь датчика','br/rt'],[2,b(55),'Цепь датчика','ws/br']]);p(b(41),'Экран G61 · sw');
 c('Температура ОЖ двигателя G62','2 контакта','4/13',[[1,b(13),'Масса датчика, общая 283','gn'],[2,b(27),'Сигнал','gn/sw']]);
 [[47,31,'rt/sw','br/sw'],[48,17,'rt/ge','br/ws'],[32,18,'rt/vi','br/vi'],[33,46,'rt/bl','br/gr']].forEach(([s,g,col1,col2],i)=>c('Форсунка '+(i+1)+' N'+(30+i),'2 контакта','4/14',[[1,b(g),'Цепь форсунки',col2],[2,b(s),'Цепь форсунки',col1]]));
 c('Датчик высокого давления топлива G247','T3h','4/15–16',[[1,b(28),'Масса датчика, 486','br'],[2,b(10),'Сигнал','rt/ge'],[3,b(3),'Опорное 5 В D141','ge/rt']]);
 c('Привод турбокомпрессора V465 / G581','T6f','4/15',[[1,b(2),'Опорное 5 В D190','ws/ge'],[2,b(15),'Мотор','br/gn'],[3,b(13),'Масса датчика через 283','gn'],[5,b(25),'Сигнал положения','vi/sw'],[6,b(30),'Мотор','gr/gn']]);
 c('Давление/температура впуска G71/G299 GX9','T4h','4/16',[[1,b(28),'Масса датчика, 486','br'],[2,b(9),'Сигнал температуры','bl'],[3,b(3),'Опорное 5 В D141','ge/rt'],[4,b(8),'Сигнал давления','sw']]);
 c('Давление наддува/температура G31/G42 GX26','T4g','4/16',[[1,b(28),'Масса датчика, 486','br'],[2,b(24),'Сигнал температуры','ws/vi'],[3,b(4),'Опорное 5 В D174','ws'],[4,b(43),'Сигнал давления','ws/sw']]);
 [53,52,38,37].forEach((n,i)=>c('Катушка зажигания '+(i+1),'T4'+['j','k','l','m'][i],'4/19',[[1,null,'Масса','br/gn'],[2,b(n),'Управление',['vi/gn','vi/bl','gn/bl','vi/ge'][i]],[3,null,'Масса','br'],[4,null,'Питание D189','rt/gn']]));
 c('Лямбда-зонд G39','T6l','4/9',[[1,d(60),'Подстроечное сопротивление','bl/ws'],[2,d(82),'Ток накачки','sw/ws'],[3,d(7),'Управление нагревателем','ws'],[4,d(81),'Измерительный сигнал','ge'],[5,null,'Питание нагревателя','ws/rt'],[6,d(59),'Сигнальная масса','rt']]);
 c('Лямбда-зонд G130','T4f','4/9',[[1,null,'Питание нагревателя','ws/rt'],[2,d(28),'Управление нагревателем','br/vi'],[3,d(45),'Сигнальная масса','br/gr'],[4,d(23),'Сигнал','rt/gr']]);
 c('Клапан адсорбера N80','2 контакта','4/17',[[1,null,'Питание D205','sw/rt'],[2,b(50),'Управление','bl/ws']]);

 c('Клапан регулирования давления масла N428','2 контакта','4/17',[[1,b(51),'Управление','vi'],[2,null,'Питание','sw/rt']]);

 c('Блок топливного насоса J538','T5f','4/21',[[5,d(10),'Управляющий сигнал','sw/br']]);
 c('CAN-шлюз J533','T20a','4/22' ,[[6,d(67),'CAN-L','or/br'],[16,d(68),'CAN-H','or/sw']]);
 [[1,'Масса ЭБУ','br'],[2,'Масса ЭБУ','br'],[5,'Питание клемма 87','rt/gn'],[6,'Питание клемма 87','rt/gn'],[92,'Клемма 30','rt/sw'],[87,'Клемма S-15','sw/vi'],[69,'Цепь дорожки 31','sw/gr'],[63,'Цепь дорожки 68','rt/sw'],[83,'Цепь дорожки 59','ws/rt'],[84,'Цепь дорожки 63','ws/rt'],[44,'Цепь 50 к J764/J527','rt/sw'],[80,'J743 T25a/14','br/bl']].forEach(([n,t,w])=>p(d(n),t+' · '+w));
},true);
})();
