# Validação do Desktop 2.1 RC3

[Instalação e compilação](../desktop/README.md) · [Testes da edição 1.0](TESTES.md)

## O que foi verificado

| Área | Ensaio local | Resultado |
| --- | --- | --- |
| Instalação | Instalar, atualizar e remover em diretório temporário | Passou |
| Editor | Chrome, executável em modo de teste, seis modelos e reabertura | Passou |
| Multipágina | Criar, duplicar, remover, trocar página e revisar no visualizador | Passou |
| Exportação | Conferir laudo e hash do ZIP, mapa do site e arquivos gerados | Passou |
| Astro 5.18.2 | Compilar três páginas e navegar a 320, 390, 768 e 1280 px | Passou |
| D1 | SQL em SQLite, função com adaptador local e resposta HTTP simulada | Passou localmente |
| WhatsApp | Conferir o texto da URL interceptada, sem enviar mensagem | Passou localmente |

A instalação real pelo menu Iniciar, uma máquina limpa, o Edge, dispositivos móveis físicos e uma implantação Cloudflare continuam pendentes. Em um teste anterior o Edge encerrou na abertura automatizada. A validação em Chrome não resolve esse ponto. O teste do instalador não comprova a recuperação de uma base de produção.

## Reproduzir

Ambiente de referência em Windows 11 x64 com Python 3.14, Playwright 1.63.0, PyInstaller 6.22.3, Chrome e Node.js 24. Após [compilar](../desktop/README.md), use a pasta desktop em uma cópia de desenvolvimento. O parâmetro --sample cria ou atualiza checkAstro e checkD1.

~~~powershell
.\.venv\Scripts\python.exe -X utf8 teste.py --exe --sample
node d1.mjs
Set-Location checkAstro
npm.cmd install
npm.cmd run build
Set-Location ..
.\.venv\Scripts\python.exe -X utf8 validate.py
~~~

No ensaio local o npm usou dependências em cache e instalação com --offline --ignore-scripts. Em outro ambiente, o npm pode precisar baixar pacotes. Para testar a versão Python antes de empacotar, execute teste.py sem --exe.

## Onde procurar no código

| Arquivo | Responsabilidade |
| --- | --- |
| [servidor.py](../desktop/servidor.py) | Servidor local, persistência e abertura da janela |
| [index.html](../desktop/index.html) | Interface, biblioteca de projetos, tutorial e exportações |
| [core.js](../desktop/core.js) | HTML, estilos e regras estruturais |
| [studio.js](../desktop/studio.js) | Medições de layout, correções e laudo |
| [paginas.js](../desktop/paginas.js) | Navegação, modelos, Astro, catálogo e verificação multipágina |
| [entrega.js](../desktop/entrega.js) | Revisão manual e preparação dos arquivos Pages |
| [Setup.cs](../desktop/Setup.cs) | Instalador e remoção |
| [teste.py](../desktop/teste.py) · [d1.mjs](../desktop/d1.mjs) · [validate.py](../desktop/validate.py) | Ensaios do editor e das saídas |
