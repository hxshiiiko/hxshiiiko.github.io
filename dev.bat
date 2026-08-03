@echo off
title My Portfolio Dev Server
cd /d "%~dp0"

echo ============================================
echo   My Portfolio - Nuxt Dev Server
echo ============================================
echo.

if not exist node_modules (
    echo Installing dependencies...
    call npm install
    echo.
)

echo Starting dev server...
echo Press Ctrl+C to stop
echo.
call npx nuxt dev
pause
