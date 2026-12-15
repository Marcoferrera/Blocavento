# Validação da candidata 1.0

## Ambiente

Use uma pasta de desenvolvimento com Python 3.10+, Google Chrome e a biblioteca Playwright. Os testes automatizados iniciam uma cópia temporária do servidor em porta aleatória.

```sh
python -m pip install playwright
python build_web.py
python teste.py
python teste_fiscal.py
python teste_studio.py
```

| Suíte | Contrato |
| --- | --- |
| teste.py | Persistência, edição, importação, tutorial e entregas |
| teste_fiscal.py | Controle limpo, 12 mutações e quatro cenários de layout |
| teste_studio.py | Briefing em 390 px, correções, desfazer, ZIP, SHA-256 e erros por largura |

## Resultados da RC1 · 15/12/2026

As três suítes passaram em Windows com Chrome e Playwright na [revisão 5bb7df6](https://github.com/Marcoferrera/MirandaARQ/commit/5bb7df6ec25a7fdf64bfb880d28923bb89a71a6b). O controle não gerou alertas. As 12 mutações acionaram as mensagens esperadas nas seções previstas. O teste de layout incluiu o controle, excesso de largura, texto pequeno e alvo de toque baixo em quatro larguras.

No exemplo Tempo, o HTML teve 3.573 bytes e o excesso horizontal foi zero nas quatro larguras. O teste abriu o ZIP, conferiu o conteúdo, verificou o SHA-256 contra o relatório e comparou diretamente os bytes de dois downloads do mesmo modelo.

Esses resultados são locais e limitados aos cenários testados. Ainda faltam validação cruzada entre navegadores, testes em dispositivos físicos e uma referência independente de contraste. Este registro atualiza a situação dos testes descrita no PDF da RC1.

## Roteiro manual

1. Abra MirandaARQ.html em uma pasta nova. Crie um projeto, exporte o JSON e reabra o HTML no mesmo caminho. Confirme que o título persistiu.
2. Abra a edição SQLite com Iniciar.cmd, importe o JSON e confira a ordem dos blocos.
3. Defina texto e fundo iguais. Confirme COLOR, corrija e desfaça. A falha deve reaparecer.
4. Force largura de 1500px em .bv e confirme WIDTH nas quatro telas. Retire a regra e baixe o ZIP e o relatório.
5. No PowerShell, compare `Get-FileHash .\site-verificado.zip -Algorithm SHA256` com o campo sha256. Extraia o ZIP e confira a ação principal, foco por Tab, zoom, contraste e leitura no celular.
6. Teste também em outro navegador. Registre a versão e qualquer diferença, sem compartilhar dados pessoais.
