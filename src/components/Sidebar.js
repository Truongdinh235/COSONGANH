import React from 'react';
import { useBook } from '../context/BookContext';
import './Sidebar.css';

const Sidebar = ({ onCategorySelect }) => {
  const { categories } = useBook();

  // Mapping icon cho các danh mục phổ biến
  const getCategoryIcon = (categoryName) => {
    const iconMap = {
      'Sách Kinh Tế - Kỹ Năng': '💰',
      'Sách Nghệ Thuật Sống - Tâm Lý': '🧘',
      'Sách Văn Học Việt Nam': '📖',
      'Sách Văn học nước ngoài': '🌍',
      'Sách Thiếu Nhi': '👶',
      'Sách Giáo Dục - Gia Đình': '🏫',
      'Sách Lịch Sử': '📜',
      'Sách Văn Hóa - Nghệ Thuật': '🎨',
      'Sách Khoa Học - Triết Học': '🔬',
      'Sách Tâm Linh - Tôn Giáo': '🕉️',
      'Sách Y Học - Thực Dưỡng': '💊'
    };

    // Tìm icon theo tên chính xác
    if (iconMap[categoryName]) {
      return iconMap[categoryName];
    }

    // Tự động chọn icon dựa trên từ khóa trong tên
    const name = categoryName.toLowerCase();
    if (name.includes('kinh tế') || name.includes('kỹ năng') || name.includes('kỹ năng')) {
      return '💰';
    }
    if (name.includes('tâm lý') || name.includes('nghệ thuật sống')) {
      return '🧘';
    }
    if (name.includes('văn học việt nam')) {
      return '📖';
    }
    if (name.includes('văn học') && name.includes('nước ngoài')) {
      return '🌍';
    }
    if (name.includes('thiếu nhi') || name.includes('trẻ em')) {
      return '👶';
    }
    if (name.includes('giáo dục') || name.includes('gia đình')) {
      return '🏫';
    }
    if (name.includes('lịch sử')) {
      return '📜';
    }
    if (name.includes('văn hóa') || name.includes('nghệ thuật')) {
      return '🎨';
    }
    if (name.includes('khoa học') || name.includes('triết học')) {
      return '🔬';
    }
    if (name.includes('tâm linh') || name.includes('tôn giáo')) {
      return '🕉️';
    }
    if (name.includes('y học') || name.includes('thực dưỡng') || name.includes('sức khỏe')) {
      return '💊';
    }

    // Icon mặc định
    return '📚';
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-content">
        {categories.length === 0 ? (
          <div className="empty-categories">
            <p>Chưa có danh mục nào</p>
          </div>
        ) : (
          categories.map((category, index) => (
            <div
              key={index}
              className="category-item"
              onClick={() => onCategorySelect && onCategorySelect(category)}
            >
              <span className="category-icon">{getCategoryIcon(category)}</span>
              <span className="category-name">{category}</span>
            </div>
          ))
        )}
      </div>
    </aside>
  );
};

export default Sidebar;

