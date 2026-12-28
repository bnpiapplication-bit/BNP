@echo off
title BNP Interiors - Strapi Backend (Development Mode)
echo ========================================================
echo   BNP Interiors Strapi Backend - Dev Mode (Port 1337)
echo ========================================================
echo.
cd /d "%~dp0backend"
echo Launching Strapi Admin in your browser...
start http://localhost:1337/admin
echo.
echo Starting backend in development mode with auto-reload...
npm run develop
pause
