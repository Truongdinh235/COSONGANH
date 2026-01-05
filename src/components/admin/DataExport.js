import React, { useState } from 'react';
import { useBook } from '../../context/BookContext';
import { exportDataToFile, prepareExportData, importDataFromFile } from '../../utils/dataExport';
import './DataExport.css';

const DataExport = () => {
  const { books, categories, authors, publishers, setBooks, setCategories, setAuthors, setPublishers } = useBook();
  const [importing, setImporting] = useState(false);
  const [message, setMessage] = useState('');

  const handleExport = () => {
    try {
      const exportData = prepareExportData(books, categories, authors, publishers);
      exportDataToFile(exportData);
      setMessage('✅ Xuất dữ liệu thành công! File đã được tải về.');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('❌ Lỗi khi xuất dữ liệu: ' + error.message);
      setTimeout(() => setMessage(''), 5000);
    }
  };

  const handleImport = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImporting(true);
    setMessage('');

    try {
      const importedData = await importDataFromFile(file);
      
      // Kiểm tra cấu trúc dữ liệu
      if (!importedData.data) {
        throw new Error('File không đúng định dạng. Thiếu phần data.');
      }

      // Xác nhận trước khi import
      const confirmMessage = `Bạn có chắc chắn muốn import dữ liệu này?\n\n` +
        `- Sách: ${importedData.data.books?.length || 0} cuốn\n` +
        `- Danh mục: ${importedData.data.categories?.length || 0} danh mục\n` +
        `- Tác giả: ${importedData.data.authors?.length || 0} tác giả\n` +
        `- NXB: ${importedData.data.publishers?.length || 0} nhà xuất bản\n\n` +
        `Lưu ý: Dữ liệu hiện tại sẽ bị thay thế!`;

      if (!window.confirm(confirmMessage)) {
        setImporting(false);
        e.target.value = ''; // Reset input
        return;
      }

      // Import dữ liệu
      if (importedData.data.books) {
        setBooks(importedData.data.books);
      }
      if (importedData.data.categories) {
        setCategories(importedData.data.categories);
      }
      if (importedData.data.authors) {
        setAuthors(importedData.data.authors);
      }
      if (importedData.data.publishers) {
        setPublishers(importedData.data.publishers);
      }

      setMessage('✅ Import dữ liệu thành công!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('❌ Lỗi khi import dữ liệu: ' + error.message);
      setTimeout(() => setMessage(''), 5000);
    } finally {
      setImporting(false);
      e.target.value = ''; // Reset input
    }
  };

  return (
    <div className="data-export">
      <h3>Xuất / Nhập Dữ Liệu</h3>
      <p className="export-description">
        Xuất dữ liệu ra file JSON để backup hoặc import dữ liệu từ file đã lưu.
      </p>

      {message && (
        <div className={`export-message ${message.includes('✅') ? 'success' : 'error'}`}>
          {message}
        </div>
      )}

      <div className="export-actions">
        <div className="export-section">
          <h4>📥 Xuất Dữ Liệu</h4>
          <p>Lưu tất cả dữ liệu (sách, danh mục, tác giả, NXB) ra file JSON</p>
          <button 
            className="export-btn" 
            onClick={handleExport}
            disabled={importing}
          >
            📥 Xuất Dữ Liệu
          </button>
          <div className="export-info">
            <p><strong>Dữ liệu sẽ bao gồm:</strong></p>
            <ul>
              <li>Sách: {books.length} cuốn</li>
              <li>Danh mục: {categories.length} danh mục</li>
              <li>Tác giả: {authors.length} tác giả</li>
              <li>Nhà xuất bản: {publishers.length} NXB</li>
            </ul>
          </div>
        </div>

        <div className="import-section">
          <h4>📤 Nhập Dữ Liệu</h4>
          <p>Import dữ liệu từ file JSON đã lưu trước đó</p>
          <label className="import-label">
            <input
              type="file"
              accept=".json"
              onChange={handleImport}
              disabled={importing}
              style={{ display: 'none' }}
            />
            <span className="import-btn">
              {importing ? '⏳ Đang xử lý...' : '📤 Chọn File JSON'}
            </span>
          </label>
          <div className="import-warning">
            <p>⚠️ <strong>Lưu ý:</strong> Dữ liệu hiện tại sẽ bị thay thế hoàn toàn!</p>
          </div>
        </div>
      </div>

      <div className="auto-save-info">
        <h4>💾 Tự Động Lưu</h4>
        <p>
          Tất cả thay đổi của bạn đã được tự động lưu vào trình duyệt (localStorage).
          File export chỉ dùng để backup hoặc chuyển dữ liệu giữa các thiết bị.
        </p>
      </div>
    </div>
  );
};

export default DataExport;

