import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useBook } from '../context/BookContext';
import BookCard from '../components/BookCard';
import './Library.css';

const Library = () => {
  const { books, authors } = useBook();
  const [selectedAuthor, setSelectedAuthor] = useState(null);

  // Nhóm sách theo tác giả
  const booksByAuthor = books.reduce((acc, book) => {
    if (!acc[book.author]) {
      acc[book.author] = [];
    }
    acc[book.author].push(book);
    return acc;
  }, {});

  // Lấy danh sách tác giả có sách
  const authorList = Object.keys(booksByAuthor).sort();

  // Nếu có authors từ context, thêm vào danh sách
  const allAuthors = [...new Set([...authorList, ...authors])].sort();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const getAuthorBooks = (authorName) => {
    return books.filter(book => book.author === authorName);
  };

  const getAuthorStats = (authorName) => {
    const authorBooks = getAuthorBooks(authorName);
    const totalBooks = authorBooks.length;
    const totalPrice = authorBooks.reduce((sum, book) => sum + (book.salePrice || book.price), 0);
    const avgPrice = totalPrice / totalBooks;
    
    return {
      totalBooks,
      avgPrice,
      categories: [...new Set(authorBooks.map(b => b.category))]
    };
  };

  if (selectedAuthor) {
    const authorBooks = getAuthorBooks(selectedAuthor);
    const stats = getAuthorStats(selectedAuthor);

    return (
      <div className="library-page">
        <button onClick={() => setSelectedAuthor(null)} className="back-to-library-btn">
          ← Quay lại Tủ Sách
        </button>
        
        <div className="author-library-header">
          <h1>Tủ Sách Của {selectedAuthor}</h1>
          <div className="author-stats">
            <div className="stat-box">
              <span className="stat-value">{stats.totalBooks}</span>
              <span className="stat-label">Cuốn Sách</span>
            </div>
            <div className="stat-box">
              <span className="stat-value">{stats.categories.length}</span>
              <span className="stat-label">Danh Mục</span>
            </div>
            <div className="stat-box">
              <span className="stat-value">{formatPrice(stats.avgPrice)}</span>
              <span className="stat-label">Giá Trung Bình</span>
            </div>
          </div>
        </div>

        <div className="author-books-section">
          <h2 className="section-title">Tất Cả Sách Của {selectedAuthor}</h2>
          {authorBooks.length === 0 ? (
            <div className="no-books">
              <p>Chưa có sách nào của tác giả này.</p>
            </div>
          ) : (
            <div className="author-books-grid">
              {authorBooks.map(book => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          )}
        </div>

        <div className="author-categories">
          <h3 className="categories-title">Danh Mục Sách:</h3>
          <div className="categories-list">
            {stats.categories.map((category, index) => (
              <span key={index} className="category-tag">{category}</span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="library-page">
      <div className="library-header">
        <h1>📚 Tủ Sách Theo Tác Giả</h1>
        <p>Khám phá bộ sưu tập sách của các tác giả nổi tiếng</p>
      </div>

      <div className="library-stats">
        <div className="library-stat-item">
          <span className="library-stat-number">{allAuthors.length}</span>
          <span className="library-stat-label">Tác Giả</span>
        </div>
        <div className="library-stat-item">
          <span className="library-stat-number">{books.length}</span>
          <span className="library-stat-label">Tổng Số Sách</span>
        </div>
      </div>

      <div className="authors-grid">
        {allAuthors.length === 0 ? (
          <div className="no-authors">
            <p>Chưa có tác giả nào trong hệ thống.</p>
          </div>
        ) : (
          allAuthors.map(author => {
            const authorBooks = getAuthorBooks(author);
            const stats = getAuthorStats(author);
            
            return (
              <div
                key={author}
                className="author-card"
                onClick={() => setSelectedAuthor(author)}
              >
                <div className="author-card-header">
                  <div className="author-avatar">
                    {author.charAt(0).toUpperCase()}
                  </div>
                  <h2 className="author-name">{author}</h2>
                </div>
                
                <div className="author-card-body">
                  <div className="author-info">
                    <div className="info-item">
                      <span className="info-icon">📖</span>
                      <span className="info-text">{stats.totalBooks} cuốn sách</span>
                    </div>
                    <div className="info-item">
                      <span className="info-icon">📂</span>
                      <span className="info-text">{stats.categories.length} danh mục</span>
                    </div>
                    <div className="info-item">
                      <span className="info-icon">💰</span>
                      <span className="info-text">Từ {formatPrice(Math.min(...authorBooks.map(b => b.salePrice || b.price)))}</span>
                    </div>
                  </div>

                  {authorBooks.length > 0 && (
                    <div className="author-preview">
                      <div className="preview-books">
                        {authorBooks.slice(0, 3).map(book => (
                          <div key={book.id} className="preview-book">
                            <img src={book.image} alt={book.title} />
                          </div>
                        ))}
                        {authorBooks.length > 3 && (
                          <div className="preview-more">
                            +{authorBooks.length - 3}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="author-card-footer">
                  <button className="view-library-btn">
                    Xem Tủ Sách →
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {allAuthors.length > 0 && (
        <div className="featured-authors">
          <h2 className="featured-title">⭐ Tác Giả Nổi Bật</h2>
          <div className="featured-list">
            {allAuthors.slice(0, 4).map(author => {
              const authorBooks = getAuthorBooks(author);
              return (
                <div
                  key={author}
                  className="featured-author-item"
                  onClick={() => setSelectedAuthor(author)}
                >
                  <div className="featured-avatar">{author.charAt(0).toUpperCase()}</div>
                  <div className="featured-info">
                    <h3>{author}</h3>
                    <p>{authorBooks.length} cuốn sách</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default Library;

