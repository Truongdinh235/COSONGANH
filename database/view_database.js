const mysql = require('mysql2/promise');

// Cấu hình kết nối
const config = {
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'truong_dinh_shop'
};

async function viewDatabase() {
  let connection;
  
  try {
    console.log('🔌 Đang kết nối tới database...\n');
    connection = await mysql.createConnection(config);
    
    console.log('✅ Kết nối thành công!\n');
    console.log('='.repeat(60));
    console.log('📊 THÔNG TIN DATABASE: truong_dinh_shop');
    console.log('='.repeat(60));
    console.log('');
    
    // Đếm số lượng records trong mỗi bảng
    const tables = [
      { name: 'users', label: '👤 Người dùng' },
      { name: 'categories', label: '📁 Danh mục' },
      { name: 'authors', label: '✍️  Tác giả' },
      { name: 'publishers', label: '🏢 Nhà xuất bản' },
      { name: 'books', label: '📚 Sách' },
      { name: 'cart', label: '🛒 Giỏ hàng' },
      { name: 'cart_items', label: '🛍️  Mục giỏ hàng' },
      { name: 'orders', label: '📦 Đơn hàng' },
      { name: 'order_items', label: '📋 Chi tiết đơn hàng' }
    ];
    
    for (const table of tables) {
      try {
        const [rows] = await connection.execute(`SELECT COUNT(*) as count FROM ${table.name}`);
        const count = rows[0].count;
        console.log(`${table.label.padEnd(25)} : ${count} bản ghi`);
      } catch (err) {
        console.log(`${table.label.padEnd(25)} : ❌ Lỗi`);
      }
    }
    
    console.log('');
    console.log('='.repeat(60));
    console.log('📋 CHI TIẾT MỘT SỐ BẢNG');
    console.log('='.repeat(60));
    console.log('');
    
    // Hiển thị danh sách users
    console.log('👤 USERS:');
    const [users] = await connection.execute('SELECT id, email, name, role FROM users LIMIT 5');
    users.forEach(user => {
      console.log(`   - ID: ${user.id} | Email: ${user.email} | Tên: ${user.name} | Role: ${user.role}`);
    });
    console.log('');
    
    // Hiển thị danh sách categories
    console.log('📁 CATEGORIES:');
    const [categories] = await connection.execute('SELECT id, name, icon FROM categories LIMIT 10');
    categories.forEach(cat => {
      console.log(`   - ID: ${cat.id} | Tên: ${cat.name} | Icon: ${cat.icon || 'N/A'}`);
    });
    console.log('');
    
    // Hiển thị danh sách authors
    console.log('✍️  AUTHORS:');
    const [authors] = await connection.execute('SELECT id, name FROM authors LIMIT 10');
    authors.forEach(author => {
      console.log(`   - ID: ${author.id} | Tên: ${author.name}`);
    });
    console.log('');
    
    // Hiển thị danh sách books
    console.log('📚 BOOKS (5 cuốn đầu tiên):');
    const [books] = await connection.execute(`
      SELECT b.id, b.title, b.author, b.price, b.sale_price, c.name as category 
      FROM books b 
      LEFT JOIN categories c ON b.category_id = c.id 
      LIMIT 5
    `);
    books.forEach(book => {
      const price = book.sale_price ? `~~${book.price}~~ ${book.sale_price}đ` : `${book.price}đ`;
      console.log(`   - ID: ${book.id} | ${book.title}`);
      console.log(`     Tác giả: ${book.author} | Danh mục: ${book.category || 'N/A'}`);
      console.log(`     Giá: ${price}`);
      console.log('');
    });
    
    // Thống kê tổng quan
    console.log('='.repeat(60));
    console.log('📈 THỐNG KÊ');
    console.log('='.repeat(60));
    
    const [stats] = await connection.execute(`
      SELECT 
        (SELECT COUNT(*) FROM books) as total_books,
        (SELECT COUNT(*) FROM categories) as total_categories,
        (SELECT COUNT(*) FROM authors) as total_authors,
        (SELECT COUNT(*) FROM publishers) as total_publishers,
        (SELECT COUNT(*) FROM users) as total_users,
        (SELECT AVG(price) FROM books) as avg_price
    `);
    
    const stat = stats[0];
    console.log(`📚 Tổng số sách: ${stat.total_books}`);
    console.log(`📁 Tổng số danh mục: ${stat.total_categories}`);
    console.log(`✍️  Tổng số tác giả: ${stat.total_authors}`);
    console.log(`🏢 Tổng số NXB: ${stat.total_publishers}`);
    console.log(`👤 Tổng số người dùng: ${stat.total_users}`);
    console.log(`💰 Giá trung bình: ${Math.round(stat.avg_price || 0).toLocaleString('vi-VN')}đ`);
    
    console.log('');
    console.log('='.repeat(60));
    console.log('✅ Hoàn thành!');
    console.log('='.repeat(60));
    
  } catch (err) {
    console.error('❌ Lỗi:', err.message);
    console.log('');
    console.log('💡 Hãy đảm bảo:');
    console.log('   1. XAMPP đã được khởi động');
    console.log('   2. MySQL đã start trong XAMPP Control Panel');
    console.log('   3. Database đã được import thành công');
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

// Chạy script
viewDatabase();

