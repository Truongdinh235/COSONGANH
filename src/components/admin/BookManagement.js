import React, { useState } from 'react';
import { useBook } from '../../context/BookContext';
import './BookManagement.css';

const BookManagement = () => {
  const { books, addBook, updateBook, deleteBook, categories, authors, publishers } = useBook();
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    price: '',
    salePrice: '',
    image: '',
    description: '',
    category: '',
    publisher: '',
    stock: '',
    isbn: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const bookData = {
      title: formData.title,
      author: formData.author,
      price: parseInt(formData.price),
      salePrice: formData.salePrice ? parseInt(formData.salePrice) : null,
      image: formData.image || '/anh/9.png',
      description: formData.description,
      category: formData.category,
      publisher: formData.publisher || '',
      stock: parseInt(formData.stock) || 0,
      isbn: formData.isbn || ''
    };

    if (editingBook) {
      updateBook(editingBook.id, bookData);
      alert('Cập nhật sách thành công!');
    } else {
      addBook(bookData);
      alert('Thêm sách mới thành công!');
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({
      title: '',
      author: '',
      price: '',
      salePrice: '',
      image: '',
      description: '',
      category: '',
      publisher: '',
      stock: '',
      isbn: ''
    });
    setEditingBook(null);
    setShowForm(false);
  };

  const handleEdit = (book) => {
    setEditingBook(book);
    setFormData({
      title: book.title,
      author: book.author,
      price: book.price,
      salePrice: book.salePrice || '',
      image: book.image,
      description: book.description,
      category: book.category,
      publisher: book.publisher || '',
      stock: book.stock,
      isbn: book.isbn || ''
    });
    setShowForm(true);
  };

  const handleDelete = (bookId) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa sách này?')) {
      deleteBook(bookId);
      alert('Xóa sách thành công!');
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  return (
    <div className="book-management">
      <div className="management-header">
        <h2>Quản Lý Sách</h2>
        <button className="btn-primary" onClick={() => { setShowForm(true); setEditingBook(null); resetForm(); }}>
          + Thêm Sách Mới
        </button>
      </div>

      {showForm && (
        <div className="book-form-modal">
          <div className="book-form-content">
            <div className="form-header">
              <h3>{editingBook ? 'Sửa Thông Tin Sách' : 'Thêm Sách Mới'}</h3>
              <button className="close-btn" onClick={resetForm}>×</button>
            </div>
            
            <form onSubmit={handleSubmit} className="book-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Tên Sách *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Tác Giả *</label>
                  <input
                    type="text"
                    name="author"
                    value={formData.author}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Danh Mục *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Chọn danh mục</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Nhà Xuất Bản</label>
                  <input
                    type="text"
                    name="publisher"
                    value={formData.publisher}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Giá Bán (VND) *</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    min="0"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Giá Khuyến Mãi (VND)</label>
                  <input
                    type="number"
                    name="salePrice"
                    value={formData.salePrice}
                    onChange={handleInputChange}
                    min="0"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Số Lượng Tồn Kho *</label>
                  <input
                    type="number"
                    name="stock"
                    value={formData.stock}
                    onChange={handleInputChange}
                    min="0"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>ISBN</label>
                  <input
                    type="text"
                    name="isbn"
                    value={formData.isbn}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>URL Hình Ảnh</label>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div className="form-group">
                <label>Mô Tả</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="4"
                />
              </div>

              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={resetForm}>
                  Hủy
                </button>
                <button type="submit" className="btn-primary">
                  {editingBook ? 'Cập Nhật' : 'Thêm Sách'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="books-table">
        <table>
          <thead>
            <tr>
              <th>Hình Ảnh</th>
              <th>Tên Sách</th>
              <th>Tác Giả</th>
              <th>Danh Mục</th>
              <th>Giá</th>
              <th>Tồn Kho</th>
              <th>Thao Tác</th>
            </tr>
          </thead>
          <tbody>
            {books.map(book => (
              <tr key={book.id}>
                <td>
                  <img src={book.image} alt={book.title} className="book-thumb" />
                </td>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.category}</td>
                <td>
                  {book.salePrice ? (
                    <>
                      <span className="sale-price">{formatPrice(book.salePrice)}</span>
                      <span className="original-price">{formatPrice(book.price)}</span>
                    </>
                  ) : (
                    formatPrice(book.price)
                  )}
                </td>
                <td>
                  <input
                    type="number"
                    value={book.stock}
                    onChange={(e) => updateBook(book.id, { stock: parseInt(e.target.value) || 0 })}
                    className="stock-input"
                    min="0"
                  />
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="btn-edit" onClick={() => handleEdit(book)}>
                      Sửa
                    </button>
                    <button className="btn-delete" onClick={() => handleDelete(book.id)}>
                      Xóa
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BookManagement;

