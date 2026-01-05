import React, { createContext, useContext, useReducer, useState, useEffect } from 'react';

const BookContext = createContext();

// Load books từ localStorage hoặc dùng dữ liệu mẫu
const getInitialBooks = () => {
  const savedBooks = localStorage.getItem('bookstore_books');
  if (savedBooks) {
    return JSON.parse(savedBooks);
  }
  return [
  {
    id: 1,
    title: 'Nhà Giả Kim',
    author: 'Paulo Coelho',
    price: 89000,
    image: '/anh/1.png',
    description: 'Câu chuyện về hành trình tìm kiếm kho báu và ý nghĩa cuộc sống của một cậu bé chăn cừu.',
    category: 'Sách Văn học nước ngoài',
    stock: 50
  },
  {
    id: 2,
    title: 'Đắc Nhân Tâm',
    author: 'Dale Carnegie',
    price: 75000,
    image: '/anh/2.png',
    description: 'Cuốn sách kinh điển về nghệ thuật thu phục lòng người và thành công trong cuộc sống.',
    category: 'Sách Nghệ Thuật Sống - Tâm Lý',
    stock: 30
  },
  {
    id: 3,
    title: 'Sapiens: Lược Sử Loài Người',
    author: 'Yuval Noah Harari',
    price: 199000,
    image: '/anh/3.png',
    description: 'Hành trình khám phá lịch sử tiến hóa và phát triển của loài người từ thời cổ đại đến hiện đại.',
    category: 'Sách Lịch Sử',
    stock: 25
  },
  {
    id: 4,
    title: 'Tôi Tài Giỏi, Bạn Cũng Thế',
    author: 'Adam Khoo',
    price: 120000,
    image: '/anh/4.png',
    description: 'Phương pháp học tập hiệu quả và phát triển tư duy để đạt thành công.',
    category: 'Sách Giáo Dục - Gia Đình',
    stock: 40
  },
  {
    id: 5,
    title: 'Người Giàu Nhất Thành Babylon',
    author: 'George S. Clason',
    price: 65000,
    image: '/anh/5.png',
    description: 'Những nguyên tắc tài chính vĩnh cửu để xây dựng sự giàu có và thịnh vượng.',
    category: 'Sách Kinh Tế - Kỹ Năng',
    stock: 35
  },
  {
    id: 6,
    title: 'Atomic Habits',
    author: 'James Clear',
    price: 149000,
    image: '/anh/6.png',
    description: 'Nghệ thuật xây dựng thói quen tốt và loại bỏ thói quen xấu để đạt được mục tiêu.',
    category: 'Sách Nghệ Thuật Sống - Tâm Lý',
    stock: 20
  },
  {
    id: 7,
    title: 'Đến Từ Giữa Lòng Tây Tạng',
    author: 'Drikung Chetsang Rinpoche',
    price: 180000,
    image: '/anh/7.png',
    description: 'Tiểu sử Đức Drikung Chetsang Rinpoche, Bậc Thủ Ngôi Dòng Truyền Thừa Drikung Kagyu',
    category: 'Sách Tâm Linh - Tôn Giáo',
    stock: 15
  },
  {
    id: 8,
    title: 'Cẩm Nang Sinh Tồn',
    author: 'Joshua Piven',
    price: 95000,
    image: '/anh/8.png',
    description: 'The Worst-Case Scenario Survival Handbook - Hướng dẫn sống sót trong các tình huống xấu nhất',
    category: 'Sách Khoa Học - Triết Học',
    stock: 28
  }
  ];
};

// Dữ liệu sách mẫu
const initialBooks = getInitialBooks();

// Reducer cho giỏ hàng
const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART':
      const existingItem = state.items.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          items: state.items.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }]
      };
    
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload)
      };
    
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        )
      };
    
    case 'CLEAR_CART':
      return {
        ...state,
        items: []
      };
    
    default:
      return state;
  }
};

// Reducer cho sách
const booksReducer = (state, action) => {
  switch (action.type) {
    case 'SET_BOOKS':
      return action.payload;
    case 'ADD_BOOK':
      return [...state, action.payload];
    case 'UPDATE_BOOK':
      return state.map(book => 
        book.id === action.payload.id ? action.payload : book
      );
    case 'DELETE_BOOK':
      return state.filter(book => book.id !== action.payload);
    default:
      return state;
  }
};

export const BookProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, { items: [] });
  const [books, setBooks] = useState(initialBooks);
  const [categories, setCategories] = useState([
    'Sách Kinh Tế - Kỹ Năng',
    'Sách Nghệ Thuật Sống - Tâm Lý',
    'Sách Văn Học Việt Nam',
    'Sách Văn học nước ngoài',
    'Sách Thiếu Nhi',
    'Sách Giáo Dục - Gia Đình',
    'Sách Lịch Sử',
    'Sách Văn Hóa - Nghệ Thuật',
    'Sách Khoa Học - Triết Học',
    'Sách Tâm Linh - Tôn Giáo',
    'Sách Y Học - Thực Dưỡng'
  ]);
  const [authors, setAuthors] = useState([]);
  const [publishers, setPublishers] = useState([]);

  // Load từ localStorage
  useEffect(() => {
    const savedBooks = localStorage.getItem('bookstore_books');
    const savedCategories = localStorage.getItem('bookstore_categories');
    const savedAuthors = localStorage.getItem('bookstore_authors');
    const savedPublishers = localStorage.getItem('bookstore_publishers');
    
    if (savedBooks) {
      const parsedBooks = JSON.parse(savedBooks);
      // Cập nhật ảnh cho các sách mặc định (id 1-8)
      const defaultBookImages = {
        1: '/anh/1.png',
        2: '/anh/2.png',
        3: '/anh/3.png',
        4: '/anh/4.png',
        5: '/anh/5.png',
        6: '/anh/6.png',
        7: '/anh/7.png',
        8: '/anh/8.png'
      };
      const updatedBooks = parsedBooks.map(book => {
        // Nếu là sách mặc định và đang dùng placeholder hoặc URL cũ
        if (defaultBookImages[book.id] && 
            (book.image.includes('placeholder') || !book.image.startsWith('/anh/'))) {
          return {
            ...book,
            image: defaultBookImages[book.id]
          };
        }
        return book;
      });
      setBooks(updatedBooks);
    }
    if (savedCategories) {
      setCategories(JSON.parse(savedCategories));
    }
    if (savedAuthors) {
      setAuthors(JSON.parse(savedAuthors));
    }
    if (savedPublishers) {
      setPublishers(JSON.parse(savedPublishers));
    }
  }, []);

  // Lưu vào localStorage khi có thay đổi
  useEffect(() => {
    localStorage.setItem('bookstore_books', JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem('bookstore_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('bookstore_authors', JSON.stringify(authors));
  }, [authors]);

  useEffect(() => {
    localStorage.setItem('bookstore_publishers', JSON.stringify(publishers));
  }, [publishers]);

  const addToCart = (book) => {
    dispatch({ type: 'ADD_TO_CART', payload: book });
  };

  const removeFromCart = (bookId) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: bookId });
  };

  const updateQuantity = (bookId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(bookId);
    } else {
      dispatch({ type: 'UPDATE_QUANTITY', payload: { id: bookId, quantity } });
    }
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const getTotalPrice = () => {
    return cart.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartItemCount = () => {
    return cart.items.reduce((count, item) => count + item.quantity, 0);
  };

  // Admin functions
  const addBook = (bookData) => {
    const newBook = {
      id: Date.now(),
      ...bookData,
      createdAt: new Date().toISOString()
    };
    setBooks(prev => [...prev, newBook]);
    return newBook;
  };

  const updateBook = (bookId, bookData) => {
    setBooks(prev => prev.map(book => 
      book.id === bookId ? { ...book, ...bookData } : book
    ));
  };

  const deleteBook = (bookId) => {
    setBooks(prev => prev.filter(book => book.id !== bookId));
  };

  const addCategory = (category) => {
    if (!categories.includes(category)) {
      setCategories(prev => [...prev, category]);
    }
  };

  const deleteCategory = (category) => {
    setCategories(prev => prev.filter(cat => cat !== category));
  };

  const addAuthor = (author) => {
    if (!authors.includes(author)) {
      setAuthors(prev => [...prev, author]);
    }
  };

  const deleteAuthor = (author) => {
    setAuthors(prev => prev.filter(auth => auth !== author));
  };

  const addPublisher = (publisher) => {
    if (!publishers.includes(publisher)) {
      setPublishers(prev => [...prev, publisher]);
    }
  };

  const deletePublisher = (publisher) => {
    setPublishers(prev => prev.filter(pub => pub !== publisher));
  };

  const value = {
    books,
    cart,
    categories,
    authors,
    publishers,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalPrice,
    getCartItemCount,
    // Admin functions
    addBook,
    updateBook,
    deleteBook,
    addCategory,
    deleteCategory,
    addAuthor,
    deleteAuthor,
    addPublisher,
    deletePublisher,
    // Setter functions for import
    setBooks,
    setCategories,
    setAuthors,
    setPublishers
  };

  return <BookContext.Provider value={value}>{children}</BookContext.Provider>;
};

export const useBook = () => {
  const context = useContext(BookContext);
  if (!context) {
    throw new Error('useBook must be used within a BookProvider');
  }
  return context;
};

