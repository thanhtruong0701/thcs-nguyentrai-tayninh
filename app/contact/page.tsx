'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Sidebar } from '@/components/sidebar';
import Link from 'next/link';
import { MapPin, Phone, Mail, Globe, Clock, CheckCircle } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Header />
      <main>
        <div className="site-container">
          <div style={{ padding: '10px 0', fontSize: 13, color: '#666', borderBottom: '1px solid #e0e0e0', marginBottom: 12 }}>
            <Link href="/" style={{ color: '#BAE6FD' }}>Trang chủ</Link> &rsaquo; Liên hệ
          </div>
          <div className="main-layout">
            <div className="main-content">
              <div className="widget-box">
                <div className="section-header">📞 Liên hệ với chúng tôi</div>
                <div style={{ padding: 16 }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                    <div style={{ order: 1 }}>
                      <h2 style={{ fontSize: 16, fontWeight: 700, color: '#BAE6FD', marginBottom: 16 }}>
                        Thông tin liên hệ
                      </h2>
                      {/* ... (contact info details) ... */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        <div style={{ display: 'flex', gap: 10 }}>
                          <MapPin size={18} color="#BAE6FD" style={{ flexShrink: 0, marginTop: 2 }} />
                          <div>
                            <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 2 }}>Địa chỉ</div>
                            <div style={{ fontSize: 13, color: '#555' }}>Tây Ninh, Việt Nam</div>
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: 10 }}>
                          <Phone size={18} color="#BAE6FD" style={{ flexShrink: 0, marginTop: 2 }} />
                          <div>
                            <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 2 }}>Điện thoại</div>
                            <div style={{ fontSize: 13, color: '#555' }}>+84 276 123 456</div>
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: 10 }}>
                          <Mail size={18} color="#BAE6FD" style={{ flexShrink: 0, marginTop: 2 }} />
                          <div>
                            <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 2 }}>Email</div>
                            <div style={{ fontSize: 13, color: '#555' }}>thcsnguyentrai@tayninh.edu.vn</div>
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: 10 }}>
                          <Clock size={18} color="#BAE6FD" style={{ flexShrink: 0, marginTop: 2 }} />
                          <div>
                            <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 2 }}>Giờ làm việc</div>
                            <div style={{ fontSize: 13, color: '#555' }}>Thứ 2 - Thứ 6: 7:00 - 17:00</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div style={{ order: 2 }}>
                      <h2 style={{ fontSize: 16, fontWeight: 700, color: '#BAE6FD', marginBottom: 16 }}>
                        Gửi tin nhắn
                      </h2>
                      
                      {submitted ? (
                        <div style={{ 
                          padding: '30px 20px', 
                          background: '#f0fdf4', 
                          border: '1px solid #bbf7d0', 
                          borderRadius: 6,
                          textAlign: 'center',
                          color: '#166534'
                        }}>
                          <CheckCircle size={40} style={{ marginBottom: 12 }} />
                          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>Cảm ơn bạn!</div>
                          <div style={{ fontSize: 14 }}>Tin nhắn của bạn đã được gửi thành công. Chúng tôi sẽ phản hồi sớm nhất có thể.</div>
                          <button 
                            onClick={() => setSubmitted(false)}
                            style={{ 
                              marginTop: 16, 
                              background: '#16a34a', 
                              color: '#fff', 
                              border: 'none', 
                              padding: '8px 16px', 
                              borderRadius: 4, 
                              cursor: 'pointer',
                              fontSize: 13,
                              fontWeight: 600
                            }}
                          >
                            Gửi tin nhắn khác
                          </button>
                        </div>
                      ) : (
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                          <input
                            required
                            type="text"
                            placeholder="Họ và tên"
                            style={{ border: '1px solid #ddd', borderRadius: 3, padding: '8px 12px', fontSize: 13 }}
                          />
                          <input
                            required
                            type="email"
                            placeholder="Email"
                            style={{ border: '1px solid #ddd', borderRadius: 3, padding: '8px 12px', fontSize: 13 }}
                          />
                          <input
                            required
                            type="text"
                            placeholder="Tiêu đề"
                            style={{ border: '1px solid #ddd', borderRadius: 3, padding: '8px 12px', fontSize: 13 }}
                          />
                          <textarea
                            required
                            placeholder="Nội dung tin nhắn"
                            rows={5}
                            style={{ border: '1px solid #ddd', borderRadius: 3, padding: '8px 12px', fontSize: 13, resize: 'vertical' }}
                          />
                          <button
                            type="submit"
                            style={{
                              background: '#BAE6FD',
                              color: '#fff',
                              border: 'none',
                              borderRadius: 3,
                              padding: '10px 20px',
                              fontSize: 13,
                              fontWeight: 600,
                              cursor: 'pointer',
                              alignSelf: 'flex-start',
                            }}
                          >
                            Gửi tin nhắn
                          </button>
                        </form>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <Sidebar />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
