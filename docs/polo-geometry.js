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
add('Дроссельный модуль J338','T6a · лист 10',[[1,2,3],[4,5,6]],'1J0 973 713 · FEP 42121700',gm+'#1835098');
// ETKA lists this unique 4-pin intake sensor housing as "air mass meter"; CFNA/CFNB factory drawing shows combined MAP/IAT, not MAF.
// A dedicated T-MAP housing association is documented separately below; pending direct confirmation do not fabricate geometry.
if(Array.isArray(d.sources))d.sources.push(['ETKA Russia 2014 · моторный жгут CFNA/CFNB (TT0)',etka],['FEP · таблица соответствия корпусов VW',fep],['GM · заводские виды идентичных корпусов FEP, не электрические связи',gm]);
d.note=d.note.replace('Геометрия ответных разъёмов не подтверждена отдельно: показываются только номера из схемы;','Геометрия ответного разъёма дросселя подтверждена по номеру корпуса; для остальных без подтверждённого вида показаны номера из схемы;');
})();
