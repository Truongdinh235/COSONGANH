import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);

  // Load users từ localStorage khi component mount
  useEffect(() => {
    const savedUsers = localStorage.getItem('bookstore_users');
    const savedCurrentUser = localStorage.getItem('bookstore_current_user');
    
    let loadedUsers = [];
    if (savedUsers) {
      try {
        loadedUsers = JSON.parse(savedUsers);
      } catch (e) {
        console.error('Error parsing users:', e);
        loadedUsers = [];
      }
    }
    
    // Tạo admin mặc định nếu chưa có
    const adminExists = loadedUsers.some(user => 
      user.email === 'admin@truongdinhshop.com' && user.role === 'admin'
    );
    
    if (!adminExists) {
      const defaultAdmin = {
        id: 1,
        email: 'admin@truongdinhshop.com',
        password: 'admin123',
        name: 'Administrator',
        role: 'admin',
        createdAt: new Date().toISOString()
      };
      loadedUsers = [...loadedUsers, defaultAdmin];
      localStorage.setItem('bookstore_users', JSON.stringify(loadedUsers));
      console.log('✅ Tài khoản admin mặc định đã được tạo:');
      console.log('📧 Email: admin@truongdinhshop.com');
      console.log('🔑 Password: admin123');
    }
    
    setUsers(loadedUsers);
    
    if (savedCurrentUser) {
      try {
        const user = JSON.parse(savedCurrentUser);
        // Kiểm tra user có tồn tại trong danh sách không
        const foundUser = loadedUsers.find(u => u.email === user.email);
        if (foundUser) {
          setCurrentUser(foundUser);
        }
      } catch (e) {
        console.error('Error parsing current user:', e);
      }
    }
  }, []);

  // Lưu users vào localStorage khi có thay đổi
  useEffect(() => {
    if (users.length > 0) {
      localStorage.setItem('bookstore_users', JSON.stringify(users));
    }
  }, [users]);

  // Lưu currentUser vào localStorage khi có thay đổi
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('bookstore_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('bookstore_current_user');
    }
  }, [currentUser]);

  const register = (email, password, name) => {
    // Kiểm tra email đã tồn tại chưa
    const existingUser = users.find(user => user.email === email);
    if (existingUser) {
      return {
        success: false,
        message: 'Email này đã được sử dụng. Vui lòng đăng nhập hoặc sử dụng email khác.'
      };
    }

    // Validate email format (Gmail)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return {
        success: false,
        message: 'Email không hợp lệ. Vui lòng nhập đúng định dạng email.'
      };
    }

    // Tạo user mới
    const newUser = {
      id: Date.now(),
      email,
      password, // Trong thực tế nên hash password
      name: name || email.split('@')[0],
      role: 'user', // Mặc định là user
      createdAt: new Date().toISOString()
    };

    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);

    return {
      success: true,
      message: 'Đăng ký thành công!',
      user: newUser
    };
  };

  const login = (email, password) => {
    // Tìm user trong danh sách hiện tại
    let user = users.find(u => u.email === email && u.password === password);
    
    // Nếu không tìm thấy, thử load lại từ localStorage
    if (!user) {
      const savedUsers = localStorage.getItem('bookstore_users');
      if (savedUsers) {
        try {
          const loadedUsers = JSON.parse(savedUsers);
          user = loadedUsers.find(u => u.email === email && u.password === password);
          if (user) {
            setUsers(loadedUsers);
          }
        } catch (e) {
          console.error('Error loading users:', e);
        }
      }
    }
    
    if (!user) {
      return {
        success: false,
        message: 'Email hoặc mật khẩu không đúng. Vui lòng thử lại.'
      };
    }

    setCurrentUser(user);
    return {
      success: true,
      message: 'Đăng nhập thành công!',
      user
    };
  };

  const logout = () => {
    setCurrentUser(null);
    return {
      success: true,
      message: 'Đăng xuất thành công!'
    };
  };

  const setAdminRole = (email) => {
    // Hàm helper để set role admin cho user
    setUsers(prev => prev.map(user => 
      user.email === email ? { ...user, role: 'admin' } : user
    ));
    
    // Cập nhật currentUser nếu đang đăng nhập
    if (currentUser && currentUser.email === email) {
      setCurrentUser({ ...currentUser, role: 'admin' });
    }
  };

  const value = {
    currentUser,
    users,
    register,
    login,
    logout,
    setAdminRole,
    isAuthenticated: !!currentUser,
    isAdmin: currentUser?.role === 'admin'
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

