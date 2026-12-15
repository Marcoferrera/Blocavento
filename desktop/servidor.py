"""MirandaARQ Studio. Servidor restrito ao computador, sem dependências de execução."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
from uuid import UUID
import json, secrets, sqlite3, sys, threading, time, webbrowser

ROOT = Path(__file__).resolve().parent
HOME = Path(sys.executable).parent if getattr(sys, "frozen", False) else ROOT
DB = HOME / 'Dados' / 'blocavento.sqlite3'
KEY = secrets.token_hex(24)
KINDS = ('Projeto','Modelo','Versão','Bloco')
MAX = 128 * 1024 * 1024

def connect():
    return sqlite3.connect(DB, timeout=8)

def init():
    DB.parent.mkdir(exist_ok=True)
    with connect() as db:
        db.execute('CREATE TABLE IF NOT EXISTS items(id TEXT PRIMARY KEY,kind TEXT,stamp INTEGER,data TEXT,rev INTEGER)')
        db.execute('CREATE TABLE IF NOT EXISTS curso(id TEXT PRIMARY KEY,progress TEXT)')
        db.execute('CREATE TABLE IF NOT EXISTS history(id TEXT,rev INTEGER,data TEXT, PRIMARY KEY(id,rev))')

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
        self.send_header('Cache-Control','no-store')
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
            return self.reply((ROOT/'index.html').read_bytes().replace(b'/*ENGINE*/', (ROOT/'core.js').read_bytes()+b'\n'+(ROOT/'studio.js').read_bytes()+b'\n'+(ROOT/'entrega.js').read_bytes()+b'\n'+(ROOT/'paginas.js').read_bytes()).replace(b'__KEY__',KEY.encode()))
        if self.path=='/favicon.ico':
            return self.reply(b'',204)
        self.reply({},404)

    def do_POST(self):
        if (self.headers.get('Host')!=self.server.host or
            self.headers.get('Origin')!='http://'+self.server.host or
            self.headers.get('X-Blocavento')!=KEY):
            return self.reply({},403)
        try:
            n=int(self.headers.get('Content-Length','0'))
            if not 0<n<=MAX:
                return self.reply({},413)
            req=json.loads(self.rfile.read(n))
            if self.path=='/encerrar':
                self.reply({'ok':True})
                self.server.shutdown()
                return
            with connect() as db:
                if self.path=='/curso':
                    project=str(UUID(req['id']))
                    if 'progress' in req:
                        data=req['progress']
                        if not isinstance(data.get('i'),int) or not isinstance(data.get('done'),list):
                            raise ValueError
                        db.execute('INSERT OR REPLACE INTO curso VALUES(?,?)',(project,json.dumps(data)))
                    row=db.execute('SELECT progress FROM curso WHERE id=?',(project,)).fetchone()
                    result=json.loads(row[0]) if row else None
                elif self.path=='/itens':
                    rows=db.execute('SELECT * FROM items ORDER BY stamp DESC,rowid DESC')
                    result=[dict(id=i,kind=k,date=t,data=json.loads(d),rev=r) for i,k,t,d,r in rows]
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
                        raw=json.dumps(row['data'],ensure_ascii=False)
                        if old and old[1]!=raw:
                            db.execute('INSERT INTO history VALUES(?,?,?)',(i,rev,old[1]))
                            db.execute('DELETE FROM history WHERE id=? AND rev<=?',(i,rev-5))
                        db.execute('INSERT OR REPLACE INTO items VALUES(?,?,?,?,?)',
                                   (i,row['kind'],time.time_ns()//1000000,raw,rev+1))
                    result={'rev':rev+1}
                elif self.path=='/historico':
                    result=[json.loads(d) for d, in db.execute('SELECT data FROM history WHERE id=? ORDER BY rev DESC',(req['id'],))]
                else:
                    return self.reply({},404)
            self.reply(result)
        except (KeyError,AttributeError,TypeError,ValueError,RecursionError):
            self.reply({},400)
        except sqlite3.Error:
            self.reply({},500)

def main():
    testing='--teste' in sys.argv
    init()
    with ThreadingHTTPServer(('127.0.0.1',0),Handler) as server:
        server.host='127.0.0.1:'+str(server.server_port)
        address='http://'+server.host+'/'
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
                        child=subprocess.Popen([str(browser),'--app='+address,'--user-data-dir='+str(HOME/('Perfil-'+browser.stem)),'--no-first-run','--no-default-browser-check','--disable-background-mode'])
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
        mutex=ctypes.windll.kernel32.CreateMutexW(None,False,'Local\\MirandaARQStudioDesktopRC2')
        if ctypes.windll.kernel32.GetLastError()==183:
            ctypes.windll.user32.MessageBoxW(0,'O editor já está em execução. Confira as janelas abertas.','MirandaARQ',64)
            sys.exit()
    try:main()
    except (OSError,sqlite3.Error) as exc:
        ctypes.windll.user32.MessageBoxW(0,str(exc),'MirandaARQ',16)
        sys.exit(1)
