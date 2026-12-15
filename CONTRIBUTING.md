# Como contribuir

Identifique a edição antes de começar. A raiz contém a Web 1.0 e a pasta [desktop](desktop/) contém o aplicativo Windows 2.1.

## Relatar um problema

[Abra uma issue](https://github.com/Marcoferrera/MirandaARQ/issues/new). Informe versão, sistema, navegador, passos mínimos, resultado esperado e resultado observado. Use um projeto fictício. Remova telefones, dados de clientes, tokens e caminhos pessoais de capturas e registros.

## Propor uma alteração

1. Crie uma branch a partir da main atualizada. Limite a alteração a um problema.
2. Para o Desktop, siga a [validação da 2.1](docs/VALIDACAO.md). Para a Web, siga os [testes da 1.0](docs/TESTES.md) e regenere MirandaARQ.html quando alterar o editor portátil.
3. Confira git diff --check e git status. Exclua backups, perfis, bancos, credenciais, executáveis e artefatos de teste.
4. Descreva a mudança, os testes executados e o que ainda não foi verificado. Em mudanças visuais, inclua capturas com descrição e confira os controles por teclado.
