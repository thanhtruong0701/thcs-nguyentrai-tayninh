'use client';

import { useState, useEffect } from 'react';
import { Upload, Copy, Check, Trash2 } from 'lucide-react';

interface ImageItem {
  name: string;
  url: string;
  size: number;
  createdAt: string;
}

export default function ImagesPage() {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    fetchImages();
  }, []);

  async function fetchImages() {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/images');
      if (res.ok) {
        setImages(await res.json());
      }
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  }

  function copyToClipboard(url: string) {
    navigator.clipboard.writeText(url);
    setCopied(url);
    setTimeout(() => setCopied(null), 2000);
  }

  return (
    <div>
      <div style={{ background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: '#1e293b' }}>Thư viện hình ảnh</h1>
          <p style={{ margin: '2px 0 0', fontSize: 13, color: '#64748b' }}>Quản lý tệp đa phương tiện đã tải lên</p>
        </div>
      </div>

      <div style={{ padding: 24 }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: 40, color: '#94a3b8' }}>Đang tải hình ảnh...</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 20 }}>
            {images.map((img) => (
              <div key={img.url} style={{ background: '#fff', borderRadius: 8, border: '1px solid #e2e8f0', overflow: 'hidden', position: 'relative' }}>
                <div style={{ height: 160, background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                  <img src={img.url} alt={img.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                </div>
                <div style={{ padding: 12 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: '#1e293b', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginBottom: 8 }}>
                    {img.name}
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button 
                      onClick={() => copyToClipboard(img.url)}
                      style={{ 
                        flex: 1, 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        gap: 6, 
                        background: copied === img.url ? '#16a34a' : '#f1f5f9', 
                        color: copied === img.url ? '#fff' : '#475569', 
                        border: 'none', 
                        borderRadius: 4, 
                        padding: '6px 0', 
                        fontSize: 11, 
                        fontWeight: 600, 
                        cursor: 'pointer' 
                      }}
                    >
                      {copied === img.url ? <><Check size={12} /> Đã chép</> : <><Copy size={12} /> Sao chép URL</>}
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {images.length === 0 && (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: 80, border: '2px dashed #e2e8f0', borderRadius: 8, color: '#94a3b8' }}>
                Chưa có hình ảnh nào được tải lên.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
