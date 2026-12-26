// Polo Sedan CFNA/CFNB: exact housing cross-reference, terminal-side factory end views.
(()=>{
const d=ecuProfiles.get(451601); if(!d)return;
const etka='https://oemwolf.com/volkswagen/local_market/polo_derby_vento_ind/2014_for_vins_from_61_eg000_001_rus_market_/electrics/central_wiring_sets.html';
const fep='https://www.corsa-technic.com/item_docs/FEP-Connectors-CAT.pdf#page=1';
const gm='https://gm.saturn.team/Opel/Antara/2009/99/30/7680/164814';
const add=(n,t,rows,part,source)=>{
 const s=d.sensors.find(x=>x.name===n&&x.title===t);
 const pins=rows.flat().map(String);
 if(!s||Object.keys(s.links).length!==pins.length||Object.keys(s.links).some(k=>!pins.includes(k)))throw Error('Polo geometry mismatch: '+n);
 s.geometry={shape:'oval',rows,tab:'top',view:'harness',source,label:part+' · вид на гнёзда'};
};
add('Дроссельный модуль J338','T6a · лист 10',[[1,2,3],[4,5,6]],'1J0 973 713 · FEP 42121700','https://gm.saturn.team/images/1835098.gif');
// CFNA VIN-specific factory intake catalog shows pressure sensor 03C906051F. Factory SEAT parts catalog lists exactly that same sensor with 1J0973704; geometry confirmed separately.
add('Датчик MAP/IAT G71/G42','T4d · лист 08',[[1,2,3,4]],'1J0 973 704 · FEP 42121400','https://gm.saturn.team/images/1835110.gif');
// OEM VAG supersession 1J0973703 -> 3D0973703; FEP same coding I, both 1 row / 3 sockets; factory GM 1J0973703 view and actual 3D0973703 housing photo match.
add('Датчик положения распредвала G40','T3c · лист 08',[[1,2,3]],'3D0 973 703 · FEP 42125200','https://gm.saturn.team/images/1830930.gif');
if(Array.isArray(d.sources))d.sources.push(['ETKA Russia 2014 · моторный жгут CFNA/CFNB (TT0)',etka],['FEP · таблица соответствия корпусов VW',fep],['GM · заводские виды корпусов FEP, не электрические связи',gm],['Volkswagen · замена корпуса 1J0973703 на 3D0973703','https://oemwolf.com/oem-parts/1j0973703.html'],['VAG · сменный корпус для того же датчика давления 03C906051F','https://solocatalog.com/catalogue/seat/ibiza-st-se-r-743/electric-vacuum-pump-for-brake-61180'],['Фактический корпус ДПРВ FEP 42125200','https://www.automotive-connectors.com/en/3D0973703-3-Way-Sealed-Female-VW-Audi-Skoda-Seat-Connector-1.5-mm-1-row-Coding-I-neutral/42125200']);
d.note=d.note.replace('Геометрия ответных разъёмов не подтверждена отдельно: показываются только номера из схемы;','Геометрия ответного разъёмов дросселя, MAP/IAT и ДПРВ подтверждена по номеру корпуса; для остальных без подтверждённого вида показаны номера из схемы;');
})();
