import Link from 'next/link';
import Image from 'next/image';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Sidebar } from '@/components/sidebar';
import { getPublishedPosts, getCategories, getMenuItems, getSchoolInfo } from '@/lib/db';
import { Calendar, Eye, ChevronRight, BookOpen, Users, Trophy, Megaphone } from 'lucide-react';

// Fallback data for when DB is not connected
const FALLBACK_POSTS = [
  {
    id: '1',
    title: 'TRƯỜNG THCS NGUYỄN TRÃI TỔ CHỨC LỄ KHAI GIẢNG NĂM HỌC 2025-2026',
    slug: 'le-khai-giang-2025-2026',
    excerpt: 'Ngày 5/9/2025, Trường THCS Nguyễn Trãi long trọng tổ chức Lễ khai giảng năm học 2025-2026 với sự tham dự của đông đảo thầy cô, phụ huynh và học sinh...',
    published_at: '2025-09-05',
    thumbnail_url: null,
    category: { name: 'Bản tin nhà trường', slug: 'ban-tin' },
    author: { full_name: 'Ban biên tập' },
  },
  {
    id: '2',
    title: 'Hội thi "Văn hay – Chữ tốt" năm học 2025-2026',
    slug: 'hoi-thi-van-hay-chu-tot',
    excerpt: 'Chiều ngày 15/12/2025, tổ Văn – Nghệ thuật đã tổ chức Hội thi "Văn hay – Chữ tốt"...',
    published_at: '2025-12-15',
    thumbnail_url: null,
    category: { name: 'Hoạt động', slug: 'hoat-dong' },
    author: { full_name: 'Ban biên tập' },
  },
  {
    id: '3',
    title: 'Chi đoàn Giáo viên hưởng ứng Ngày Chủ nhật xanh',
    slug: 'chu-nhat-xanh',
    excerpt: 'Thực hiện Ngày Chủ nhật xanh, Chi đoàn Giáo viên THCS Nguyễn Trãi đã tổ chức hoạt động trồng cây xanh...',
    published_at: '2026-01-20',
    thumbnail_url: null,
    category: { name: 'Đoàn thể', slug: 'doan-the' },
    author: { full_name: 'Đoàn trường' },
  },
  {
    id: '4',
    title: 'Kết quả tự đánh giá chất lượng giáo dục giai đoạn 2021-2025',
    slug: 'ket-qua-danh-gia-2021-2025',
    excerpt: 'Nhà trường công khai kết quả tự đánh giá chất lượng giáo dục theo quy định...',
    published_at: '2025-12-20',
    thumbnail_url: null,
    category: { name: 'Công khai', slug: 'cong-khai' },
    author: { full_name: 'Ban biên tập' },
  },
  {
    id: '5',
    title: 'Lịch làm việc từ 23.3 đến ngày 29.3.2026',
    slug: 'lich-lam-viec-23-3-2026',
    excerpt: 'Lịch công tác tuần từ ngày 23 tháng 3 đến ngày 29 tháng 3 năm 2026...',
    published_at: '2026-03-23',
    thumbnail_url: null,
    category: { name: 'Lịch công tác', slug: 'lich-cong-tac' },
    author: { full_name: 'Ban biên tập' },
  },
  {
    id: '6',
    title: 'Lễ kết nạp Đảng viên mới - Chi bộ Trường THCS Nguyễn Trãi',
    slug: 'le-ket-nap-dang-vien-moi',
    excerpt: 'Chi bộ Đảng Trường THCS Nguyễn Trãi long trọng tổ chức Lễ kết nạp 2 quần chúng ưu tú vào Đảng Cộng sản Việt Nam...',
    published_at: '2025-11-10',
    thumbnail_url: null,
    category: { name: 'Chi bộ Đảng', slug: 'chi-bo-dang' },
    author: { full_name: 'Ban biên tập' },
  },
];

const CATEGORIES = [
  { id: '1', name: 'Bản tin nhà trường', slug: 'ban-tin', icon: BookOpen, color: '#BAE6FD' },
  { id: '2', name: 'Hoạt động đoàn thể', slug: 'hoat-dong', icon: Users, color: '#0056b3' },
  { id: '3', name: 'Thành tích', slug: 'thanh-tich', icon: Trophy, color: '#e67e00' },
  { id: '4', name: 'Thông báo', slug: 'thong-bao', icon: Megaphone, color: '#16a34a' },
];

async function getPosts() {
  try {
    const posts = await getPublishedPosts();
    return posts || FALLBACK_POSTS;
  } catch {
    return FALLBACK_POSTS;
  }
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

import { HeroSlider } from '@/components/hero-slider';

export default async function Home() {
  const [posts, categories, menuItems, schoolInfo] = await Promise.all([
    getPosts(),
    getCategories(),
    getMenuItems(),
    getSchoolInfo()
  ]);
  
  const pinnedPost = posts[0];
  const restPosts = posts.slice(1);

  return (
    <>
      <Header 
        menuItems={menuItems} 
        schoolName={schoolInfo?.school_name} 
        logoUrl={schoolInfo?.logo_url} 
        bannerUrl={schoolInfo?.banner_url}
        parentName={schoolInfo?.parent_name}
        phone={schoolInfo?.phone}
        email={schoolInfo?.email}
      />
      <main>
        <div className="site-container">
          <div className="main-layout">
            {/* Main content */}
            <div className="main-content">
              {/* Hero Slider */}
              <div style={{ marginBottom: 12 }}>
                <HeroSlider />
              </div>

              {/* Quick Actions (Moved below slider) */}
              <div className="quick-actions" style={{ marginBottom: 12 }}>
                <Link href="/posts?cat=tai-nguyen" className="quick-action-btn">
                  📚 Tài nguyên
                </Link>
                <Link href="/gallery" className="quick-action-btn">
                  🖼️ Album ảnh
                </Link>
                <Link href="/tham-do-y-kien" className="quick-action-btn">
                  📊 Thăm dò ý kiến
                </Link>
                <Link href="/posts?cat=video" className="quick-action-btn">
                  🎬 Video
                </Link>
              </div>

              {/* Featured/Pinned post */}
              {pinnedPost && (
                <div className="widget-box" style={{ marginBottom: 12 }}>
                  <div className="section-header">
                    📌 Thông báo nổi bật
                  </div>
                  <div style={{ padding: 12 }}>
                    <div style={{
                      display: 'flex',
                      gap: 14,
                      padding: '10px 0',
                      borderBottom: '1px solid #eee',
                    }}>
                      <div style={{
                        width: 130,
                        height: 90,
                        flexShrink: 0,
                        background: 'linear-gradient(135deg, #BAE6FD 0%, #900015 100%)',
                        borderRadius: 4,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 32,
                      }}>
                        📢
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 11.5, color: '#888', marginBottom: 4 }}>
                          🏫 {(pinnedPost as any).category?.name} &nbsp;|&nbsp;  
                          📅 {formatDate((pinnedPost as any).published_at)}
                        </div>
                        <Link href={`/posts/${(pinnedPost as any).slug || (pinnedPost as any).id}`} style={{ color: '#1a1a1a', fontWeight: 700, fontSize: 14.5, lineHeight: 1.4, display: 'block', marginBottom: 6 }}>
                          {(pinnedPost as any).title}
                        </Link>
                        <p style={{ fontSize: 13, color: '#555', margin: 0, lineHeight: 1.5 }}>
                          {(pinnedPost as any).excerpt}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Bản tin nhà trường */}
              <div className="widget-box" style={{ marginBottom: 12 }}>
                <div className="section-header">
                  📰 Bản tin nhà trường
                </div>
                <div style={{ padding: '4px 12px' }}>
                  {posts.filter((p: any) => p.category?.slug === 'ban-tin').slice(0, 3).map((post: any) => (
                    <div key={post.id} className="post-card">
                      <div className="post-card-thumb">
                        <div style={{
                          width: '100%',
                          height: '100%',
                          background: `linear-gradient(135deg, #BAE6FD22 0%, #BAE6FD55 100%)`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 24,
                        }}>
                          🏫
                        </div>
                      </div>
                      <div className="post-card-content">
                        <div className="post-card-meta">
                          <Calendar size={11} style={{ display: 'inline', marginRight: 4 }} />
                          {formatDate(post.published_at)} | {post.category?.name}
                        </div>
                        <div className="post-card-title">
                          <Link href={`/posts/${post.slug || post.id}`}>{post.title}</Link>
                        </div>
                        <div className="post-card-excerpt">{post.excerpt}</div>
                      </div>
                    </div>
                  ))}
                  <div style={{ textAlign: 'right', padding: '8px 0' }}>
                    <Link href="/posts" style={{ color: '#BAE6FD', fontSize: 13, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      Xem thêm <ChevronRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Hoạt động đoàn thể */}
              <div className="widget-box" style={{ marginBottom: 12 }}>
                <div className="section-header">
                  🎭 Hoạt động đoàn thể
                </div>
                <div style={{ padding: '4px 12px' }}>
                  {posts.filter((p: any) => p.category?.slug === 'hoat-dong').slice(0, 2).map((post: any, idx: number) => (
                    <div key={post.id} className="post-card">
                      <div className="post-card-thumb">
                        <div style={{
                          width: '100%',
                          height: '100%',
                          background: `linear-gradient(135deg, #0056b322 0%, #0056b355 100%)`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 24,
                        }}>
                          🌿
                        </div>
                      </div>
                      <div className="post-card-content">
                        <div className="post-card-meta">
                          <Calendar size={11} style={{ display: 'inline', marginRight: 4 }} />
                          {formatDate(post.published_at)}
                        </div>
                        <div className="post-card-title">
                          <Link href={`/posts/${post.slug || post.id}`}>{post.title}</Link>
                        </div>
                        <div className="post-card-excerpt">{post.excerpt}</div>
                      </div>
                    </div>
                  ))}
                  <div style={{ textAlign: 'right', padding: '8px 0' }}>
                    <Link href="/posts?cat=hoat-dong" style={{ color: '#BAE6FD', fontSize: 13, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      Xem thêm <ChevronRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Lịch công tác tuần */}
              <div className="widget-box" style={{ marginBottom: 12 }}>
                <div className="section-header">
                  📅 Lịch công tác tuần
                </div>
                <div style={{ padding: '4px 12px' }}>
                  {posts.filter((p: any) => p.category?.slug === 'lich-cong-tac' || p.title?.toLowerCase().includes('lịch')).slice(0, 3).map((post: any) => (
                    <div key={post.id} style={{ display: 'flex', gap: 12, padding: '8px 0', borderBottom: '1px dashed #eee' }}>
                      <div style={{
                        width: 55,
                        height: 55,
                        flexShrink: 0,
                        background: '#BAE6FD',
                        color: '#fff',
                        borderRadius: 4,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 11,
                        fontWeight: 700,
                      }}>
                        <span style={{ fontSize: 18, lineHeight: 1 }}>{new Date(post.published_at).getDate()}</span>
                        <span>/</span>
                        <span>{new Date(post.published_at).getMonth() + 1}</span>
                      </div>
                      <div>
                        <Link href={`/posts/${post.slug || post.id}`} style={{ fontSize: 13.5, fontWeight: 600, color: '#1a1a1a' }}>
                          {post.title}
                        </Link>
                        <div style={{ fontSize: 11.5, color: '#888', marginTop: 3 }}>
                          {post.author?.full_name || 'Ban biên tập'}
                        </div>
                      </div>
                    </div>
                  ))}
                  {posts.filter((p: any) => p.category?.slug === 'lich-cong-tac' || p.title?.toLowerCase().includes('lịch')).length === 0 && (
                    <p style={{ padding: '12px 0', color: '#888', fontSize: 13 }}>Chưa có lịch công tác tuần.</p>
                  )}
                  <div style={{ textAlign: 'right', padding: '8px 0' }}>
                    <Link href="/posts?cat=lich-cong-tac" style={{ color: '#BAE6FD', fontSize: 13, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      Xem thêm <ChevronRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <Sidebar recentPosts={posts.slice(0, 5)} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
