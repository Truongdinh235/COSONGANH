# 🗄️ Hướng Dẫn Setup Database XAMPP

## 📋 Yêu Cầu

- XAMPP đã được cài đặt
- MySQL đã được start trong XAMPP Control Panel

## 🚀 Các Bước Setup

### Bước 1: Khởi động XAMPP

1. Mở **XAMPP Control Panel**
2. Click **Start** cho **Apache** và **MySQL**
3. Đảm bảo cả hai đều hiển thị màu xanh (đang chạy)

### Bước 2: Tạo Database

#### Phương pháp 1: Sử dụng phpMyAdmin (Khuyên dùng)

1. Mở trình duyệt và truy cập: **http://localhost/phpmyadmin**
2. Click tab **"SQL"** ở trên cùng
3. Mở file `database/schema.sql` trong project
4. Copy **TOÀN BỘ** nội dung file
5. Paste vào ô SQL trong phpMyAdmin
6. Click nút **"Go"** hoặc **"Thực thi"**
7. Đợi thông báo thành công

#### Phương pháp 2: Import File SQL

1. Vào phpMyAdmin: **http://localhost/phpmyadmin**
2. Click tab **"Import"**
3. Click **"Choose File"** và chọn file `database/schema.sql`
4. Click **"Go"**
5. Đợi import hoàn tất

### Bước 3: Kiểm Tra

1. Vào phpMyAdmin
2. Ở sidebar trái, bạn sẽ thấy database **`truong_dinh_shop`**
3. Click vào database đó
4. Kiểm tra các bảng:
   - ✅ users
   - ✅ categories
   - ✅ authors
   - ✅ publishers
   - ✅ books
   - ✅ cart
   - ✅ cart_items
   - ✅ orders
   - ✅ order_items

### Bước 4: Cài Đặt Backend Server

1. Mở Terminal/Command Prompt trong thư mục project
2. Cài đặt dependencies:
   ```bash
   npm install express mysql2 cors
   ```

3. Chạy server:
   ```bash
   node server/server.js
   ```

4. Bạn sẽ thấy thông báo:
   ```
   ✅ Kết nối database thành công!
   🚀 Server đang chạy tại http://localhost:5000
   ```

## 🔧 Cấu Hình

### Thay đổi Password MySQL

Nếu bạn đã đặt password cho MySQL, sửa file `server/config/database.js`:

```javascript
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: 'your_password_here', // Thay đổi ở đây
  database: 'truong_dinh_shop',
  ...
};
```

### Thay đổi Port

Mặc định server chạy ở port 5000. Để thay đổi, sửa file `server/server.js`:

```javascript
const PORT = process.env.PORT || 5000; // Thay đổi số port ở đây
```

## 🧪 Test API

Sau khi server chạy, bạn có thể test bằng cách:

1. Mở trình duyệt: **http://localhost:5000/api/health**
   - Sẽ thấy: `{"status":"OK","message":"Server đang chạy!"}`

2. Test lấy sách: **http://localhost:5000/api/books**
   - Sẽ thấy danh sách sách dạng JSON

## 📝 Tài Khoản Admin Mặc Định

Sau khi import database, bạn có thể đăng nhập với:

- **Email:** admin@truongdinhshop.com
- **Password:** admin123

## ⚠️ Lưu Ý Quan Trọng

1. **Luôn start MySQL trước** khi chạy backend server
2. **Không xóa database** khi đang có dữ liệu quan trọng
3. **Backup database** thường xuyên bằng phpMyAdmin (tab Export)
4. Nếu gặp lỗi "Access denied", kiểm tra password MySQL

## 🆘 Xử Lý Lỗi

### Lỗi: "Cannot connect to MySQL"
- ✅ Kiểm tra MySQL đã start trong XAMPP chưa
- ✅ Kiểm tra port 3306 có bị chiếm không

### Lỗi: "Unknown database"
- ✅ Chạy lại file `schema.sql` để tạo database

### Lỗi: "Access denied for user"
- ✅ Kiểm tra username và password trong `database.js`

## 📞 Hỗ Trợ

Nếu gặp vấn đề, kiểm tra:
1. XAMPP Control Panel - MySQL đang chạy
2. phpMyAdmin có mở được không
3. Console log của server có báo lỗi gì không

