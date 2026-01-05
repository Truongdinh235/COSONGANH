const mysql = require('mysql2/promise');

// Cấu hình kết nối database
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '', // Mặc định XAMPP không có password
  database: 'truong_dinh_shop',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  charset: 'utf8mb4'
};

// Tạo connection pool
const pool = mysql.createPool(dbConfig);

// Test connection
pool.getConnection()
  .then(connection => {
    console.log('✅ Kết nối database thành công!');
    connection.release();
  })
  .catch(err => {
    console.error('❌ Lỗi kết nối database:', err.message);
    console.log('💡 Hãy đảm bảo XAMPP đã chạy và database đã được tạo!');
  });

module.exports = pool;

