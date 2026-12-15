[← Início](../README.md) · [Motor](CORE.md) · [Testes](TESTES.md)

# Como o Fiscal encontra problemas

O Fiscal cruza duas fontes de evidência. Primeiro lê a estrutura do projeto. Depois pede ao navegador que monte o HTML de entrega e mede o resultado. Uma página pode ter todos os campos preenchidos e ainda ultrapassar a largura do celular. Por isso as duas verificações são complementares.

![Captura do relatório com quatro larguras e alertas de conteúdo](fiscal.jpg)

## 1. Regras sobre os dados

Em [index.html](../index.html), `audit()` percorre o projeto e retorna pares de mensagem e índice. O valor −1 representa a página inteira. Os demais índices identificam a seção, contando a partir de zero. A interface mostra o número a partir de um para que você possa clicar no alerta e editar o bloco.

| Verificação | Quando avisa | Como agir |
|---|---|---|
| Estrutura | Quantidade de capas diferente de uma, primeira seção sem capa, rodapé fora do fim | Reordene ou remova duplicações |
| Conteúdo | Nome ou título ausente, títulos repetidos após retirar espaços das pontas e converter para minúsculas, alguns textos padrão | Substitua exemplos e revise seções vazias |
| Contraste | Relação entre as cores globais de texto e fundo abaixo de 4,5 para 1 | Altere uma das cores e confira o resultado |
| Busca | Título SEO ausente ou acima de 65 caracteres, descrição fora de 50–165 | Revise a mensagem. Esses comprimentos são sugestões do editor |
| Imagens | Foto sem descrição, portfólio sem foto, uma imagem acima de 680.000 caracteres ou conjunto acima de 3.000.000 | Descreva a imagem ou reduza seu tamanho |
| Contato | Número ou rótulo inválido, botão sem URL adequada, linha de links incompleta | Corrija o campo e confirme o destinatário no HTML exportado |
| Código manual | CSS descartado ou bloco HTML transformado durante a filtragem | Compare a prévia com o resultado pretendido |

**Exemplo de diagnóstico.** Se a terceira seção for Contato com telefone `123`, `validPhone()` rejeita o valor. O Fiscal acusa um botão inativo na seção 3. O gerador não cria o link do WhatsApp. Depois da correção, a regra aceita uma sequência de 10 a 15 dígitos iniciada por 1–9. O teste não confirma se o número existe ou pertence ao cliente.

**Como o contraste é calculado.** A função `lum()` transforma os canais sRGB em valores lineares e combina vermelho, verde e azul com pesos 0,2126, 0,7152 e 0,0722. A relação é (luminância maior + 0,05) dividida por (luminância menor + 0,05). Preto sobre branco resulta em 21 para 1. Cores idênticas resultam em 1 para 1. A regra verifica a paleta global. Não mede todos os elementos após sobrescritas de CSS.

## 2. Medições no navegador

Quando você clica em **Fiscal**, `review()` chama `generate()` uma vez e carrega o documento em quadros isolados, um por vez, com 850 px de altura e larguras de **320, 390, 768 e 1280 px**. O navegador calcula o layout real em cada quadro.

| Alerta | Condição medida | Limite da análise |
|---|---|---|
| Largura excedida | Largura rolável do documento maior que a largura de teste mais 1 px | Conteúdo cortado por CSS pode passar despercebido |
| Alvo de toque pequeno | Altura de um link ou resumo expansível menor que 24 px | Não avalia distância entre controles nem largura do alvo |
| Texto pequeno | Tamanho de fonte calculado abaixo de 14 px em parágrafos ou itens de lista | Outros elementos não entram nessa regra |

O peso geral do HTML é calculado pelos bytes do documento divididos por 1.024 e arredondados. Já os avisos individuais de foto usam o comprimento do texto codificado. Esses números não equivalem a uma medição de tempo de carregamento.

## 3. Como interpretar o relatório

“Sem alerta de layout” significa que as três condições geométricas não dispararam naquela largura. Ainda pode haver avisos de conteúdo. O usuário decide quando exportar. A revisão não bloqueia a entrega.

1. Clique nos alertas de seção, corrija os dados e rode novamente o Fiscal.
2. Use **Baixar relatório** para arquivar o TXT da revisão.
3. Teste o site exportado com teclado e celular real. Confirme links, direitos das imagens e informações comerciais.
4. Gere outra prévia depois das mudanças. Arquivos já baixados permanecem na versão anterior.

## Evidência e limitações

O [teste do Fiscal](../teste_fiscal.py) parte de uma página de controle sem alertas, introduz um defeito por vez e confere mensagem e localização. Outros cenários aplicam CSS para provocar problemas de layout. A bateria verifica comportamentos específicos. Não mede a precisão do Fiscal em sites reais e não certifica acessibilidade, desempenho ou posição nos buscadores.
