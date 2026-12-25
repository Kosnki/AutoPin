// Apply after focus-data.js (AutoPin generic ECU profiles registered).
(()=>{
const base='https://navody.ford-focus.cz/Ford_Focus_manualy/mk3/FF3_el_schemata.pdf',src=base+'#page=99';
const d=ecuProfiles.get(450108);
if(!d)throw Error('Missing Focus III GDI profile 450108');
const seq=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i),r=(p,x)=>x.map(v=>v==null?null:p+v);
d.groups=[{label:'C1E106A · 96',rows:[seq(1,24),seq(25,48),seq(49,72),seq(73,96)].map(x=>r('A',x))},{label:'C1E106B · 58',rows:[[1,2,...seq(7,19)],[3,4,...seq(20,32)],[5,6,...seq(33,45)],[null,null,...seq(46,58)]].map(x=>r('B',x)),physical:{cols:15,lines:8,height:4,cells:[...[[1,1],[2,1],[3,4],[4,4],[5,7],[6,7]].map(([p,y])=>['B'+p,y,p%2?1:2,2,1]),...Array.from({length:4},(_,j)=>seq(7+j*13,19+j*13).map((p,i)=>['B'+p,j*2+1,i+3,2,1])).flat()]}}];
// d.addresses order remains original: ecuIndex maps stable old numeric model indices.
d.numberOnly=false;d.sideUnconfirmed=false;d.view='harness';d.note='Ford MY2011 MED17.0, точный вид на гнёзда C1E106A/B по заводскому чертежу 12C508 p99. Положение двух колодок на корпусе и защёлок не указано. NA — вариант Северной Америки. Неуказанные позиции не считать свободными.';
d.sources=[...d.sources,['Ford 2.0 GDI · точные Connector Faceviews 12C508',src]];
const map={
C1E303B:[[[1],[2],[3]],'oval','left'],C1E304B:[[[1],[2],[3]],'oval','left'],C1E305B:[[[1],[2],[3]],'oval','left'],C1E306B:[[[1],[2],[3]],'oval','left'],
C1E421K:[[[1],[2]],'oval','left'],C1E422K:[[[1],[2]],'oval','left'],C1E706K:[[[3],[2],[1]],'rect','right'],C1E707K:[[[3],[2],[1]],'rect','right'],
C1E137K:[[[1],[2],[3],[4],[5],[6]],'oval','left'],C1E711K:[[[1],[2],[3]],'oval','left'],C1E727K:[[[1,null],[null,2],[3,null]],'oval','bottom'],
C1E405K:[[[1],[2]],'oval','top'],C1E135K:[[[2],[1]],'oval','right'],C1E807B:[[[1],[2],[3],[4],[5],[6]],'oval','left'],
C1E735D:[[[6,4],[5,3],[1,2]],'oval','left'],C1E810A:[[[2],[1]],'round','left'],C1E801K:[[[2],[1]],'oval','right'],C1E802K:[[[2],[1]],'oval','right'],C1ET46K:[[[1]],'oval','left'],C1DC14:[[[1],[2]],'oval','left']
};
for(const c of d.sensors)if(map[c.title]){const [rows,shape,tab]=map[c.title];c.geometry={rows:rows.map(r=>r.map(v=>v===null?null:String(v))),shape,tab,source:src,label:'Вид на гнёзда жгута по Ford 12C508'};}
const early='https://navody.ford-focus.cz/Ford_Focus_manualy/mk2/FF2_el_schemata_2007.pdf',late='https://navody.ford-focus.cz/Ford_Focus_manualy/mk2/FF2_el_schemata_2009.pdf';
const commonEarly={
C771:[109,[[1],[2]],'trapezoid','right'],C772:[109,[[1],[2]],'trapezoid','right'],C773:[109,[[1],[2]],'trapezoid','right'],C774:[109,[[1],[2]],'trapezoid','right'],
C643:[108,[[1],[2]],'trapezoid','right'],C648:[108,[[1],[2],[3],[4],[5],[6]],'oval',null],C779:[109,[[2],[1]],'oval','right'],C803:[110,[[1],[2],[3]],'trapezoid','right'],
C870:[111,[[3],[2],[1]],'oval','left'],C872:[111,[[1],[2],[3],[4]],'oval','left'],C903:[112,[[2],[1]],'oval','left'],C904:[112,[[2],[1]],'oval','left'],
C352:[104,[[1],[2],[3]],'trapezoid','right'],C393:[104,[[1],[2],[3]],'trapezoid','right'],C587:[106,[[1],[2]],'oval','right'],C588:[106,[[1],[2]],'oval','right'],
C918:[112,[[1],[2]],'oval','left'],C927:[112,[[1],[2]],'oval','left'],C963:[113,[[2],[1]],'oval','right'],C978:[113,[[1]],'oval','left'],
C959:[113,[[3,1],[4,2]],'round',null],C960:[113,[[3,1],[4,2]],'round',null],C955:[113,[[3,1],[4,2]],'round',null],C935:[112,[[3,1],[4,2]],'round',null],
C914:[112,[[2],[1]],'oval','right'],C915:[112,[[2],[1]],'oval','right'],C916:[112,[[2],[1]],'oval','right'],C917:[112,[[2],[1]],'oval','right'],
C925:[112,[[2],[1]],'oval','right'],C523:[106,[[2],[1]],'oval','right'],C384:[104,[[2],[1]],'oval','right'],C924:[112,[[4,3],[5,2],[6,1]],'rect','right'],C956:[113,[[3,1],[4,2]],'round',null],C934:[112,[[3,1],[4,2]],'round',null]
};
const commonLate={C648:[115,[[1],[2],[3],[4],[5],[6]],'oval',null],C965:[120,[[2,1],[null,3]],'round','top'],C386:[124,[[1],[2]],'oval','top'],C524:[124,[[3],[2],[1]],'oval','left']};
const dieselEarly={...commonEarly,C640:[108,[[1],[2],[3]],'oval','left'],C655:[108,[[2],[1]],'oval','right'],C638:[108,[[2],[1]],'trapezoid','right'],C639:[108,[[2],[1]],'trapezoid','right'],C778:[109,[[1],[2],[3]],'oval','left'],C785:[109,[[2],[1]],'oval','right'],C790:[109,[[1],[2]],'oval','left'],C787:[109,[[1],[2]],'oval','left'],C833:[111,[[1],[2],[3],[4],[5],[6]],'oval','left'],C858:[111,[[1],[2]],'oval','left'],C859:[111,[[1],[2]],'oval','left'],C906:[112,[[1],[2],[3]],'oval','left'],C953:[113,[[1],[2],[3]],'oval','left'],C954:[113,[[1],[2]],'oval','left'],C984:[113,[[1],[2],[3]],'oval','left'],C591:[106,[[1],[2],[3],[4],[5],[6]],'oval','left']};
const add=(id,spec,doc)=>{const x=ecuProfiles.get(id);if(!x)return;for(const c of x.sensors){if(c.geometry||!spec[c.title])continue;const [pg,rows,shape,tab]=spec[c.title];if(!Object.keys(c.links).every(k=>rows.flat().map(String).includes(k)))continue;c.geometry={rows:rows.map(r=>r.map(v=>v===null?null:String(v))),shape,tab,source:doc+'#page='+pg,label:'Вид на гнёзда жгута по Ford'};}};
for(const id of [450101,450102,450105])add(id,commonEarly,early);
for(const id of [450103,450104,450106,450112,450114,450116,450117])add(id,commonLate,late);
for(const id of [450111,450113,450115])add(id,dieselEarly,early);
})();
