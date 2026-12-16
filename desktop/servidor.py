"""MirandaARQ Studio. Servidor restrito ao computador, com cofre local por cliente."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
from uuid import UUID
import json, secrets, sqlite3, sys, threading, time, webbrowser

ROOT = Path(__file__).resolve().parent
HOME = Path(sys.executable).parent if getattr(sys, "frozen", False) else ROOT
from cofre import Vault, InvalidTag, portable, unpack
from contextlib import closing
vault=Vault(HOME/'Cofres')
KEY=secrets.token_hex(32)
KINDS=('Projeto','Modelo','Versão','Bloco')
MAX=128*1024*1024

def check(row):
    if not isinstance(row,dict) or row.get('kind') not in KINDS:
        raise ValueError
    if str(UUID(row['id'])) != row['id']:
        raise ValueError
    d = row['data']
    if d.get('version') != 2 or not isinstance(d['blocks'],list) or not d['blocks']:
        raise ValueError

class Handler(BaseHTTPRequestHandler):
    def log_message(self,*args):
        pass

    def reply(self,obj,code=200):
        html = isinstance(obj,bytes)
        body = obj if html else json.dumps(obj,ensure_ascii=False).encode()
        self.send_response(code)
        self.send_header('Content-Type',('text/html' if html else 'application/json')+'; charset=utf-8')
        self.send_header("Content-Security-Policy","default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; frame-src 'self' blob:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'")
        self.send_header('Cache-Control' ,'no-store')
        self.send_header('X-Frame-Options','DENY')
        self.send_header('X-Content-Type-Options','nosniff')
        self.send_header('Referrer-Policy','no-referrer')
        self.send_header('Content-Length',str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.headers.get('Host')!=self.server.host:
            return self.reply({},403)
        if urlsplit(self.path).path=='/':
            if hasattr(self.server,'opened'): self.server.opened.set()
            return self.reply((ROOT/'index.html').read_bytes().replace(b'/*ENGINE*/', (ROOT/'core.js').read_bytes()+b'\n'+(ROOT/'studio.js').read_bytes()+b'\n'+(ROOT/'entrega.js').read_bytes()+b'\n'+(ROOT/'paginas.js').read_bytes()).replace(b'/*STUDIO22*/',(ROOT/'studio22.js').read_bytes()+b'\n'+(ROOT/'guiado.js').read_bytes()))
        if self.path=='/favicon.ico':
            data=(ROOT/'arq.ico').read_bytes()
            self.send_response(200)
            self.send_header('Content-Type','image/x-icon')
            self.end_headers()
            return self.wfile.write(data)
        self.reply({},404)

    def do_POST(self):
        if (self.headers.get('Host')!=self.server.host or
            self.headers.get('Origin')!='http://'+self.server.host or
            self.headers.get('X-Miranda')!=KEY):
            return self.reply({},403)
        with vault.guard:
            self.handle_api()

    def handle_api(self):
        try:
            self.connection.settimeout(15)
            n=int(self.headers.get('Content-Length','0'))
            if not 0<n<=MAX:
                return self.reply({},413)
            req=json.loads(self.rfile.read(n))
            if self.path=='/encerrar':
                self.reply({'ok':True})
                self.server.shutdown()
                return
            if self.path=='/existem':
                return self.reply({'yes':any(vault.folder.glob('v-*.sqlite3'))})
            if self.path=='/abrir':
                token=vault.open(req['name'],req['password'],req['create'] is True)
                return self.reply({'session':token})
            if not vault.active(self.headers.get('X-Session','')):
                return self.reply({},401)
            if self.path=='/bloquear':
                vault.lock()
                return self.reply({})
            vault.deadline=time.monotonic()+900
            if self.path=='/ativo':
                return self.reply({})
            if self.path=='/empacotar':
                return self.reply({'payload':portable(req['password'],req['data'])})
            if self.path=='/ler':
                return self.reply(unpack(req['password'],req['payload']))
            with closing(sqlite3.connect(vault.path)) as db, db:
                if self.path=='/curso':
                    project=str(UUID(req['id']))
                    if 'progress' in req:
                        data=req['progress']
                        if not isinstance(data.get('i'),int) or not isinstance(data.get('done'),list):
                            raise ValueError
                        db.execute('INSERT OR REPLACE INTO curso VALUES(?,?)',(project,vault.save(data,project)))
                    row=db.execute('SELECT progress FROM curso WHERE id=?',(project,)).fetchone()
                    result=vault.read(row[0],project) if row else None
                elif self.path=='/itens':
                    rows=db.execute('SELECT * FROM items ORDER BY stamp DESC,rowid DESC')
                    result=[dict(id=i,kind=k,date=t,data=vault.read(d,i+k+str(r)),rev=r) for i,k,t,d,r in rows]
                elif self.path in ('/salvar','/restaurar'):
                    db.execute('BEGIN IMMEDIATE')
                    batch=req if self.path=='/restaurar' else [req]
                    if not isinstance(batch,list) or not batch:
                        raise ValueError
                    for row in batch:
                        check(row)
                        i=row['id']
                        old=db.execute('SELECT rev,data FROM items WHERE id=?',(i,)).fetchone()
                        rev=old[0] if old else 0
                        if rev!=row.get('rev',0) or (old and self.path=='/restaurar'):
                            db.rollback()
                            return self.reply({'conflict':True},409)
                        raw=vault.save(row['data'],i+row['kind']+str(rev+1))
                        if old and vault.read(old[1],i+row['kind']+str(rev))!=row['data']:
                            db.execute('INSERT INTO history VALUES(?,?,?)',(i,rev,vault.save(vault.read(old[1],i+row['kind']+str(rev)),i+'h'+str(rev))))
                            db.execute('DELETE FROM history WHERE id=? AND rev<=?',(i,rev-5))
                        db.execute('INSERT OR REPLACE INTO items VALUES(?,?,?,?,?)',
                                   (i,row['kind'],time.time_ns()//1000000,raw,rev+1))
                    result={'rev':rev+1}
                elif self.path=='/historico':
                    result=[vault.read(d,req['id']+'h'+str(r)) for d,r in db.execute('SELECT data,rev FROM history WHERE id=? ORDER BY rev DESC',(req['id'],))]
                else:
                    return self.reply({},404)
            self.reply(result)
        except (KeyError,AttributeError,TypeError,ValueError,RecursionError,InvalidTag,OSError):
            self.reply({},400)
        except sqlite3.Error:
            self.reply({},500)

def main():
    testing='--teste' in sys.argv
    def expire():
        while True:
            time.sleep(2)
            with vault.guard:
                vault.active('')
    threading.Thread(target=expire,daemon=True).start()
    with ThreadingHTTPServer(('127.0.0.1',0),Handler) as server:
        server.host='127.0.0.1:'+str(server.server_port)
        address='http://'+server.host+'/#'+KEY
        if testing:
            (HOME/'teste-porta.txt').write_text(address,encoding='ascii')
        else:
            import os,subprocess
            chrome=Path(os.environ.get('ProgramFiles',r'C:\Program Files'))/'Google/Chrome/Application/chrome.exe'
            edge=Path(os.environ.get('ProgramFiles(x86)',r'C:\Program Files (x86)'))/'Microsoft/Edge/Application/msedge.exe'
            server.opened=threading.Event()
            def launch():
                for browser in (chrome,edge):
                    if not browser.exists():continue
                    try:
                        child=subprocess.Popen([str(browser),'--app='+address,'--user-data-dir='+str(HOME/('Perfil-'+browser.stem)),'--no-first-run','--no-default-browser-check','--disable-background-mode','--disable-extensions','--disable-sync','--disable-background-networking'])
                    except OSError:continue
                    if server.opened.wait(12):
                        child.wait()
                        time.sleep(2)
                        server.shutdown()
                        return
                webbrowser.open(address)
                if not server.opened.wait(20):
                    ctypes.windll.user32.MessageBoxW(0,'Confira a instalação do Chrome ou Edge.','MirandaARQ',16)
                    server.shutdown()
            threading.Thread(target=launch,daemon=True).start()
        server.serve_forever(poll_interval=.2)

if __name__=='__main__':
    import ctypes
    if '--teste' not in sys.argv:
        mutex=ctypes.windll.kernel32.CreateMutexW(None,False,'Local\\MirandaARQStudioDesktop22')
        if ctypes.windll.kernel32.GetLastError()==183:
            ctypes.windll.user32.MessageBoxW(0,'O editor já está em execução. Confira as janelas abertas.','MirandaARQ',64)
            sys.exit()
    try:main()
    except (OSError,sqlite3.Error) as exc:
        ctypes.windll.user32.MessageBoxW(0,str(exc),'MirandaARQ',16)
        sys.exit(1)
