# MirandaARQ Studio

Crie sites de serviços e portfólios em português, organize as páginas e entregue os arquivos ao cliente. O editor funciona localmente, sem conta e sem IA. A publicação é manual.

**[Manual ilustrado em PDF](docs/MirandaARQ-Manual-2.1-RC3.pdf)** · [Guia em texto](docs/GUIA.md) · [Executar no Windows](desktop/README.md) · [Testes](docs/VALIDACAO.md)

![Editor do MirandaARQ com páginas à esquerda, prévia de um site de serviços no centro e campos da capa à direita](docs/desktop-2.1.png)

## Escolha a edição

| Quero | Caminho | O que preciso |
| --- | --- | --- |
| Criar um site com até 20 páginas | [Desktop 2.1 RC3](desktop/) | Windows, Chrome ou Edge e Python para executar o código-fonte |
| Experimentar uma página sem instalar | [Baixar o HTML portátil 1.0 RC1](https://github.com/Marcoferrera/MirandaARQ/raw/refs/heads/main/MirandaARQ.html) | Salvar o arquivo e abri-lo no navegador |
| Usar a versão anterior com SQLite | [Guia da versão 1.0](docs/WEB.md) | Python e os arquivos da raiz |

As duas edições são candidatas a lançamento. A pasta **desktop** contém a versão multipágina. Os arquivos na raiz mantêm a compatibilidade da edição 1.0. Guarde uma cópia do projeto antes de migrar e abra projetos multipágina somente na versão 2.1.

## Primeiro site no Windows

1. [Baixe o código do projeto](https://github.com/Marcoferrera/MirandaARQ/archive/refs/heads/main.zip) e extraia o ZIP em uma pasta gravável.
2. Com Python instalado, abra o terminal na pasta extraída que contém este README e execute o comando abaixo.

~~~powershell
python desktop/servidor.py
~~~

3. Escolha **Modelos comerciais → Estúdio digital**. Edite a capa, os serviços e o contato.
4. Em **Páginas**, aplique o telefone comercial autorizado. Em **Entrega e publicação**, confira todas as páginas e corrija os erros.
5. Use **Visualizador** para aprovação e **Salvar editável** para guardar uma cópia privada. Ao terminar, clique em **Encerrar**.

O instalador pode ser [compilado a partir dos fontes](desktop/README.md). Os executáveis, bancos locais e dados de clientes ficam fora do Git.

## O que o editor gera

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
