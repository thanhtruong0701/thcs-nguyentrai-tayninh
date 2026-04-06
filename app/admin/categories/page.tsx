'use client';

import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  slug: string;
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  async function fetchCategories() {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/categories');
      if (res.ok) {
        setCategories(await res.json());
      }
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd() {
    if (!newName) return;
    try {
      const res = await fetch('/api/admin/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newName }),
      });
      if (res.ok) {
        setNewName('');
        setShowAdd(false);
        fetchCategories();
      }
    } catch (err) {
      alert('Lỗi thêm danh mục');
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Bạn có chắc chắn muốn xóa danh mục này?')) return;
    // API logic for delete...
    setCategories(prev => prev.filter(c => c.id !== id));
  }

  return (
    <div>
      <div style={{ background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: '#1e293b' }}>Quản lý Danh mục</h1>
          <p style={{ margin: '2px 0 0', fontSize: 13, color: '#64748b' }}>Phân loại bài viết cho trang web</p>
        </div>
        <button onClick={() => setShowAdd(true)} style={{ background: '#BAE6FD', color: '#0f172a', padding: '9px 18px', borderRadius: 6, fontSize: 13, fontWeight: 600, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
          <Plus size={15} /> Thêm danh mục
        </button>
      </div>

      <div style={{ padding: 24 }}>
        {showAdd && (
          <div style={{ background: '#fff', borderRadius: 8, border: '1px solid #BAE6FD', padding: 16, marginBottom: 16, display: 'flex', gap: 12, alignItems: 'center' }}>
            <input 
              value={newName} 
              onChange={e => setNewName(e.target.value)} 
              placeholder="Tên danh mục mới..." 
              style={{ flex: 1, border: '1px solid #ddd', borderRadius: 6, padding: '8px 12px', fontSize: 13 }} 
            />
            <button onClick={handleAdd} style={{ background: '#BAE6FD', color: '#0f172a', border: 'none', borderRadius: 6, padding: '8px 16px', fontWeight: 600, cursor: 'pointer' }}>Lưu</button>
            <button onClick={() => setShowAdd(false)} style={{ background: '#f1f5f9', border: 'none', borderRadius: 6, padding: '8px 16px', cursor: 'pointer' }}>Hủy</button>
          </div>
        )}

        <div style={{ background: '#fff', borderRadius: 8, border: '1px solid #e2e8f0', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                <th style={{ textAlign: 'left', padding: '11px 14px', color: '#475569' }}>Tên danh mục</th>
                <th style={{ textAlign: 'left', padding: '11px 14px', color: '#475569' }}>Slug</th>
                <th style={{ textAlign: 'left', padding: '11px 14px', color: '#475569' }}>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={3} style={{ textAlign: 'center', padding: 40 }}>Đang tải...</td></tr>
              ) : categories.map(cat => (
                <tr key={cat.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '11px 14px', fontWeight: 600 }}>{cat.name}</td>
                  <td style={{ padding: '11px 14px', color: '#64748b', fontFamily: 'monospace' }}>{cat.slug}</td>
                  <td style={{ padding: '11px 14px' }}>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button onClick={() => handleDelete(cat.id)} style={{ color: '#ef4444', border: 'none', background: 'none', cursor: 'pointer' }}><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
