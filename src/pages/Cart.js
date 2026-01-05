import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useBook } from '../context/BookContext';
import { useAuth } from '../context/AuthContext';
import './Cart.css';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, clearCart, getTotalPrice } = useBook();
  const { isAuthenticated, currentUser } = useAuth();
  
  const [giftWrap, setGiftWrap] = useState(false);
  const [shippingMethod, setShippingMethod] = useState('standard');
  const [discountCode, setDiscountCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [orderInfo, setOrderInfo] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    province: '',
    district: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [needInvoice, setNeedInvoice] = useState(false);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const calculateDiscount = () => {
    if (discountCode === 'GIAM20') {
      return getTotalPrice() * 0.2;
    }
    return 0;
  };

  const handleApplyDiscount = () => {
    const discountAmount = calculateDiscount();
    if (discountAmount > 0) {
      setDiscount(discountAmount);
      alert('Áp dụng mã giảm giá thành công!');
    } else {
      alert('Mã giảm giá không hợp lệ!');
    }
  };

  const getShippingFee = () => {
    if (shippingMethod === 'express') {
      return 30000;
    }
    return 20000;
  };

  const getFinalPrice = () => {
    const subtotal = getTotalPrice();
    const giftFee = giftWrap ? 10000 : 0;
    const shippingFee = orderInfo.address ? getShippingFee() : 0;
    return subtotal - discount + giftFee + shippingFee;
  };

  const handleCheckout = () => {
    if (cart.items.length === 0) {
      alert('Giỏ hàng của bạn đang trống!');
      return;
    }

    if (!orderInfo.fullName || !orderInfo.email || !orderInfo.phone || !orderInfo.address) {
      alert('Vui lòng điền đầy đủ thông tin đặt hàng!');
      return;
    }

    alert('Cảm ơn bạn đã mua sắm! Đơn hàng của bạn đã được ghi nhận.');
    clearCart();
    navigate('/');
  };

  if (cart.items.length === 0) {
    return (
      <div className="cart-page">
        <div className="empty-cart">
          <p>Giỏ hàng của bạn đang trống</p>
          <button onClick={() => navigate('/')} className="shop-btn">
            Tiếp tục mua sắm
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-layout">
        {/* Left Column - Cart Details */}
        <div className="cart-left">
          <div className="cart-section">
            <h2 className="section-title">GIỎ HÀNG CỦA BẠN ({cart.items.length} Sản Phẩm)</h2>
            
            {cart.items.map(item => {
              const itemPrice = item.salePrice || item.price;
              const originalPrice = item.salePrice ? item.price : null;
              const discountPercent = originalPrice ? Math.round((1 - itemPrice / item.price) * 100) : 0;

              return (
                <div key={item.id} className="cart-product">
                  <div className="product-image">
                    <img src={item.image} alt={item.title} />
                    {discountPercent > 0 && (
                      <span className="discount-badge">-{discountPercent}%</span>
                    )}
                  </div>
                  <div className="product-details">
                    <h3 className="product-name">{item.title}</h3>
                    <div className="product-price-section">
                      {originalPrice && (
                        <span className="original-price">{formatPrice(originalPrice)}</span>
                      )}
                      <span className="current-price">{formatPrice(itemPrice)}</span>
                    </div>
                    <div className="product-actions">
                      <div className="quantity-selector">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="qty-btn"
                        >
                          −
                        </button>
                        <span className="qty-value">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="qty-btn"
                        >
                          +
                        </button>
                      </div>
                      <div className="action-links">
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="action-link"
                        >
                          Xoá
                        </button>
                        <span className="action-link">Để dành mua sau</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="cart-section">
            <h3 className="section-subtitle">Chọn dịch vụ cộng thêm</h3>
            <label className="service-checkbox">
              <input
                type="checkbox"
                checked={giftWrap}
                onChange={(e) => setGiftWrap(e.target.checked)}
              />
              <span>GÓI QUÀ để gửi tặng - 10.000 đ/gói quà</span>
            </label>
          </div>

          <div className="cart-section">
            <h3 className="section-subtitle">Chọn gói giao hàng</h3>
            <div className="shipping-options">
              <label className="shipping-option">
                <input
                  type="radio"
                  name="shipping"
                  value="standard"
                  checked={shippingMethod === 'standard'}
                  onChange={(e) => setShippingMethod(e.target.value)}
                />
                <div>
                  <strong>Giao hàng Tiêu Chuẩn</strong>
                  <p>Từ 1-3 ngày tại TP. HCM; từ 3-5 ngày đối với các Tỉnh / Thành khác</p>
                </div>
              </label>
              <label className="shipping-option">
                <input
                  type="radio"
                  name="shipping"
                  value="express"
                  checked={shippingMethod === 'express'}
                  onChange={(e) => setShippingMethod(e.target.value)}
                />
                <div>
                  <strong>Giao hàng Nhanh</strong>
                  <p>1 ngày tại TP. HCM; từ 2-3 ngày đối với các Tỉnh / Thành khác</p>
                </div>
              </label>
            </div>
            <p className="shipping-note">Phí sẽ được cập nhật khi nhập địa chỉ</p>
          </div>

          <button className="buy-more-btn" onClick={() => navigate('/')}>
            Mua thêm
          </button>

          <div className="cart-section">
            <div className="discount-section">
              <div className="discount-row">
                <span>Giảm giá: {formatPrice(discount)}</span>
              </div>
              <div className="discount-input-group">
                <input
                  type="text"
                  placeholder="Nhập mã giảm giá"
                  value={discountCode}
                  onChange={(e) => setDiscountCode(e.target.value)}
                  className="discount-input"
                />
                <button onClick={handleApplyDiscount} className="apply-discount-btn">
                  Áp dụng
                </button>
              </div>
            </div>
            <div className="total-section">
              <div className="total-row">
                <span>Tổng cộng:</span>
                <span className="total-amount">{formatPrice(getFinalPrice())}</span>
              </div>
              <p className="vat-note">(Giá đã bao gồm VAT)</p>
            </div>
          </div>
        </div>

        {/* Right Column - Order Information */}
        <div className="cart-right">
          {!isAuthenticated && (
            <>
              <div className="info-banner yellow">
                <Link to="/login">Đăng ký / Đăng nhập để mua hàng tích điểm</Link>
              </div>
              <div className="info-banner yellow">
                <span>ℹ️ Hoặc mua hàng không cần đăng ký</span>
              </div>
            </>
          )}

          <div className="order-info-section">
            <h2 className="section-title">THÔNG TIN ĐẶT HÀNG</h2>

            <div className="form-section">
              <h3 className="form-section-title">1. Địa chỉ giao hàng</h3>
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Nhập họ tên"
                  value={orderInfo.fullName}
                  onChange={(e) => setOrderInfo({...orderInfo, fullName: e.target.value})}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  placeholder="Nhập email"
                  value={orderInfo.email}
                  onChange={(e) => setOrderInfo({...orderInfo, email: e.target.value})}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <input
                  type="tel"
                  placeholder="Nhập Số điện thoại"
                  value={orderInfo.phone}
                  onChange={(e) => setOrderInfo({...orderInfo, phone: e.target.value})}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Nhập địa chỉ giao hàng"
                  value={orderInfo.address}
                  onChange={(e) => setOrderInfo({...orderInfo, address: e.target.value})}
                  className="form-input"
                />
              </div>
              <div className="form-row">
                <select
                  value={orderInfo.province}
                  onChange={(e) => setOrderInfo({...orderInfo, province: e.target.value})}
                  className="form-select"
                >
                  <option value="">Chọn Tỉnh/Thành phố</option>
                  <option value="hcm">TP. Hồ Chí Minh</option>
                  <option value="hn">Hà Nội</option>
                  <option value="dn">Đà Nẵng</option>
                  <option value="other">Khác</option>
                </select>
                <select
                  value={orderInfo.district}
                  onChange={(e) => setOrderInfo({...orderInfo, district: e.target.value})}
                  className="form-select"
                >
                  <option value="">Chọn Quận/Huyện</option>
                  <option value="q1">Quận 1</option>
                  <option value="q2">Quận 2</option>
                  <option value="q3">Quận 3</option>
                  <option value="other">Khác</option>
                </select>
              </div>
            </div>

            <div className="form-section">
              <h3 className="form-section-title">2. Chọn phương thức thanh toán</h3>
              <div className="payment-options">
                <label className="payment-option">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>Thanh toán bằng tiền mặt khi nhận hàng</span>
                </label>
                <label className="payment-option">
                  <input
                    type="radio"
                    name="payment"
                    value="bank"
                    checked={paymentMethod === 'bank'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>Thanh toán chuyển khoản trước qua Thẻ ATM/Internet Banking</span>
                </label>
              </div>
              <label className="invoice-checkbox">
                <input
                  type="checkbox"
                  checked={needInvoice}
                  onChange={(e) => setNeedInvoice(e.target.checked)}
                />
                <span>Yêu cầu xuất hóa đơn GTGT cho đơn hàng này</span>
              </label>
            </div>

            <button onClick={handleCheckout} className="place-order-btn">
              ĐẶT MUA
            </button>
            <p className="order-note">Vui lòng kiểm tra lại đơn hàng trước khi Đặt Mua</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
