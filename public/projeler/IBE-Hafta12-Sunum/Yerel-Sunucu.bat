@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Yerel sunucu baslatiliyor: http://localhost:8888
echo (Node.js gerekir. Kapatmak icin Ctrl+C)
call npx --yes netlify-cli dev
pause
