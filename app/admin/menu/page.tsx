'use client';

import { useState, useEffect } from 'react';
import { PlusCircle, Edit2, Trash2, Eye, EyeOff, GripVertical, Save } from 'lucide-react';

interface MenuItem {
  id: string;
  title: string;
  slug: string;
  parent_id: string | null;
  menu_order: number;
  is_visible: boolean;
  children?: MenuItem[];
}

export default function MenuManagerPage() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [newItem, setNewItem] = useState({ title: '', slug: '', parent_id: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchMenu();
  }, []);

  async function fetchMenu() {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/menu');
      if (res.ok) {
        const data = await res.json();
        const hierarchy = buildHierarchy(data);
        setItems(hierarchy);
      }
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  }

  function buildHierarchy(flat: MenuItem[]): MenuItem[] {
    const parents = flat.filter(i => !i.parent_id).sort((a, b) => a.menu_order - b.menu_order);
    return parents.map(p => ({
      ...p,
      children: flat.filter(c => c.parent_id === p.id).sort((a, b) => a.menu_order - b.menu_order)
    }));
  }

  function flattenHierarchy(nested: MenuItem[]): any[] {
    const flat: any[] = [];
    nested.forEach((item, idx) => {
      const { children, ...rest } = item;
      flat.push({ ...rest, menu_order: idx + 1 });
      if (children) {
        children.forEach((child, cIdx) => {
          const { children: _, ...childRest } = child;
          flat.push({ ...childRest, menu_order: cIdx + 1, parent_id: item.id });
        });
      }
    });
    return flat;
  }

  async function saveMenu(dataToSave: MenuItem[]) {
    setSaving(true);
    const flat = flattenHierarchy(dataToSave);
    try {
      const res = await fetch('/api/admin/menu', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(flat),
      });
      if (res.ok) {
        // Updated successfully
      }
    } catch (err) {
      alert('Lỗi lưu menu');
    } finally {
      setSaving(false);
    }
  }

  function toggleVisibility(id: string) {
    const newItems = items.map(item => {
      if (item.id === id) return { ...item, is_visible: !item.is_visible };
      if (item.children) {
        return { ...item, children: item.children.map(c => c.id === id ? { ...c, is_visible: !c.is_visible } : c) };
      }
      return item;
    });
    setItems(newItems);
  }

  function deleteItem(id: string) {
    if (!confirm('Xóa mục menu này?')) return;
    const newItems = items
      .filter(i => i.id !== id)
      .map(i => ({ ...i, children: i.children?.filter(c => c.id !== id) }));
    setItems(newItems);
  }

  function addItem() {
    if (!newItem.title || !newItem.slug) return;
    const id = Math.random().toString(36).substr(2, 9);
    const item: MenuItem = {
      id,
      title: newItem.title,
      slug: newItem.slug,
      parent_id: newItem.parent_id || null,
      menu_order: 99,
      is_visible: true,
    };

    if (newItem.parent_id) {
      setItems(prev => prev.map(i => i.id === newItem.parent_id ? { ...i, children: [...(i.children || []), item] } : i));
    } else {
      setItems(prev => [...prev, item]);
    }

    setNewItem({ title: '', slug: '', parent_id: '' });
    setShowAdd(false);
  }

  const MenuItemRow = ({ item, depth = 0 }: { item: MenuItem; depth?: number }) => (
    <>
      <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
        <td style={{ padding: '11px 14px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <GripVertical size={14} color="#cbd5e1" style={{ cursor: 'grab', flexShrink: 0 }} />
          {depth > 0 && <span style={{ marginLeft: depth * 20, color: '#cbd5e1' }}>└ </span>}
          <span style={{ fontWeight: depth === 0 ? 700 : 500, color: '#1e293b', fontSize: 13 }}>{item.title}</span>
        </td>
        <td style={{ padding: '11px 14px', color: '#64748b', fontSize: 12, fontFamily: 'monospace' }}>{item.slug}</td>
        <td style={{ padding: '11px 14px' }}>
          <span style={{ fontSize: 11, background: item.parent_id ? '#f1f5f9' : '#e0f2fe', color: item.parent_id ? '#64748b' : '#0284c7', padding: '2px 8px', borderRadius: 10, fontWeight: 600 }}>
            {item.parent_id ? '└ Con' : 'Gốc'}
          </span>
        </td>
        <td style={{ padding: '11px 14px' }}>
          <button onClick={() => toggleVisibility(item.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 600, color: item.is_visible ? '#16a34a' : '#94a3b8', padding: 0 }}>
            {item.is_visible ? <><Eye size={13} /> Hiển thị</> : <><EyeOff size={13} /> Ẩn</>}
          </button>
        </td>
        <td style={{ padding: '11px 14px' }}>
          <div style={{ display: 'flex', gap: 6 }}>
            <button onClick={() => deleteItem(item.id)} style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#dc2626', fontSize: 12, fontWeight: 600, padding: '4px 8px', background: '#fef2f2', borderRadius: 4, border: 'none', cursor: 'pointer' }}>
              <Trash2 size={12} /> Xóa
            </button>
          </div>
        </td>
      </tr>
      {item.children?.map(child => <MenuItemRow key={child.id} item={child} depth={depth + 1} />)}
    </>
  );

  return (
    <div>
      <div style={{ background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 40 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: '#1e293b' }}>Quản lý Menu</h1>
          <p style={{ margin: '2px 0 0', fontSize: 13, color: '#64748b' }}>Cấu trúc điều hướng trang web</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={() => saveMenu(items)} disabled={saving} style={{ background: '#16a34a', color: '#fff', padding: '9px 18px', borderRadius: 6, fontSize: 13, fontWeight: 600, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Save size={15} /> {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
          </button>
          <button onClick={() => setShowAdd(!showAdd)} style={{ background: '#BAE6FD', color: '#0f172a', padding: '9px 18px', borderRadius: 6, fontSize: 13, fontWeight: 600, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
            <PlusCircle size={15} /> Thêm mục
          </button>
        </div>
      </div>

      <div style={{ padding: 24 }}>
        {showAdd && (
          <div style={{ background: '#fff', borderRadius: 8, border: '1.5px dashed #BAE6FD', padding: 20, marginBottom: 16 }}>
            <h3 style={{ margin: '0 0 14px', fontSize: 14, fontWeight: 700, color: '#333' }}>➕ Thêm mục menu mới</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 5 }}>Tên hiển thị *</label>
                <input value={newItem.title} onChange={e => setNewItem(p => ({ ...p, title: e.target.value }))} placeholder="Vd: Tin tức" style={{ width: '100%', border: '1px solid #ddd', borderRadius: 5, padding: '8px 10px', fontSize: 13, boxSizing: 'border-box' }} />
              </div>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 5 }}>Đường dẫn (slug) *</label>
                <input value={newItem.slug} onChange={e => setNewItem(p => ({ ...p, slug: e.target.value }))} placeholder="Vd: /tin-tuc" style={{ width: '100%', border: '1px solid #ddd', borderRadius: 5, padding: '8px 10px', fontSize: 13, boxSizing: 'border-box' }} />
              </div>
            </div>
            <div style={{ marginBottom: 12 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 5 }}>Mục cha</label>
              <select value={newItem.parent_id} onChange={e => setNewItem(p => ({ ...p, parent_id: e.target.value }))} style={{ border: '1px solid #ddd', borderRadius: 5, padding: '8px 10px', fontSize: 13 }}>
                <option value="">-- Mục gốc --</option>
                {items.filter(i => !i.parent_id).map(i => (
                  <option key={i.id} value={i.id}>{i.title}</option>
                ))}
              </select>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={addItem} style={{ background: '#BAE6FD', color: '#0f172a', border: 'none', borderRadius: 5, padding: '8px 18px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>Thêm mục</button>
              <button onClick={() => setShowAdd(false)} style={{ background: '#f1f5f9', color: '#64748b', border: 'none', borderRadius: 5, padding: '8px 14px', fontSize: 13, cursor: 'pointer' }}>Hủy</button>
            </div>
          </div>
        )}

        <div style={{ background: '#fff', borderRadius: 8, border: '1px solid #e2e8f0', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                {['Tên mục', 'Đường dẫn', 'Cấp', 'Hiển thị', 'Thao tác'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '11px 14px', color: '#475569', fontWeight: 700, fontSize: 12 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={5} style={{ textAlign: 'center', padding: 40, color: '#94a3b8' }}>Đang tải menu...</td></tr>
              ) : items.map(item => <MenuItemRow key={item.id} item={item} />)}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
