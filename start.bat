@echo off
color 0E
echo ===================================================
echo     SimsekStok Sistemi Baslatiliyor...
echo ===================================================

echo [1/2] Sunucu (API) baslatiliyor...
start cmd /k "cd server && npm run dev"

timeout /t 3 >nul

echo [2/2] Istemci (Frontend) baslatiliyor...
start cmd /k "cd client && npm run dev"

echo.
echo Sistem basariyla baslatildi.
echo Frontend: http://localhost:5173
echo Backend:  http://localhost:4000
echo.
pause
