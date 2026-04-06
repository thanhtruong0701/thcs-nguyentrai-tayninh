'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { PlusCircle, Edit2, Trash2, Eye, ToggleLeft, ToggleRight } from 'lucide-react';

interface Post {
  id: string;
  title: string;
  slug: string;
  is_published: boolean;
  published_at: string;
  category?: { name: string };
  author?: { full_name: string };
}

export default function AdminPostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'published' | 'draft'>('all');

  useEffect(() => {
    fetchPosts();
  }, []);

  async function fetchPosts() {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/posts');
      if (res.ok) {
        const data = await res.json();
        setPosts(data);
      }
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  }

  async function togglePublish(id: string) {
    const post = posts.find(p => p.id === id);
    if (!post) return;

    const newStatus = !post.is_published;
    try {
      const res = await fetch(`/api/admin/posts/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          is_published: newStatus,
          published_at: newStatus ? new Date().toISOString() : post.published_at
        }),
      });
      if (res.ok) {
        setPosts(prev => prev.map(p => p.id === id ? { ...p, is_published: newStatus } : p));
      }
    } catch (err) {
      alert('Lỗi cập nhật trạng thái');
    }
  }

  async function deletePost(id: string) {
    if (!confirm('Bạn có chắc chắn muốn xóa bài viết này không?')) return;
    
    try {
      const res = await fetch(`/api/admin/posts/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setPosts(prev => prev.filter(p => p.id !== id));
      }
    } catch (err) {
      alert('Lỗi khi xóa bài viết');
    }
  }

  const filtered = posts.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' ? true : filter === 'published' ? p.is_published : !p.is_published;
    return matchSearch && matchFilter;
  });

  return (
    <div>
      {/* Top bar */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 40 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: '#1e293b' }}>Quản lý bài viết</h1>
          <p style={{ margin: '2px 0 0', fontSize: 13, color: '#64748b' }}>{posts.length} bài viết</p>
        </div>
        <Link href="/admin/posts/new" style={{ background: '#BAE6FD', color: '#0f172a', padding: '9px 18px', borderRadius: 6, fontSize: 13, fontWeight: 600, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 6 }}>
          <PlusCircle size={15} /> Thêm bài viết
        </Link>
      </div>

      <div style={{ padding: 24 }}>
        {/* Filters */}
        <div style={{ background: '#fff', borderRadius: 8, border: '1px solid #e2e8f0', padding: 16, marginBottom: 16, display: 'flex', gap: 12, alignItems: 'center' }}>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="🔍 Tìm kiếm bài viết..."
            style={{ flex: 1, border: '1px solid #ddd', borderRadius: 6, padding: '8px 12px', fontSize: 13, outline: 'none' }}
          />
          {(['all', 'published', 'draft'] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: '7px 14px',
              borderRadius: 5,
              border: '1px solid',
              borderColor: filter === f ? '#BAE6FD' : '#e5e7eb',
              background: filter === f ? '#BAE6FD' : '#fff',
              color: filter === f ? '#fff' : '#374151',
              fontSize: 12.5,
              fontWeight: 600,
              cursor: 'pointer',
            }}>
              {f === 'all' ? 'Tất cả' : f === 'published' ? '✓ Đã đăng' : '⏸ Nháp'}
            </button>
          ))}
        </div>

        {/* Table */}
        <div style={{ background: '#fff', borderRadius: 8, border: '1px solid #e2e8f0', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                {['Tiêu đề', 'Danh mục', 'Tác giả', 'Trạng thái', 'Ngày đăng', 'Thao tác'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '11px 14px', color: '#475569', fontWeight: 700, fontSize: 12 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} style={{ textAlign: 'center', padding: 40, color: '#94a3b8' }}>Đang tải danh sách...</td></tr>
              ) : filtered.map((post, idx) => (
                <tr key={post.id} style={{ borderBottom: '1px solid #f1f5f9', background: idx % 2 === 0 ? '#fff' : '#fafafa' }}>
                  <td style={{ padding: '11px 14px', fontWeight: 600, color: '#1e293b', maxWidth: 300 }}>
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {post.title}
                    </div>
                    <div style={{ fontSize: 11.5, color: '#94a3b8', marginTop: 2 }}>/{post.slug}</div>
                  </td>
                  <td style={{ padding: '11px 14px' }}>
                    <span style={{ background: '#f1f5f9', padding: '2px 8px', borderRadius: 10, fontSize: 11.5, color: '#475569' }}>
                      {post.category?.name || 'Chưa phân loại'}
                    </span>
                  </td>
                  <td style={{ padding: '11px 14px', color: '#64748b' }}>{post.author?.full_name || 'Admin'}</td>
                  <td style={{ padding: '11px 14px' }}>
                    <button onClick={() => togglePublish(post.id)} style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 5,
                      padding: '3px 8px',
                      borderRadius: 10,
                      background: post.is_published ? '#dcfce7' : '#fee2e2',
                      color: post.is_published ? '#16a34a' : '#dc2626',
                      fontSize: 12,
                      fontWeight: 600,
                    }}>
                      {post.is_published ? <><ToggleRight size={14} /> Đã đăng</> : <><ToggleLeft size={14} /> Nháp</>}
                    </button>
                  </td>
                  <td style={{ padding: '11px 14px', color: '#64748b', fontSize: 12 }}>
                    {post.published_at ? new Date(post.published_at).toLocaleDateString('vi-VN') : '---'}
                  </td>
                  <td style={{ padding: '11px 14px' }}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <Link href={`/admin/posts/${post.id}/edit`} style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#0056b3', fontSize: 12, fontWeight: 600, padding: '4px 8px', background: '#eff6ff', borderRadius: 4 }}>
                        <Edit2 size={12} /> Sửa
                      </Link>
                      <Link href={`/posts/${post.slug}`} target="_blank" style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#16a34a', fontSize: 12, fontWeight: 600, padding: '4px 8px', background: '#f0fdf4', borderRadius: 4 }}>
                        <Eye size={12} /> Xem
                      </Link>
                      <button onClick={() => deletePost(post.id)} style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#dc2626', fontSize: 12, fontWeight: 600, padding: '4px 8px', background: '#fef2f2', borderRadius: 4, border: 'none', cursor: 'pointer' }}>
                        <Trash2 size={12} /> Xóa
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {!loading && filtered.length === 0 && (
                <tr><td colSpan={6} style={{ textAlign: 'center', padding: 40, color: '#94a3b8' }}>Không có bài viết nào.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
