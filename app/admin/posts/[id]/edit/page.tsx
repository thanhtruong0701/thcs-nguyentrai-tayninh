'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { 
  ArrowLeft, Save, Plus, Trash2, ChevronUp, ChevronDown, 
  Type, Image as ImageIcon, Heading, Quote, Layout
} from 'lucide-react';

// Reusing types and components from new/page.tsx logic
interface Block {
  id: string;
  type: string;
  content: Record<string, any>;
}

const BLOCK_TYPES = [
  { type: 'heading', icon: Heading, label: 'Tiêu đề', color: '#BAE6FD' },
  { type: 'text', icon: Type, label: 'Văn bản', color: '#64748b' },
  { type: 'image', icon: ImageIcon, label: 'Hình ảnh', color: '#16a34a' },
  { type: 'quote', icon: Quote, label: 'Trích dẫn', color: '#e67e00' },
];

function generateSlug(text: string) {
  return text.toLowerCase().trim()
    .replace(/[áàảãạâấầẩẫậăắằẳẵặ]/g, 'a')
    .replace(/[éèẻẽẹêếềểễệ]/g, 'e')
    .replace(/[íìỉĩị]/g, 'i')
    .replace(/[óòỏõọôốồổỗộơớờởỡợ]/g, 'o')
    .replace(/[úùủũụưứừửữự]/g, 'u')
    .replace(/[ýỳỷỹỵ]/g, 'y')
    .replace(/đ/g, 'd')
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-');
}

export default function EditPostPage() {
  const router = useRouter();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [publish, setPublish] = useState(true);
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    fetchData();
  }, [id]);

  async function fetchData() {
    setLoading(true);
    try {
      const [postRes, catsRes] = await Promise.all([
        fetch(`/api/admin/posts/${id}`),
        fetch('/api/admin/categories')
      ]);

      if (postRes.ok) {
        const post = await postRes.json();
        setTitle(post.title);
        setSlug(post.slug);
        setExcerpt(post.excerpt || '');
        setCategoryId(post.category_id || '');
        setPublish(post.is_published);
        
        // Fetch blocks for this post
        const blocksRes = await fetch(`/api/admin/posts/${id}/blocks`);
        if (blocksRes.ok) {
          const blocksData = await blocksRes.json();
          setBlocks(blocksData.map((b: any) => ({
            id: b.id,
            type: b.block_type,
            content: b.content
          })));
        }
      }

      if (catsRes.ok) {
        setCategories(await catsRes.json());
      }
    } catch (err) {
      console.error('Error fetching post data:', err);
    } finally {
      setLoading(false);
    }
  }

  const addBlock = (type: string) => {
    const newBlock: Block = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      content: type === 'heading' ? { text: '', level: 2 } :
               type === 'image' ? { url: '', alt: '', caption: '' } :
               { text: '' }
    };
    setBlocks([...blocks, newBlock]);
  };

  const updateBlock = (id: string, content: any) => {
    setBlocks(blocks.map(b => b.id === id ? { ...b, content } : b));
  };

  const deleteBlock = (id: string) => {
    setBlocks(blocks.filter(b => b.id !== id));
  };

  const handleSave = async () => {
    if (!title) return alert('Vui lòng nhập tiêu đề');
    
    try {
      const res = await fetch(`/api/admin/posts/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          slug: slug || generateSlug(title),
          excerpt,
          category_id: categoryId,
          is_published: publish,
          blocks: blocks.map((b, i) => ({ type: b.type, content: b.content, block_order: i })),
        }),
      });

      if (res.ok) {
        router.push('/admin/posts');
      }
    } catch (err) {
      alert('Lỗi lưu bài viết');
    }
  };

  if (loading) return <div style={{ padding: 40, textAlign: 'center' }}>Đang tải bài viết...</div>;

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: 24 }}>
      <div style={{ marginBottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Link href="/admin/posts" style={{ color: '#64748b', display: 'flex', alignItems: 'center', gap: 4, textDecoration: 'none', fontSize: 14 }}>
            <ArrowLeft size={16} /> Quay lại
          </Link>
          <h1 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>Chỉnh sửa bài viết</h1>
        </div>
        <button 
          onClick={handleSave}
          style={{ background: '#BAE6FD', color: '#0f172a', border: 'none', borderRadius: 6, padding: '9px 24px', fontWeight: 600, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}
        >
          <Save size={18} /> Cập nhật bài viết
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 300px', gap: 24 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Main Info */}
          <section style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 8, padding: 24 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#374151', marginBottom: 6 }}>Tiêu đề bài viết *</label>
                <input 
                  value={title} 
                  onChange={e => setTitle(e.target.value)}
                  placeholder="Nhập tiêu đề..." 
                  style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 6, padding: '12px 16px', fontSize: 16, fontWeight: 700, outline: 'none', boxSizing: 'border-box' }} 
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 150px', gap: 12 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#64748b', marginBottom: 4 }}>Slug (đường dẫn)</label>
                  <input 
                    value={slug} 
                    onChange={e => setSlug(e.target.value)}
                    placeholder="tieu-de-bai-viet" 
                    style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 5, padding: '8px 12px', fontSize: 13, background: '#f8fafc', boxSizing: 'border-box' }} 
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#64748b', marginBottom: 4 }}>Trạng thái</label>
                  <select 
                    value={publish ? '1' : '0'} 
                    onChange={e => setPublish(e.target.value === '1')}
                    style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 5, padding: '8px 12px', fontSize: 13, background: '#f8fafc' }}
                  >
                    <option value="1">Đã đăng</option>
                    <option value="0">Bản nháp</option>
                  </select>
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#374151', marginBottom: 6 }}>Tóm tắt ngắn gọn</label>
                <textarea 
                  value={excerpt}
                  onChange={e => setExcerpt(e.target.value)}
                  placeholder="Tối đa 150 ký tự..." 
                  rows={2} 
                  style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 6, padding: '10px 12px', fontSize: 13, boxSizing: 'border-box', resize: 'vertical' }} 
                />
              </div>
            </div>
          </section>

          {/* Block Editor */}
          <section style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 8, padding: 24 }}>
            <h3 style={{ margin: '0 0 16px', fontSize: 14, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Layout size={16} /> Nội dung bài viết
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {blocks.length === 0 && (
                <div style={{ padding: '40px 0', textAlign: 'center', border: '2px dashed #e2e8f0', borderRadius: 8, color: '#94a3b8' }}>
                  Chưa có nội dung. Chọn một loại khối bên dưới để bắt đầu.
                </div>
              )}
              {blocks.map((block) => (
                <div key={block.id} style={{ border: '1px solid #e2e8f0', borderRadius: 8, overflow: 'hidden' }}>
                   {/* Block content here - for brevity, we can reuse BlockEditor component if exported */}
                   <div style={{ background: '#f8fafc', padding: '8px 12px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: '#64748b' }}>{block.type}</span>
                      <button onClick={() => deleteBlock(block.id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}><Trash2 size={14}/></button>
                   </div>
                   <div style={{ padding: 12 }}>
                      {block.type === 'heading' && (
                        <input value={block.content.text} onChange={e => updateBlock(block.id, { ...block.content, text: e.target.value })} style={{ width: '100%', border: '1px solid #ddd', padding: 8 }} />
                      )}
                      {block.type === 'text' && (
                        <textarea value={block.content.text} onChange={e => updateBlock(block.id, { ...block.content, text: e.target.value })} style={{ width: '100%', border: '1px solid #ddd', padding: 8 }} rows={4} />
                      )}
                      {block.type === 'image' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                          <input value={block.content.url} onChange={e => updateBlock(block.id, { ...block.content, url: e.target.value })} placeholder="URL ảnh..." style={{ width: '100%', border: '1px solid #ddd', padding: 8 }} />
                          {block.content.url && <img src={block.content.url} style={{ maxWidth: '100%', maxHeight: 150 }} />}
                        </div>
                      )}
                   </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 24, padding: 16, background: '#f8fafc', borderRadius: 8, border: '1px solid #e2e8f0' }}>
              {BLOCK_TYPES.map(type => (
                <button 
                  key={type.type}
                  onClick={() => addBlock(type.type)}
                  style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 6, padding: '8px 16px', fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}
                >
                  <type.icon size={15} color={type.color} /> {type.label}
                </button>
              ))}
            </div>
          </section>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <section style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 8, padding: 20 }}>
            <h3 style={{ margin: '0 0 12px', fontSize: 13, fontWeight: 700 }}>Danh mục</h3>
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
          </section>
        </div>
      </div>
    </div>
  );
}
