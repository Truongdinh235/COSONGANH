import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useBook } from '../context/BookContext';
import './BookNews.css';

const BookNews = () => {
  const { books } = useBook();
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');

  // Tạo dữ liệu tin tức sách mới (có thể lấy từ books hoặc tạo riêng)
  const newsBooks = books.map(book => ({
    ...book,
    releaseDate: book.releaseDate || new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString(),
    summary: book.summary || book.description.substring(0, 200) + '...',
    isNew: true
  })).sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate));

  const categories = ['Tất cả', ...new Set(newsBooks.map(book => book.category))];

  const filteredNews = selectedCategory === 'Tất cả' 
    ? newsBooks 
    : newsBooks.filter(book => book.category === selectedCategory);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getDaysSinceRelease = (dateString) => {
    const releaseDate = new Date(dateString);
    const today = new Date();
    const diffTime = Math.abs(today - releaseDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Hôm nay';
    if (diffDays === 1) return 'Hôm qua';
    if (diffDays < 7) return `${diffDays} ngày trước`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} tuần trước`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} tháng trước`;
    return `${Math.floor(diffDays / 365)} năm trước`;
  };

  return (
    <div className="book-news-page">
      <div className="news-header">
        <h1>📚 Tin Tức Ra Mắt Sách Mới</h1>
        <p>Cập nhật những cuốn sách mới nhất và hot nhất</p>
      </div>

      <div className="news-filters">
        <div className="category-tabs">
          {categories.map(category => (
            <button
              key={category}
              className={`category-tab ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="news-content">
        {filteredNews.length === 0 ? (
          <div className="no-news">
            <p>Chưa có tin tức nào trong danh mục này.</p>
          </div>
        ) : (
          <div className="news-grid">
            {filteredNews.map(book => (
              <article key={book.id} className="news-card">
                <div className="news-badge">MỚI</div>
                <div className="news-image">
                  <img src={book.image} alt={book.title} />
                </div>
                <div className="news-content-card">
                  <div className="news-meta">
                    <span className="news-date">
                      📅 {formatDate(book.releaseDate)} ({getDaysSinceRelease(book.releaseDate)})
                    </span>
                    <span className="news-category">{book.category}</span>
                  </div>
                  
                  <h2 className="news-title">{book.title}</h2>
                  
                  <div className="news-author">
                    <span className="author-icon">✍️</span>
                    <span className="author-name">{book.author}</span>
                  </div>

                  <div className="news-summary">
                    <p>{book.summary}</p>
                  </div>

                  <div className="news-footer">
                    <div className="news-price">
                      {book.salePrice ? (
                        <>
                          <span className="sale-price">{formatPrice(book.salePrice)}</span>
                          <span className="original-price">{formatPrice(book.price)}</span>
                        </>
                      ) : (
                        <span className="current-price">{formatPrice(book.price)}</span>
                      )}
                    </div>
                    <Link to={`/book/${book.id}`} className="buy-link">
                      Mua Ngay →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <div className="news-stats">
        <div className="stat-item">
          <span className="stat-number">{newsBooks.length}</span>
          <span className="stat-label">Sách Mới</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">{categories.length - 1}</span>
          <span className="stat-label">Danh Mục</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">{newsBooks.filter(b => new Date(b.releaseDate) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)).length}</span>
          <span className="stat-label">Tuần Này</span>
        </div>
      </div>
    </div>
  );
};

export default BookNews;

