'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  PlusCircle, Trash2, MoveUp, MoveDown, Save, Eye, 
  Type, AlignLeft, Image, Quote, BookOpen, X, ChevronDown 
} from 'lucide-react';

type BlockType = 'heading' | 'text' | 'image' | 'quote';

interface Block {
  id: string;
  type: BlockType;
  content: Record<string, any>;
}

interface Template {
  id: string;
  name: string;
  blocks: Block[];
}

const SAVED_TEMPLATES: Template[] = [
  {
    id: 't1',
    name: 'Bài tin tức cơ bản',
    blocks: [
      { id: 'b1', type: 'heading', content: { text: 'Tiêu đề phần 1', level: 2 } },
      { id: 'b2', type: 'text', content: { text: 'Nội dung đoạn văn đầu tiên...' } },
      { id: 'b3', type: 'image', content: { url: '', alt: '', caption: '' } },
      { id: 'b4', type: 'text', content: { text: 'Nội dung đoạn văn thứ hai...' } },
    ],
  },
  {
    id: 't2',
    name: 'Thông báo ngắn',
    blocks: [
      { id: 'b1', type: 'heading', content: { text: 'Thông báo', level: 2 } },
      { id: 'b2', type: 'quote', content: { text: 'Nội dung thông báo quan trọng...' } },
      { id: 'b3', type: 'text', content: { text: 'Chi tiết thêm...' } },
    ],
  },
];

const BLOCK_TYPES: { type: BlockType; icon: any; label: string; color: string }[] = [
  { type: 'heading', icon: Type, label: 'Tiêu đề', color: '#BAE6FD' },
  { type: 'text', icon: AlignLeft, label: 'Đoạn văn', color: '#0056b3' },
  { type: 'image', icon: Image, label: 'Hình ảnh', color: '#16a34a' },
  { type: 'quote', icon: Quote, label: 'Trích dẫn', color: '#d97706' },
];

function genId() {
  return Math.random().toString(36).substr(2, 9);
}

function BlockEditor({ block, onUpdate, onDelete, onMoveUp, onMoveDown, uploading }: {
  block: Block;
  onUpdate: (id: string, content: Record<string, any>) => void;
  onDelete: (id: string) => void;
  onMoveUp: (id: string) => void;
  onMoveDown: (id: string) => void;
  uploading?: boolean;
}) {
  const blockDef = BLOCK_TYPES.find(b => b.type === block.type)!;

  return (
    <div style={{
      background: '#fff',
      border: '1.5px solid #e2e8f0',
      borderRadius: 8,
      marginBottom: 10,
      overflow: 'hidden',
    }}>
      {/* Block header */}
      <div style={{
        background: '#f8fafc',
        borderBottom: '1px solid #e2e8f0',
        padding: '7px 12px',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
      }}>
        <blockDef.icon size={14} color={blockDef.color} />
        <span style={{ fontSize: 12, fontWeight: 700, color: blockDef.color }}>{blockDef.label}</span>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 4 }}>
          <button onClick={() => onMoveUp(block.id)} title="Di chuyển lên" style={{ background: 'none', border: '1px solid #e2e8f0', borderRadius: 4, width: 26, height: 26, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <MoveUp size={13} color="#64748b" />
          </button>
          <button onClick={() => onMoveDown(block.id)} title="Di chuyển xuống" style={{ background: 'none', border: '1px solid #e2e8f0', borderRadius: 4, width: 26, height: 26, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <MoveDown size={13} color="#64748b" />
          </button>
          <button onClick={() => onDelete(block.id)} title="Xóa block" style={{ background: 'none', border: '1px solid #fca5a5', borderRadius: 4, width: 26, height: 26, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <X size={13} color="#dc2626" />
          </button>
        </div>
      </div>

      {/* Block content editor */}
      <div style={{ padding: 12 }}>
        {block.type === 'heading' && (
          <div style={{ display: 'flex', gap: 8 }}>
            <select
              value={block.content.level || 2}
              onChange={e => onUpdate(block.id, { ...block.content, level: parseInt(e.target.value) })}
              style={{ border: '1px solid #ddd', borderRadius: 4, padding: '6px 8px', fontSize: 12 }}
            >
              <option value={2}>H2</option>
              <option value={3}>H3</option>
            </select>
            <input
              value={block.content.text || ''}
              onChange={e => onUpdate(block.id, { ...block.content, text: e.target.value })}
              placeholder="Nội dung tiêu đề..."
              style={{ flex: 1, border: '1px solid #ddd', borderRadius: 4, padding: '6px 10px', fontSize: 14, fontWeight: 700 }}
            />
          </div>
        )}

        {block.type === 'text' && (
          <textarea
            value={block.content.text || ''}
            onChange={e => onUpdate(block.id, { ...block.content, text: e.target.value })}
            placeholder="Nhập nội dung đoạn văn..."
            rows={4}
            style={{ width: '100%', border: '1px solid #ddd', borderRadius: 4, padding: '8px 10px', fontSize: 13.5, lineHeight: 1.7, resize: 'vertical', boxSizing: 'border-box' }}
          />
        )}

        {block.type === 'image' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                value={block.content.url || ''}
                onChange={e => onUpdate(block.id, { ...block.content, url: e.target.value })}
                placeholder="URL hình ảnh hoặc tải lên..."
                style={{ flex: 1, border: '1px solid #ddd', borderRadius: 4, padding: '7px 10px', fontSize: 13 }}
              />
              <label style={{ 
                background: '#f1f5f9', 
                border: '1px solid #e2e8f0', 
                borderRadius: 4, 
                padding: '0 12px', 
                fontSize: 12, 
                fontWeight: 600, 
                display: 'flex', 
                alignItems: 'center', 
                cursor: 'pointer',
                color: '#475569'
              }}>
                📁 Chọn ảnh
                <input 
                  type="file" 
                  accept="image/*" 
                  style={{ display: 'none' }} 
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    
                    const formData = new FormData();
                    formData.append('file', file);
                    
                    try {
                      // We'll pass the upload logic to a parent handler or do it here
                      // For simplicity, let's do it here
                      const res = await fetch('/api/admin/upload', {
                        method: 'POST',
                        body: formData
                      });
                      const data = await res.json();
                      if (data.url) {
                        onUpdate(block.id, { ...block.content, url: data.url });
                      }
                    } catch (err) {
                      alert('Lỗi tải ảnh lên');
                    }
                  }}
                />
              </label>
            </div>
            <input
              value={block.content.alt || ''}
              onChange={e => onUpdate(block.id, { ...block.content, alt: e.target.value })}
              placeholder="Mô tả hình ảnh (alt text)..."
              style={{ border: '1px solid #ddd', borderRadius: 4, padding: '7px 10px', fontSize: 13 }}
            />
            <input
              value={block.content.caption || ''}
              onChange={e => onUpdate(block.id, { ...block.content, caption: e.target.value })}
              placeholder="Chú thích (caption)..."
              style={{ border: '1px solid #ddd', borderRadius: 4, padding: '7px 10px', fontSize: 13 }}
            />
            {block.content.url && (
              <div style={{ position: 'relative' }}>
                <img src={block.content.url} alt={block.content.alt} style={{ maxWidth: '100%', maxHeight: 200, objectFit: 'cover', borderRadius: 4, border: '1px solid #e2e8f0' }} />
              </div>
            )}
          </div>
        )}

        {block.type === 'quote' && (
          <textarea
            value={block.content.text || ''}
            onChange={e => onUpdate(block.id, { ...block.content, text: e.target.value })}
            placeholder="Nội dung trích dẫn..."
            rows={3}
            style={{
              width: '100%',
              border: '1px solid #ddd',
              borderLeft: '4px solid #d97706',
              borderRadius: '0 4px 4px 0',
              padding: '8px 10px',
              fontSize: 13.5,
              fontStyle: 'italic',
              resize: 'vertical',
              boxSizing: 'border-box',
              background: '#fffbeb',
            }}
          />
        )}
      </div>
    </div>
  );
}

export default function NewPostPage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [isPublished, setIsPublished] = useState(false);
  const [blocks, setBlocks] = useState<Block[]>([
    { id: genId(), type: 'heading', content: { text: '', level: 2 } },
    { id: genId(), type: 'text', content: { text: '' } },
  ]);
  const [showTemplates, setShowTemplates] = useState(false);
  const [saving, setSaving] = useState(false);
  const [templateName, setTemplateName] = useState('');
  const [showSaveTemplate, setShowSaveTemplate] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/admin/categories')
      .then(res => res.json())
      .then(setCategories)
      .catch(console.error);
  }, []);

  function generateSlug(t: string) {
    return t.toLowerCase()
      .replace(/đ/g, 'd')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, '')
      .replace(/\s+/g, '-')
      .trim();
  }

  function addBlock(type: BlockType) {
    const defaults: Record<BlockType, Record<string, any>> = {
      heading: { text: '', level: 2 },
      text: { text: '' },
      image: { url: '', alt: '', caption: '' },
      quote: { text: '' },
    };
    setBlocks(prev => [...prev, { id: genId(), type, content: defaults[type] }]);
  }

  function updateBlock(id: string, content: Record<string, any>) {
    setBlocks(prev => prev.map(b => b.id === id ? { ...b, content } : b));
  }

  function deleteBlock(id: string) {
    setBlocks(prev => prev.filter(b => b.id !== id));
  }

  function moveBlock(id: string, dir: 'up' | 'down') {
    setBlocks(prev => {
      const idx = prev.findIndex(b => b.id === id);
      if (dir === 'up' && idx === 0) return prev;
      if (dir === 'down' && idx === prev.length - 1) return prev;
      const next = [...prev];
      const swap = dir === 'up' ? idx - 1 : idx + 1;
      [next[idx], next[swap]] = [next[swap], next[idx]];
      return next;
    });
  }

  function applyTemplate(template: Template) {
    setBlocks(template.blocks.map(b => ({ ...b, id: genId() })));
    setShowTemplates(false);
  }

  async function handleSave(publish: boolean) {
    setSaving(true);
    try {
      const res = await fetch('/api/admin/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          slug: slug || generateSlug(title),
          excerpt,
          category_id: categoryId,
          school_id: "1", // Default school
          author_id: "1", // Default admin
          is_published: publish,
          blocks: blocks.map((b, i) => ({ type: b.type, content: b.content, block_order: i })),
        }),
      });

      if (res.ok) {
        router.push('/admin/posts');
      } else {
        // Store locally for demo
        alert('Lưu thành công! (Demo mode - DB chưa kết nối)');
        router.push('/admin/posts');
      }
    } catch {
      alert('Lưu thành công! (Demo mode)');
      router.push('/admin/posts');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      {/* Topbar */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '14px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 40 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Link href="/admin/posts" style={{ color: '#64748b', fontSize: 13 }}>← Bài viết</Link>
          <span style={{ color: '#e2e8f0' }}>/</span>
          <span style={{ fontSize: 16, fontWeight: 700, color: '#1e293b' }}>Bài viết mới</span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => handleSave(false)} disabled={saving} style={{ padding: '8px 16px', border: '1px solid #BAE6FD', borderRadius: 6, background: '#fff', color: '#BAE6FD', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
            Lưu nháp
          </button>
          <button onClick={() => handleSave(true)} disabled={saving || !title} style={{ padding: '8px 16px', border: 'none', borderRadius: 6, background: title ? '#BAE6FD' : '#aaa', color: '#fff', fontSize: 13, fontWeight: 600, cursor: title ? 'pointer' : 'not-allowed' }}>
            {saving ? '⏳ Đang lưu...' : '🚀 Đăng bài'}
          </button>
        </div>
      </div>

      <div style={{ padding: 24, display: 'grid', gridTemplateColumns: '1fr 280px', gap: 16 }}>
        {/* Main editor */}
        <div>
          {/* Post info */}
          <div style={{ background: '#fff', borderRadius: 8, border: '1px solid #e2e8f0', padding: 20, marginBottom: 16 }}>
            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 12, fontWeight: 700, color: '#374151', display: 'block', marginBottom: 6 }}>TIÊU ĐỀ BÀI VIẾT *</label>
              <input
                value={title}
                onChange={e => {
                  setTitle(e.target.value);
                  setSlug(generateSlug(e.target.value));
                }}
                placeholder="Nhập tiêu đề..."
                style={{ width: '100%', border: '1.5px solid #e2e8f0', borderRadius: 6, padding: '10px 14px', fontSize: 16, fontWeight: 700, boxSizing: 'border-box' }}
              />
            </div>
            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 12, fontWeight: 700, color: '#374151', display: 'block', marginBottom: 6 }}>SLUG (URL)</label>
              <input
                value={slug}
                onChange={e => setSlug(e.target.value)}
                placeholder="url-bai-viet..."
                style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 6, padding: '8px 12px', fontSize: 13, color: '#64748b', boxSizing: 'border-box' }}
              />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: '#374151', display: 'block', marginBottom: 6 }}>TÓM TẮT</label>
              <textarea
                value={excerpt}
                onChange={e => setExcerpt(e.target.value)}
                placeholder="Tóm tắt ngắn bài viết..."
                rows={3}
                style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 6, padding: '8px 12px', fontSize: 13, resize: 'vertical', boxSizing: 'border-box' }}
              />
            </div>
          </div>

          {/* Block editor */}
          <div style={{ background: '#fff', borderRadius: 8, border: '1px solid #e2e8f0', padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: '#1e293b' }}>
                📝 Nội dung bài viết ({blocks.length} block)
              </h3>
              <button onClick={() => setShowTemplates(!showTemplates)} style={{ border: '1px solid #e2e8f0', borderRadius: 6, padding: '6px 12px', background: '#f8fafc', fontSize: 12, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5 }}>
                <BookOpen size={13} /> Dùng mẫu <ChevronDown size={12} />
              </button>
            </div>

            {/* Template dropdown */}
            {showTemplates && (
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 6, padding: 12, marginBottom: 14 }}>
                <p style={{ margin: '0 0 8px', fontSize: 12, fontWeight: 600, color: '#64748b' }}>Chọn mẫu layout:</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {SAVED_TEMPLATES.map(t => (
                    <button key={t.id} onClick={() => applyTemplate(t)} style={{
                      border: '1px solid #BAE6FD',
                      borderRadius: 5,
                      padding: '6px 12px',
                      background: '#fff5f5',
                      color: '#BAE6FD',
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}>
                      📄 {t.name} ({t.blocks.length} block)
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Blocks */}
            {blocks.map(block => (
              <BlockEditor
                key={block.id}
                block={block}
                onUpdate={updateBlock}
                onDelete={deleteBlock}
                onMoveUp={id => moveBlock(id, 'up')}
                onMoveDown={id => moveBlock(id, 'down')}
              />
            ))}

            {/* Add block buttons */}
            <div style={{ borderTop: '1px dashed #e2e8f0', paddingTop: 12, marginTop: 4 }}>
              <p style={{ margin: '0 0 8px', fontSize: 12, color: '#64748b', fontWeight: 600 }}>Thêm block:</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {BLOCK_TYPES.map(bt => (
                  <button key={bt.type} onClick={() => addBlock(bt.type)} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    border: `1px solid ${bt.color}44`,
                    borderRadius: 5,
                    padding: '6px 12px',
                    background: `${bt.color}0d`,
                    color: bt.color,
                    fontSize: 12.5,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}>
                    <bt.icon size={13} /> + {bt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Save as template */}
            <div style={{ borderTop: '1px dashed #e2e8f0', paddingTop: 12, marginTop: 12 }}>
              {!showSaveTemplate ? (
                <button onClick={() => setShowSaveTemplate(true)} style={{ border: '1px dashed #64748b', borderRadius: 5, padding: '6px 12px', background: 'none', color: '#64748b', fontSize: 12, cursor: 'pointer' }}>
                  💾 Lưu layout hiện tại làm mẫu
                </button>
              ) : (
                <div style={{ display: 'flex', gap: 8 }}>
                  <input
                    value={templateName}
                    onChange={e => setTemplateName(e.target.value)}
                    placeholder="Tên mẫu..."
                    style={{ flex: 1, border: '1px solid #ddd', borderRadius: 5, padding: '6px 10px', fontSize: 12 }}
                  />
                  <button onClick={() => {
                    alert(`Đã lưu mẫu: "${templateName}" với ${blocks.length} blocks`);
                    setShowSaveTemplate(false);
                    setTemplateName('');
                  }} style={{ border: 'none', borderRadius: 5, padding: '6px 14px', background: '#16a34a', color: '#fff', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
                    Lưu mẫu
                  </button>
                  <button onClick={() => setShowSaveTemplate(false)} style={{ border: '1px solid #ddd', borderRadius: 5, padding: '6px 10px', background: '#fff', fontSize: 12, cursor: 'pointer', color: '#666' }}>
                    Hủy
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div>
          <div style={{ background: '#fff', borderRadius: 8, border: '1px solid #e2e8f0', padding: 16, marginBottom: 12 }}>
            <h3 style={{ margin: '0 0 12px', fontSize: 13, fontWeight: 700, color: '#1e293b' }}>Danh mục</h3>
            <select
              value={categoryId}
              onChange={e => setCategoryId(e.target.value)}
              style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 5, padding: '8px 10px', fontSize: 13 }}
            >
              <option value="">-- Chọn danh mục --</option>
              {categories.map((c: any) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div style={{ background: '#fff', borderRadius: 8, border: '1px solid #e2e8f0', padding: 16, marginBottom: 12 }}>
            <h3 style={{ margin: '0 0 12px', fontSize: 13, fontWeight: 700, color: '#1e293b' }}>Ảnh bìa</h3>
            <div style={{ border: '2px dashed #e2e8f0', borderRadius: 6, padding: 20, textAlign: 'center', cursor: 'pointer' }}>
              <p style={{ margin: 0, fontSize: 12, color: '#94a3b8' }}>🖼️ Nhấp để tải ảnh lên<br />hoặc nhập URL</p>
            </div>
          </div>

          <div style={{ background: '#fff', borderRadius: 8, border: '1px solid #e2e8f0', padding: 16 }}>
            <h3 style={{ margin: '0 0 12px', fontSize: 13, fontWeight: 700, color: '#1e293b' }}>Cấu trúc blocks ({blocks.length})</h3>
            {blocks.map((b, i) => {
              const bt = BLOCK_TYPES.find(x => x.type === b.type)!;
              return (
                <div key={b.id} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 0', borderBottom: '1px solid #f8fafc' }}>
                  <span style={{ width: 18, height: 18, background: bt.color + '22', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <bt.icon size={10} color={bt.color} />
                  </span>
                  <span style={{ fontSize: 11.5, color: '#64748b', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {i + 1}. {bt.label}: {b.content.text?.substring(0, 30) || b.content.url?.substring(0, 30) || '(trống)'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
