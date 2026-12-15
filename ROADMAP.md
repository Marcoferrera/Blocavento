# MirandaARQ | Marcos de desenvolvimento

A ordem indica prioridade. Os marcos futuros não têm data de lançamento definida.

| Marco | Escopo | Critério de saída |
| --- | --- | --- |
| 1.0 Web · candidata | Editor, Tutor, Fiscal, SQLite, HTML portátil e ZIP | Manter as três suítes passando no Chrome, validar reabertura nas duas edições, conferir o ZIP e testar teclado e celular |
| 1.1 Web | Cobertura do Fiscal e inspeção visual | Casos positivos e negativos por regra, comparação com valores de referência e testes de foco |
| 1.2 Web | Projetos com várias páginas | Validar rotas, links internos e colisões de nomes, exportar duas vezes com bytes iguais |
| 2.0 PC | Aplicativo instalável para Windows | Instalar em máquina limpa sem Python, migrar projetos, restaurar backup e testar atualização |
| 2.1 Android | Edição por toque e arquivos locais | Criar, reabrir e compartilhar ZIP offline em aparelhos reais, testar rotação e restauração |
 
PC e Android dependem de separar as operações de arquivo, persistência e interface da lógica de projeto. O compartilhamento de código será decidido após os protótipos.


## Evolução proposta para o Fiscal

1. **Linguagem de regras.** Definir uma gramática, gerar uma árvore sintática e avaliar as restrições sobre o modelo e as caixas renderizadas. Detectar limites incompatíveis antes da execução.
2. **Correções de custo mínimo.** Buscar edições reversíveis em um conjunto finito de valores. Comparar com busca exaustiva em casos pequenos e reavaliar cada mudança nas quatro larguras.

Metas propostas para um conjunto rotulado independente incluem detectar pelo menos 95% dos defeitos e sinalizar menos de 5% dos casos válidos. Os 12 casos da RC1 são testes de regressão e não estimam essas taxas.
