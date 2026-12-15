# MirandaARQ Studio

Crie sites de serviços e portfólios em português, organize as páginas e entregue os arquivos ao cliente. O editor funciona localmente, sem conta e sem IA. A publicação é manual.

## Qual edição usar?

| Edição | Quando usar | Onde começar |
| --- | --- | --- |
| **Desktop 2.1 RC3 · Windows · pré-lançamento atual** | Criar um site com até 20 páginas, reabrir projetos e preparar a entrega. | [Baixar o instalador e o manual](https://github.com/Marcoferrera/MirandaARQ/releases/tag/v2.1.0-rc.3) · [Guia Desktop](desktop/README.md) |
| **Portátil 1.0 RC1 · edição anterior** | Experimentar uma página estática, sem instalar. Requer um navegador com armazenamento local permitido. | [Baixar o HTML portátil](https://github.com/Marcoferrera/MirandaARQ/raw/refs/heads/main/MirandaARQ.html) · [Guia da edição anterior](docs/WEB.md) |
| **Servidor local 1.0 RC1 · edição anterior** | Reabrir um projeto que usava SQLite no editor de página única. | [Guia da versão 1.0 com SQLite](docs/WEB.md#trabalhe-com-sqlite) |

Os projetos e backups das edições não devem ser misturados. Guarde uma cópia do editável antes de experimentar outra edição. Projetos multipágina são para o Desktop 2.1.

## Primeiro site no Desktop

1. Se já usa o editor, exporte um backup em **Dados** e feche o aplicativo.
2. No [pré-lançamento Desktop 2.1 RC3](https://github.com/Marcoferrera/MirandaARQ/releases/tag/v2.1.0-rc.3), baixe **MirandaARQ-Desktop-2.1-RC3.zip**. Extraia o ZIP antes de abrir **Instalar-MirandaARQ.exe**. O instalador não é assinado; mantenha as proteções do Windows ativas.
3. Escolha **Instalar ou atualizar** e abra **MirandaARQ Studio 2** pelo menu Iniciar.
4. Em **Modelos comerciais**, escolha **Estúdio digital**. Edite a capa, os serviços e o contato. Confira as páginas em **Entrega e publicação** e guarde o projeto em **Salvar editável**.

**[Manual ilustrado](docs/MirandaARQ-Manual-2.1-RC3.pdf)** · [Guia em texto](docs/GUIA.md) · [Rodar pelo código-fonte](desktop/README.md#abrir-a-partir-do-código) · [O que foi testado](docs/VALIDACAO.md)

![Editor do MirandaARQ com páginas à esquerda, prévia de um site de serviços no centro e campos da capa à direita](docs/desktop-2.1.png)

## O que o Desktop gera

| Saída | Finalidade |
| --- | --- |
| HTML, CSS e ZIP do site | Hospedagem estática com navegação entre páginas |
| Visualizador e entrega completa | Revisão de páginas e anotações do cliente |
| Projeto Astro | Código editável para compilação com Node.js |
| Pacote Pages | Publicação estática com página 404 e cabeçalhos |
| Catálogo D1 opcional | Consulta de ofertas públicas por uma função de leitura |
| React e Next.js | Componentes da página ativa para projetos já configurados |

O formulário abre uma conversa no WhatsApp. O envio depende do visitante. Login, pagamentos e armazenamento de pedidos ficam fora do escopo. O fiscal mede quatro larguras e sinaliza problemas, mas ainda é preciso revisar teclado, contraste, contatos e dispositivos reais.

## Desenvolvimento

- [Arquitetura, testes e limites da versão 2.1](docs/VALIDACAO.md)
- [Mudanças por versão](CHANGELOG.md) · [Próximos passos](ROADMAP.md)
- [Como contribuir ou relatar um problema](CONTRIBUTING.md) · [Licença MIT](LICENSE.txt)
- [Histórico do Blocavento](https://github.com/Marcoferrera/MirandaARQ/tree/9a7553cebb04c14b376e0051c37302fe3e6f8cec)

**English** · A local website builder for Windows with a Brazilian Portuguese interface. The [desktop edition](desktop/) supports multiple pages. The [portable edition](docs/WEB.md) builds a single page.
