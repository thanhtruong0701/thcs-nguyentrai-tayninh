import Link from 'next/link';
import { ExternalLink, BarChart2, Image as ImageIcon, FileText } from 'lucide-react';

interface Widget {
  id: string;
  title: string;
  type: string;
  content: any;
  widget_order: number;
  position: string;
}

interface SidebarProps {
  widgets?: Widget[];
  recentPosts?: Array<{ id: string; title: string; slug: string; published_at: string }>;
}

export function Sidebar({ widgets = [], recentPosts = [] }: SidebarProps) {
  const defaultPosts = recentPosts.length > 0 ? recentPosts : [
    { id: '1', title: 'Lịch làm việc từ 23.3 đến ngày 29.3.2026', slug: '/posts/lich-lam-viec-1', published_at: '2026-03-23' },
    { id: '2', title: 'Lịch công tác tuần từ 9.3 - 14.3.2026', slug: '/posts/lich-cong-tac-2', published_at: '2026-03-09' },
    { id: '3', title: 'Thông báo về kỳ thi học kỳ II năm học 2025-2026', slug: '/posts/thong-bao-thi', published_at: '2026-03-01' },
    { id: '4', title: 'Lịch làm việc từ 02.03 đến 07.03.2026', slug: '/posts/lich-lam-viec-2', published_at: '2026-03-02' },
    { id: '5', title: 'Kế hoạch tổ chức hoạt động trải nghiệm 2025-2026', slug: '/posts/ke-hoach-trai-nghiem', published_at: '2026-02-25' },
  ];

  return (
    <aside className="sidebar">
      {/* Thông báo */}
      <div className="widget-box">
        <div className="widget-header">
          <FileText size={14} /> Thông báo
        </div>
        <div className="widget-body">
          <ul className="sidebar-link-list">
            {defaultPosts.map((post) => (
              <li key={post.id}>
                <Link href={post.slug}>
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Hệ thống nghiệp vụ */}
      <div className="widget-box">
        <div className="widget-header">
          <ExternalLink size={14} /> Hệ thống nghiệp vụ
        </div>
        <div className="widget-body" style={{ padding: 0 }}>
          {[
            { label: 'Cơ sở dữ liệu ngành', href: 'https://csdl.moet.gov.vn' },
            { label: 'Cổng thông tin quản lý trường học', href: 'https://truonghoccongso.moet.gov.vn' },
            { label: 'Hệ thống quản lý và thi trực tuyến', href: '#' },
            { label: 'Họp trực tuyến', href: '#' },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'block',
                padding: '9px 12px',
                fontSize: 13,
                color: '#1a4fa0',
                borderBottom: '1px solid #f0f0f0',
                fontWeight: 500,
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      {/* Văn bản phòng */}
      <div className="widget-box">
        <div className="widget-header">
          <FileText size={14} /> Văn bản phòng
        </div>
        <div className="widget-body">
          <ul className="sidebar-link-list">
            {[
              { label: 'Quyết định 1124/UBND-NC', href: '#' },
              { label: 'Kế hoạch 122/KH-PGDĐT', href: '#' },
              { label: 'Quyết định 2819/QĐ-UBND', href: '#' },
              { label: 'Hướng dẫn 354/PGDĐT-GDTH', href: '#' },
            ].map((doc) => (
              <li key={doc.label}>
                <Link href={doc.href}>{doc.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Thư viện ảnh */}
      <div className="widget-box">
        <div className="widget-header">
          <ImageIcon size={14} /> Thư viện ảnh
        </div>
        <div className="widget-body">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
            {[
              { label: '50 năm thành lập trường', href: '/gallery/50-nam' },
              { label: 'Ngày NGVN 20/11', href: '/gallery/ngay-nha-giao' },
              { label: 'Khai giảng', href: '/gallery/khai-giang' },
              { label: 'Vui chơi', href: '/gallery/vui-choi' },
            ].map((album) => (
              <Link
                key={album.href}
                href={album.href}
                style={{
                  display: 'block',
                  background: '#f5f5f5',
                  border: '1px solid #e0e0e0',
                  borderRadius: 3,
                  padding: '8px 6px',
                  fontSize: 11.5,
                  color: '#333',
                  textAlign: 'center',
                  lineHeight: 1.3,
                }}
              >
                📷 {album.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Thống kê truy cập */}
      <div className="widget-box">
        <div className="widget-header">
          <BarChart2 size={14} /> Thống kê truy cập
        </div>
        <div className="widget-body">
          <div className="stats-item">
            <span className="stat-icon">🟢</span>
            <span>Đang truy cập</span>
            <span className="stats-count">12</span>
          </div>
          <div className="stats-item">
            <span className="stat-icon">🔍</span>
            <span>Máy chủ tìm kiếm</span>
            <span className="stats-count">1</span>
          </div>
          <div className="stats-item">
            <span className="stat-icon">👤</span>
            <span>Khách viếng thăm</span>
            <span className="stats-count">9</span>
          </div>
          <div style={{ borderTop: '1px dashed #e0e0e0', marginTop: 8, paddingTop: 8 }}>
            <div className="stats-item">
              <span className="stat-icon">📅</span>
              <span>Hôm nay</span>
              <span className="stats-count">450</span>
            </div>
            <div className="stats-item">
              <span className="stat-icon">📆</span>
              <span>Tháng hiện tại</span>
              <span className="stats-count">12,540</span>
            </div>
            <div className="stats-item">
              <span className="stat-icon">📊</span>
              <span>Tổng lượt truy cập</span>
              <span className="stats-count">125,000</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
