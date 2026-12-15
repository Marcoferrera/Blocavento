# Dentro do Core

Da estrutura editável ao documento estático

## O modelo p

O objeto p registra nome, título de busca, descrição, cores, fonte, CSS e uma lista ordenada chamada blocks. Cada bloco tem tipo, título, corpo e opções de apresentação. O campo version do formato de dados pode continuar em 2 mesmo na versão 1.0 do produto. São controles diferentes.

## Como generate(model) trabalha

O gerador monta o CSS e percorre os blocos na ordem informada. A capa produz um h1. Outros blocos normalmente usam h2. Benefícios transforma linhas em itens de lista. Perguntas usa details e summary. O rodapé usa footer. A estrutura recebe a classe bv para concentrar os estilos.

## Como o conteúdo vira HTML

E converte caracteres especiais de texto para que sinais como < não sejam interpretados como marcação. A função url filtra formatos aceitos e clean trata blocos de HTML. safeCSS descarta padrões como importações e referências externas. Esses filtros não substituem uma revisão de código importado.

## Três saídas da função

css reúne estilos, html contém a estrutura e full representa o documento com cabeçalho, metadados e corpo. A prévia e o exportador usam o mesmo gerador. O módulo core.js ainda depende de funções do editor, inclusive do navegador para tratar HTML personalizado.

# Entrega verificável

Como demonstrar repetibilidade e rastrear o arquivo

## Cópia estável

checkBuild recebe uma cópia do projeto, gera o documento e monta um ZIP com index.html. A rotina usa uma ordem fixa e não inclui o relógio da máquina no arquivo. A segunda montagem parte de outra cópia dos mesmos dados. O navegador calcula SHA-256 para os dois pacotes.

## O que bloqueia

Se os resumos diferirem, BUILD impede a entrega verificada. Qualquer erro também desabilita esse botão. Avisos continuam visíveis. O menu de exportação direta permite criar rascunhos sem esse bloqueio. Use o caminho do Tutor para a entrega revisada.

## Como conferir no Windows

Baixe o JSON e o ZIP da mesma revisão. No PowerShell, na pasta de downloads, execute Get-FileHash .\site-verificado.zip -Algorithm SHA256. Compare a coluna Hash com sha256 do JSON, ignorando maiúsculas. Se diferirem, confirme se você pegou o par correto antes de enviar.

## O que guardar

Arquive a versão editável, o ZIP original e fiscal.json. O relatório inclui engine, htmlBytes, contrast, screens, findings e errors. O hash vincula o relatório àqueles bytes. Duas compilações iguais no mesmo navegador não provam que toda plataforma produzirá o mesmo resultado.