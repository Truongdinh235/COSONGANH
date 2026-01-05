# PowerShell Script to Import Database to XAMPP
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   IMPORT DATABASE VAO XAMPP" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# XAMPP default path
$XAMPP_PATH = "C:\xampp"

# Check if XAMPP exists
if (-not (Test-Path "$XAMPP_PATH\mysql\bin\mysql.exe")) {
    Write-Host "[ERROR] Khong tim thay XAMPP tai: $XAMPP_PATH" -ForegroundColor Red
    Write-Host "Vui long kiem tra duong dan XAMPP cua ban!" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Neu XAMPP cua ban o vi tri khac, vui long:" -ForegroundColor Yellow
    Write-Host "1. Mo file nay bang Notepad" -ForegroundColor Yellow
    Write-Host "2. Sua dong: XAMPP_PATH = 'C:\xampp'" -ForegroundColor Yellow
    Write-Host "3. Thay bang duong dan XAMPP cua ban" -ForegroundColor Yellow
    Read-Host "Nhan Enter de thoat"
    exit 1
}

Write-Host "[1/3] Dang ket noi toi MySQL..." -ForegroundColor Yellow

# Get SQL file path
$SCRIPT_DIR = Split-Path -Parent $MyInvocation.MyCommand.Path
$SQL_FILE = Join-Path $SCRIPT_DIR "schema.sql"

# Check if SQL file exists
if (-not (Test-Path $SQL_FILE)) {
    Write-Host "[ERROR] Khong tim thay file: $SQL_FILE" -ForegroundColor Red
    Read-Host "Nhan Enter de thoat"
    exit 1
}

# Create database
Write-Host "[2/3] Dang tao database..." -ForegroundColor Yellow
& "$XAMPP_PATH\mysql\bin\mysql.exe" -u root -e "CREATE DATABASE IF NOT EXISTS truong_dinh_shop CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

if ($LASTEXITCODE -ne 0) {
    Write-Host "[ERROR] Khong the tao database!" -ForegroundColor Red
    Write-Host "Vui long kiem tra MySQL da start chua trong XAMPP Control Panel" -ForegroundColor Yellow
    Read-Host "Nhan Enter de thoat"
    exit 1
}

# Import data
Write-Host "[3/3] Dang import du lieu..." -ForegroundColor Yellow
Get-Content $SQL_FILE -Raw | & "$XAMPP_PATH\mysql\bin\mysql.exe" -u root truong_dinh_shop

if ($LASTEXITCODE -ne 0) {
    Write-Host "[ERROR] Khong the import du lieu!" -ForegroundColor Red
    Write-Host "Vui long kiem tra lai file SQL va MySQL connection" -ForegroundColor Yellow
    Read-Host "Nhan Enter de thoat"
    exit 1
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "   DATABASE DA DUOC IMPORT THANH CONG!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Database: truong_dinh_shop" -ForegroundColor Cyan
Write-Host "User: root" -ForegroundColor Cyan
Write-Host "Password: (trong)" -ForegroundColor Cyan
Write-Host ""
Write-Host "Ban co the kiem tra tai: http://localhost/phpmyadmin" -ForegroundColor Yellow
Write-Host ""
Read-Host "Nhan Enter de thoat"
