from pathlib import Path
import os,json
from playwright.sync_api import sync_playwright
base=Path(__file__).parent / ('assets' if (Path(__file__).parent/'assets').exists() else 'docs')/'index.html'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox'])
 for w,h in [(846,390),(640,320),(1280,720)]:
  p=b.new_page(viewport={'width':w,'height':h});errors=[];p.on('pageerror',lambda e: errors.append(str(e)));p.goto(base.resolve().as_uri())
  data=p.evaluate("""()=>{const out=[];const need=(ok,msg)=>{if(!ok)throw Error(msg)};
  const ids=[...ecuProfiles.keys()];
  for(const id of [450108,450109,450110,450111,450112,450113,450114,450115,450116,450117,450118,450311,450312,450313,450314,450395,450396,450397])need(ids.includes(id),'missing diesel profile '+id);
  need(new Set(ids).size===ids.length,'duplicate profile ids');
  models(0,'',true);for(const brand of ['Ford','Chevrolet','Hyundai','Kia'])need([...list.children].some(b=>b.textContent===brand),'make missing '+brand);
  for(const [brand,query] of [['Ford','Focus'],['Chevrolet','Cruze'],['Hyundai','Solaris'],['Hyundai','Accent'],['Kia','Rio']]){
   models(0,brand);const expected=ids.filter(id=>ecuProfiles.get(id).make===brand&&ecuProfiles.get(id).name.toLowerCase().includes(query.toLowerCase())).length;
   need(expected>0,'no profiles '+brand);search.value=query;filterList();
   need([...list.children].filter(e=>!e.hidden).length===expected,'model menu search '+brand);
  }
  for(const id of ids){activate(id);const name=profile[1],d=ecuProfiles.get(id);
   const addressesList=Array.from({length:count},(_,i)=>ecuAddress(i+1));
   need(addressesList.length===new Set(addressesList).size,'duplicate addresses '+name);
   const drawn=d.groups.flatMap(g=>g.rows.flat()).filter(a=>a!==null&&a!==undefined&&a!=='').map(String);need(drawn.length===count&&drawn.every(a=>addressesList.includes(a)),'row mismatch '+name);
   need(document.querySelectorAll('.shell button[id^=p]').length===count,'missing buttons '+name);
   need(document.querySelector('main').classList.contains('ecu-map'),'class missing '+name);
   const links=plugs.flatMap((p,j)=>Object.entries(p.links).filter(([k,[n]])=>typeof n==='number').map(([k,[n,t]])=>({p,k,n,t})));
   need(links.length&&Object.keys(pins).length,'missing data '+name);
   for(const x of links){need(x.n>=1&&x.n<=count,'invalid address '+name);choose(x.p,x.k);
    need(num===x.n&&key===x.k&&current===x.p,'roundtrip '+name+' '+x.k);
    need(x.t&&x.t!=='undefined','missing title '+name);
   }
   for(const x of links.filter(x=>x.p.geometry)){choose(x.p,x.k);const b=[...document.querySelectorAll('aside .ecu-map-sensor button')].find(e=>e.textContent===String(x.k));need(b&&!b.disabled,'hidden geometry terminal '+name+' '+x.p.name+' '+x.k);
   }
   clearAll();const n=links[0].n;document.querySelector('#p'+n).click();need(num===n&&current,'pin selection '+name);
   if(current.geometry){const before=current;const prev=num;flipMate();need(num===prev&&current===before,'mirror opposite '+name);flipMate()}
   if(!d.numberOnly){setView(true);need(num===n&&document.querySelectorAll('.shell button[id^=p]').length===count,'view '+name);setView(false)}
   menu();search.value=ecuAddress(n);filterList();need(list.querySelectorAll('button').length,'search '+name);closeMenu();
   help();need(list.querySelector('a'),'source links '+name);closeMenu();
   out.push({id,name,known:Object.keys(pins).length,cards:plugs.length,links:links.length,geometry:plugs.filter(x=>x.geometry).length});
  }
  for(const [id,n] of [[60,81],[2759867,80],[524403,120],[440101,90],[1241111,55]]){activate(id);const observed=document.querySelectorAll('.shell button[id^=p]').length;need(observed===count,'regression rendered '+id);need(!document.querySelector('main').classList.contains('ecu-map'),'stale class')}
  return out;}""")
  assert not errors,errors
  totals={k:sum(x[k] for x in data) for k in ('known','cards','links','geometry')}
  print(w,h,len(data),totals,'PASS',flush=True)
  if w==846: print(json.dumps(data,ensure_ascii=False),flush=True)
  if w==846:
   for id in (450101,450107,450108,450201,450203,450204,450301,450303,450391,450392,450394,450109,450118,450311,450312,450313,450395,450397,450304):
    if any(x['id']==id for x in data):
     p.evaluate(f"activate({id});selectPin(Object.keys(pins).map(Number)[0])")
     p.screenshot(path=f'/tmp/diesel-final-{id}.png')
  p.close()
 b.close()
