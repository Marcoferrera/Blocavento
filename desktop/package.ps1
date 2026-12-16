& C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe /nologo /codepage:65001 /target:winexe /win32icon:arq.ico /resource:dist\MirandaARQ.exe,studio /out:Instalar-MirandaARQ.exe Setup.cs
if ($LASTEXITCODE -ne 0) {throw 'build'}
$p=Start-Process .\Instalar-MirandaARQ.exe -ArgumentList '--teste' -WindowStyle Hidden -Wait -PassThru
if ($p.ExitCode -ne 0) {throw $p.ExitCode}
'Setup OK'
