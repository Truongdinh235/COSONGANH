import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useBook } from '../context/BookContext';
import './BookCard.css';

const BookCard = ({ book }) => {
  const { addToCart } = useBook();
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(book);
    alert(`Đã thêm "${book.title}" vào giỏ hàng!`);
  };

  const handleBuyNow = (e) => {
    e.preventDefault();
    addToCart(book);
    navigate('/cart');
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  return (
    <div className="book-card">
      <Link to={`/book/${book.id}`} className="book-link">
        <div className="book-image-container">
          <img src={book.image} alt={book.title} className="book-image" />
        </div>
        <div className="book-info">
          <h3 className="book-title">{book.title}</h3>
          <p className="book-author">{book.author}</p>
          <p className="book-category">{book.category}</p>
          <div className="book-price">{formatPrice(book.price)}</div>
        </div>
      </Link>
      <div className="book-actions">
        <button 
          className="add-to-cart-btn" 
          onClick={handleAddToCart}
          disabled={book.stock === 0}
        >
          {book.stock > 0 ? 'Thêm vào giỏ' : 'Hết hàng'}
        </button>
        <button 
          className="buy-now-btn" 
          onClick={handleBuyNow}
          disabled={book.stock === 0}
        >
          {book.stock > 0 ? 'Mua Ngay' : 'Hết hàng'}
        </button>
      </div>
    </div>
  );
};

export default BookCard;

