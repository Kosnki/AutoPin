from pathlib import Path
from playwright.sync_api import sync_playwright
import os
base=Path(__file__).parent/('assets' if (Path(__file__).parent/'assets').exists() else 'docs')/'index.html'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox'])
 for w,h in [(846,390),(640,320),(1280,720)]:
  p=b.new_page(viewport={'width':w,'height':h});errors=[];p.on('pageerror',lambda e: errors.append(str(e)));p.goto(base.resolve().as_uri())
  out=p.evaluate("""()=>{const assert=(v,t)=>{if(!v)throw Error(t)};models(0,'',true);assert([...list.children].some(b=>b.textContent==='Jeep'),'Jeep missing');models(0,'Jeep');search.value='VM531';filterList();assert([...list.children].filter(b=>!b.hidden).length===2,'Jeep model search');closeMenu();const out=[];
 for(const [id,n,known] of [[450501,80,45],[450502,96,42]]){activate(id);assert(count===n,'cavities');assert(Object.keys(pins).length===known,'known assignments');assert(document.querySelectorAll('.shell button[id^=p]').length===n,'render');const d=ecuProfiles.get(id);const links=plugs.flatMap(p=>Object.entries(p.links).filter(([k,[v]])=>typeof v==='number').map(([k,[v]])=>[p,k,v]));for(const [p,k,v] of links){choose(p,k);assert(num===v&&key===k,'round trip');if(p.geometry){assert([...document.querySelectorAll('aside button')].some(b=>b.textContent===k),'physical pin');flipMate();assert(num===v,'mirror');flipMate()}}
 for(const v of Object.keys(pins).map(Number)){selectPin(v);assert(current,'unlinked active address '+ecuAddress(v))}
 const find=(name,k,addr)=>{const s=plugs.find(p=>p.name===name);assert(s&&ecuAddress(s.links[k][0])===addr,name+' '+k)};
 if(id===450501){find('Блок ABS — CAB','18','C1/20');assert(plugs.find(p=>p.name==='Блок ABS — CAB').links['3'][0]===null,'no disputed ECM G7');for(const a of ['C1/51','C1/52']){selectPin(ecuIndex(a));assert(pins[num].includes('ВНИМАНИЕ'),'speed warning');assert(others.every(([p])=>p.logicalOnly),'conflicted link');}find('ТНВД — модуль насоса','8','C2/59');find('Датчик коленчатого вала','3','C2/67');find('Педаль акселератора','8','C1/23');find('Датчик наддува и температуры воздуха','4','C1/40');const tn=plugs.find(p=>p.name==='ТНВД — модуль насоса');selectPin(ecuIndex('C2/80'));assert(others.some(([p,k])=>p===tn&&k==='8'),'shared actuator');}
 else {find('Блок ABS — CAB','3','C2/27');find('Датчик выходного вала АКПП','1','C2/28');find('Датчик выходного вала АКПП','2','C2/25');find('Разъём соленоидов АКПП','8','C2/1');assert(plugs.find(p=>p.name==='Разъём соленоидов АКПП').geometry.points.length===8,'round connector');}
 setView(true);assert(document.querySelectorAll('.shell button[id^=p]').length===n,'mirror all');setView(false);out.push({id,n,known,cards:plugs.length,links:links.length,geometry:plugs.filter(s=>s.geometry).length});}return out}""")
  assert not errors,errors
  print(w,h,out,'PASS',flush=True)
  for id,card,k in [(450501,'ТНВД — модуль насоса','8'),(450502,'Разъём соленоидов АКПП','8')]:
   p.evaluate("(args)=>{activate(args[0]);choose(plugs.find(p=>p.name===args[1]),args[2])}",[id,card,k]);p.screenshot(path=f'/tmp/jeep-{id}-{w}.png')
  p.close()
 b.close()
