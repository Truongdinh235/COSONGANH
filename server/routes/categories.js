const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Lấy tất cả danh mục
router.get('/', async (req, res) => {
  try {
    const [categories] = await db.query('SELECT * FROM categories ORDER BY name');
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Thêm danh mục
router.post('/', async (req, res) => {
  try {
    const { name, icon } = req.body;
    const [result] = await db.query('INSERT INTO categories (name, icon) VALUES (?, ?)', [name, icon]);
    res.json({ id: result.insertId, message: 'Thêm danh mục thành công!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Xóa danh mục
router.delete('/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM categories WHERE id = ?', [req.params.id]);
    res.json({ message: 'Xóa danh mục thành công!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

