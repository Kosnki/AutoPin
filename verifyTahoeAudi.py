from pathlib import Path
import os,json,re
from playwright.sync_api import sync_playwright
base=Path(__file__).parent / ('assets' if (Path(__file__).parent/'assets').exists() else 'docs')/'index.html'
with sync_playwright() as pw:
    browser=pw.chromium.launch(**({'executable_path':os.environ['CHROMIUM_PATH']} if 'CHROMIUM_PATH' in os.environ else {'channel':'chrome'}),args=['--no-sandbox'])
    for w,h in [(846,390),(640,320),(1280,720)]:
        page=browser.new_page(viewport={'width':w,'height':h})
        errors=[]
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.goto(base.resolve().as_uri())
        assert not errors,errors
        total={'profiles':0,'designations':0,'connectors':0,'links':0,'geometry':0}
        for make,profile_var,clazz in [('Chevrolet','tahoeProfiles','tahoe'),('Audi','audiProfiles','audi')]:
            ids=page.evaluate(f'[...{profile_var}.keys()]')
            assert ids
            page.evaluate("models(0,'',true)")
            page.locator('#list > button').filter(has_text=re.compile('^'+make+'$')).click()
            assert page.locator('#list button[data-ecu-id]').count()==len(ids)
            for i in ids:
                page.evaluate(f"models(0,{json.dumps(make)})")
                page.locator(f'#list button[data-ecu-id="{i}"]').click()
                assert page.locator('main').evaluate(f"x=>x.classList.contains('{clazz}')")
                data=page.evaluate("""()=>{
                  const positions=Array.from({length:count},(_,i)=>i+1).filter(cavity);
                  const address=positions.map(pinName);
                  const pinsInDom=Array.from(document.querySelectorAll('.shell button[id^="p"]')).map(b=>+b.id.slice(1));
                  const mapped=plugs.flatMap((p,j)=>Object.entries(p.links).filter(([k,[n]])=>typeof n==='number').map(([k,[n,t]])=>({j,k,n,name:p.name,t})));
                  return {count,positions,address,pinsInDom,mapped,known:Object.keys(pins).length,cards:plugs.length,geometry:plugs.filter(p=>p.geometry||p.face||p.rows).length,profile:profile[1]};
                }""")
                assert len(data['address'])==len(set(data['address'])),data['profile']
                assert len(data['pinsInDom'])==len(set(data['pinsInDom'])),data['profile']
                assert set(data['pinsInDom'])==set(data['positions']),data['profile']
                if clazz=='audi' and data['count']==96:
                    assert page.evaluate('audiGroups()[0].cells')==[list(range(17,25)),list(range(1,9)),list(range(9,17))]
                assert data['known']>0 and data['cards']>0 and data['mapped'],data['profile']
                assert all(k['n'] in data['positions'] for k in data['mapped']),data['profile']
                total['profiles']+=1;total['designations']+=data['known'];total['connectors']+=data['cards'];total['links']+=len(data['mapped']);total['geometry']+=data['geometry']
                # Round-trip representative actual clicks, and all links by programmatic selection.
                failures=page.evaluate("""entries=>{const failed=[];for(const {j,k,n,name} of entries){choose(plugs[j],k);if(num!==n||key!==k||current?.name!==name)failed.push({j,k,n,name,num,key,actual:current?.name})}return failed}""",data['mapped'])
                assert not failures,(data['profile'],failures)
                page.locator('#reset').click()
                entry=next((x for x in data['mapped'] if x['n'] in data['pinsInDom']),None)
                assert entry,data['profile']
                el=page.locator('#p'+str(entry['n']))
                if el.is_visible(): el.click()
                else:page.evaluate(f"selectPin({entry['n']})")
                assert page.evaluate('num')==entry['n']
                assert page.locator('aside').inner_text().strip()
                # Mirror electrical identity preserved if supported.
                if page.locator('nav').is_visible():
                    page.locator('nav button').last.click()
                    assert page.evaluate('num')==entry['n']
                    page.locator('nav button').first.click()
                    assert page.evaluate('num')==entry['n']
                # Search standardized address.
                addr=page.evaluate('pinName(num)')
                page.evaluate('menu()')
                page.locator('#panel input').fill(addr)
                assert page.locator('#list button').count()>0,(data['profile'],addr)
                page.evaluate('closeMenu()')
                page.locator('#reset').click()
                page.evaluate('help()')
                assert page.locator('#list a').count()>0
                page.evaluate('closeMenu()')
                assert not errors,errors
                if w==846 and i==ids[0]:
                    page.evaluate(f"selectPin({entry['n']})")
                    page.screenshot(path=f'/tmp/{clazz}-integration.png')
                print(w,h,i,data['profile'],data['known'],data['cards'],len(data['mapped']),flush=True)
        for id,selector,n in [(60,'.shell button',81),(2759867,'.mikas-grid button',80),(524403,'.volvo-grid button',120)]:
            page.evaluate(f'activate({id})')
            assert page.locator(selector).count()==n
            assert not page.locator('main').evaluate("x=>x.classList.contains('audi')||x.classList.contains('tahoe')")
        assert not errors,errors
        print(w,h,total,'PASS',flush=True)
        page.close()
    browser.close()
