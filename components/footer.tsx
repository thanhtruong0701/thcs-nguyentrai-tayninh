import Link from 'next/link';
import { MapPin, Phone, Mail, Globe } from 'lucide-react';

interface FooterProps {
  schoolName?: string;
  address?: string;
  phone?: string;
  email?: string;
  website?: string;
}

export function Footer({
  schoolName = 'Trường THCS Nguyễn Trãi',
  address = 'Tây Ninh, Việt Nam',
  phone = '+84 276 123 456',
  email = 'thcsnguyentrai@tayninh.edu.vn',
  website = 'https://thcs-nguyentrai.tayninh.edu.vn',
}: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-inner">
          <div className="footer-info">
            <div className="footer-school-name">{schoolName}</div>
            <p><MapPin size={14} /> {address}</p>
            <p><Phone size={14} /> Điện thoại: {phone}</p>
            <p><Mail size={14} /> Email: <a href={`mailto:${email}`} style={{ color: 'rgba(255,255,255,0.8)' }}>{email}</a></p>
            <p><Globe size={14} /> Website: <a href={website} style={{ color: 'rgba(255,255,255,0.8)' }}>{website}</a></p>
          </div>
          <div className="footer-info">
            <div className="footer-school-name">Liên kết nhanh</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {[
                { label: 'Trang chủ', href: '/' },
                { label: 'Tin tức - Sự kiện', href: '/posts' },
                { label: 'Giới thiệu nhà trường', href: '/gioi-thieu' },
                { label: 'Liên hệ', href: '/contact' },
                { label: 'Quản trị viên', href: '/admin' },
              ].map(link => (
                <li key={link.href} style={{ marginBottom: 4 }}>
                  <Link href={link.href} style={{ color: 'rgba(255,255,255,0.8)', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ color: '#ffd' }}>▸</span> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          © {new Date().getFullYear()} {schoolName}. Thiết kế và phát triển bởi hệ thống CMS nội bộ.
        </div>
      </div>
    </footer>
  );
}
