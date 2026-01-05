const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Đăng ký
router.post('/register', async (req, res) => {
  try {
    const { email, password, name } = req.body;
    
    // Kiểm tra email đã tồn tại
    const [existing] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(400).json({ error: 'Email này đã được sử dụng' });
    }
    
    const [result] = await db.query(
      'INSERT INTO users (email, password, name, role) VALUES (?, ?, ?, ?)',
      [email, password, name, 'user']
    );
    
    res.json({ id: result.insertId, message: 'Đăng ký thành công!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Đăng nhập
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const [users] = await db.query('SELECT * FROM users WHERE email = ? AND password = ?', [email, password]);
    
    if (users.length === 0) {
      return res.status(401).json({ error: 'Email hoặc mật khẩu không đúng' });
    }
    
    const user = users[0];
    delete user.password; // Không trả về password
    res.json({ user, message: 'Đăng nhập thành công!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

