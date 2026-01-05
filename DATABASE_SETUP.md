# 🗄️ Hướng Dẫn Tích Hợp Database XAMPP

## 📋 Yêu Cầu

- ✅ XAMPP đã được cài đặt
- ✅ Node.js đã được cài đặt
- ✅ MySQL trong XAMPP đang chạy

## 🚀 Các Bước Setup

### Bước 1: Khởi động XAMPP

1. Mở **XAMPP Control Panel**
2. Click **Start** cho **Apache** và **MySQL**
3. Đảm bảo cả hai đều hiển thị màu xanh (đang chạy)

### Bước 2: Tạo Database

#### Cách 1: Sử dụng phpMyAdmin (Khuyên dùng)

1. Mở trình duyệt: **http://localhost/phpmyadmin**
2. Click tab **"SQL"** ở trên cùng
3. Mở file `database/schema.sql` trong project
4. Copy **TOÀN BỘ** nội dung file
5. Paste vào ô SQL trong phpMyAdmin
6. Click nút **"Go"** hoặc **"Thực thi"**
7. Đợi thông báo thành công ✅

#### Cách 2: Import File SQL

1. Vào phpMyAdmin: **http://localhost/phpmyadmin**
2. Click tab **"Import"**
3. Click **"Choose File"** và chọn file `database/schema.sql`
4. Click **"Go"**
5. Đợi import hoàn tất

### Bước 3: Kiểm Tra Database

1. Vào phpMyAdmin
2. Ở sidebar trái, bạn sẽ thấy database **`truong_dinh_shop`**
3. Click vào database đó
4. Kiểm tra các bảng đã được tạo:
   - ✅ users
   - ✅ categories
   - ✅ authors
   - ✅ publishers
   - ✅ books
   - ✅ cart
   - ✅ cart_items
   - ✅ orders
   - ✅ order_items

### Bước 4: Cài Đặt Backend Dependencies

Mở Terminal trong thư mục project và chạy:

```bash
npm install express mysql2 cors
```

### Bước 5: Chạy Backend Server

Trong Terminal, chạy:

```bash
npm run server
```

Hoặc:

```bash
node server/server.js
```

Bạn sẽ thấy:
```
✅ Kết nối database thành công!
🚀 Server đang chạy tại http://localhost:5000
```

### Bước 6: Test API

Mở trình duyệt và truy cập:
- **http://localhost:5000/api/health** - Kiểm tra server
- **http://localhost:5000/api/books** - Xem danh sách sách

## 📁 Cấu Trúc Database

### Các Bảng Chính:

1. **users** - Thông tin người dùng
2. **categories** - Danh mục sách
3. **authors** - Tác giả
4. **publishers** - Nhà xuất bản
5. **books** - Sách
6. **cart** - Giỏ hàng
7. **cart_items** - Chi tiết giỏ hàng
8. **orders** - Đơn hàng
9. **order_items** - Chi tiết đơn hàng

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

### Thay đổi Port Server

Mặc định server chạy ở port 5000. Để thay đổi, sửa file `server/server.js`:

```javascript
const PORT = process.env.PORT || 5000; // Thay đổi số port
```

## 📡 API Endpoints

### Books
- `GET /api/books` - Lấy tất cả sách
- `GET /api/books/:id` - Lấy sách theo ID
- `POST /api/books` - Thêm sách mới
- `PUT /api/books/:id` - Cập nhật sách
- `DELETE /api/books/:id` - Xóa sách

### Categories
- `GET /api/categories` - Lấy tất cả danh mục
- `POST /api/categories` - Thêm danh mục
- `DELETE /api/categories/:id` - Xóa danh mục

### Authors
- `GET /api/authors` - Lấy tất cả tác giả
- `POST /api/authors` - Thêm tác giả
- `DELETE /api/authors/:id` - Xóa tác giả

### Publishers
- `GET /api/publishers` - Lấy tất cả NXB
- `POST /api/publishers` - Thêm NXB
- `DELETE /api/publishers/:id` - Xóa NXB

### Users
- `POST /api/users/login` - Đăng nhập
- `POST /api/users/register` - Đăng ký

## 🔐 Tài Khoản Admin Mặc Định

Sau khi import database:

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
- ✅ Kiểm tra password trong `server/config/database.js`

### Lỗi: "Unknown database"
- ✅ Chạy lại file `database/schema.sql` để tạo database

### Lỗi: "Access denied for user"
- ✅ Kiểm tra username và password trong `database.js`
- ✅ Mặc định XAMPP: user = `root`, password = `` (rỗng)

## 📝 Next Steps

Sau khi setup xong database và backend:

1. Backend server đang chạy tại `http://localhost:5000`
2. Frontend React đang chạy tại `http://localhost:3000`
3. Bạn có thể tích hợp API vào React app để thay thế localStorage

## 🔄 Tích Hợp Vào React

Để sử dụng API thay vì localStorage, bạn cần:

1. Tạo service file để gọi API
2. Cập nhật BookContext để fetch từ API
3. Cập nhật AuthContext để đăng nhập/đăng ký qua API

Bạn có muốn tôi tạo các file này không?

