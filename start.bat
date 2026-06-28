@echo off
echo.
echo  ╔═══════════════════════════════════════╗
echo  ║       Ocean Health Atlas              ║
echo  ║   Starting local server on :3000      ║
echo  ╚═══════════════════════════════════════╝
echo.
echo  Browser will open automatically.
echo  Press Ctrl+C to stop the server.
echo.
powershell -ExecutionPolicy Bypass -File "%~dp0server.ps1"
pause
