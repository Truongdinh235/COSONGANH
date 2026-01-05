import React, { useState } from 'react';
import { useBook } from '../../context/BookContext';
import './CategoryManagement.css';

const CategoryManagement = () => {
  const { categories, authors, publishers, addCategory, deleteCategory, addAuthor, deleteAuthor, addPublisher, deletePublisher } = useBook();
  const [activeTab, setActiveTab] = useState('categories');
  const [newItem, setNewItem] = useState('');

  const handleAdd = () => {
    if (!newItem.trim()) {
      alert('Vui lòng nhập tên!');
      return;
    }

    if (activeTab === 'categories') {
      addCategory(newItem.trim());
    } else if (activeTab === 'authors') {
      addAuthor(newItem.trim());
    } else if (activeTab === 'publishers') {
      addPublisher(newItem.trim());
    }

    setNewItem('');
    alert('Thêm thành công!');
  };

  const handleDelete = (item) => {
    if (!window.confirm(`Bạn có chắc chắn muốn xóa "${item}"?`)) {
      return;
    }

    if (activeTab === 'categories') {
      deleteCategory(item);
    } else if (activeTab === 'authors') {
      deleteAuthor(item);
    } else if (activeTab === 'publishers') {
      deletePublisher(item);
    }

    alert('Xóa thành công!');
  };

  const getCurrentItems = () => {
    if (activeTab === 'categories') return categories;
    if (activeTab === 'authors') return authors;
    if (activeTab === 'publishers') return publishers;
    return [];
  };

  const getTitle = () => {
    if (activeTab === 'categories') return 'Danh Mục Sách';
    if (activeTab === 'authors') return 'Tác Giả';
    if (activeTab === 'publishers') return 'Nhà Xuất Bản';
    return '';
  };

  return (
    <div className="category-management">
      <div className="management-header">
        <h2>Quản Lý Danh Mục</h2>
      </div>

      <div className="category-tabs">
        <button
          className={`category-tab ${activeTab === 'categories' ? 'active' : ''}`}
          onClick={() => setActiveTab('categories')}
        >
          📂 Danh Mục
        </button>
        <button
          className={`category-tab ${activeTab === 'authors' ? 'active' : ''}`}
          onClick={() => setActiveTab('authors')}
        >
          ✍️ Tác Giả
        </button>
        <button
          className={`category-tab ${activeTab === 'publishers' ? 'active' : ''}`}
          onClick={() => setActiveTab('publishers')}
        >
          🏢 Nhà Xuất Bản
        </button>
      </div>

      <div className="category-content">
        <h3>{getTitle()}</h3>
        
        <div className="add-item-form">
          <input
            type="text"
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            placeholder={`Nhập tên ${getTitle().toLowerCase()} mới`}
            className="item-input"
            onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
          />
          <button className="btn-primary" onClick={handleAdd}>
            Thêm
          </button>
        </div>

        <div className="items-list">
          {getCurrentItems().length === 0 ? (
            <p className="empty-message">Chưa có dữ liệu</p>
          ) : (
            <div className="items-grid">
              {getCurrentItems().map((item, index) => (
                <div key={index} className="item-card">
                  <span className="item-name">{item}</span>
                  <button
                    className="btn-delete-small"
                    onClick={() => handleDelete(item)}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryManagement;

