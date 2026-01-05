@echo off
chcp 65001 >nul
echo ========================================
echo    IMPORT DATABASE VAO XAMPP
echo ========================================
echo.

set XAMPP_PATH=C:\xampp
set SQL_FILE=%~dp0schema.sql

if not exist "%XAMPP_PATH%\mysql\bin\mysql.exe" (
    echo [ERROR] Khong tim thay XAMPP tai: %XAMPP_PATH%
    echo Vui long kiem tra duong dan XAMPP cua ban!
    pause
    exit /b 1
)

if not exist "%SQL_FILE%" (
    echo [ERROR] Khong tim thay file: %SQL_FILE%
    pause
    exit /b 1
)

echo [1/3] Dang ket noi toi MySQL...
echo.

echo [2/3] Dang tao database...
"%XAMPP_PATH%\mysql\bin\mysql.exe" -u root -e "CREATE DATABASE IF NOT EXISTS truong_dinh_shop CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Khong the tao database!
    echo Vui long kiem tra MySQL da start chua trong XAMPP Control Panel
    pause
    exit /b 1
)

echo [3/3] Dang import du lieu...
"%XAMPP_PATH%\mysql\bin\mysql.exe" -u root truong_dinh_shop < "%SQL_FILE%"

if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Khong the import du lieu!
    echo Vui long kiem tra lai file SQL va MySQL connection
    pause
    exit /b 1
)

echo.
echo ========================================
echo    DATABASE DA DUOC IMPORT THANH CONG!
echo ========================================
echo.
echo Database: truong_dinh_shop
echo User: root
echo Password: (trong)
echo.
echo Ban co the kiem tra tai: http://localhost/phpmyadmin
echo.
pause

