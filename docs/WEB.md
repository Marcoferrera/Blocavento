# MirandaARQ 1.0 RC1 · edição anterior de página única

Este guia cobre apenas o HTML portátil e o servidor SQLite da série 1.0. Para sites multipágina e o instalador Windows, use o [Desktop 2.1 RC3](../desktop/README.md).

**Engenharia de páginas web para vibe coders** · 1.0 RC1 · MIT · interface em português

Do briefing ao HTML, com revisão de estrutura, contraste e layout. O Tutor explica os alertas e permite desfazer correções. O editor funciona sem conta, chave de API ou modelo de IA.

[Baixar HTML portátil](https://github.com/Marcoferrera/MirandaARQ/raw/refs/heads/main/MirandaARQ.html) · [Guia técnico em PDF](MirandaARQ-Guia.pdf) · [Marcos](../ROADMAP.md) · [Testes](TESTES.md)

> Candidata à primeira versão do MirandaARQ. As três suítes passaram no Chrome em Windows. Consulte os [resultados e limites](TESTES.md) para reproduzir a avaliação. O repositório preserva o histórico do [Blocavento 2.1](https://github.com/Marcoferrera/MirandaARQ/tree/9a7553cebb04c14b376e0051c37302fe3e6f8cec).

## Technical overview

MirandaARQ builds a static page from ordered sections. [Core](../core.js) generates HTML and CSS and evaluates 21 structural rules. [Fiscal and Tutor](../studio.js) measure rendered pages at four widths, suggest reversible edits and compare SHA-256 digests of two exports. The [integration test](../teste_studio.py) also compares the downloaded ZIPs byte for byte.

**Review the implementation** · [Rule tests](../teste_fiscal.py) · [Reproducibility test](../teste_studio.py) · [MIT license](../LICENSE.txt) · [Roadmap](../ROADMAP.md)

The current rules are written in JavaScript. A declarative language, contradiction detection and minimum-cost repair search are proposed extensions.

## Experimente em três minutos

1. Baixe [MirandaARQ.html](../MirandaARQ.html) e abra a cópia no Chrome ou Edge com armazenamento local permitido. O arquivo é o editor completo para experimentação.
2. Em **＋ Projeto web**, descreva o resultado que a página oferece e liste um recurso por linha. Informe o rótulo e o destino HTTPS do botão.
3. Escolha **Construir e revisar**. Abra **Código do bloco** para comparar a estrutura com a prévia.
4. No CSS do site, experimente `.bv p { font-size: 10px }`. Em **Tutor · Verificar entrega**, procure TEXT. Troque para 16px e confira novamente.
5. Salve o editável antes de sair. O navegador pode limitar ou limpar o armazenamento local. Mover o HTML pode mudar o acesso aos dados.

## Trabalhe com SQLite

Extraia o [código completo](https://github.com/Marcoferrera/MirandaARQ/archive/refs/heads/main.zip) e use Python 3.10 ou posterior. Não há dependências externas para executar o servidor.

```sh
python servidor.py
```

No Windows, a alternativa é abrir **Iniciar.cmd**. O servidor escuta em [127.0.0.1:8791](http://127.0.0.1:8791/). Encerre a instância anterior antes de iniciar uma nova. Mantenha a pasta gravável e faça backup de Dados/blocavento.sqlite3. O arquivo index.html do repositório é um modelo servido pelo Python.

O HTML portátil e o servidor SQLite da série 1.0 usam armazenamentos independentes. Transfira projetos usando **Salvar editável** e **Importar**. Preserve uma cópia fora da pasta do programa.

## Arquitetura

| Componente | Responsabilidade | Código |
| --- | --- | --- |
| Editor | Blocos, modelos, histórico, tutorial e prévia | [index.html](../index.html) |
| Core | Geração de HTML e CSS a partir do modelo e análise estrutural | [core.js](../core.js) |
| Fiscal e Tutor | Medições no navegador, diagnósticos, correções e verificação de ZIP | [studio.js](../studio.js) |
| Persistência | SQLite, revisões e controle de conflitos | [servidor.py](../servidor.py) |
| Edição portátil | Adaptador localStorage e construção do HTML autocontido | [browser.js](../browser.js) · [build_web.py](../build_web.py) |

O Core ainda compartilha funções auxiliares com o editor. O formato de projeto mantém a versão interna 2. O nome histórico do banco é intencional.

## O que significa “verificado”

O fluxo do Tutor coleta 21 regras estruturais, mede 320, 390, 768 e 1280 px e compara o SHA-256 de dois ZIPs gerados a partir do mesmo modelo. Erros bloqueiam **ZIP verificado**. Avisos permitem revisão editorial. As exportações diretas continuam disponíveis para rascunhos.

| Saída | Uso |
| --- | --- |
| site-verificado.zip | Contém index.html para hospedagem estática |
| fiscal.json | Registra medidas, alertas, versão e hash do ZIP |
| projeto.bv.json | Continua a edição. Guarde em local privado |

Revise teclado, foco, links, imagens, dados reais e leitura no aparelho. A verificação automática não certifica acessibilidade. Esta versão produz uma página estática por projeto. Não hospeda serviços de login, pagamentos ou formulários.

## Desenvolvimento

Leia [Core](CORE.md), [Fiscal](FISCAL.md) e [como reproduzir os testes](TESTES.md). Ao alterar especificamente a edição 1.0, execute `python build_web.py` e inclua a edição portátil atualizada. Ao [relatar uma falha](https://github.com/Marcoferrera/MirandaARQ/issues/new), informe navegador, edição, passos, resultado esperado e observado. Use dados fictícios.

[Licença MIT](../LICENSE.txt)
