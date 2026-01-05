# 📚 Hệ Thống Bán Sách - React.js

Hệ thống bán sách trực tuyến được xây dựng bằng React.js với giao diện hiện đại và đầy đủ tính năng.

## ✨ Tính năng

- 🏠 **Trang chủ**: Hiển thị danh sách sách với giao diện card đẹp mắt
- 🔍 **Tìm kiếm**: Tìm kiếm sách theo tên hoặc tác giả
- 📂 **Lọc theo danh mục**: Lọc sách theo các danh mục khác nhau
- 📖 **Chi tiết sách**: Xem thông tin chi tiết về từng cuốn sách
- 🛒 **Giỏ hàng**: Thêm sách vào giỏ hàng, cập nhật số lượng, xóa sản phẩm
- 💰 **Tính tổng tiền**: Tự động tính tổng giá trị đơn hàng
- 📱 **Responsive**: Giao diện tối ưu cho mọi thiết bị

## 🚀 Cài đặt và Chạy

### Yêu cầu
- Node.js (phiên bản 14 trở lên)
- npm hoặc yarn

### Các bước cài đặt

1. **Cài đặt dependencies:**
```bash
npm install
```

2. **Chạy ứng dụng:**
```bash
npm start
```

Ứng dụng sẽ chạy tại [http://localhost:3000](http://localhost:3000)

3. **Build cho production:**
```bash
npm run build
```

## 📁 Cấu trúc dự án

```
src/
├── components/          # Các component tái sử dụng
│   ├── Header.js       # Header với navigation
│   ├── BookCard.js     # Card hiển thị sách
│   └── ...
├── pages/              # Các trang chính
│   ├── Home.js         # Trang chủ
│   ├── BookDetail.js   # Trang chi tiết sách
│   └── Cart.js         # Trang giỏ hàng
├── context/            # Context API cho state management
│   └── BookContext.js  # Quản lý state sách và giỏ hàng
├── App.js              # Component chính
└── index.js            # Entry point
```

## 🛠️ Công nghệ sử dụng

- **React 18**: Thư viện UI
- **React Router DOM 6**: Điều hướng trang
- **Context API**: Quản lý state (sách, giỏ hàng)
- **CSS3**: Styling với gradient và animations

## 📝 Các tính năng chi tiết

### Trang chủ
- Hiển thị grid các sách
- Tìm kiếm theo tên sách hoặc tác giả
- Lọc theo danh mục
- Hiển thị số lượng kết quả

### Chi tiết sách
- Hiển thị đầy đủ thông tin sách
- Thêm vào giỏ hàng
- Kiểm tra tình trạng tồn kho

### Giỏ hàng
- Xem danh sách sách đã thêm
- Tăng/giảm số lượng
- Xóa sản phẩm
- Tính tổng tiền tự động
- Thanh toán (demo)

## 🎨 Giao diện

- Gradient màu tím/xanh cho header và buttons
- Card design với hover effects
- Responsive design cho mobile và desktop
- Smooth animations và transitions

## 📦 Dữ liệu mẫu

Hệ thống đi kèm với 6 cuốn sách mẫu thuộc các danh mục:
- Văn học
- Kỹ năng sống
- Lịch sử
- Giáo dục
- Tài chính
- Phát triển bản thân

## 🔮 Mở rộng trong tương lai

- Kết nối với backend API
- Xác thực người dùng
- Lịch sử đơn hàng
- Đánh giá và bình luận sách
- Thanh toán trực tuyến
- Quản lý sách (admin)

## 👨‍💻 Tác giả

Hệ thống được xây dựng để học tập và phát triển kỹ năng React.js

## 📄 License

MIT License

Truy cập trực tiếp
Mở trình duyệt
Truy cập: http://localhost:3000/database
Trang Database Diagram sẽ hiển thị
npm start