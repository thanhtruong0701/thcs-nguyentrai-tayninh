'use client';

import { useState } from 'react';
import Link from 'next/link';
import { LayoutDashboard, FileText, Tag, Image, Menu, Settings, LogOut, BookOpen, X } from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div style={{ minHeight: '100vh', background: '#f1f5f9' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700;800&display=swap');
        
        body { margin: 0; font-family: 'Be Vietnam Pro', sans-serif; }
        * { box-sizing: border-box; }
        
        @media (max-width: 768px) {
          .admin-sidebar {
            transform: translateX(-100%);
            transition: transform 0.3s ease;
          }
          .admin-sidebar.open {
            transform: translateX(0);
          }
          .admin-main {
            margin-left: 0 !important;
          }
          .mobile-header {
            display: flex !important;
          }
        }
      `}</style>
      <div style={{ display: 'flex', minHeight: '100vh', position: 'relative' }}>
          
          {/* Mobile Header Toggle */}
          <div className="mobile-header" style={{
            display: 'none',
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            height: 56,
            background: '#1e293b',
            color: '#fff',
            alignItems: 'center',
            padding: '0 16px',
            zIndex: 60,
            justifyContent: 'space-between'
          }}>
            <div style={{ fontWeight: 700, fontSize: 14 }}>Admin Panel</div>
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', padding: 8 }}
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Admin Sidebar */}
          <nav 
            className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}
            style={{
              width: 240,
              background: '#1e293b',
              color: '#fff',
              position: 'fixed',
              top: 0,
              left: 0,
              height: '100vh',
              overflowY: 'auto',
              zIndex: 100,
              flexShrink: 0,
            }}
          >
            {/* Logo */}
            <div style={{ padding: '16px 16px 14px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 36, height: 36, background: '#BAE6FD', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>
                  🏫
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>Admin Panel</div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>THCS Nguyễn Trãi</div>
                </div>
              </div>
            </div>

            {/* Nav links */}
            <div style={{ padding: '8px 0' }}>
              <p style={{ padding: '6px 16px 4px', fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: 1, margin: 0 }}>Tổng quan</p>
              {[
                { href: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
              ].map(item => (
                <Link key={item.href} href={item.href} onClick={() => setSidebarOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 16px', color: 'rgba(255,255,255,0.75)', fontSize: 13.5, textDecoration: 'none' }}>
                  <item.icon size={16} /> {item.label}
                </Link>
              ))}
            </div>

            <div style={{ padding: '8px 0', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <p style={{ padding: '6px 16px 4px', fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: 1, margin: 0 }}>Nội dung</p>
              {[
                { href: '/admin/posts', icon: FileText, label: 'Bài viết' },
                { href: '/admin/posts/new', icon: BookOpen, label: 'Thêm bài viết' },
                { href: '/admin/categories', icon: Tag, label: 'Danh mục' },
                { href: '/admin/images', icon: Image, label: 'Thư viện ảnh' },
              ].map(item => (
                <Link key={item.href} href={item.href} onClick={() => setSidebarOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 16px', color: 'rgba(255,255,255,0.75)', fontSize: 13.5, textDecoration: 'none' }}>
                  <item.icon size={16} /> {item.label}
                </Link>
              ))}
            </div>

            <div style={{ padding: '8px 0', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <p style={{ padding: '6px 16px 4px', fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: 1, margin: 0 }}>Giao diện</p>
              {[
                { href: '/admin/menu', icon: Menu, label: 'Quản lý Menu' },
                { href: '/admin/settings', icon: Settings, label: 'Cài đặt trang web' },
              ].map(item => (
                <Link key={item.href} href={item.href} onClick={() => setSidebarOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 16px', color: 'rgba(255,255,255,0.75)', fontSize: 13.5, textDecoration: 'none' }}>
                  <item.icon size={16} /> {item.label}
                </Link>
              ))}
            </div>

            <div style={{ padding: '8px 0', borderTop: '1px solid rgba(255,255,255,0.06)', marginTop: 'auto' }}>
              {[
                { href: '/', icon: BookOpen, label: 'Xem trang web' },
                { href: '/api/admin/logout', icon: LogOut, label: 'Đăng xuất' },
              ].map(item => (
                <Link key={item.href} href={item.href} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 16px', color: 'rgba(255,255,255,0.6)', fontSize: 13.5, textDecoration: 'none' }}>
                  <item.icon size={16} /> {item.label}
                </Link>
              ))}
            </div>
          </nav>

          {/* Main content */}
          <main className="admin-main" style={{ 
            flex: 1, 
            marginLeft: 240, 
            minHeight: '100vh',
            paddingTop: sidebarOpen ? 0 : 0 // Header offset handled in components if needed
          }}>
            <div style={{ height: 56, display: 'none' }} className="mobile-header"></div> {/* Spacer for fixed mobile header */}
            {children}
          </main>

          {/* Overlay for mobile sidebar */}
          {sidebarOpen && (
            <div 
              onClick={() => setSidebarOpen(false)}
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'rgba(0,0,0,0.5)',
                zIndex: 90
              }}
            />
          )}
        </div>
      </div>
  );
}
