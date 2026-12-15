# Guia de uso em texto · Desktop 2.1 RC3

[Instalação](../desktop/README.md) · [Manual com capturas](MirandaARQ-Manual-2.1-RC3.pdf) · [Início](../README.md)

## Crie o primeiro projeto

1. Para praticar, abra **Tutorial → Começar treino separado**. Você pode retomar de onde parou.
2. Abra **Modelos comerciais → Estúdio digital**. O exemplo contém Início, Serviços e Contato. Troque todos os exemplos por dados confirmados.
3. A coluna esquerda controla páginas e blocos. O centro mostra a prévia. A direita contém os campos da seção selecionada.
4. Selecione **Capa** e escreva um título que descreva serviço e região. Em **Serviços**, digite uma oferta por linha. Para conferir o efeito, clique fora do campo.
5. Em **Imagem e ícone**, importe um arquivo autorizado e descreva seu conteúdo. Ajuste a paleta em **Identidade visual**. A paleta e a fonte são compartilhadas entre as páginas.
6. Use **Ajuda desta seção** para ler orientações sobre o bloco atual. Em **Dúvidas**, pesquise por assunto. O tutor consulta textos locais.

## Organize páginas e contatos

Em **Páginas**, digite o nome do menu e clique em **Adicionar página**. O limite é 20 por projeto. **Duplicar** copia blocos. **Nome** altera o texto do menu e preserva o nome do arquivo. A página inicial é fixa. Para reverter uma remoção, feche a janela e use **Desfazer**.

Informe o WhatsApp autorizado com país e DDD e clique em **Aplicar a todos os contatos**. O campo opcional de pedido abre uma mensagem para o visitante confirmar. Teste o destinatário no site exportado. A prévia bloqueia a navegação externa.

Na página ativa, abra **Cliente e SEO**. Use um título de busca diferente por página e descreva a oferta, o público e a região.

## Verifique e entregue

- Alterne a prévia entre desktop, tablet, celular e 320 px. Teste também teclado, zoom e celular real.
- Em **Entrega e publicação**, aplique o endereço HTTPS definitivo, se conhecido. Clique em **Verificar pacote Pages**. Corrija os erros na página indicada e repita a verificação. Avisos pedem revisão.
- Marque apenas os itens conferidos. Alterações reiniciam as confirmações. Guarde o laudo com o ZIP correspondente.
- Em **Exportar → Visualizador**, o cliente pode trocar a página e baixar ajustes em TXT. **Entrega completa** inclui o visualizador e a pasta site. Extraia todos os arquivos antes de abrir site/index.html.

## Escolha a publicação

**Cloudflare Pages estático.** Com aprovação do responsável, envie somente pages.zip pelo [envio direto](https://developers.cloudflare.com/pages/get-started/direct-upload/). Se a capa der erro 404, verifique se index.html está na raiz. Cada alteração exige nova exportação e publicação.

**Astro.** Extraia o projeto. Use Node.js 24 e npm na pasta que contém package.json. Execute `npm install`, depois `npm run build`. Confira e publique o conteúdo de dist. A página inicial usa src/pagina.html. Alterações externas não voltam ao editor.

**Catálogo D1.** Em **Exportar → Catálogo D1**, use uma oferta por linha, como `Visita técnica | 120,00 | sim`. Guarde catalogo.sql separadamente. Esses itens não ficam no projeto JSON. Siga o guia do pacote para importar o SQL, configurar public e functions via Git e [vincular o banco como DB](https://developers.cloudflare.com/pages/functions/bindings/). Verifique /api/catalogo. A função só lê ofertas públicas. Um erro 503 pede revisão do vínculo e da tabela. Não envie esse ZIP como site estático.

## Salve e recupere

Use **Salvar editável** para um projeto e **Importar** para reabrir seu JSON. Para o conjunto, use **Dados → Baixar backup completo** e **Restaurar backup como cópias**. Guarde cópias privadas fora da pasta do programa. Use **Encerrar** após a confirmação de gravação.
