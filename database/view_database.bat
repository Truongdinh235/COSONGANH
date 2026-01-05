@echo off
chcp 65001 >nul
echo ========================================
echo    XEM THONG TIN DATABASE
echo ========================================
echo.
cd /d %~dp0\..
npm run view-db
echo.
pause

