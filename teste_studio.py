from teste_fiscal import ROOT, BASE
import sys, subprocess, shutil, hashlib, json, zipfile
from tempfile import TemporaryDirectory
from pathlib import Path
from playwright.sync_api import sync_playwright

with TemporaryDirectory() as tmp, sync_playwright() as w:
    for name in ('index.html','studio.js','core.js','servidor.py'):
        shutil.copy(ROOT/name,tmp)
    proc=subprocess.Popen([sys.executable,'servidor.py','--teste'],cwd=tmp,stdout=subprocess.PIPE,text=True)
    try:
        browser=w.chromium.launch(channel='chrome')
        page=browser.new_page(viewport={'width':390,'height':844})
        page.set_default_timeout(6000)
        page.goto(proc.stdout.readline().strip())
        page.wait_for_selector('main:not([inert])')
        page.get_by_text('＋ Projeto web',exact=True).click()
        for k,v in dict(name='Tempo',headline='Estude bateria',intro='Aprenda ritmos brasileiros com exercícios para praticar todos os dias.',features='Ritmos\nMetrônomo',action='Abrir',target='https://example.org').items():
            page.fill('#brief [name='+k+']',v)
        page.click('#brief button')
        page.wait_for_selector('#verified')
        assert page.is_enabled('#verified'),page.inner_text('#message')
        assert page.evaluate('document.documentElement.scrollWidth<=390')
        def save(selector,name):
            with page.expect_download() as info:
                page.click(selector)
            path=Path(tmp)/name
            info.value.save_as(path)
            return path
        report=json.loads(save('#jsonReport','report.json').read_text(encoding='utf8'))
        data=save('#verified','a.zip')
        assert hashlib.sha256(data.read_bytes()).hexdigest()==report['sha256']
        with zipfile.ZipFile(data) as z:
            assert z.namelist()==['index.html'] and z.testzip() is None
            assert b'Estude bateria' in z.read('index.html')
        page.evaluate('inspectSite()')
        assert data.read_bytes()==save('#verified','b.zip').read_bytes()
        print(report)
        page.evaluate('p.ink=p.bg; inspectSite()')
        assert page.is_disabled('#verified')
        page.click('text=Ajustar contraste')
        page.wait_for_selector('#verified:enabled')
        page.evaluate('undo(-1)')
        assert page.evaluate('p.ink===p.bg')
        page.evaluate('p.ink="#ffffff";p.blocks.reverse();inspectSite()')
        page.click('text=Mover capa para o início')
        page.click('text=Mover rodapé para o fim')
        page.wait_for_selector('#verified:enabled')
        for css,code in [('.bv{min-width:1500px}','WIDTH'),('.bv p{font-size:10px}','TEXT'),('.bv .btn{height:12px;padding:0}','TOUCH')]:
            r=page.evaluate('async css=>{p.css=css;return (await checkBuild(p)).report}',css)
            assert [x['id'] for x in r['findings']].count(code)==4,r
        assert page.evaluate("ratio('#000000','#ffffff')===21 && ratio('#777777','#ffffff')<4.5 && ratio('#767676','#ffffff')>4.5")
        page.evaluate("modal.close();p.css='';draw()")
        page.set_viewport_size({'width':1440,'height':900})
        page.wait_for_timeout(550)
        if '--docs' in sys.argv:
            (ROOT/'docs').mkdir(exist_ok=True)
            page.screenshot(path=str(ROOT/'docs/studio.jpg'),quality=84)
        browser.close()
        print('OK MirandaARQ')
    finally:
        proc.terminate()
        proc.wait(timeout=10)
