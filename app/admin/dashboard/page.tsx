'use client';

import Link from 'next/link';
import { FileText, Tag, Image, Users, TrendingUp, PlusCircle, Eye, Settings } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Stats {
  posts: number;
  categories: number;
  images: number;
  views: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({ posts: 0, categories: 0, images: 0, views: 0 });
  const [recentPosts, setRecentPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);
    try {
      const [statsRes, postsRes] = await Promise.all([
        fetch('/api/admin/stats'),
        fetch('/api/admin/posts')
      ]);

      if (statsRes.ok) setStats(await statsRes.json());
      if (postsRes.ok) {
        const posts = await postsRes.json();
        setRecentPosts(posts.slice(0, 5));
      }
    } catch (err) {
      console.error('Dashboard fetch error:', err);
    } finally {
      setLoading(false);
    }
  }

  const statCards = [
    { icon: FileText, label: 'Tổng bài viết', value: stats.posts, color: '#BAE6FD', href: '/admin/posts' },
    { icon: Tag, label: 'Danh mục', value: stats.categories, color: '#0056b3', href: '/admin/categories' },
    { icon: Image, label: 'Hình ảnh', value: stats.images, color: '#16a34a', href: '/admin/images' },
    { icon: TrendingUp, label: 'Lượt xem hôm nay', value: stats.views, color: '#d97706', href: '/admin/dashboard' },
  ];

  const quickActions = [
    { icon: PlusCircle, label: 'Thêm bài viết', href: '/admin/posts/new', color: '#BAE6FD' },
    { icon: Tag, label: 'Thêm danh mục', href: '/admin/categories', color: '#0056b3' },
    { icon: Image, label: 'Tải ảnh lên', href: '/admin/images', color: '#16a34a' },
    { icon: Settings, label: 'Cài đặt trang', href: '/admin/settings', color: '#d97706' },
    { icon: Eye, label: 'Xem trang web', href: '/', color: '#7c3aed' },
  ];

  return (
    <div>
      {/* Top bar */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 40 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: '#1e293b' }}>Dashboard</h1>
          <p style={{ margin: '2px 0 0', fontSize: 13, color: '#64748b' }}>Quản trị nội dung Trường THCS Nguyễn Trãi</p>
        </div>
        <Link href="/admin/posts/new" style={{ background: '#BAE6FD', color: '#0f172a', padding: '8px 16px', borderRadius: 6, fontSize: 13, fontWeight: 600, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 6 }}>
          <PlusCircle size={15} /> Bài viết mới
        </Link>
      </div>

      <div style={{ padding: 24 }}>
        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
          {statCards.map((card) => (
            <Link key={card.label} href={card.href} style={{ textDecoration: 'none' }}>
              <div style={{ background: '#fff', borderRadius: 8, padding: 20, border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer' }}>
                <div style={{ width: 48, height: 48, borderRadius: 10, background: `${card.color}1a`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <card.icon size={22} color={card.color} />
                </div>
                <div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: '#1e293b' }}>{card.value}</div>
                  <div style={{ fontSize: 12.5, color: '#64748b' }}>{card.label}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div style={{ background: '#fff', borderRadius: 8, border: '1px solid #e2e8f0', padding: 20, marginBottom: 24 }}>
          <h2 style={{ margin: '0 0 14px', fontSize: 15, fontWeight: 700, color: '#1e293b' }}>Thao tác nhanh</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {quickActions.map((action) => (
              <Link key={action.label} href={action.href} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 16px', border: `1px solid ${action.color}`, borderRadius: 6, color: action.color, fontSize: 13, fontWeight: 600, textDecoration: 'none', background: '#fff' }}>
                <action.icon size={15} /> {action.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Recent posts table */}
        <div style={{ background: '#fff', borderRadius: 8, border: '1px solid #e2e8f0', padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <h2 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: '#1e293b' }}>Bài viết gần đây</h2>
            <Link href="/admin/posts" style={{ color: '#0369a1', fontSize: 13, fontWeight: 600 }}>Xem tất cả →</Link>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #f1f5f9' }}>
                {['Tiêu đề', 'Danh mục', 'Trạng thái', 'Ngày tạo', 'Thao tác'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '8px 10px', color: '#64748b', fontWeight: 600, fontSize: 12 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={5} style={{ textAlign: 'center', padding: 40 }}>Đang tải...</td></tr>
              ) : recentPosts.map((post) => (
                <tr key={post.id} style={{ borderBottom: '1px solid #f8fafc' }}>
                  <td style={{ padding: '10px 10px', fontWeight: 500, color: '#1e293b', maxWidth: 280 }}>
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{post.title}</div>
                  </td>
                  <td style={{ padding: '10px 10px', color: '#64748b' }}>
                    <span style={{ background: '#f1f5f9', padding: '2px 8px', borderRadius: 10, fontSize: 12 }}>{post.category?.name || '---'}</span>
                  </td>
                  <td style={{ padding: '10px 10px' }}>
                    <span style={{ background: post.is_published ? '#dcfce7' : '#fee2e2', color: post.is_published ? '#16a34a' : '#dc2626', padding: '2px 8px', borderRadius: 10, fontSize: 12, fontWeight: 600 }}>
                      {post.is_published ? '✓ Đã đăng' : '⏸ Nháp'}
                    </span>
                  </td>
                  <td style={{ padding: '10px 10px', color: '#64748b' }}>
                    {post.published_at ? new Date(post.published_at).toLocaleDateString('vi-VN') : '---'}
                  </td>
                  <td style={{ padding: '10px 10px' }}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <Link href={`/admin/posts/${post.id}/edit`} style={{ color: '#0056b3', fontSize: 12, fontWeight: 600 }}>Sửa</Link>
                      <span style={{ color: '#ddd' }}>|</span>
                      <Link href={`/posts/${post.slug}`} style={{ color: '#16a34a', fontSize: 12, fontWeight: 600 }} target="_blank">Xem</Link>
                    </div>
                  </td>
                </tr>
              ))}
              {!loading && recentPosts.length === 0 && (
                <tr><td colSpan={5} style={{ textAlign: 'center', padding: 40 }}>Chưa có bài viết nào.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
