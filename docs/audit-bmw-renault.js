// BMW OEM ETM E36 1998 ECE, 1210.17-00..09, 7000.0, 8500.0-07;
// BMW WDS E46 MS43 SP14338, SP14339, E46_SX6151A..6A, E46_SX62101A.. X6240A.
(()=>{
const etm='https://elektronikabmw.pl/wp-content/uploads/2020/08/1998_BMW_E36_316i_318i_318is_320i_323i_328i_m3_318tds_325td_325tds_schematy_elektryczne_instrukcja.pdf';
const old=bmwData;
for(const id of [5220,5225]){
 const c=catalog.find(c=>c[0]===id);c[3]='E36 · ECE ETM 1998 · MS41.0';
 references[id]='BMW E36 ECE 1998 ETM 1210.17a–c, 00–09, 7000.0, 8500.0 · '+etm;
}
bmwData=function(id){
 old(id);if(![5220,5225].includes(id))return;
 for(let i=1;i<=88;i++)if(!pins[i])pins[i]='Не используется (ETM 1210.17)';
 Object.assign(pins,{9:'Сигнал TI → комбинация приборов',19:'Сигнал вентилятора кондиционера',48:'ДПКВ · питание 5 В',52:'Клапан заслонки выпуска (при наличии)',56:'Обратная связь зажигания · резистор',60:'Диагностическое напряжение программирования',85:'CAN Low · EGS (АКПП)',86:'CAN High · EGS (АКПП)'});
 const put=(p,k,v,s)=>p.links[k]=[v,s];
 let p=plugs.find(p=>p.name==='ДТОЖ');put(p,3,10,'Сигнал температуры ОЖ');put(p,4,39,'Масса датчика'); 
 for(let j=1;j<=2;j++){
  p=plugs.find(p=>p.name==='ДК'+j);
  p.links={1:[j===1?25:55,'Управление нагревателем'],2:[j===1?67:70,'Масса сигнала'],3:['Питание от реле DME','Питание нагревателя'],4:[j===1?75:76,'Сигнал ДК']};
 }
 p=plugs.find(p=>p.name==='Заслонка выпуска');p.title='X13172 · ETM 1210.17-04';
 for(const x of plugs){
  const n=x.name;
  if(['ДПКВ','ДПРВ','ДПДЗ','РХХ'].includes(n))Object.assign(x,{layout:'321',body:'bridge',fig:'07-3',hint:'Скоба сверху',guide:''});
  if(['ДМРВ','ДТОЖ','ДД 1–3 / 4–6','ДК1','ДК2'].includes(n))Object.assign(x,{layout:'2/13/4',body:'diamond',fig:'07-2',hint:'Круглая · контакт 2 сверху, защёлка не показана',guide:''});
  if(/^Катушка /.test(n))Object.assign(x,{layout:'123',body:'bobbin',fig:'07-4',hint:'Боковые упоры · защёлка не показана',marks:{1:'1',2:'4a',3:'15'},guide:''});
  if(x.fig)x.title=x.title.split(' · ')[0]+' · ETM 8500.0-'+x.fig;
 }
 plugs.push({name:'Главное реле DME',title:'K6300 / X6300 · ETM 1210.17-00 · номера гнёзд',layout:'789/456/123',guide:'',fig:'03-6',hint:'Вид ETM 8500.0-03 Fig. 6 · ключ снизу',links:{2:[54,'Клемма 87 · выход на DME 54 и 87'],4:[73,'Клемма 85 · управление DME'],6:['АКБ','Клемма 86'],8:['АКБ','Клемма 30']}});
 plugs.push({name:'Главное реле DME · питание 87',title:'K6300 / X6300 · ETM 1210.17-00 · параллельная ветвь',layout:'789/456/123',guide:'',fig:'03-6',hint:'Вид ETM 8500.0-03 Fig. 6 · ключ снизу',links:{2:[87,'Клемма 87 · питание DME'],4:[73,'Клемма 85 · управление DME'],6:['АКБ','Клемма 86'],8:['АКБ','Клемма 30']}});
 plugs.push({name:'Реле бензонасоса',title:'K6301 / X6301 · ETM 1210.17-04 · номера гнёзд',layout:'789/456/123',guide:'',fig:'03-6',hint:'Вид ETM 8500.0-03 Fig. 6 · ключ снизу',links:{2:['Бензонасос','Клемма 87'],4:[69,'Клемма 85 · управление DME'],6:['Питание','Клемма 86'],8:['АКБ','Клемма 30']}});
 plugs.push({name:'Диагностическая колодка',title:'X6002 · ETM 1210.17-07 · схема по номерам',layout:'1 2 3 4 5/6 7 8 9 10/11 12 13 14 15/16 17 18 19 20',guide:'',links:{1:[36,'TD · частота вращения'],18:[60,'Программирование'],20:[88,'TXD · диагностика']}});
};
const oldEnds=wdsEnds;
const faceSource=x=>'https://wds.psjr.org/us/e46/zinfo/E46_S'+x+'A.htm';
wdsEnds=function(){
 let ends=oldEnds(),id=profile[0];if(id<7100||id>7104)return ends;
 if(id<=7103){
  let b=banks.find(x=>x.name==='X60002');
  for(const [name,x,a,src] of [['ДК 1 до катализатора','X62101',[0,1,20,14],'14338'],['ДК 2 до катализатора','X62201',[0,13,21,15],'14338'],['ДК 1 после катализатора','X62102',[0,7,22,16],'14339'],['ДК 2 после катализатора','X62202',[0,19,24,18],'14339']]){
   const ids=a.map(n=>n?b.start+n-1:0);
   // Only add when the exact WDS table confirms all three terminals.
   if(ids.slice(1).every(n=>pins[n]&&!/резерв|нет данных|не занято/i.test(pins[n])))ends.push({name:name+' · '+x,src:'SP'+src,sta:'circle',ids, auditRows:[[4,3],[1,2]],auditFace:faceSource(x)});
  }
 }
 for(const e of ends){
  const x=e.name.match(/X615[1-6]$/)?.[0];
  if(x){if(id===7103){const cylinder=Number(x.slice(-1));if(cylinder===1||cylinder===3){let b=banks.find(x=>x.name==='X60005');e.ids=[b.start+(cylinder===1?1:3)-1,0,0];}}e.sta='coilRect';e.auditRows=[[1,2,3]];e.auditMarks={1:'1',2:'4a',3:'15'};e.auditFace=faceSource(x);}
  if(e.name.endsWith('X6240')&&id<=7103){e.sta='circle';e.auditRows=[[4,3],[1,2]];e.auditFace=faceSource('X6240');}
 }
 return ends;
};
const oldPanel=wdsPanel;
wdsPanel=function(){
 const choices=num?wdsEnds().filter(v=>v.ids.includes(num)):[],e=choices.find(v=>v.name===wdsPreferred)||choices[0];
 if(!e?.auditRows)return oldPanel();
 const side=$('aside');side.replaceChildren();$('main').classList.toggle('linked',!!num);
 addEl(side,'strong',e.name);addEl(side,'small',e.src+' · BMW WDS, вид контактов');
 const wrap=addEl(side,'div','');wrap.className='plug '+(e.sta==='circle'?'circle':'bobbin')+(mate?' mirrorMate':'');
 for(const list of e.auditRows){const row=addEl(wrap,'div',''),keys=mate?[...list].reverse():list;for(const n of keys){const k=e.ids[n-1],button=addEl(row,'button',e.auditMarks?.[n]||String(n),()=>{wdsPreferred=e.name;selectPin(k)});button.disabled=!k;if(k===num)button.className='on';}}
 addEl(side,'button',mate?'Зеркально ⇄':'По рисунку ⇄',flipMate);addEl(side,'small','Защёлка на рисунке не обозначена');
 if(choices.length>1)addEl(side,'button','Ветвь '+(choices.indexOf(e)+1)+' из '+choices.length,()=>{wdsPreferred=choices[(choices.indexOf(e)+1)%choices.length].name;render()});
 if(e.ids.includes(0))addEl(side,'small','Серый · нет привязки к ЭБУ');
};
})();
