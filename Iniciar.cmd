@echo off
cd /d "%~dp0"
where py >nul 2>&1
if errorlevel 1 (
  python servidor.py
) else (
  py -3 servidor.py
)
if errorlevel 1 (
  echo Verifique se o Python 3.10 ou superior esta instalado.
  pause
)
