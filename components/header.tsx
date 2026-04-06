'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { Home, ChevronDown, Search, User, Phone, Mail } from 'lucide-react';

export interface MenuItem {
  id: string;
  title: string;
  slug: string;
  menu_order: number;
  is_visible: boolean;
  parent_id: string | null;
  children?: MenuItem[];
}

interface HeaderProps {
  menuItems?: MenuItem[];
  schoolName?: string;
  logoUrl?: string;
  bannerUrl?: string;
  parentName?: string;
  phone?: string;
  email?: string;
}

export function Header({
  menuItems = [],
  schoolName = 'Trường THCS Nguyễn Trãi',
  logoUrl = '/placeholder-logo.svg',
  bannerUrl = '/placeholder.jpg',
  parentName = 'Phòng Giáo Dục và Đào Tạo Tây Ninh',
  phone = '+84 276 123 456',
  email = 'thcsnguyentrai@tayninh.edu.vn',
}: HeaderProps) {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const defaultMenu: MenuItem[] = menuItems.length > 0 ? menuItems : [
    { id: '1', title: 'Trang chủ', slug: '/', menu_order: 1, is_visible: true, parent_id: null },
    { id: '2', title: 'Giới thiệu', slug: '/gioi-thieu', menu_order: 2, is_visible: true, parent_id: null, children: [
      { id: '2a', title: 'Lịch sử hình thành', slug: '/gioi-thieu/lich-su', menu_order: 1, is_visible: true, parent_id: '2' },
      { id: '2b', title: 'Cơ cấu tổ chức', slug: '/gioi-thieu/co-cau', menu_order: 2, is_visible: true, parent_id: '2' },
      { id: '2c', title: 'Đội ngũ giáo viên', slug: '/gioi-thieu/doi-ngu', menu_order: 3, is_visible: true, parent_id: '2' },
    ]},
    { id: '3', title: 'Tin tức', slug: '/posts', menu_order: 3, is_visible: true, parent_id: null, children: [
      { id: '3a', title: 'Bản tin nhà trường', slug: '/posts?cat=ban-tin', menu_order: 1, is_visible: true, parent_id: '3' },
      { id: '3b', title: 'Hoạt động đoàn thể', slug: '/posts?cat=hoat-dong', menu_order: 2, is_visible: true, parent_id: '3' },
      { id: '3c', title: 'Thông báo', slug: '/posts?cat=thong-bao', menu_order: 3, is_visible: true, parent_id: '3' },
    ]},
    { id: '4', title: 'Lịch làm việc', slug: '/lich-lam-viec', menu_order: 4, is_visible: true, parent_id: null },
    { id: '5', title: 'Thời khóa biểu', slug: '/thoi-khoa-bieu', menu_order: 5, is_visible: true, parent_id: null },
    { id: '6', title: 'Liên hệ', slug: '/contact', menu_order: 6, is_visible: true, parent_id: null },
    { id: '7', title: 'Sơ đồ cổng', slug: '/so-do', menu_order: 7, is_visible: true, parent_id: null },
  ];

  return (
    <header>
      {/* Top bar */}
      <div className="top-bar">
        <div className="site-container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              <a href={`tel:${phone}`} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Phone size={12} /> {phone}
              </a>
              <a href={`mailto:${email}`} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Mail size={12} /> {email}
              </a>
            </div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <Link href="/admin/login" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <User size={12} /> Đăng nhập
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Header banner */}
      <div className="site-header">
        <div className="site-container">
          <div className="header-inner">
            <div className="header-logo">
              <Link href="/">
                <Image
                  src={logoUrl}
                  alt="Logo trường"
                  width={90}
                  height={90}
                  style={{ objectFit: 'contain' }}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (target.src.includes('placeholder-logo.svg')) {
                      target.style.display = 'none'; // Avoid infinite loop
                    } else {
                      target.src = '/placeholder-logo.svg';
                    }
                  }}
                />
              </Link>
            </div>
            <div className="header-school-info">
              <div className="school-parent">{parentName}</div>
              <div className="school-name">{schoolName}</div>
            </div>
            <div className="header-banner-image">
              <Image
                src={bannerUrl}
                alt="Trường học"
                width={360}
                height={90}
                style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="main-nav">
        <div className="site-container">
          <ul className="nav-list">
            <li className="nav-item">
              <Link href="/" className="nav-home-icon" aria-label="Trang chủ">
                <Home size={18} color="#fff" />
              </Link>
            </li>
            {defaultMenu.filter(item => item.slug !== '/').map((item) => (
              <li
                key={item.id}
                className="nav-item"
                onMouseEnter={() => setActiveMenu(item.id)}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <Link href={item.slug}>
                  {item.title}
                  {item.children && item.children.length > 0 && (
                    <ChevronDown size={14} />
                  )}
                </Link>
                {item.children && item.children.length > 0 && (
                  <div className="nav-dropdown">
                    {item.children.map((child) => (
                      <Link key={child.id} href={child.slug}>
                        {child.title}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
