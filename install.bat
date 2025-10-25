@echo off
echo ================================================
echo   MindLink - Quick Installation Script
echo ================================================
echo.

echo [1/4] Installing Frontend Dependencies...
cd frontend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Frontend installation failed!
    pause
    exit /b 1
)
echo Frontend dependencies installed successfully!
echo.

echo [2/4] Installing Backend Dependencies...
cd ..\backend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Backend installation failed!
    pause
    exit /b 1
)
echo Backend dependencies installed successfully!
echo.

echo [3/4] Checking for .env files...
cd ..\frontend
if not exist .env (
    echo WARNING: Frontend .env file not found!
    echo Please copy .env.example to .env and fill in your Firebase credentials
    echo.
)

cd ..\backend
if not exist .env (
    echo WARNING: Backend .env file not found!
    echo Please copy .env.example to .env
    echo.
)

echo [4/4] Installation Complete!
echo.
echo ================================================
echo   Next Steps:
echo ================================================
echo.
echo 1. Create a Firebase project at https://console.firebase.google.com
echo 2. Copy .env.example to .env in both frontend and backend folders
echo 3. Fill in your Firebase credentials in the .env files
echo 4. Run 'npm run dev' in both frontend and backend folders
echo.
echo For detailed setup instructions, see QUICKSTART.md
echo.
echo ================================================
pause
