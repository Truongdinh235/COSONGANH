# 📥 Hướng Dẫn Import Database vào XAMPP

## 🚀 Cách 1: Sử dụng Script Tự Động (Khuyên dùng)

### Windows PowerShell:

1. **Mở PowerShell** (Run as Administrator - tùy chọn)
2. **Chạy lệnh:**
   ```powershell
   cd C:\COSONGANH\database
   .\import_database.ps1
   ```

3. **Nếu gặp lỗi "execution policy":**
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```
   Sau đó chạy lại script

### Windows Batch File:

1. **Double-click** file `import_database.bat` trong thư mục `database`
2. Script sẽ tự động import database

## 🖱️ Cách 2: Sử dụng phpMyAdmin (Thủ công)

### Bước 1: Khởi động XAMPP

1. Mở **XAMPP Control Panel**
2. Click **Start** cho **MySQL** (và Apache nếu cần)
3. Đợi MySQL chuyển sang màu xanh

### Bước 2: Mở phpMyAdmin

1. Mở trình duyệt
2. Truy cập: **http://localhost/phpmyadmin**

### Bước 3: Import Database

#### Phương pháp A: Chạy SQL trực tiếp

1. Click tab **"SQL"** ở trên cùng
2. Mở file `database/schema.sql` bằng Notepad
3. **Copy TOÀN BỘ** nội dung (Ctrl+A, Ctrl+C)
4. **Paste** vào ô SQL trong phpMyAdmin (Ctrl+V)
5. Click nút **"Go"** hoặc **"Thực thi"**
6. Đợi thông báo thành công ✅

#### Phương pháp B: Import File

1. Click tab **"Import"** ở trên cùng
2. Click nút **"Choose File"** hoặc **"Chọn tệp"**
3. Chọn file `database/schema.sql`
4. Click nút **"Go"** hoặc **"Thực thi"**
5. Đợi import hoàn tất

### Bước 4: Kiểm Tra

1. Ở sidebar trái, tìm database **`truong_dinh_shop`**
2. Click vào database đó
3. Kiểm tra các bảng:
   - ✅ users (1 user admin)
   - ✅ categories (11 danh mục)
   - ✅ authors (8 tác giả)
   - ✅ publishers (5 NXB)
   - ✅ books (8 cuốn sách)

## 🔧 Cách 3: Sử dụng MySQL Command Line

1. Mở **Command Prompt** hoặc **PowerShell**
2. Vào thư mục MySQL:
   ```bash
   cd C:\xampp\mysql\bin
   ```
3. Chạy MySQL:
   ```bash
   mysql.exe -u root
   ```
4. Chạy lệnh:
   ```sql
   source C:\COSONGANH\database\schema.sql
   ```
5. Hoặc:
   ```bash
   mysql.exe -u root < C:\COSONGANH\database\schema.sql
   ```

## ✅ Kiểm Tra Thành Công

Sau khi import, bạn sẽ thấy:

1. **Database `truong_dinh_shop`** xuất hiện trong phpMyAdmin
2. **9 bảng** được tạo thành công
3. **Dữ liệu mẫu** đã được insert:
   - 1 user admin
   - 11 categories
   - 8 authors
   - 5 publishers
   - 8 books

## 🆘 Xử Lý Lỗi

### Lỗi: "Cannot connect to MySQL"
- ✅ Kiểm tra MySQL đã **Start** trong XAMPP Control Panel chưa
- ✅ Đợi MySQL chuyển sang màu **xanh**

### Lỗi: "Access denied for user 'root'"
- ✅ Kiểm tra password MySQL (mặc định XAMPP là trống)
- ✅ Nếu có password, sửa trong script hoặc dùng:
  ```bash
  mysql.exe -u root -p
  ```

### Lỗi: "Unknown database"
- ✅ Chạy lại script import
- ✅ Hoặc tạo database thủ công trước:
  ```sql
  CREATE DATABASE truong_dinh_shop;
  ```

### Lỗi: "File not found"
- ✅ Kiểm tra file `schema.sql` có trong thư mục `database` không
- ✅ Kiểm tra đường dẫn trong script

## 📝 Lưu Ý

- **Luôn start MySQL** trước khi import
- **Không import 2 lần** nếu không muốn duplicate data
- **Backup database** trước khi import (nếu đã có dữ liệu)
- Script sẽ tự động tạo database nếu chưa có
