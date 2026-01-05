-- Database Schema cho Trương Định SHOP
-- Tạo database
CREATE DATABASE IF NOT EXISTS truong_dinh_shop CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE truong_dinh_shop;

-- Bảng Users
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(100) NOT NULL,
    role VARCHAR(20) DEFAULT 'user',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Bảng Categories
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    icon VARCHAR(10),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Bảng Authors
CREATE TABLE IF NOT EXISTS authors (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Bảng Publishers
CREATE TABLE IF NOT EXISTS publishers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Bảng Books
CREATE TABLE IF NOT EXISTS books (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(100) NOT NULL,
    category_id INT,
    publisher_id INT,
    price DECIMAL(10, 2) NOT NULL,
    sale_price DECIMAL(10, 2) NULL,
    image VARCHAR(500),
    description TEXT,
    summary TEXT,
    stock INT DEFAULT 0,
    isbn VARCHAR(50),
    release_date DATE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
    FOREIGN KEY (publisher_id) REFERENCES publishers(id) ON DELETE SET NULL,
    INDEX idx_category (category_id),
    INDEX idx_author (author),
    INDEX idx_release_date (release_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Bảng Cart
CREATE TABLE IF NOT EXISTS cart (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Bảng Cart Items
CREATE TABLE IF NOT EXISTS cart_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cart_id INT NOT NULL,
    book_id INT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    price DECIMAL(10, 2) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cart_id) REFERENCES cart(id) ON DELETE CASCADE,
    FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE,
    INDEX idx_cart (cart_id),
    INDEX idx_book (book_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Bảng Orders
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    total_price DECIMAL(10, 2) NOT NULL,
    status VARCHAR(50) DEFAULT 'pending',
    shipping_address TEXT,
    shipping_method VARCHAR(50),
    payment_method VARCHAR(50),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user (user_id),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Bảng Order Items
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    book_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE,
    INDEX idx_order (order_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert dữ liệu mẫu
-- Admin user
INSERT INTO users (email, password, name, role) VALUES
('admin@truongdinhshop.com', 'admin123', 'Administrator', 'admin')
ON DUPLICATE KEY UPDATE email=email;

-- Categories
INSERT INTO categories (name, icon) VALUES
('Sách Kinh Tế - Kỹ Năng', '💰'),
('Sách Nghệ Thuật Sống - Tâm Lý', '🧘'),
('Sách Văn Học Việt Nam', '📖'),
('Sách Văn học nước ngoài', '🌍'),
('Sách Thiếu Nhi', '👶'),
('Sách Giáo Dục - Gia Đình', '🏫'),
('Sách Lịch Sử', '📜'),
('Sách Văn Hóa - Nghệ Thuật', '🎨'),
('Sách Khoa Học - Triết Học', '🔬'),
('Sách Tâm Linh - Tôn Giáo', '🕉️'),
('Sách Y Học - Thực Dưỡng', '💊')
ON DUPLICATE KEY UPDATE name=name;

-- Authors
INSERT INTO authors (name) VALUES
('Paulo Coelho'),
('Dale Carnegie'),
('Yuval Noah Harari'),
('Adam Khoo'),
('George S. Clason'),
('James Clear'),
('Drikung Chetsang Rinpoche'),
('Joshua Piven')
ON DUPLICATE KEY UPDATE name=name;

-- Publishers
INSERT INTO publishers (name) VALUES
('NXB Trẻ'),
('NXB Hội Nhà Văn'),
('NXB Kim Đồng'),
('NXB Văn Học'),
('NXB Thế Giới')
ON DUPLICATE KEY UPDATE name=name;

-- Books
INSERT INTO books (title, author, category_id, publisher_id, price, sale_price, image, description, summary, stock, isbn, release_date) VALUES
('Nhà Giả Kim', 'Paulo Coelho', 4, 1, 89000, NULL, 'https://via.placeholder.com/300x400?text=Nhà+Giả+Kim', 'Câu chuyện về hành trình tìm kiếm kho báu và ý nghĩa cuộc sống của một cậu bé chăn cừu.', 'Câu chuyện về hành trình tìm kiếm kho báu và ý nghĩa cuộc sống của một cậu bé chăn cừu.', 50, '978-604-1-12345-6', '2024-01-15'),
('Đắc Nhân Tâm', 'Dale Carnegie', 2, 2, 75000, NULL, 'https://via.placeholder.com/300x400?text=Đắc+Nhân+Tâm', 'Cuốn sách kinh điển về nghệ thuật thu phục lòng người và thành công trong cuộc sống.', 'Cuốn sách kinh điển về nghệ thuật thu phục lòng người và thành công trong cuộc sống.', 30, '978-604-1-12346-7', '2024-02-01'),
('Sapiens: Lược Sử Loài Người', 'Yuval Noah Harari', 7, 5, 199000, 179000, 'https://via.placeholder.com/300x400?text=Sapiens', 'Hành trình khám phá lịch sử tiến hóa và phát triển của loài người từ thời cổ đại đến hiện đại.', 'Hành trình khám phá lịch sử tiến hóa và phát triển của loài người từ thời cổ đại đến hiện đại.', 25, '978-604-1-12347-8', '2024-01-20'),
('Tôi Tài Giỏi, Bạn Cũng Thế', 'Adam Khoo', 6, 1, 120000, NULL, 'https://via.placeholder.com/300x400?text=Tôi+Tài+Giỏi', 'Phương pháp học tập hiệu quả và phát triển tư duy để đạt thành công.', 'Phương pháp học tập hiệu quả và phát triển tư duy để đạt thành công.', 40, '978-604-1-12348-9', '2024-02-10'),
('Người Giàu Nhất Thành Babylon', 'George S. Clason', 1, 2, 65000, NULL, 'https://via.placeholder.com/300x400?text=Người+Giàu+Nhất', 'Những nguyên tắc tài chính vĩnh cửu để xây dựng sự giàu có và thịnh vượng.', 'Những nguyên tắc tài chính vĩnh cửu để xây dựng sự giàu có và thịnh vượng.', 35, '978-604-1-12349-0', '2024-01-25'),
('Atomic Habits', 'James Clear', 2, 5, 149000, NULL, 'https://via.placeholder.com/300x400?text=Atomic+Habits', 'Nghệ thuật xây dựng thói quen tốt và loại bỏ thói quen xấu để đạt được mục tiêu.', 'Nghệ thuật xây dựng thói quen tốt và loại bỏ thói quen xấu để đạt được mục tiêu.', 20, '978-604-1-12350-1', '2024-02-05'),
('Đến Từ Giữa Lòng Tây Tạng', 'Drikung Chetsang Rinpoche', 10, 4, 180000, NULL, 'https://via.placeholder.com/300x400?text=Tây+Tạng', 'Tiểu sử Đức Drikung Chetsang Rinpoche, Bậc Thủ Ngôi Dòng Truyền Thừa Drikung Kagyu', 'Tiểu sử Đức Drikung Chetsang Rinpoche, Bậc Thủ Ngôi Dòng Truyền Thừa Drikung Kagyu', 15, '978-604-1-12351-2', '2024-01-30'),
('Cẩm Nang Sinh Tồn', 'Joshua Piven', 9, 5, 95000, NULL, 'https://via.placeholder.com/300x400?text=Cẩm+Nang', 'The Worst-Case Scenario Survival Handbook - Hướng dẫn sống sót trong các tình huống xấu nhất', 'The Worst-Case Scenario Survival Handbook - Hướng dẫn sống sót trong các tình huống xấu nhất', 28, '978-604-1-12352-3', '2024-02-15')
ON DUPLICATE KEY UPDATE title=title;

