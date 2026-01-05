const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Lấy tất cả tác giả
router.get('/', async (req, res) => {
  try {
    const [authors] = await db.query('SELECT * FROM authors ORDER BY name');
    res.json(authors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Thêm tác giả
router.post('/', async (req, res) => {
  try {
    const { name } = req.body;
    const [result] = await db.query('INSERT INTO authors (name) VALUES (?)', [name]);
    res.json({ id: result.insertId, message: 'Thêm tác giả thành công!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Xóa tác giả
router.delete('/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM authors WHERE id = ?', [req.params.id]);
    res.json({ message: 'Xóa tác giả thành công!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

