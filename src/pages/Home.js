import React, { useState } from 'react';
import { useBook } from '../context/BookContext';
import Sidebar from '../components/Sidebar';
import Carousel from '../components/Carousel';
import BookCard from '../components/BookCard';
import './Home.css';

const Home = () => {
  const { books } = useBook();
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Dữ liệu carousel
  const carouselItems = [
    {
      title: 'ĐẾN TỪ GIỮA LÒNG TÂY TẠNG',
      description: 'Tiểu sử Đức Drikung Chetsang Rinpoche, Bậc Thủ Ngôi Dòng Truyền Thừa Drikung Kagyu',
      image: '/anh/7.png'
    },
    {
      title: 'Sapiens: Lược Sử Loài Người',
      description: 'Hành trình khám phá lịch sử tiến hóa và phát triển của loài người',
      image: '/anh/3.png'
    }
  ];

  // Banner nhỏ bên phải
  const rightBanners = [
    {
      title: 'CẨM NANG SINH TỒN',
      subtitle: 'THE WORST-CASE SCENARIO SURVIVAL HANDBOOK',
      image: '/anh/8.png',
      buttonColor: '#dc3545'
    },
    {
      title: 'QUÁI VẬT ICKABOG',
      subtitle: 'Tác phẩm mới của J.K. Rowling',
      description: 'Một câu chuyện kỳ diệu về sự dũng cảm và hy vọng',
      image: '/anh/9.png',
      buttonColor: '#764ba2'
    },
    {
      title: 'LỊCH SỬ "THẾ GIỚI VÔ HÌNH"',
      subtitle: 'Linh hồn, tín ngưỡng và những nghi lễ huyền bí',
      image: '/anh/10.png',
      buttonColor: '#007bff'
    }
  ];

  const filteredBooks = selectedCategory
    ? books.filter(book => book.category === selectedCategory)
    : books;

  const hotPromotionBooks = books.slice(0, 8);

  return (
    <div className="home-page">
      <div className="main-layout">
        <Sidebar onCategorySelect={setSelectedCategory} />
        
        <div className="main-content-area">
          <div className="banner-section">
            <div className="carousel-wrapper">
              <Carousel items={carouselItems} />
            </div>
            
            <div className="right-banners">
              {rightBanners.map((banner, index) => (
                <div key={index} className="right-banner">
                  <div className="banner-image">
                    <img src={banner.image} alt={banner.title} />
                  </div>
                  <div className="banner-info">
                    <h3 className="banner-title">{banner.title}</h3>
                    {banner.subtitle && (
                      <p className="banner-subtitle">{banner.subtitle}</p>
                    )}
                    {banner.description && (
                      <p className="banner-description">{banner.description}</p>
                    )}
                    <button
                      className="banner-btn"
                      style={{ background: banner.buttonColor }}
                    >
                      MUA NGAY
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="hot-promotion-section">
            <div className="promotion-header">
              <span className="promotion-icon">⚡</span>
              <h2>Khuyến mãi HOT</h2>
            </div>
            <div className="promotion-books">
              {hotPromotionBooks.map(book => (
                <div key={book.id} className="promotion-book-item">
                  <img src={book.image} alt={book.title} />
                </div>
              ))}
            </div>
          </div>

          {selectedCategory && (
            <div className="category-section">
              <h2 className="section-title">{selectedCategory}</h2>
              <div className="books-grid">
                {filteredBooks.map(book => (
                  <BookCard key={book.id} book={book} />
                ))}
              </div>
            </div>
          )}

          {!selectedCategory && (
            <div className="category-section">
              <h2 className="section-title">Sách Nổi Bật</h2>
              <div className="books-grid">
                {books.map(book => (
                  <BookCard key={book.id} book={book} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;

