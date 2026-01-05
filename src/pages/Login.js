import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const { login, register, isAuthenticated } = useAuth();
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Nếu đã đăng nhập thì redirect về trang chủ
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
    setSuccess('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.email || !formData.password) {
      setError('Vui lòng điền đầy đủ thông tin.');
      return;
    }

    if (isLoginMode) {
      // Đăng nhập
      const result = login(formData.email, formData.password);
      if (result.success) {
        setSuccess(result.message);
        setTimeout(() => {
          navigate('/');
        }, 1000);
      } else {
        setError(result.message);
      }
    } else {
      // Đăng ký
      if (!formData.name) {
        setError('Vui lòng nhập tên của bạn.');
        return;
      }
      
      const result = register(formData.email, formData.password, formData.name);
      if (result.success) {
        setSuccess(result.message);
        setTimeout(() => {
          navigate('/');
        }, 1000);
      } else {
        setError(result.message);
      }
    }
  };

  const toggleMode = () => {
    setIsLoginMode(!isLoginMode);
    setError('');
    setSuccess('');
    setFormData({
      email: '',
      password: '',
      name: ''
    });
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <Link to="/" className="login-logo">
            <span className="logo-text">Trương Định</span>
            <span className="logo-domain"> SHOP</span>
          </Link>
          <h2>{isLoginMode ? 'Đăng Nhập' : 'Đăng Ký'}</h2>
          <p>{isLoginMode ? 'Chào mừng bạn quay trở lại!' : 'Tạo tài khoản mới để bắt đầu mua sắm'}</p>
          {isLoginMode && (
            <div className="admin-info">
              <p className="admin-hint">
                👑 <strong>Admin:</strong> admin@truongdinhshop.com / admin123
              </p>
            </div>
          )}
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          {!isLoginMode && (
            <div className="form-group">
              <label htmlFor="name">Họ và Tên</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Nhập họ và tên của bạn"
                required={!isLoginMode}
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email (Gmail)</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@gmail.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Mật khẩu</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Nhập mật khẩu"
              required
              minLength={6}
            />
            {!isLoginMode && (
              <small className="form-hint">Mật khẩu tối thiểu 6 ký tự</small>
            )}
          </div>

          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <button type="submit" className="submit-btn">
            {isLoginMode ? 'Đăng Nhập' : 'Đăng Ký'}
          </button>
        </form>

        <div className="login-footer">
          <p>
            {isLoginMode ? 'Chưa có tài khoản? ' : 'Đã có tài khoản? '}
            <button type="button" onClick={toggleMode} className="toggle-mode-btn">
              {isLoginMode ? 'Đăng ký ngay' : 'Đăng nhập'}
            </button>
          </p>
        </div>

        <div className="login-divider">
          <span>Hoặc</span>
        </div>

        <div className="social-login">
          <button className="google-btn" disabled>
            <span className="google-icon">🔍</span>
            Đăng nhập với Google
            <small className="coming-soon">(Sắp có)</small>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;

