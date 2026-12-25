from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=Path(__file__).parent / ('assets' if (Path(__file__).parent/'assets').exists() else 'docs')/'index.html'
with sync_playwright() as pw:
    browser=pw.chromium.launch(**({'executable_path':os.environ['CHROMIUM_PATH']} if 'CHROMIUM_PATH' in os.environ else {'channel':'chrome'}),args=['--no-sandbox'])
    for w,h in [(846,390),(640,320),(1280,720)]:
        page=browser.new_page(viewport={'width':w,'height':h});errors=[];page.on('pageerror',lambda e: errors.append(str(e)));page.goto(base.resolve().as_uri())
        # navigate actual make selector
        page.evaluate("models(0,'ГАЗ')")
        page.locator('#list button[data-ecu-id="2759867"]').click()
        assert page.locator('#model').inner_text().startswith('Соболь 2752')
        assert page.locator('.mikas-grid button').count()==80
        assert page.locator('.mikas-bank.b48 button').count()==48
        assert page.locator('.mikas-bank.b32 button').count()==32
        assert 'сверить 9867' in page.locator('#banks').inner_text()
        assert page.locator('.b48 button').first.inner_text()=='A4'
        assert page.locator('.b32 button').first.inner_text()=='H4'
        assert page.locator('.b48 button[data-power]').count()==8
        assert page.locator('.b32 button[data-power]').count()==8
        def pin(size,a):return page.evaluate(f"mikasIndex({size},'{a}')")
        def click(size,a):page.locator('#p'+str(pin(size,a))).click()
        for size,a,name,k in [(48,'A1','Форсунка 4','1'),(48,'J2','ДПКВ','1'),(48,'J3','ДПКВ','2'),(48,'J1','ДПРВ','2'),(48,'B4','ДТОЖ','1'),(48,'H2','ДАД + ДТВ','2'),(48,'F4','ДАД + ДТВ','4'),(48,'J4','Дроссель электронный','1'),(48,'C2','Дроссель электронный','3'),(48,'B3','ДК1','2'),(48,'B1','ДК2','2'),(48,'M2','Модуль зажигания','1a'),(32,'E2','Педаль газа','6'),(32,'B4','Реле бензонасоса','86'),(32,'B1','Главное реле','86'),(32,'F4','Диагностическая колодка','7')]:
            page.locator('#reset').click();click(size,a)
            assert name == page.locator('aside strong').inner_text(),(a,page.locator('aside').inner_text())
            assert page.locator('aside button.on').inner_text()==k,(a,page.locator('aside').inner_text())
        page.locator('#reset').click();click(48,'J1')
        row=page.locator('aside .mikas-sensor button')
        assert row.all_text_contents()==['1','2','3'];page.locator('#mate').click();assert row.all_text_contents()==['3','2','1'];assert page.locator('aside button.on').inner_text()=='2'
        # selection on opposite side
        row.filter(has_text='1').click();assert page.locator('#p'+str(pin(48,'G1'))).evaluate("x=>x.classList.contains('on')")
        page.locator('#reset').click();click(48,'B4');assert page.locator('aside .mikas-kompakt button').all_text_contents()==['1','2'];page.locator('#mate').click();assert page.locator('aside .mikas-kompakt button').all_text_contents()==['2','1']
        page.locator('#reset').click();click(48,'E3');assert page.locator('aside .mikas-kompakt button').all_text_contents()==['1','2']
        page.locator('#reset').click();click(32,'F4');assert page.locator('aside .mikas-obd button').count()==16;assert page.locator('aside .mikas-obd button:disabled').count()==10
        # on shared H3 power branch
        page.locator('#reset').click();click(32,'H3');assert page.locator('aside .branch button').count()==1
        current=page.locator('aside strong').inner_text();page.locator('aside .branch button').click();assert current!=page.locator('aside strong').inner_text()
        # mirror without changing electrical address
        page.locator('#reset').click();click(48,'J4');page.locator('nav button').last.click();assert page.locator('.b48 button').first.inner_text()=='M4';assert page.locator('.b32 button').first.inner_text()=='A4';assert page.locator('#p'+str(pin(48,'J4'))).evaluate("x=>x.classList.contains('on')")
        page.locator('nav button').first.click();click(48,'C1');assert 'Назначение не подтверждено' in page.locator('#info').inner_text();assert page.locator('aside .mikas-sensor').count()==0
        # GAZ mounting blocks and other ECU profiles preserved
        page.evaluate("models(1,'ГАЗ')");assert page.locator('#list button').count()>=3
        page.evaluate('activate(60)');assert not page.locator('main').evaluate("x=>x.classList.contains('mikas')");assert page.locator('.shell button').count()==81
        page.evaluate('activate(524403)');assert page.locator('.volvo-grid button').count()==120
        page.evaluate('activate(2759867)'); click(48,'J1');
        assert not errors,errors
        if w==846:page.screenshot(path='/tmp/mikas-ui.png')
        print(w,h,'PASS');page.close()
    browser.close()
