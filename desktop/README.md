# Desktop 2.1 RC3 para Windows

[Manual ilustrado](../docs/MirandaARQ-Manual-2.1-RC3.pdf) · [Guia em texto](../docs/GUIA.md) · [Voltar ao projeto](../README.md)

## Baixar a prévia para Windows

Para usar sem compilar, baixe **MirandaARQ-Desktop-2.1-RC3.zip** no [release oficial](https://github.com/Marcoferrera/MirandaARQ/releases/tag/v2.1.0-rc.3) e siga [Instalar e atualizar](#instalar-e-atualizar). O HTML portátil da [edição anterior](../docs/WEB.md) não usa este instalador e trabalha com uma página por projeto.

## Abrir a partir do código

Use o Windows 11 x64 com Chrome ou Edge instalado. A configuração testada usa Python 3.14 e Chrome. Abra o PowerShell nesta pasta. O editor usa a biblioteca padrão do Python.

~~~powershell
python servidor.py
~~~

A janela usa um servidor em 127.0.0.1 com porta escolhida na abertura. Use **Encerrar** antes de abrir outra instância. Abrir index.html diretamente não inicializa o editor.

O código-fonte grava em Dados nesta pasta. A instalação grava em %LOCALAPPDATA%\MirandaARQ-Studio2\Dados. As duas pastas são independentes. Transfira projetos com **Salvar editável** e **Importar**.

## Compilar o instalador

Confira se o compilador do .NET Framework existe em C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe. Feche o editor. Em uma cópia de desenvolvimento, prepare o ambiente local.

~~~powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install pyinstaller==6.22.3 playwright==1.63.0
.\.venv\Scripts\python.exe -m PyInstaller --noconfirm MirandaARQ.spec
.\package.ps1
~~~

O executável é gerado em dist. O script compila Instalar-MirandaARQ.exe e testa instalação, atualização e remoção numa pasta temporária. Procure a mensagem **Setup OK**. O instalador gerado localmente não possui assinatura digital.

## Instalar e atualizar

1. Guarde uma cópia de cada projeto. Em **Dados**, baixe também o backup completo.
2. Extraia o ZIP, execute **Instalar-MirandaARQ.exe** e escolha **Instalar ou atualizar**. Se já existir um banco, o instalador guarda uma cópia .bak.
3. Abra **MirandaARQ Studio 2** pelo menu Iniciar. Para remover, reabra o instalador. Os dados e o perfil local permanecem no computador.

Leia [como validar a compilação](../docs/VALIDACAO.md) e os limites dos testes antes de distribuir seu pacote.
