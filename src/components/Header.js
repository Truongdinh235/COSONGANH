import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useBook } from '../context/BookContext';
import { useAuth } from '../context/AuthContext';
import './Header.css';

const Header = () => {
  const { getCartItemCount } = useBook();
  const { currentUser, logout, isAuthenticated, isAdmin } = useAuth();
  const navigate = useNavigate();
  const cartCount = getCartItemCount();
  const [searchTerm, setSearchTerm] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    // Xử lý tìm kiếm
    console.log('Searching for:', searchTerm);
  };

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    navigate('/');
  };

  return (
    <>
      <header className="top-header">
        <div className="top-header-container">
          <Link to="/" className="logo">
            <span className="logo-text">Trương Định</span>
            <span className="logo-domain"> SHOP</span>
          </Link>
          
          <form className="search-form" onSubmit={handleSearch}>
            <input
              type="text"
              className="search-input"
              placeholder="Bạn tìm sách gì?"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button type="submit" className="search-btn">
              <span className="search-icon">🔍</span>
            </button>
          </form>

          <div className="header-utils">
            <Link to="/order" className="util-link">
              <span className="util-icon">📞</span>
              <div className="util-text">
                <span className="util-label">GỌI ĐẶT HÀNG</span>
                <span className="util-value">028 7300 7684</span>
              </div>
            </Link>
            {isAuthenticated ? (
              <div 
                className="user-menu-container"
                onMouseEnter={() => setShowUserMenu(true)}
                onMouseLeave={() => setShowUserMenu(false)}
              >
                <div className="util-link user-link">
                  <span className="util-icon">👤</span>
                  <div className="util-text">
                    <span className="util-label">XIN CHÀO</span>
                    <span className="util-value">{currentUser.name}</span>
                  </div>
                </div>
                {showUserMenu && (
                  <div className="user-dropdown">
                    <div className="user-info">
                      <div className="user-email">{currentUser.email}</div>
                      {isAdmin && (
                        <div className="user-role">👑 Quản trị viên</div>
                      )}
                    </div>
                    {isAdmin && (
                      <Link to="/admin" className="admin-link" onClick={() => setShowUserMenu(false)}>
                        Trang Quản Trị
                      </Link>
                    )}
                    <button onClick={handleLogout} className="logout-btn">
                      Đăng Xuất
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="util-link">
                <span className="util-icon">👤</span>
                <span className="util-label">ĐĂNG NHẬP</span>
              </Link>
            )}
            <Link to="/cart" className="util-link cart-link">
              <span className="util-icon">🛒</span>
              <span className="util-label">GIỎ HÀNG</span>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
          </div>
        </div>
      </header>

      <nav className="main-nav">
        <div className="nav-container">
          <div className="categories-toggle">
            <span className="hamburger">☰</span>
            <span>TẤT CẢ DANH MỤC</span>
          </div>
          <div className="nav-menu">
            <Link to="/promotions" className="nav-menu-item">KHUYẾN MÃI</Link>
            <Link to="/support" className="nav-menu-item">
              HỖ TRỢ KHÁCH HÀNG
              <span className="dropdown-arrow">▼</span>
            </Link>
            <Link to="/news" className="nav-menu-item">TIN SÁCH</Link>
            <Link to="/library" className="nav-menu-item">TỦ SÁCH</Link>
            <Link to="/about" className="nav-menu-item">
              VỀ TRƯƠNG ĐỊNH SHOP
              <span className="dropdown-arrow">▼</span>
            </Link>
          </div>
          <div className="featured-badge">
            <span className="badge-dot">●</span>
            SÁCH MỚI TUYỂN CHỌN
          </div>
        </div>
      </nav>
    </>
  );
};

export default Header;

