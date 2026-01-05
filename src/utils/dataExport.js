/**
 * Utility functions để export và import dữ liệu
 */

/**
 * Export tất cả dữ liệu ra file JSON
 */
export const exportDataToFile = (data) => {
  const dataStr = JSON.stringify(data, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  
  // Tạo tên file với timestamp
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
  link.download = `truong-dinh-shop-data-${timestamp}.json`;
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * Tạo object chứa tất cả dữ liệu cần export
 */
export const prepareExportData = (books, categories, authors, publishers) => {
  return {
    version: '1.0',
    exportDate: new Date().toISOString(),
    storeName: 'Trương Định SHOP',
    data: {
      books: books || [],
      categories: categories || [],
      authors: authors || [],
      publishers: publishers || []
    },
    metadata: {
      totalBooks: books?.length || 0,
      totalCategories: categories?.length || 0,
      totalAuthors: authors?.length || 0,
      totalPublishers: publishers?.length || 0
    }
  };
};

/**
 * Import dữ liệu từ file JSON
 */
export const importDataFromFile = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        resolve(data);
      } catch (error) {
        reject(new Error('File không hợp lệ. Vui lòng chọn file JSON đúng định dạng.'));
      }
    };
    
    reader.onerror = () => {
      reject(new Error('Lỗi khi đọc file.'));
    };
    
    reader.readAsText(file);
  });
};

