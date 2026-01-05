import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import BookManagement from '../components/admin/BookManagement';
import CategoryManagement from '../components/admin/CategoryManagement';
import DataExport from '../components/admin/DataExport';
import './Admin.css';

const Admin = () => {
  const { isAdmin, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('books');

  // Kiểm tra quyền admin
  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    if (!isAdmin) {
      navigate('/');
      alert('Bạn không có quyền truy cập trang này!');
    }
  }, [isAuthenticated, isAdmin, navigate]);

  if (!isAuthenticated || !isAdmin) {
    return null;
  }

  return (
    <div className="admin-page">
      <div className="admin-container">
        <div className="admin-header">
          <h1>Trang Quản Trị</h1>
          <p>Quản lý sách và danh mục</p>
        </div>

        <div className="admin-tabs">
          <button
            className={`tab-btn ${activeTab === 'books' ? 'active' : ''}`}
            onClick={() => setActiveTab('books')}
          >
            📚 Quản Lý Sách
          </button>
          <button
            className={`tab-btn ${activeTab === 'categories' ? 'active' : ''}`}
            onClick={() => setActiveTab('categories')}
          >
            📂 Quản Lý Danh Mục
          </button>
          <button
            className={`tab-btn ${activeTab === 'export' ? 'active' : ''}`}
            onClick={() => setActiveTab('export')}
          >
            💾 Xuất/Nhập Dữ Liệu
          </button>
        </div>

        <div className="admin-content">
          {activeTab === 'books' && <BookManagement />}
          {activeTab === 'categories' && <CategoryManagement />}
          {activeTab === 'export' && <DataExport />}
        </div>
      </div>
    </div>
  );
};

export default Admin;

