@echo off
title BNP Interiors - Strapi Backend Server
echo ========================================================
echo   BNP Interiors Strapi Backend (Port 1337)
echo ========================================================
echo.
cd /d "%~dp0backend"
echo Launching Strapi Admin in your browser...
start http://localhost:1337/admin
echo.
echo Starting backend server...
npm run start
pause
