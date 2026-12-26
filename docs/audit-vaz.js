// Verified supplemental VAZ/GAZ pinout audit, 2026-12-26. Sources: SOURCES-AUDIT-VAZ.md.
let auditUnused={};
let auditLegacySources=[];
const vazTI='https://www.niva-faq.msk.ru/tehnika/obsch/infoVAZ/sys_vpr.pdf';
const vazE3='https://www.niva-faq.msk.ru/tehnika/obsch/infoVAZ/m7_9_7.pdf';
const vazE2='https://prodajaavto.com/news/pdf/diagnostika-remont-21114-%2816-v8%29-Bosch-M797-E2.pdf';
const vazM74='https://support.starline.ru/uploaded/file/13469/30/5390/db8701ba9bfeeaca74051a81b8fcf0a0.pdf';
const vazM74TI='https://forum.terminator68.ru/wp-content/uploads/wpforo/default_attachments/1562000091-74can.pdf';
const vazM86='https://chiptuner.ru/wp-content/docs/m86_vesta.pdf';
const vazM73='https://s-kasatkin.ru/LIB/DIAG/NPP_NTC.pdf#page=246';
function auditLegacyVaz(id){
 auditUnused={};auditLegacySources=[];
 if([5220,5225].includes(id)){const u='https://elektronikabmw.pl/wp-content/uploads/2020/08/1998_BMW_E36_316i_318i_318is_320i_323i_328i_m3_318tds_325td_325tds_schematy_elektryczne_instrukcja.pdf';for(const [i,t] of Object.entries(pins))if(/^Не используется \(ETM/.test(t)){auditUnused[i]={text:'Не используется · BMW ETM 1210.17',url: String(references[id]).match(/https?:\/\/[^ ]+/)?.[0]||u};delete pins[i]}}
 const pick=(name)=>plugs.find(p=>p.name===name);
 const source=(url,title)=>{if(!auditLegacySources.some(x=>x[0]===url))auditLegacySources.push([url,title]);};
 const face=(name,layout,guide,body,url,caption)=>{const p=pick(name);if(!p)return;if(Object.keys(p.links).some(k=>!layout.split('/').flatMap(r=>r.includes(' ')?r.split(' '):[...r]).includes(k)))throw Error('Audit terminal '+id+' '+name);
 Object.assign(p,{layout,guide,body,faceEvidence:url,faceEvidenceText:caption||'Торец колодки по заводскому чертежу'});source(url,'Чертёж '+name);};
 const mark=(numbers,url)=>{for(const n of numbers){const i=typeof n==='number'?n:addresses.indexOf(n);if(i>0&&cavity(i)&&!pins[i])auditUnused[i]={text:'Не используется в данном исполнении',url};}source(url,'Таблица назначения контактов');};
 const addPin=(i,text,url)=>{if(!pins[i])pins[i]=text;source(url,'Таблица назначения контактов');};
 if(id===52||id===54){
  source(vazTI+'#page=70','ТИ 3100.25100.12021 · рис.35–46');
  const g=id===52?48:30;
  if(id===52){pins[30]='Обратная линия ДД · контакт 2 и экран';pins[48]='ДПКВ B · общий ДМРВ, ДПДЗ и ДТОЖ (ТИ 12021)';}
  for(const [name,key] of [['ДМРВ','3'],['ДПДЗ','B'],['ДТОЖ','A']]){const p=pick(name);p.links[key]=[g,'Масса датчика · ТИ 3100.25100.12021'];}
  face('ДМРВ','12345','top','',vazTI+'#page=70','Вид на гнёзда · фиксатор сверху');
  face('ДТОЖ','BA','top','rounded',vazTI+'#page=73');
  // The circular connector is rotated 90° in-app, retaining its relative latch and cavities.
  face('ДПДЗ','BA/C','top round','',vazTI+'#page=75','Поворот рисунка на 90° · фиксатор со стороны A/B');
  face('ДД','12','keyed ears','',vazTI+'#page=87','Ключ сверху и боковые выступы');
  face('ДПКВ','AB','top','rounded',vazTI+'#page=87');
  face('ДК','BA/CD','top round oxygen','',vazTI+'#page=77');
  face('ДФ','CBA','top','rounded',vazTI+'#page=91');
  face('КПА','AB','top','rounded',vazTI+'#page=91','Ключ сверху, боковые выступы');
  face('ДС','123','bottom','',vazTI+'#page=95','Выступ снизу, форма по рисунку');
  face('РХХ','DCBA','top','rounded',vazTI+'#page=97');
  // The 8-pin 2112 engine/body junction is #6 in the factory album, not the differently wired connector #26 in the 2111 club diagram.
  if(id===54){const p=plugs.find(x=>x.name==='Панель'&&x.layout==='1234/5678');if(p)Object.assign(p,{faceEvidence:'https://ladaklub.com/manualy/obrazova101112/VAZ2110_2111_2112.pdf#page=33',guide:'',faceEvidenceText:'Нумерация по альбому ВАЗ, колодка №6; защёлка не установлена'});
   // Individual circuit drawings give verified DIN terminal numbers; no physical socket orientation is claimed.
   for(const [name,pin,supply,out] of [['Главное реле',46,'АКБ','S7'],['Реле бензонасоса',3,'S7','Бензонасос'],['Реле вентилятора',6,'S7','Электровентилятор']]){
    if(pick(name))continue;
    const fan=name==='Реле вентилятора',pump=name==='Реле бензонасоса';
    plugs.push({name,title:'Клеммы по альбому ВАЗ, лист 33 · геометрия реле не подтверждена',layout:'а б/в г',marks:{а:'30',б:'85',в:'86',г:'87'},guide:'',links:{а:[fan?'G1':pump?'Бензонасос':'АКБ','Клемма 30'],б:[fan?pin:supply,fan?'Управление реле':'Цепь обмотки'],в:[fan?supply:pin,fan?'Питание обмотки':'Управление реле'],г:[pump?'АКБ через предохранитель':out,'Клемма 87']},faceNote:'Клеммы DIN, положение условное'});
   }
  }
 }
 if([58,59,61,153,223].includes(id)){
  const e2=id===58,ref=e2?vazE2+'#page=36':vazE3+'#page='+(id===61?219:57);
  const empty=e2?[1,4,9,11,21,22,23,24,25,26,28,29,30,38,41,42,43,49,52,54,55,56,58,60,62,72,73,74,77,78,81]:[9,11,21,22,23,24,25,26,30,38,41,43,49,52,54,56,57,58,60,62,72,73,74,76,77,78,81,...(id===61?[]:[1,4])];
  // For 57 and 76 the exact Euro-2 21114 service manual declares the optional input, not a harness connection.
  if(e2){addPin(57,'Вход кодирования калибровок · цепь жгута не указана',ref);addPin(76,'Вход запроса усилителя руля · подключение по комплектации',ref);}
  mark(empty,ref);
 }
 // Family M7.9.7 sources: actual harness side in factory diagnostics. 21114/21124/11183/21214 only.
 if([59,61,153,223].includes(id)){
  const ep=vazE3;
  // Source sensor face is component side; mirrored in harness view, not confused with connector wiring.
  face('ДМРВ','54321','keyed','',ep+'#page=83','Ответная колодка зеркально к торцу датчика; ключ на рисунке');
  face('ДТОЖ','21','top','rounded',ep+'#page=93','Колодка жгута · 2 слева, 1 справа');
  face('ДПДЗ','13/–2','top round','',ep+'#page=97','Рисунок повёрнут; фиксатор со стороны 3/1');
  face('ДФ','123','keyed','',ep+'#page=143','Ключ сверху, номера на рисунке');
  face('РХХ','DCBA','top','rounded',ep+'#page=157');
  if(id!==153)face('ДС','123','bottom','',ep+'#page=155','Ключ снизу; колодка жгута');
  // Exact vehicle-level wiring sheets override diagnostic generic orientations.
  if([59,61,153,223].includes(id)){
   const pg={59:56,61:218,153:54,223:224}[id],u=ep+'#page='+pg;
   face('ДМРВ','54321','bottom','',u);
   face('ДФ','321','top','rounded',u);
   face('ДПКВ','21','top','rounded',u);
   face('ДД','12','keyed ears','',u,'Ключ и боковые выступы');
   face('ДК','BA/CD','top round oxygen','',u);
   face('ДК2','BA/CD','top round oxygen','',u);
   face('КПА','21','top','rounded',u);
   face('ДНД',id===223?'123':'321','keyed','',u,'Ключ по рисунку');
   face('Жгут форсунок','EFG/–CB','top','',u);
   if(id!==61)face('Катушка','BPA','top','',u);
   if(id===61){
    face('Жгут катушек','1/2/3/4/5','right','',u);
    for(let i=1;i<=4;i++)face('Катушка '+i,'123','top','',u);
   }
   for(let i=1;i<=4;i++)face('Форсунка '+i,'BA','bottom','',u);
   if(id===153){const p=pick('ДД');p.links={1:[20,'Вход ДД 2 · схема 11183, рис.2.5-01'],2:[19,'Вход ДД 1 · схема 11183, рис.2.5-01']};pins[19]='Детонация · вход 1, ДД/2 по схеме 11183';pins[20]='Детонация · вход 2, ДД/1 по схеме 11183';p.title='ТИ 12026 · рис.2.5-01; диагностический рис. P0327 показывает обратный порядок. Сверить жгут.';source(u,'ТИ 12026: цепь ДД 11183');}
  }

 }
 if(id===58){
  face('ДМРВ','54321','keyed','',vazE2+'#page=62','Торец колодки зеркально виду на датчик');
  face('ДТОЖ','21','top','rounded',vazE2+'#page=72','Контакты B/A по диагностическому рисунку');pick('ДТОЖ').marks={'1':'1/A','2':'2/B'};
  face('ДПДЗ','13/–2','top round','',vazE2+'#page=76','Обозначения A/B/C по диагностическому рисунку');pick('ДПДЗ').marks={'1':'1/B','2':'2/C','3':'3/A'};
  face('ДФ','321','top','rounded',vazE2+'#page=110','Нумерация A/B/C по рисунку датчика');pick('ДФ').marks={'1':'1/A','2':'2/B','3':'3/C'};
  face('ДС','123','bottom','',vazE2+'#page=118');
  face('РХХ','DCBA','top','rounded',vazE2+'#page=120');
 }
 if(id===28){
  source(vazM73,'НПП НТС · лист 245 · М73 21067-1411020-21/22');
  const diag=pick('OBD-II');
  if(diag){diag.layout='12345678/9ABCDEFG';diag.links={4:['S3','Масса кузова'],5:['S4','Сигнальная масса'],7:[71,'K-Line'],B:['Реле бензонасоса','Цепь к клемме 30 реле по схеме'],G:['АКБ','Питание через предохранитель']};diag.faceEvidence='https://www.te.com/en/product-348822-2.html';diag.faceEvidenceText='SAE J1962 · трапециевидная колодка';diag.guide='';}
  // Exact NPP NTC sheet shows the lead from ECU 50 to B of the engine/body junction and auxiliary starter relay terminal 85.
  plugs.push({name:'Стык жгута стартера',title:'ЖЭС к ЖПБ · лист 245 НПП НТС',layout:'1',guide:'',faceNote:'Номер по схеме; корпус не установлен',links:{1:[50,'К выводу 85 дополнительного реле стартера']}});
  for(const [name,pin] of [['Главное реле',14],['Реле бензонасоса',70]]){
   plugs.push({name,title:'ДИН по листу 245 НПП НТС',layout:'а б/в г',marks:{а:'30',б:'85',в:'86',г:'87'},guide:'',faceNote:'Клеммы по схеме; форма условная',links:{а:[name==='Главное реле'?'АКБ':'Бензонасос','Клемма 30'],б:[pin,'Выход управления'],в:[name==='Главное реле'?'АКБ':'Зажигание','Питание обмотки'],г:[name==='Главное реле'?'S1':'АКБ через предохранитель','Клемма 87']}});
  }
 }
 if([7467,7490].includes(id)){
  mark(['X1 A2','X1 A4','X1 B2','X1 B4','X1 C1','X1 D2','X1 E2','X1 E3','X1 G3','X1 J1','X1 L2','X1 L3','X2 B2','X2 E4','X2 H3',id===7467?'X2 E2':'X2 B3'],vazM74+'#page=15');
  const p=pick('ДФ');if(p){p.links={'1':p.links['−'],'2':p.links['+'],'3':p.links['С']};p.layout='123';p.guide='';p.faceEvidence=vazM74TI+'#page=163';p.faceEvidenceText='Нумерация 1–3 по ТИ; фиксатор не подтверждён';source(p.faceEvidence,'ТИ 12052 · ДФ');}
 }
 if(id===86){
  mark(['X1.1 C2','X1.1 G2','X1.1 C3','X1.1 E3','X1.1 F3','X1.1 G3','X1.1 A4','X1.1 B4','X1.1 G4','X1.1 B5','X1.1 G5','X1.1 L5','X1.2 E2','X1.2 B3','X1.2 D3','X1.2 K3','X1.2 F4','X1.2 E5','X1.2 K5'],vazM86+'#page=49');
 }
 // Legacy reports remain conservative for profiles whose remaining pins have no exact vehicle-harness reference.
}
// Instrument-cluster face views confirmed from separate component photos and factory illustrations.
(()=>{
 const p=instrumentPanels.find(x=>x.version==='Низкая панель 2108');
 const order=['1 2 3 4 5 6 7','1 8 9 10 11 12 13'];
 if(p){p.layouts={'Белая колодка':order,'Красная колодка':order};p.refs.push('https://2108.info/ustroistvo/185-ustrojstvo-paneli-priborov-vaz-2108-2109.html');p.auditConnectorNote='Рисунок VII: условная нумерация колодок · положение механической защёлки не указано.';}
 const econ=instrumentPanels.find(x=>x.version==='Щиток с эконометром');
 if(econ){econ.layouts={'X1 · белая, 6 контактов':['1 2','3 4','5 6'],'X2 · белая, 8 контактов':['1 2','3 4','5 6','7 8'],'X3 · оранжевая':['1 2','3 4','5 6']};econ.refs.push('https://www.autoprospect.ru/vaz/2107-zhiguli/8-12-kontrolnye-pribory.html');econ.auditConnectorNote='Нумерация по рис. 8–44 (щиток с эконометром); вид по рисунку, защёлка не установлена.';}
 const photo='https://motor-tester.ru/po5_album-15.pdf#page=8';
 const rows=['16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1','32 31 30 29 28 27 26 25 24 23 22 21 20 19 18 17'];
 const kal=instrumentPanels.find(x=>x.version==='Комбинация VDO · 32 контакта');
 if(kal){kal.layouts={'Колодка VDO':rows};kal.refs.push(photo);kal.auditConnectorNote='Вид на колодку косы: зеркально фотографии торца VDO 1118-3801010. Защёлка косы не показана.';}
 const pri=instrumentPanels.find(x=>x.name.startsWith('Лада Приора'));
 if(pri){pri.refs.push(photo);pri.auditConnectorNote='Вид на колодку косы: зеркально фотографии торца VDO 21700-3801010. Сверить номер щитка; защёлка косы не показана.';}
})();
(()=>{
 const tow13=misc.find(x=>x.version==='13 контактов · ISO 11446');
 if(tow13){
 const u='https://www.erich-jaeger.com/en-US/products/standards/iso-11446/iso-11446-scope-and-application';
 Object.assign(tow13.groups.Розетка,{8:['','Задний ход · розовый'],9:['+12 В','Постоянное питание · масса 13 · оранжевый'],10:['+12 В','Коммутируемое питание · масса 11 · серый'],11:['31','Масса питания 10 · бело-чёрный'],12:['','Резерв по ISO 11446:2012 · провод отсутствует; старые варианты распознавания прицепа сверять отдельно'],13:['31','Масса питания 9 · бело-красный']});tow13.refs.push(u);
 }
 const lamps=misc.find(x=>x.name==='ВАЗ 2110 · 2112');
 if(lamps){for(const [g,x] of Object.entries(lamps.groups)){if(x.ПТФ)x.ПТФ=['ОЧ','Задний противотуманный свет · оранжевый с чёрной полосой по ТИ 3100.25100.40177, рис.11 (2110); 2112 сверить исполнение'];}lamps.refs.push('https://www.niva-faq.msk.ru/tehnika/obsch/infoVAZ/t_rem_eo.pdf#page=96');}
})();
