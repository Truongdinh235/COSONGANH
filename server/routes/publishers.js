const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Lấy tất cả nhà xuất bản
router.get('/', async (req, res) => {
  try {
    const [publishers] = await db.query('SELECT * FROM publishers ORDER BY name');
    res.json(publishers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Thêm nhà xuất bản
router.post('/', async (req, res) => {
  try {
    const { name } = req.body;
    const [result] = await db.query('INSERT INTO publishers (name) VALUES (?)', [name]);
    res.json({ id: result.insertId, message: 'Thêm nhà xuất bản thành công!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Xóa nhà xuất bản
router.delete('/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM publishers WHERE id = ?', [req.params.id]);
    res.json({ message: 'Xóa nhà xuất bản thành công!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

