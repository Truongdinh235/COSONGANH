const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Lấy tất cả sách
router.get('/', async (req, res) => {
  try {
    const [books] = await db.query(`
      SELECT b.*, c.name as category_name, c.icon as category_icon, 
             p.name as publisher_name
      FROM books b
      LEFT JOIN categories c ON b.category_id = c.id
      LEFT JOIN publishers p ON b.publisher_id = p.id
      ORDER BY b.created_at DESC
    `);
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Lấy sách theo ID
router.get('/:id', async (req, res) => {
  try {
    const [books] = await db.query(`
      SELECT b.*, c.name as category_name, c.icon as category_icon, 
             p.name as publisher_name
      FROM books b
      LEFT JOIN categories c ON b.category_id = c.id
      LEFT JOIN publishers p ON b.publisher_id = p.id
      WHERE b.id = ?
    `, [req.params.id]);
    
    if (books.length === 0) {
      return res.status(404).json({ error: 'Không tìm thấy sách' });
    }
    res.json(books[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Thêm sách mới
router.post('/', async (req, res) => {
  try {
    const { title, author, category_id, publisher_id, price, sale_price, image, description, summary, stock, isbn, release_date } = req.body;
    
    const [result] = await db.query(`
      INSERT INTO books (title, author, category_id, publisher_id, price, sale_price, image, description, summary, stock, isbn, release_date)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [title, author, category_id, publisher_id, price, sale_price, image, description, summary, stock, isbn, release_date]);
    
    res.json({ id: result.insertId, message: 'Thêm sách thành công!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Cập nhật sách
router.put('/:id', async (req, res) => {
  try {
    const { title, author, category_id, publisher_id, price, sale_price, image, description, summary, stock, isbn, release_date } = req.body;
    
    await db.query(`
      UPDATE books 
      SET title = ?, author = ?, category_id = ?, publisher_id = ?, 
          price = ?, sale_price = ?, image = ?, description = ?, 
          summary = ?, stock = ?, isbn = ?, release_date = ?
      WHERE id = ?
    `, [title, author, category_id, publisher_id, price, sale_price, image, description, summary, stock, isbn, release_date, req.params.id]);
    
    res.json({ message: 'Cập nhật sách thành công!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Xóa sách
router.delete('/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM books WHERE id = ?', [req.params.id]);
    res.json({ message: 'Xóa sách thành công!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

