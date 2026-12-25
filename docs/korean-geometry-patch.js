// Exact G4FG Kia Rio AT PCM face and terminal information, factory print SD313-17.
(()=>{
const d=ecuProfiles.get(450304);if(!d)return;
const url='https://zzap77.ru/blog-images/06b5f41fc480a166e5fd7f76e0686eee.webp';
const rr=(a,b,p)=>ecuRange(a,b,p+'/').reverse();
d.groups=[{label:'E200-AA',rows:[[46,60],[31,45],[16,30],[1,15]].map(([a,b])=>rr(a,b,'AA')),tab:'right'},{label:'E200-AK 7–94',rows:[[73,94],[51,72],[29,50],[7,28]].map(([a,b])=>rr(a,b,'AK'))},{label:'E200-AK 1–6',rows:[[5,6],[3,4],[1,2]].map(([a,b])=>rr(a,b,'AK')),tab:'right'}];
d.addresses=d.groups.flatMap(g=>g.rows.flat()).filter(a=>a!==null&&a!==undefined&&a!=='').map(String);d.numberOnly=false;d.sideUnconfirmed=false;d.view='harness';d.sheet='GSW SD313-17/18';
const a={1:'Двигатель ETC (−)',2:'АКПП · 35R VFS',4:'АКПП · 26 VFS',5:'АКПП · UD VFS',8:'АКПП · положение селектора R',9:'Ток датчика АКБ',12:'Выбор кондиционера High',13:'TPS1 сигнал',15:'Двигатель ETC (+)',16:'АКПП · SS B',19:'АКПП · LINE VFS',20:'АКПП · электромагнит блокировки преобразователя',21:'АКПП · питание датчика частоты вращения входного вала',22:'АКПП · питание датчика частоты вращения выходного вала',24:'Температура АКБ',27:'Кондиционер (выход High)',29:'TPS2 сигнал',30:'CMP выпуск сигнал',32:'АКПП · T/CON VFS',33:'Постоянное питание памяти',34:'Питание электромагнита АКПП 2',37:'Сигнал скорости выходного вала АКПП',38:'АКПП · положение селектора D',39:'АКПП · положение селектора P',40:'АКПП · повышение передачи',42:'АКПП · переключатель режимов',43:'АКПП · датчик температуры масла (+)',45:'Постоянное питание памяти',46:'АКПП · SS A',47:'АКПП · OD VFS',48:'Постоянное питание памяти',49:'Питание электромагнита АКПП 1',52:'Сигнал скорости входного вала АКПП',54:'АКПП · положение селектора N',57:'АКПП · понижение передачи',58:'АКПП · датчик температуры масла (−)'};
const b={9:'Сигнал максимальной скорости вентилятора салона',41:'Генератор COM',68:'Генератор PWM вход',89:'Управление реле кондиционера',93:'Выход оборотов коленчатого вала'};
for(const [n,t] of Object.entries(a))d.assignments['AA/'+n]=t;
for(const [n,t] of Object.entries(b))d.assignments['AK/'+n]=t;
// In SD313-17 these cavities are not assigned. Other OEM FB table lists option-specific circuits: retain only conditional notes.
for(const n of [13,17,39,72])if(d.assignments['AK/'+n])d.assignments['AK/'+n]+=' (другое исполнение, в SD313-17 нет назначения)';
if(d.assignments['AA/11'])d.assignments['AA/11']+=' (другое исполнение, в SD313-17 нет назначения)';
d.note='Заводская таблица SD313-17 показывает точную нумерацию и торец E200-AA/AK со стороны колодки жгута, рычаги справа; SD313-18 содержит связи датчиков. Варианты комплектаций с отличающимися назначениями отмечены. Номера разъёмов АКПП на стороне компонентов и их формы пока не подтверждены. '+d.note.replace('Форма и защёлка датчиков не подтверждены. ','');
d.sources=[...(d.sources||[]),['Заводской GSW SD313-17 · физическая колодка и назначение PCM',url]];
})();
// Rio III connector face and component sockets, exact Kia factory manual; not copied from Solaris.
(()=>{
const d=ecuProfiles.get(450302),late=ecuProfiles.get(450306);
const base='https://carmanuals.ru/imag/kia-rio/';
const src=n=>base+n+'.gif';
const g=(shape,r,source,tab='top')=>({shape,rows:r.map(row=>row.map(x=>x===null?null:String(x))),tab,label:'Торец колодки жгута по заводскому рисунку Kia',source});
function pedal(profile){const c=profile?.sensors.find(s=>/Педаль/.test(s.name));if(c){c.links={'1':['19','APS2 опорное 3,3 В'],'2':['43','APS1 опорное 3,3 В'],'3':['41','APS1 масса'],'4':['67','APS1 сигнал'],'5':['65','APS2 масса'],'6':['69','APS2 сигнал']};}}
pedal(d);pedal(late);
// The late E100-K wiring diagram confirms the different APS contact numbering but not mechanical face.
if(late)late.sources.push(['2017 SD313-2 · APS E144',late.doc]);
if(!d)return;d.view='harness';d.sideUnconfirmed=false;d.sources.push(['Rio III · заводской торец EGG-K',src('kia-rio-1-principialnaya-elektricheskaya-shema-60')]);
const spec=[[/MAP \/ IAT/,g('oval',[[4,3,2,1]],src('kia-rio-4-principialnaya-elektricheskaya-shema-70'))],[/Датчик температуры ОЖ/,g('oval',[[3,2,1]],src('kia-rio-3-principialnaya-elektricheskaya-shema-74'))],[/Педаль акселератора/,g('oval',[[6,5,4,3,2,1]],src('kia-rio-3-principialnaya-elektricheskaya-shema-97'))],[/Дроссельная заслонка/,g('oval',[[3,2,1],[6,5,4]],src('kia-rio-5-principialnaya-elektricheskaya-shema-58'))],[/ДК до катализатора/,g('rect',[[2,1],[4,3]],src('kia-rio-4-principialnaya-elektricheskaya-shema-91'))],[/ДК после катализатора/,g('oval',[[2,1],[4,3]],src('kia-rio-4-principialnaya-elektricheskaya-shema-91'))],[/Форсунка /,g('rect',[[2,1]],src('kia-rio-3-principialnaya-elektricheskaya-shema-99'))],[/Клапан продувки/,g('oval',[[2,1]],src('kia-rio-3-principialnaya-elektricheskaya-shema-8'))],[/Клапан CVVT/,g('oval',[[2,1]],src('kia-rio-3-principialnaya-elektricheskaya-shema-4'))]];
for(const s of d.sensors)for(const [re,geo] of spec)if(re.test(s.name)){s.geometry=geo;break}
d.note+=' Геометрия подтверждена индивидуальными заводскими рисунками EGG-K, MAP/IAT, ECTS, APS, ETC, кислородных датчиков, форсунок, PCSV, OCV.';
})();
(()=>{const d=ecuProfiles.get(450302);if(!d)return;const base='https://carmanuals.ru/imag/kia-rio/';for(const s of d.sensors){if(/Датчик распредвала/.test(s.name))s.geometry={shape:'trapezoid',rows:[['3','2','1']],tab:'top',label:'EGG13 · вид колодки жгута',source:base+'kia-rio-3-principialnaya-elektricheskaya-shema-78.gif'};if(/Датчик детонации/.test(s.name))s.geometry={shape:'trapezoid',rows:[['2','1']],tab:'top',label:'EGG23 · вид колодки жгута',source:base+'kia-rio-3-principialnaya-elektricheskaya-shema-86.gif'};}
// Factory Russian Rio manual adds the options below; earlier GSW table had no assignment.
d.assignments['32']='COM генератора (поздняя комплектация)';d.assignments['58']='LIN датчика АКБ (при наличии)';d.assignments['89']='Сигнал максимальной скорости вентилятора салона (при наличии)';d.assignments['75']='Реле топливного насоса; в другой комплектации A/C без иммобилайзера';d.assignments['76']='Реле A/C; в другой комплектации насос без иммобилайзера';d.sources.push(['Kia Rio III заводское руководство ECM, разъёмы и сигналы','https://carmanuals.ru/kia/kia-rio-2011-2017/toplivnaya-sistema/sistema-upravleniya-dvigatelem/blok-upravleniya-dvigatelem/principialnaya']);})();
