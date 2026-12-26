// Вид со стороны стыка. Адреса, отсутствующие на чертеже, не становятся гнёздами.
let mate=false
function cavity(i){
 const lancer=lancerProfiles.get(profile[0])
 if(lancer)return lancer.addresses.has(i)
 if(mitsubishiProfiles.has(profile[0]))return mitsubishiConnectorPins.has(i)
 if(profile[0]!==86)return true
 const [x,a]=addresses[i].split(' '),c=a[0],r=Number(a[1])
 if(x==='X1.1')return r>=('AB'.includes(c)?4:'KL'.includes(c)?3:2)
 return c==='A'?r<=4:c==='K'?r>=3:'LM'.includes(c)?false:r>=2
}
function bankFace(){
 const grid=banks[bank].grid.map(r=>r.slice())
 // M74 X1 на блоке M4…A4, X2 A1…H1. M86 по рисунку 21129.
 const invert=count===80&&bank===0
 if(invert)grid.reverse()
 if(invert===ecu)grid.forEach(r=>r.reverse())
 return grid
}
function terminal(i){
 if(!cavity(i))return '<span class="blank"></span>'
 let a=banks.length?pinName(i).split(' ')[1]:String(i)
 const large=banks.length&&(count===80?(bank?'GH':'LM'):(bank?'AN':'ABKL')).includes(a[0])
 return '<button id="p'+i+'" '+(large?'data-power="1"':'')+' onclick="selectPin('+i+')">'+a+'</button>'
}
function flipMate(){mate=!mate;render()}
function latchKey(p){return 'lock:'+profile[0]+':'+p.name}
function latchValue(p){
 try{return localStorage.getItem(latchKey(p))||''}catch(e){return p.lock||''}
}
function moveLock(){
 const options=['','top','right','bottom','left']
 let value=options[(options.indexOf(latchValue(current))+1)%options.length]
 current.lock=value
 try{localStorage.setItem(latchKey(current),value)}catch(e){}
 render()
}
function plugFace(p){
 if(p.mpiTen)return rvrMpiPhotoFace(p)
 const name=p.name
 let rows=p.layout.split('/').map(r=>r.includes(' ')?r.split(' '):[...r])
 let guide=guides[name]||(/^Катушка /.test(name)?'top':/^Форсунка /.test(name)?'bottom':'')
 const relay=/реле/i.test(name)&&!p.rvrMpi,stud=['Давление масла','Указатель ОЖ','Катушка БСЗ'].includes(name)
 const shape=relay?'relay':stud?'stud':name==='OBD-II'?'obd':name==='Жгут форсунок'?'inject':name==='Жгут катушек'?'coil':name==='ДМРВ'?'maf':name==='Дроссель'||name==='Педаль'?'six':name==='Панель'||name==='АПС'||name==='Диагностика'?'block':''
 if(count===55&&['КПА','ДФ'].includes(name))guide=''
 if(banks.length||count===6)guide=''
 if(count===81){
  if(name==='Жгут форсунок'||name==='Бензонасос')guide=name==='Бензонасос'?'right':'top'
  if(name==='АПС')guide='top'
 }
 if(banks.length){
  // Те же типы двухконтактных датчиков, маркировка по конкретной схеме.
  if(name==='ДПКВ'||name==='ДТОЖ'){guide='top';rows=[['2','1']]}
  if(name==='ДД')guide='keyed ears'
  if(/^Катушка /.test(name))guide='top'
  if(/^ДК[12]$/.test(name)&&count===80){guide='keyed oxygen';rows=[['B','A'],['C','D']]}
  if(name==='ДМРВ')guide='bottom'
 }
 if(p.guide!==undefined)guide=p.guide
 const configurable=!p.rvrMpi&&!p.fig&&!guide&&!relay&&!stud&&name!=='OBD-II'
 if(configurable)guide=latchValue(p)
 if(mate){
  rows.forEach(r=>r.reverse())
  if(guide==='right')guide='left'
  else if(guide==='left')guide='right'
 }
 const where={right:'справа',left:'слева',top:'сверху',bottom:'снизу'}
 let hint=guide.startsWith('keyed')?'Ключ сверху':guide==='lowerkey'?'Ключ снизу':guide?(mate?'Паз ':'Защёлка ')+where[guide.split(' ')[0]]:''
 const typ=banks.length||count===55
 if(configurable)hint=guide?'Моя метка · '+where[guide]:'Задать защёлку'
 else if(hint&&typ&&!p.faceEvidence)hint+=' · тип.'
 if(!hint)hint=relay?'По номерам клемм':stud?'Клеммы':name==='OBD-II'?'Узкая грань сверху':'+ питание · У управление'
 let html='<strong class="'+(connectorTitle9(p).length>20?'long9':'')+'">'+connectorTitle9(p)+'</strong><small>'+p.title+'</small>'
 if(!p.faceEvidence&&!p.fig&&!relay&&!stud&&!p.rvrMpi&&name!=='OBD-II'&&!configurable)hint+=' · типовая форма, сверить корпус'
 if(p.faceEvidence&&p.faceEvidenceText)hint=p.faceEvidenceText
 if(p.faceNote)hint=p.faceNote
 if(p.fig)hint=mate&&p.body==='diamond oxygen'?'Ключ слева':p.hint
 const mitsubishi=mitsubishiProfiles.has(profile[0])
 const columns=mitsubishi?Math.max(...rows.map(row=>row.length)):rows[0].length
 const cls=['plug',p.body||'',p.hidden9?'panel9':'',guide,shape,mate?'mate':'',configurable?'manual':'',rows.length>=4?'dense':'',columns>5&&(mitsubishi||rows.length<4)?'wide':''].join(' ')
 const pinColumns=mitsubishi&&columns>5?' style="--pin-columns:'+columns+'"':''
 html+='<div class="'+cls+'"'+pinColumns+'>'+(guide?'<i></i>':'')+rows.map(r=>'<div>'+r.map(k=>k==='–'?'<span></span>':'<button class="'+(k===key?'on':p.links[k]?'':'off')+'" onclick="choose(current,\''+k+'\')">'+label(p,k)+'</button>').join('')+'</div>').join('')+'</div>'
 html+='<div class="switches"><button id="mate" aria-pressed="'+mate+'" onclick="flipMate()">'+(mate?'Ответная часть':'Коса')+' ⇄</button>'+(configurable?'<button class="adjust" onclick="moveLock()">'+hint+' ↻</button>':'<small class="guide">'+hint+'</small>')+'</div>'
 if(p.faceEvidence)html+='<a class="ecu-map-ref" href="'+p.faceEvidence+'">Источник формы</a>'
 if(p.mpiVariants)return html+rvrMpiBranch(p)
 if(p.variants9)return html+'<div class="branch"><button onclick="nextPanel9()">Ветвь '+(p.variants9.indexOf(p)+1)+' из '+p.variants9.length+' →</button></div>'
 return html+'<div class="branch">'+(others.length>1?'<button onclick="cycle()">Ветвь '+(index+1)+' из '+others.length+'　→</button>':'')+'</div>'
}
