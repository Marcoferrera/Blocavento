# Blocavento

Aplicativo web local em português para criar páginas de serviços, portfólios e apresentações. O editor roda no navegador e guarda os projetos no computador com SQLite. Funciona sem IA, cadastro ou serviço de nuvem.

## Iniciar o editor

1. Use **Code → Download ZIP** e extraia o código em uma pasta com permissão de escrita.
2. Com Python 3.10 ou superior, abra o terminal nessa pasta e execute `python servidor.py`. No Windows também é possível usar `py -3 servidor.py`. Em Linux ou macOS, use `python3 servidor.py`.
3. O navegador abre em [127.0.0.1:8791](http://127.0.0.1:8791/). Deixe o terminal aberto e use **Encerrar** para sair.

O servidor usa somente a biblioteca padrão do Python. Não abra o index.html do editor diretamente. A versão para Windows pode ser compilada conforme as instruções abaixo.

## Primeiro site

Abra **Tutorial → Começar treino separado**. As 26 etapas cobrem planejamento, conteúdo, design, SEO, revisão em várias larguras, aprovação, exportação e publicação manual. O progresso fica salvo por projeto. Você também pode usar o tutorial no projeto atual.

- Monte a página com 18 tipos de seção e seis layouts. Adicione fotos, ajuste a identidade visual e configure o botão de WhatsApp.
- Use **Fiscal** para detectar problemas comuns. Revise manualmente acessibilidade, conteúdo, direitos de imagem e links.
- Em **Exportar → Visualizador**, gere um HTML independente para o cliente conferir o site em larguras diferentes e baixar observações em TXT.
- Em **Exportar → Entrega completa**, gere um ZIP com a página final, o visualizador e instruções. Publique somente o conteúdo de `site/`. O aplicativo não publica automaticamente.
- **Salvar editável** gera um JSON privado. **Dados** exporta e restaura cópias dos projetos. Proteja a pasta Dados, os backups e os arquivos de clientes.

## Limites

O editor produz páginas estáticas únicas. A importação de HTML recupera parte dos textos e links. Use o JSON para reabrir o projeto com fidelidade. Componentes React e Next.js precisam de um projeto já configurado. A análise automática não garante acessibilidade ou aprovação do cliente.

O servidor escuta somente em 127.0.0.1 e foi projetado para uso pessoal. Não exponha a porta à internet. Os dados locais não possuem criptografia própria. As etapas do tutorial e o histórico automático ficam no arquivo SQLite e não acompanham o JSON.

## Compilação opcional para Windows

```powershell
python -m pip install pyinstaller
python -m PyInstaller --onefile --name Blocavento --add-data "index.html;." servidor.py
```

O resultado fica em `dist/Blocavento.exe`. Para testar o executável, use Python com Playwright instalado, Chrome e Node.js. Execute `python teste.py`. O teste roda com dados temporários e uma porta dinâmica.

## Licença

MIT. Consulte [LICENSE.txt](LICENSE.txt).
