# Blocavento

**Monte uma página de serviços no navegador, revise o resultado e entregue o site ao cliente.** O editor roda no seu computador e salva os projetos em SQLite. Você pode trabalhar sem internet, conta, IA ou API externa.

[**Baixar código ZIP**](https://github.com/Marcoferrera/Blocavento/archive/refs/heads/main.zip) · [Primeiro site](#primeiro-site) · [Motor de criação](docs/CORE.md) · [Fiscal de qualidade](docs/FISCAL.md) · [Testes](docs/TESTES.md) · [Licença MIT](LICENSE.txt)

![Editor com a lista de seções à esquerda, a prévia do site no centro e os campos de edição à direita](docs/editor.jpg)

## Como abrir

Você precisa de **[Python 3.10 ou superior](https://www.python.org/downloads/)** e de um navegador moderno. O editor usa a biblioteca padrão do Python. Não é preciso instalar pacotes com pip para criar sites.

1. Baixe o ZIP acima e extraia a pasta inteira em um local onde você possa salvar arquivos.
2. **Windows** — dê dois cliques em [Iniciar.cmd](Iniciar.cmd). Também pode executar `py -3 servidor.py` no terminal da pasta. **Linux ou macOS** — execute `python3 servidor.py`. O ambiente testado foi Windows com Chrome.
3. O navegador abre em [127.0.0.1:8791](http://127.0.0.1:8791/). Se a aba não aparecer, abra esse endereço no mesmo computador. Mantenha o terminal aberto.
4. Espere o indicador **Salvo neste PC** e use **Encerrar** para fechar o servidor.

O arquivo `index.html` deste repositório é a interface do editor e depende do servidor local. Já o HTML que você exportar para o cliente abre sozinho.

## Primeiro site

Clique em **Tutorial → Começar treino separado**. Você vai montar uma página para um eletricista fictício em Barretos. São 26 etapas, do planejamento à entrega. O treino cria um projeto independente. Para continuar depois, abra o mesmo projeto e escolha **Tutorial → Retomar**.

![Tutorial aberto na etapa de serviços, com a instrução acima da página e o campo de conteúdo destacado](docs/tutorial.jpg)

| Etapa | O que fazer | Como conferir |
|---|---|---|
| Planejar | Defina público, cidade e objetivo da página | O visitante sabe o que pedir? |
| Montar | Escolha seções, arraste para ordenar e preencha os campos | Nome, fotos, títulos e serviços correspondem ao cliente? |
| Personalizar | Ajuste o estilo, as cores, a tipografia e os layouts | O conteúdo continua legível no celular? |
| Revisar | Abra o Fiscal e clique nos alertas de seção | Corrija os problemas e rode a revisão novamente |
| Aprovar | Exporte o visualizador e peça comentários | O cliente pode devolver um TXT com os ajustes |
| Entregar | Gere a entrega completa após a aprovação | Abra o HTML final, teste os links e confira o WhatsApp |

## Qual arquivo enviar?

| Opção | Destino | Conteúdo |
|---|---|---|
| **Visualizador** | Cliente durante a aprovação | HTML independente com modos celular, tablet e computador. As anotações podem ser baixadas em TXT e enviadas manualmente. |
| **Entrega completa** | Cliente após aprovação | ZIP com `site/index.html`, visualizador e instruções |
| **ZIP do site** | Hospedagem | Apenas a página publicável, com imagens incorporadas |
| **Salvar editável** | Seu arquivo privado | JSON com o projeto, as imagens e o campo interno de cliente |
| **Dados → Backup** | Seu arquivo privado | Projetos, modelos, versões manuais e blocos |

A publicação é manual. Envie à hospedagem apenas o conteúdo da pasta `site`. O visualizador também contém uma cópia do site. Compartilhe-o somente com as pessoas autorizadas.

## Como o aplicativo funciona

O [motor](docs/CORE.md) transforma uma lista de seções em HTML e CSS. A prévia e os arquivos exportados usam a mesma função de geração. O [Fiscal](docs/FISCAL.md) examina os dados do projeto e mede a página renderizada em quatro larguras. Cada alerta explica o que revisar.

![Relatório do Fiscal com resultados por largura e botões para acessar as seções](docs/fiscal.jpg)

## Dados e limites

- O servidor escuta em `127.0.0.1` para uso pessoal. Não exponha a porta à internet. O banco em `Dados/blocavento.sqlite3` fica sem criptografia própria.
- Antes de atualizar, faça backup em **Dados**, encerre o programa e guarde uma cópia da pasta Dados. O histórico automático e o progresso do tutorial ficam no banco e não acompanham o backup JSON.
- O foco são páginas estáticas únicas. Loja, login, pagamentos e processamento de formulários exigem serviços adicionais. WhatsApp e links externos precisam de conexão.
- A importação de HTML recupera conteúdo parcial. Para continuar editando com fidelidade, use o JSON. Os componentes React e Next.js exigem integração em projetos já configurados.

## Para quem desenvolve

[Interface e geração](index.html) · [Servidor e banco](servidor.py) · [Teste de integração](teste.py) · [Teste do Fiscal](teste_fiscal.py) · [Como reproduzir os testes e gerar o executável](docs/TESTES.md)

Encontrou um problema? [Abra uma issue](https://github.com/Marcoferrera/Blocavento/issues/new) com os passos, o resultado esperado e o observado. Use exemplos fictícios e remova dados privados.
