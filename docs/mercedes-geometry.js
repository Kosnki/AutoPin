// Confirmed Bosch ME9.7 and SIM271DE2.0 ECU male mating-face, from an actual photograph
// (EVC electronic GmbH, BDM100 user manual p9) plus matching numbered
// connector drawing (WEIXY/Auto-Chips own tester manual p8).
// No electrical assignments changed; WIS remains the only circuit source.
(()=>{
const evc='https://evc.de/ftp/winols/BDM100-en.pdf#page=9';
const weixy='https://www.auto-chips.com/u_file/2410/08/file/BENZProtesterproductmanual.pdf#page=8';
const weixyCGI='https://www.auto-chips.com/u_file/2410/08/file/BENZProtesterproductmanual.pdf#page=7';
const mercedesCGI='https://static.nhtsa.gov/odi/tsbs/2013/SB-10063524-2280.pdf#page=1';
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const pins=(p,a,b)=>range(a,b).map(n=>p+'/'+n);
for(const [id,m,f] of [[451002,'1','2'],[451003,'M','F'],[451005,'M','F']]){
 const d=ecuProfiles.get(id);if(!d)throw Error('Missing Mercedes WIS profile '+id);
 // Face viewed directly into male terminal side on ECU; 96 left, 58 right.
 const bigRows=[pins(m,73,96),pins(m,49,72),pins(m,25,48),pins(m,1,24)];
 const smallRows=[[f+'/5',f+'/6',...pins(f,46,58)],pins(f,33,45),[f+'/3',f+'/4'],pins(f,20,32),[f+'/1',f+'/2',...pins(f,7,19)]];
 const bigCells=bigRows.flatMap((row,i)=>row.map((a,j)=>[a,[1,3,7,9][i],j+1,2,1]));
 const smallCells=[...[[5,1,1],[6,1,3],[3,5,1],[4,5,3],[1,9,1],[2,9,3]].map(([p,r,c])=>[f+'/'+p,r,c,2,2]),...[46,33,20,7].flatMap((a,i)=>pins(f,a,a+12).map((v,j)=>[v,[1,3,7,9][i],j+5,2,1]))];
 const newGroups=[{label:'Разъём '+m+' · 96',rows:bigRows,physical:{cols:24,lines:10,height:5,cells:bigCells}},{label:'Разъём '+f+' · 58',rows:smallRows,physical:{cols:17,lines:10,height:5,cells:smallCells}}];
 const expected=new Set(d.addresses), actual=new Set(newGroups.flatMap(g=>g.rows.flat()));
 if(expected.size!==154||actual.size!==154||[...expected].some(a=>!actual.has(a)))throw Error('ME9.7 terminal sets mismatch '+id);
 // Keep d.addresses unchanged: internal numeric IDs remain stable.
 d.groups=newGroups;d.view='component';d.numberOnly=false;d.sideUnconfirmed=false;d.faceLabel='Торец по фото/рисунку производителя оснастки';
 if(id===451005){
  d.note=d.note.replace('Электрические номера выводов по WIS; заводской торец и положение защёлок не найдены.','Электрические номера по WIS. Mercedes LI47.00-P-054771 подтверждает SIM271 DE20 на M271 EVO. Сторона штырей ЭБУ по точному рисунку производителя диагностической оснастки WEIXY для SIM271DE2.0; сторона опознана по общей форме корпуса, защёлка жгута не подтверждена.');
  d.sources=[...d.sources,['Mercedes LI47.00-P-054771 · тип ЭБУ SIM271 DE20',mercedesCGI],['SIM271DE2.0 · нумерованный торец WEIXY (только геометрия)',weixyCGI]];
 }else{
  d.note=d.note.replace('Электрические номера выводов по WIS; заводской торец и положение защёлок не найдены.','Электрические номера по WIS. Расположение контактов со стороны штырей ЭБУ подтверждено фотографией Bosch ME9.7 в руководстве EVC и совпадающим нумерованным рисунком WEIXY. Защёлка жгута не подтверждена.');
  d.sources=[...d.sources,['Bosch ME9.7 · фото торца ЭБУ EVC (только геометрия)',evc],['Bosch ME9.7 · нумерованный торец WEIXY (только геометрия)',weixy]];
 }
}
})();
