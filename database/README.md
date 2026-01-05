# Hướng Dẫn Setup Database XAMPP

## Bước 1: Cài đặt XAMPP

1. Tải XAMPP từ: https://www.apachefriends.org/
2. Cài đặt XAMPP (chọn MySQL và phpMyAdmin)
3. Khởi động XAMPP Control Panel
4. Start Apache và MySQL

## Bước 2: Tạo Database

### Cách 1: Sử dụng phpMyAdmin (Dễ nhất)

1. Mở trình duyệt và truy cập: `http://localhost/phpmyadmin`
2. Click tab "SQL"
3. Copy toàn bộ nội dung file `schema.sql`
4. Paste vào ô SQL và click "Go"
5. Database sẽ được tạo tự động với tất cả tables và dữ liệu mẫu

### Cách 2: Sử dụng MySQL Command Line

1. Mở Command Prompt hoặc Terminal
2. Vào thư mục MySQL trong XAMPP:
   ```bash
   cd C:\xampp\mysql\bin
   ```
3. Chạy MySQL:
   ```bash
   mysql -u root
   ```
4. Chạy file SQL:
   ```sql
   source C:\COSONGANH\database\schema.sql
   ```

## Bước 3: Kiểm tra Database

1. Vào phpMyAdmin: `http://localhost/phpmyadmin`
2. Chọn database `truong_dinh_shop` ở sidebar trái
3. Kiểm tra các bảng đã được tạo:
   - users
   - categories
   - authors
   - publishers
   - books
   - cart
   - cart_items
   - orders
   - order_items

## Bước 4: Cấu hình kết nối

Mở file `server/config/database.js` và kiểm tra:

```javascript
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '', // Mặc định XAMPP không có password
  database: 'truong_dinh_shop',
  ...
};
```

Nếu bạn đã đặt password cho MySQL, hãy cập nhật trong file này.

## Bước 5: Chạy Backend Server

1. Cài đặt dependencies:
   ```bash
   npm install express mysql2 cors
   ```

2. Chạy server:
   ```bash
   node server/server.js
   ```

3. Server sẽ chạy tại: `http://localhost:5000`

## API Endpoints

- `GET /api/books` - Lấy tất cả sách
- `GET /api/books/:id` - Lấy sách theo ID
- `POST /api/books` - Thêm sách mới
- `PUT /api/books/:id` - Cập nhật sách
- `DELETE /api/books/:id` - Xóa sách
- `GET /api/categories` - Lấy tất cả danh mục
- `POST /api/categories` - Thêm danh mục
- `GET /api/authors` - Lấy tất cả tác giả
- `POST /api/authors` - Thêm tác giả
- `GET /api/publishers` - Lấy tất cả NXB
- `POST /api/publishers` - Thêm NXB
- `POST /api/users/login` - Đăng nhập
- `POST /api/users/register` - Đăng ký

## Lưu ý

- Đảm bảo XAMPP đang chạy trước khi start backend server
- Database mặc định không có password (root user)
- Nếu có lỗi kết nối, kiểm tra MySQL đã start chưa
- Port mặc định của MySQL là 3306

