"""Reproduz a edição portátil sem empacotadores externos."""
from pathlib import Path

root = Path(__file__).resolve().parent

def read(name):
    return (root/name).read_text(encoding="utf-8")

page = read("index.html").replace("/*ENGINE*/", read("core.js")+"\n"+read("studio.js"))
start = page.index("async function api(")
end = page.index("function put(", start)
page = page[:start] + read("browser.js") + page[end:]
for original, portable in [
    ("Salvo neste PC", "Salvo no navegador"),
    ("Dados/blocavento.sqlite3 junto do programa", "armazenamento deste navegador"),
    ("Iniciar.cmd", "MirandaARQ.html"),
    ("Conexão local indisponível", "Armazenamento local indisponível"),
    ("Inicie o MirandaARQ.html e use a aba aberta pelo aplicativo.", "Permita armazenamento local ou use a edição com servidor."),
    (">STUDIO</i>", ">WEB · RC1</i>"),
]:
    page = page.replace(original, portable)
(root/"MirandaARQ.html").write_text(page, encoding="utf-8", newline="\n")
