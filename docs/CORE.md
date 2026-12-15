[← Início](../README.md) · [Fiscal](FISCAL.md) · [Testes](TESTES.md)

# O motor do Blocavento

A fonte de verdade do editor é um objeto JavaScript chamado `p`. Ele descreve o negócio, as escolhas visuais e uma lista ordenada de seções. O HTML é um resultado dessa descrição. Por isso é possível trocar a ordem de duas seções, salvar o projeto e gerar de novo a página sem editar o HTML à mão.

## Da edição à entrega

```mermaid
flowchart TD
 A["Edição ou importação JSON"] --> B["Projeto em memória"]
 B --> C["draw atualiza o editor"]
 B --> D["persist enfileira a gravação"]
 D --> E["Servidor Python"]
 E --> F[("SQLite local")]
 F -->|Reabertura| B
 C --> G["audit examina campos e relações"]
 C --> H["generate monta HTML e CSS"]
 H --> I["Prévia no navegador"]
 H --> J["review mede quatro larguras"]
 H --> K["HTML, visualizador e entrega ZIP"]
 B --> L["JSON privado"]
```

## Exemplo de transformação

Trecho ilustrativo do projeto, incompleto para importação.

```json
{
  "name": "Oficina Azul",
  "client": "Referência interna",
  "blocks": [
    {"type": "Serviços", "title": "O que fazemos", "body": "Reparos\nInstalações", "layout": 2}
  ]
}
```

1. O usuário confirma o campo de conteúdo. `set()` passa a alteração para `commit()`, que guarda o estado anterior, copia os blocos e altera o bloco selecionado.
2. `draw()` atualiza o editor e chama `audit()`. A lista lateral mostra os primeiros alertas. A revisão completa é acionada pelo usuário.
3. `generate()` identifica o tipo Serviços. Divide o texto pelas quebras de linha, descarta linhas vazias, escapa os textos e cria dois itens de lista. O índice 2 seleciona o layout Colunas. Outras regras tratam tipos como Perguntas, que usa elementos HTML expansíveis.
4. A prévia recebe o documento gerado em um iframe. O editor bloqueia a abertura dos links nessa prévia. No arquivo de entrega, os links funcionam normalmente.
5. `persist()` agenda a escrita em disco. A interface pode se atualizar antes do fim da gravação. Espere o indicador **Salvo neste PC** antes de fechar.

## Regras de composição

- `groups` define os 18 tipos, conteúdos iniciais e orientações. `make()` cria um bloco. Os seis layouts são estilos compartilhados, totalizando 108 pares possíveis. São combinações de tipo e layout, não 108 modelos desenhados individualmente.
- `palette()` aplica uma combinação predefinida. As cores e a fonte continuam editáveis. `photo()` limita o maior lado a 1.600 pixels e converte a foto em WebP no navegador.
- `normalize()` reconstrói projetos importados em JSON, valida tipos, índices, cores e formatos e adapta campos antigos. Importar um HTML é um processo diferente, com recuperação parcial do conteúdo.
- O conteúdo textual passa por escape. O bloco HTML usa uma lista limitada de elementos. O CSS personalizado passa por filtragem básica. Revise conteúdo de terceiros antes de utilizá-lo.

## Persistência, conflitos e recuperação

| Situação | Mecanismo | Limite |
|---|---|---|
| Desfazer uma edição | Pilhas de estados na aba | Até 50 alterações na sessão |
| Reabrir após fechar | Tabela SQLite `items` | Último projeto salvo |
| Recuperar uma edição anterior | Tabela `history` | Até cinco estados anteriores por item |
| Preservar uma aprovação | Versão manual em `items` | Abre como cópia independente |
| Retomar o tutorial | Tabela `curso` por ID | Fica no banco local |

O servidor recebe a revisão que a aba conhece. Dentro de uma transação SQLite, compara esse número ao que está gravado. Se duas abas leram a revisão 7 e a primeira gravou a 8, a segunda ainda envia 7. O servidor responde com HTTP 409 e conserva a 8. Salve o JSON da segunda aba antes de recarregar e compare as duas cópias.

As gravações são serializadas na aba. O limite por requisição é de 128 MiB. A listagem carrega os projetos completos, incluindo as fotos. Acervos grandes podem consumir memória e demorar para abrir. A restauração do backup é feita item por item e pode deixar cópias parciais se houver falha.

## Separação entre trabalho e entrega

`generate()` retorna CSS, marcação e o documento completo. `viewer()` envolve a página em um visualizador com controles de largura e notas. `zip()` agrupa os arquivos no navegador com CRC-32, sem compressão adicional. O campo interno `client` não entra na página. Tudo que for digitado nas seções públicas será visível.

A lógica de composição está em [index.html](../index.html). O [servidor Python](../servidor.py) serve a interface, controla as gravações e consulta o banco. O processamento usa regras explícitas e o motor de renderização do navegador. Não há modelo de IA ou serviço externo de geração.
