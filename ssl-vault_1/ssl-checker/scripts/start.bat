@echo off
echo.
echo  ===================================
echo   SSL Vault - Certificate Inspector
echo  ===================================
echo.

where node >nul 2>&1
if %errorlevel% neq 0 (
    echo  ERROR: Node.js not found.
    echo  Install from: https://nodejs.org
    pause
    exit /b 1
)

echo  [1/2] Installing backend dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo  ERROR: npm install failed.
    pause
    exit /b 1
)

echo.
echo  [2/2] Starting API server on http://localhost:3001
echo.
start "SSL Vault API" cmd /k "node server.js"

cd ..
timeout /t 2 >nul

echo  Opening frontend in browser...
start "" "%~dp0frontend\index.html"

echo.
echo  SSL Vault is running!
echo    API:      http://localhost:3001
echo    Frontend: frontend/index.html
echo.
echo  Close the "SSL Vault API" window to stop the server.
pause
