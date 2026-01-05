# 📋 Hướng Dẫn Sử Dụng Scripts Database

## 🚀 Các Script Có Sẵn

### 1. **import.bat** - Import Database vào XAMPP
- **Mô tả**: Tự động import database `truong_dinh_shop` vào MySQL
- **Cách dùng**: Double-click file `import.bat` hoặc chạy trong terminal
- **Yêu cầu**: XAMPP đã được cài đặt và MySQL đã start

### 2. **view_database.js** - Xem Thông Tin Database
- **Mô tả**: Hiển thị thống kê và chi tiết database từ command line
- **Cách dùng**: 
  ```bash
  npm run view-db
  ```
  hoặc
  ```bash
  node database/view_database.js
  ```
- **Hiển thị**:
  - Số lượng records trong mỗi bảng
  - Danh sách users, categories, authors, books
  - Thống kê tổng quan

### 3. **view_database.bat** - Quick View (Windows)
- **Mô tả**: Script batch để chạy view database nhanh
- **Cách dùng**: Double-click file `view_database.bat`

## 📊 Kết Quả Mẫu

Khi chạy `npm run view-db`, bạn sẽ thấy:

```
📊 THÔNG TIN DATABASE: truong_dinh_shop
👤 Người dùng: 1 bản ghi
📁 Danh mục: 22 bản ghi
✍️  Tác giả: 8 bản ghi
🏢 Nhà xuất bản: 10 bản ghi
📚 Sách: 16 bản ghi
...
```

## 🔧 Troubleshooting

### Lỗi: "Cannot connect to MySQL"
- ✅ Kiểm tra XAMPP đã start MySQL chưa
- ✅ Kiểm tra MySQL đang chạy trong XAMPP Control Panel

### Lỗi: "Database not found"
- ✅ Chạy lại script `import.bat` để import database

### Lỗi: "Module not found"
- ✅ Chạy `npm install` để cài đặt dependencies

## 💡 Tips

- Chạy `npm run view-db` bất cứ lúc nào để kiểm tra database
- Script này rất hữu ích để debug và kiểm tra dữ liệu
- Có thể mở rộng script để thêm các query tùy chỉnh

