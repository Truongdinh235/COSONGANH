import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useBook } from '../context/BookContext';
import './BookDetail.css';

const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { books, addToCart } = useBook();
  const book = books.find(b => b.id === parseInt(id));

  if (!book) {
    return (
      <div className="book-detail">
        <div className="not-found">
          <h2>Không tìm thấy sách</h2>
          <button onClick={() => navigate('/')} className="back-btn">
            Quay lại trang chủ
          </button>
        </div>
      </div>
    );
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const handleAddToCart = () => {
    addToCart(book);
    alert(`Đã thêm "${book.title}" vào giỏ hàng!`);
  };

  const handleBuyNow = () => {
    addToCart(book);
    navigate('/cart');
  };

  return (
    <div className="book-detail">
      <button onClick={() => navigate(-1)} className="back-btn">
        ← Quay lại
      </button>
      <div className="book-detail-container">
        <div className="book-detail-image">
          <img src={book.image} alt={book.title} />
        </div>
        <div className="book-detail-info">
          <h1>{book.title}</h1>
          <p className="book-detail-author">Tác giả: {book.author}</p>
          <p className="book-detail-category">Danh mục: {book.category}</p>
          <div className="book-detail-price">{formatPrice(book.price)}</div>
          <div className="book-detail-stock">
            {book.stock > 0 ? (
              <span className="in-stock">✓ Còn hàng ({book.stock} cuốn)</span>
            ) : (
              <span className="out-of-stock">✗ Hết hàng</span>
            )}
          </div>
          <div className="book-detail-description">
            <h3>Mô tả sách</h3>
            <p>{book.description}</p>
          </div>
          <div className="book-detail-actions">
            <button
              className="add-to-cart-detail-btn"
              onClick={handleAddToCart}
              disabled={book.stock === 0}
            >
              {book.stock > 0 ? 'Thêm vào giỏ hàng' : 'Hết hàng'}
            </button>
            <button
              className="buy-now-detail-btn"
              onClick={handleBuyNow}
              disabled={book.stock === 0}
            >
              {book.stock > 0 ? 'Mua Ngay' : 'Hết hàng'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;

