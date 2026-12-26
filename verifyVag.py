from pathlib import Path
import os,json
from playwright.sync_api import sync_playwright
base=Path(__file__).parent/('assets' if (Path(__file__).parent/'assets').exists() else 'docs')/'index.html'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox'])
 for w,h in [(846,390),(640,320),(1280,720)]:
  p=b.new_page(viewport={'width':w,'height':h});errors=[];p.on('pageerror',lambda e: errors.append(str(e)));p.goto(base.resolve().as_uri())
  data=p.evaluate(r"""()=>{const out=[];const need=(ok,msg)=>{if(!ok)throw Error(msg)};
  const ids=[...ecuProfiles.keys()].filter(x=>x>=451000&&x<452200);need(ids.length>=43,'missing extended profiles'); for(const id of [451004,451005,451402,451403,451404,451405,451406,451407,451802,451803,451804,451805,451806,451807,451808,451809,451240,451241,451242,451243,451244,451245,451246])need(ids.includes(id),'missing extra '+id);
  models(0,'',true);for(const brand of ['Volkswagen','Skoda','Mercedes-Benz'])need([...list.children].some(b=>b.textContent===brand),'missing '+brand);
  for(const [brand,query,lo,hi] of [['Mercedes-Benz','W203',451000,451199],['Mercedes-Benz','W204',451000,451199],['Volkswagen','Passat',451200,451399],['Volkswagen','Tiguan',451400,451599],['Volkswagen','Polo',451600,451799],['Skoda','Octavia',451800,451999],['Volkswagen','Transporter',452000,452199]]){
    const expected=ids.filter(id=>id>=lo&&id<=hi&&ecuProfiles.get(id).name.toLowerCase().includes(query.toLowerCase())).length;need(expected>0,'no profiles '+query);models(0,brand);search.value=query;filterList();
    const found=[...list.children].filter(e=>!e.hidden).length;need(found>=expected,'menu search '+query);}
  for(const id of [451002,451003,451005,452005,452006])need(!ecuProfiles.get(id).numberOnly,'missing verified ECU face '+id);need(ecuProfiles.get(451601).sensors.filter(s=>s.geometry).length>=3,'missing verified Polo sensor faces');
  for(const id of ids){const d=ecuProfiles.get(id),name=d.name;activate(id);need(profile[0]===id&&count===d.n,'activate '+name);
    const keys=new Set(d.addresses);need(keys.size===count,'duplicate addresses '+name);
    for(const a of Object.keys(d.assignments))need(keys.has(a),'assignment '+name+' '+a);
    for(const s of d.sensors){for(const [k,[a,t]] of Object.entries(s.links)){need(a===null||keys.has(String(a))||(typeof a==='string'&&!(/^[^/]+\/\d+$/.test(a)&&d.addresses.some(v=>v.split('/')[0]===a.split('/')[0]))),name+' invalid link '+s.name+'.'+k+' -> '+a);if(s.geometry)need(s.geometry.rows.flat().map(String).includes(k),name+' missing physical cavity '+k);need(!!t||(a!==null&&typeof a==='string'&&(!keys.has(a)||!!d.assignments[a])),'empty label '+name+' '+s.name+' '+k);}}
    need(document.querySelectorAll('.shell button[id^=p]').length===count,'wrong main face '+name);
    const links=plugs.flatMap(p=>Object.entries(p.links).filter(([k,[n]])=>typeof n==='number').map(([k,[n,t]])=>({p,k,n,t})));
    need(links.length>0,'no reciprocal links '+name);
    for(const x of links){choose(x.p,x.k);need(num===x.n&&key===x.k&&current===x.p,'roundtrip '+name+' '+x.k);if(x.p.geometry){const b=[...document.querySelectorAll('aside .ecu-map-sensor button')].find(e=>e.textContent===String(x.k));need(b&&!b.disabled,'hidden terminal '+name+' '+x.p.name+' '+x.k);flipMate();need(num===x.n,'mirror');flipMate()}}
    for(const a of Object.keys(d.assignments)){selectPin(ecuIndex(a));need(num===ecuIndex(a),'select '+name+' '+a)}
    clearAll();const n=links[0].n;document.querySelector('#p'+n).click();need(num===n&&current,'pin selection '+name);
    if(!d.numberOnly){setView(true);need(num===n&&document.querySelectorAll('.shell button[id^=p]').length===count,'flip '+name);setView(false)}
    menu();search.value=ecuAddress(n);filterList();need(list.querySelector('button'),'address search '+name);closeMenu();help();need(list.querySelector('a'),'source links '+name);closeMenu();
    out.push({id,name,known:Object.keys(pins).length,cavities:count,cards:plugs.length,links:links.length,geometry:plugs.filter(x=>x.geometry).length,mainGeometry:!d.numberOnly})}
  return out;}""")
  assert not errors,errors
  totals={k:sum(x[k] for x in data) for k in ('known','cavities','cards','links','geometry','mainGeometry')}
  print(w,h,len(data),totals,'PASS',flush=True)
  if w==846:
   print(json.dumps(data,ensure_ascii=False),flush=True)
   for lo in (451000,451200,451400,451600,451800,452000):
    options=[x for x in data if lo<=x['id']<lo+200]
    if options:
     row=max(options,key=lambda x:(x['mainGeometry'],x['geometry'],x['links']))
     p.evaluate("(id)=>{activate(id);const s=plugs.find(p=>p.geometry&&Object.values(p.links).some(([v])=>typeof v==='number'))||plugs.find(p=>Object.values(p.links).some(([v])=>typeof v==='number'));choose(s,Object.keys(s.links).find(k=>typeof s.links[k][0]==='number'))}",row['id'])
     p.screenshot(path=f'/tmp/vag-{row["id"]}-{w}.png')
  p.close()
 b.close()
