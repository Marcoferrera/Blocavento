# Fiscal estrutural

21 identificadores para revisar o modelo

## Identidade e organização

NAME pede um nome. HERO exige uma única capa. FIRST verifica a posição inicial. FOOT sinaliza rodapé fora do fim. TITLE identifica títulos vazios. BODY encontra conteúdo obrigatório ausente. REPEAT compara títulos sem espaços nas extremidades e sem distinguir maiúsculas. SAMPLE procura textos de exemplo em alguns tipos.

## Busca e estilo

SEO sinaliza título ausente ou acima de 65 caracteres. DESC sinaliza descrição fora de 50 a 165. São limites editoriais. COLOR examina as cores globais. CSS indica estilo descartado. HTML indica alteração do conteúdo pelo normalizador. Confira o trecho final antes de entregar.

## Ações e imagens

CTA procura contato ou uma ação. PHONE revisa número e rótulo do contato. LINK identifica botão incompleto. LINKS verifica linhas no formato Nome | URL. ALT exige descrição de foto. PORT aponta portfólio sem foto. IMAGE alerta acima de 680 mil caracteres e WEIGHT acima de 3 milhões no total das imagens incorporadas.

## Como ler uma ocorrência

audit devolve mensagem, índice de seção e identificador. O índice começa em zero. O valor -1 representa uma condição global. A tela traduz o índice zero para Seção 1. O relatório distingue erro de aviso. SEO, DESC, IMAGE, WEIGHT, SAMPLE, REPEAT e HTML são avisos.

# Contraste e layout

O que cada medida realmente prova

## Luz relativa

O editor converte cada canal hexadecimal em um número entre 0 e 1. Para um canal c até 0,04045, divide por 12,92. Acima disso, eleva ((c + 0,055) / 1,055) à potência 2,4. A luminância é 0,2126 R + 0,7152 G + 0,0722 B, com os canais já convertidos.

## O limiar de contraste

Divida a luminância mais alta acrescida de 0,05 pela menor também acrescida de 0,05. Preto e branco dão 21. Em fundo branco, #777777 resulta em 4,478 e falha. #767676 resulta em 4,542 e passa. A decisão usa o valor antes do arredondamento. CSS adicional pode alterar as cores efetivamente exibidas.

## O navegador como instrumento

measurePage abre o HTML em uma moldura isolada de 850 px de altura. Repete a leitura em 320, 390, 768 e 1280 px. WIDTH indica transbordamento horizontal superior a 1 px. TEXT procura p ou li abaixo de 14 px. TOUCH mede a altura de links e summary abaixo de 24 px.

## Limites importantes

Os limites de layout são escolhas do projeto. Um botão pode ser alto e estreito. Texto pode ser ilegível sobre fotos. Um componente pode cortar conteúdo sem ampliar a página. Teste teclado, zoom, foco, cores locais e aparelho real. Não há certificação automática de acessibilidade.

# Tutor e correções

Da causa provável à confirmação da mudança

## Escolha pelo impacto

Abra Tutor e priorize os erros. Um aviso pode ser aceitável se houver uma razão documentada. Por exemplo, uma descrição curta pode ser deliberada. O Tutor usa recomendações escritas para cada situação e uma orientação geral para os demais casos. Funciona offline e não consulta um modelo de IA.

## Correções reversíveis

COLOR compara preto e branco com o fundo e aplica a combinação de maior contraste. FIRST move a única capa para o início. FOOT move o único rodapé para o fim. Se houver duplicatas, revise manualmente qual bloco manter. Cada correção passa pelo histórico do editor e dispara nova análise.

## Como validar o desfazer

Iguale as cores de fundo e texto. Rode o Tutor e verifique COLOR. Aplique Ajustar contraste. Feche o painel, use a seta de desfazer e repita o teste. O alerta deve voltar. A seta de refazer recupera a mudança. O histórico da sessão guarda até 50 estados anteriores.

## Quando a decisão é sua

Para ALT, descreva a informação que a foto transmite. Para LINK, escolha um rótulo que antecipe o destino. Para WIDTH, procure um componente com largura fixa. Mude uma coisa por vez. Uma verificação sem alertas não determina se a mensagem convence o visitante.