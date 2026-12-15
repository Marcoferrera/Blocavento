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

Na reconstrução da RC1 foram executados em V8 o controle, 12 mutações, três pares de contraste e a comparação do HTML em duas gerações. O script do HTML portátil passou pela análise sintática. A execução completa das suítes acima na RC1 continua pendente.

## Roteiro manual

1. Abra MirandaARQ.html em uma pasta nova. Crie um projeto, exporte o JSON e reabra o HTML no mesmo caminho. Confirme que o título persistiu.
2. Abra a edição SQLite com Iniciar.cmd, importe o JSON e confira a ordem dos blocos.
3. Defina texto e fundo iguais. Confirme COLOR, corrija e desfaça. A falha deve reaparecer.
4. Force largura de 1500px em .bv e confirme WIDTH nas quatro telas. Retire a regra e baixe o ZIP e o relatório.
5. No PowerShell, compare `Get-FileHash .\site-verificado.zip -Algorithm SHA256` com o campo sha256. Extraia o ZIP e confira a ação principal, foco por Tab, zoom, contraste e leitura no celular.
6. Teste também em outro navegador. Registre a versão e qualquer diferença, sem compartilhar dados pessoais.
