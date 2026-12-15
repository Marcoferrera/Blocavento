[← Início](../README.md) · [Motor](CORE.md) · [Fiscal](FISCAL.md)

# Verificação reproduzível

Ambiente de referência do Blocavento 2.1: Windows, Python 3.14 e Chrome. O editor roda sem dependências externas do Python. Os testes usam Playwright com Chrome instalado e a integração usa Node.js para verificar sintaxe.

## Rodar a partir do código

Na raiz, com Python, Chrome e Node.js instalados, execute no PowerShell:

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install playwright
.\.venv\Scripts\python.exe teste_fiscal.py
.\.venv\Scripts\python.exe teste.py
```

As duas baterias iniciam servidores em portas temporárias e usam bancos descartáveis. A interface e a página exportada ficam em pastas separadas. O modo opcional `python teste_fiscal.py --imagens` atualiza as capturas em docs.

## O que foi verificado

| Bateria | Critério de sucesso |
|---|---|
| Controle | Uma página preenchida com dados de teste não dispara alertas de conteúdo |
| 12 alterações isoladas | Cada defeito produz a mensagem esperada no índice correto |
| 4 cenários × 4 larguras | Em cada largura, o controle fica sem aviso de layout. Largura mínima de 1.500 px, fonte de 10 px e botão de 12 px disparam os três alertas correspondentes |
| 108 combinações | Todos os pares entre 18 tipos e seis layouts geram um elemento com a classe esperada. Isso não é inspeção visual de 108 páginas |
| Fluxo de edição | Percurso pelas 26 etapas, retomada, edição, foto, duplicação, histórico, versões e blocos |
| Entrega | ZIP íntegro, HTML igual ao exportado individualmente, visualizador com três larguras e download de notas. O valor de teste do campo cliente deve estar ausente dos arquivos públicos |
| Persistência | Backup, restauração como cópias, reinício e conflito entre duas abas |
| Componentes | Checagem de sintaxe via Node.js. A compilação em projetos React e Next.js ainda requer teste independente |

Os dois scripts finalizaram com OK na execução de referência pelo código. Não há medição de taxa de erro em uma amostra externa de sites.

## Executável opcional para Windows

```powershell
.\.venv\Scripts\python.exe -m pip install pyinstaller
.\.venv\Scripts\python.exe -m PyInstaller --onefile --name Blocavento --add-data "index.html;." servidor.py
.\.venv\Scripts\python.exe teste.py --exe
```

O executável ficará em `dist/Blocavento.exe`. Não mova o banco do usuário para a pasta de testes. Para levar os projetos a uma nova instalação, faça uma cópia privada da pasta Dados com o servidor encerrado ou use o backup JSON.
