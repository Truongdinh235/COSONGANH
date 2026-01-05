import React, { useState } from 'react';
import './Support.css';

const Support = () => {
  const [activeTab, setActiveTab] = useState('contact');

  return (
    <div className="support-page">
      <div className="support-header">
        <h1>🛟 Hỗ Trợ Khách Hàng</h1>
        <p>Chúng tôi luôn sẵn sàng hỗ trợ bạn</p>
      </div>

      <div className="support-tabs">
        <button
          className={`support-tab ${activeTab === 'contact' ? 'active' : ''}`}
          onClick={() => setActiveTab('contact')}
        >
          📞 Thông Tin Liên Hệ
        </button>
        <button
          className={`support-tab ${activeTab === 'policy' ? 'active' : ''}`}
          onClick={() => setActiveTab('policy')}
        >
          📋 Chính Sách & Hướng Dẫn
        </button>
      </div>

      <div className="support-content">
        {activeTab === 'contact' && (
          <div className="contact-section">
            <div className="contact-grid">
              <div className="contact-card">
                <div className="contact-icon">📞</div>
                <h3>Số Điện Thoại Hỗ Trợ</h3>
                <div className="contact-info">
                  <p className="contact-label">Hotline:</p>
                  <a href="tel:02873007684" className="contact-value phone">
                    028 7300 7684
                  </a>
                  <p className="contact-label">Hotline 24/7:</p>
                  <a href="tel:1900123456" className="contact-value phone">
                    1900 123 456
                  </a>
                  <p className="contact-note">Hỗ trợ từ 8:00 - 22:00 hàng ngày</p>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-icon">✉️</div>
                <h3>Email Chăm Sóc Khách Hàng</h3>
                <div className="contact-info">
                  <p className="contact-label">Email hỗ trợ:</p>
                  <a href="mailto:support@truongdinhshop.com" className="contact-value email">
                    support@truongdinhshop.com
                  </a>
                  <p className="contact-label">Email khiếu nại:</p>
                  <a href="mailto:complaint@truongdinhshop.com" className="contact-value email">
                    complaint@truongdinhshop.com
                  </a>
                  <p className="contact-note">Phản hồi trong vòng 24 giờ</p>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-icon">📍</div>
                <h3>Địa Chỉ Cửa Hàng</h3>
                <div className="contact-info">
                  <p className="contact-value address">
                    Số 123, Đường Trương Định<br />
                    Phường 12, Quận 3<br />
                    TP. Hồ Chí Minh
                  </p>
                  <button className="map-btn" onClick={() => window.open('https://maps.google.com', '_blank')}>
                    Xem Bản Đồ →
                  </button>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-icon">🕐</div>
                <h3>Giờ Làm Việc</h3>
                <div className="contact-info">
                  <div className="working-hours">
                    <div className="hours-row">
                      <span className="day">Thứ 2 - Thứ 6:</span>
                      <span className="time">8:00 - 20:00</span>
                    </div>
                    <div className="hours-row">
                      <span className="day">Thứ 7:</span>
                      <span className="time">8:00 - 18:00</span>
                    </div>
                    <div className="hours-row">
                      <span className="day">Chủ Nhật:</span>
                      <span className="time">9:00 - 17:00</span>
                    </div>
                    <div className="hours-row holiday">
                      <span className="day">Ngày Lễ:</span>
                      <span className="time">Nghỉ</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-form-section">
              <h2>Gửi Yêu Cầu Hỗ Trợ</h2>
              <form className="support-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Họ và Tên *</label>
                    <input type="text" required />
                  </div>
                  <div className="form-group">
                    <label>Email *</label>
                    <input type="email" required />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Số Điện Thoại *</label>
                    <input type="tel" required />
                  </div>
                  <div className="form-group">
                    <label>Loại Yêu Cầu *</label>
                    <select required>
                      <option value="">Chọn loại yêu cầu</option>
                      <option value="order">Hỏi về đơn hàng</option>
                      <option value="product">Hỏi về sản phẩm</option>
                      <option value="return">Yêu cầu đổi trả</option>
                      <option value="other">Khác</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>Nội Dung *</label>
                  <textarea rows="5" required></textarea>
                </div>
                <button type="submit" className="submit-support-btn">
                  Gửi Yêu Cầu
                </button>
              </form>
            </div>
          </div>
        )}

        {activeTab === 'policy' && (
          <div className="policy-section">
            <div className="policy-header">
              <h2>Chính Sách Đổi Trả</h2>
              <p>Chúng tôi cam kết đảm bảo quyền lợi của khách hàng</p>
            </div>

            <div className="policy-content">
              <div className="policy-card">
                <div className="policy-icon">✅</div>
                <h3>Điều Kiện Đổi Trả</h3>
                <div className="policy-details">
                  <p className="policy-intro">
                    Chúng tôi chấp nhận đổi trả sách trong các trường hợp sau:
                  </p>
                  <ul className="policy-list">
                    <li>
                      <strong>Sách lỗi in:</strong> Sách bị in sai, thiếu trang, in đè, mờ, không rõ nét
                    </li>
                    <li>
                      <strong>Sách bị rách:</strong> Bìa sách hoặc trang sách bị rách, hỏng do lỗi sản xuất
                    </li>
                    <li>
                      <strong>Sai nội dung:</strong> Sách không đúng với mô tả trên website, sai tựa đề hoặc tác giả
                    </li>
                    <li>
                      <strong>Sách bị hỏng:</strong> Sách bị cong vênh, ẩm mốc, có mùi lạ do lỗi bảo quản
                    </li>
                    <li>
                      <strong>Sách không đúng chất lượng:</strong> Giấy kém chất lượng, mực in phai màu
                    </li>
                  </ul>
                  <div className="policy-note">
                    <strong>Lưu ý:</strong> Sách phải còn nguyên tem, nhãn mác và chưa qua sử dụng.
                  </div>
                </div>
              </div>

              <div className="policy-card">
                <div className="policy-icon">⏰</div>
                <h3>Thời Gian Đổi Trả</h3>
                <div className="policy-details">
                  <div className="time-table">
                    <div className="time-item">
                      <span className="time-label">Thời gian nhận yêu cầu:</span>
                      <span className="time-value">Trong vòng 7 ngày kể từ ngày nhận hàng</span>
                    </div>
                    <div className="time-item">
                      <span className="time-label">Thời gian xử lý:</span>
                      <span className="time-value">3-5 ngày làm việc sau khi nhận được sách</span>
                    </div>
                    <div className="time-item">
                      <span className="time-label">Thời gian hoàn tiền:</span>
                      <span className="time-value">5-7 ngày làm việc sau khi xác nhận đổi trả</span>
                    </div>
                  </div>
                  <div className="policy-note">
                    <strong>Ví dụ:</strong> Nếu bạn nhận hàng ngày 01/01, bạn có thể yêu cầu đổi trả đến hết ngày 08/01.
                  </div>
                </div>
              </div>

              <div className="policy-card">
                <div className="policy-icon">📝</div>
                <h3>Quy Trình Đổi Trả</h3>
                <div className="policy-details">
                  <div className="process-steps">
                    <div className="step">
                      <div className="step-number">1</div>
                      <div className="step-content">
                        <h4>Liên Hệ Hỗ Trợ</h4>
                        <p>
                          Gọi hotline <strong>028 7300 7684</strong> hoặc gửi email đến 
                          <strong> support@truongdinhshop.com</strong> với tiêu đề "Yêu cầu đổi trả - [Mã đơn hàng]"
                        </p>
                      </div>
                    </div>

                    <div className="step">
                      <div className="step-number">2</div>
                      <div className="step-content">
                        <h4>Cung Cấp Thông Tin</h4>
                        <p>
                          Cung cấp mã đơn hàng, hình ảnh sách bị lỗi và mô tả chi tiết vấn đề. 
                          Nhân viên sẽ xác nhận và hướng dẫn các bước tiếp theo.
                        </p>
                      </div>
                    </div>

                    <div className="step">
                      <div className="step-number">3</div>
                      <div className="step-content">
                        <h4>Gửi Sách Về</h4>
                        <p>
                          Đóng gói sách cẩn thận, giữ nguyên tem nhãn và gửi về địa chỉ cửa hàng. 
                          Chúng tôi sẽ hỗ trợ phí vận chuyển nếu sách thực sự bị lỗi.
                        </p>
                      </div>
                    </div>

                    <div className="step">
                      <div className="step-number">4</div>
                      <div className="step-content">
                        <h4>Kiểm Tra & Xử Lý</h4>
                        <p>
                          Sau khi nhận được sách, chúng tôi sẽ kiểm tra trong 3-5 ngày làm việc. 
                          Nếu đủ điều kiện đổi trả, chúng tôi sẽ tiến hành đổi sách mới hoặc hoàn tiền.
                        </p>
                      </div>
                    </div>

                    <div className="step">
                      <div className="step-number">5</div>
                      <div className="step-content">
                        <h4>Hoàn Tất</h4>
                        <p>
                          Bạn sẽ nhận được sách mới hoặc tiền hoàn lại tùy theo yêu cầu của bạn. 
                          Chúng tôi sẽ thông báo qua email và SMS.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="policy-card">
                <div className="policy-icon">❌</div>
                <h3>Trường Hợp Không Được Đổi Trả</h3>
                <div className="policy-details">
                  <ul className="policy-list">
                    <li>Sách đã qua sử dụng, có dấu hiệu đọc, ghi chú, đánh dấu</li>
                    <li>Sách bị hỏng do lỗi của khách hàng (rơi, ướt, cháy...)</li>
                    <li>Yêu cầu đổi trả sau 7 ngày kể từ ngày nhận hàng</li>
                    <li>Sách không còn tem, nhãn mác hoặc bao bì gốc</li>
                    <li>Sách đã được đổi trả một lần trước đó</li>
                    <li>Sách thuộc danh mục "Sách đặc biệt - không đổi trả"</li>
                  </ul>
                </div>
              </div>

              <div className="policy-card highlight">
                <div className="policy-icon">💡</div>
                <h3>Mẹo Để Đổi Trả Thành Công</h3>
                <div className="policy-details">
                  <ul className="policy-list">
                    <li>Kiểm tra sách ngay khi nhận hàng để phát hiện lỗi sớm</li>
                    <li>Chụp ảnh rõ ràng các lỗi của sách để làm bằng chứng</li>
                    <li>Giữ nguyên bao bì và tem nhãn của sách</li>
                    <li>Liên hệ hỗ trợ càng sớm càng tốt trong vòng 7 ngày</li>
                    <li>Cung cấp đầy đủ thông tin đơn hàng và mô tả chi tiết vấn đề</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Support;

