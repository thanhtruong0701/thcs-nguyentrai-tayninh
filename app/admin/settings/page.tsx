'use client';

import { useState, useEffect } from 'react';
import { Save, Globe, Palette, Phone, Mail, MapPin } from 'lucide-react';

export default function AdminSettingsPage() {
  const [tab, setTab] = useState<'general' | 'theme' | 'contact'>('general');
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [settings, setSettings] = useState({
    schoolName: '',
    parentName: '',
    address: '',
    phone: '',
    email: '',
    website: '',
    logoUrl: '',
    bannerUrl: '',
    primaryColor: '#BAE6FD',
    accentColor: '#F19100',
    customCss: '',
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  async function fetchSettings() {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/settings');
      if (res.ok) {
        const data = await res.json();
        setSettings({
          schoolName: data.school_name || '',
          parentName: data.parent_name || '',
          address: data.address || '',
          phone: data.phone || '',
          email: data.email || '',
          website: data.website_url || '',
          logoUrl: data.logo_url || '',
          bannerUrl: data.banner_url || '',
          primaryColor: data.primary_color || '#BAE6FD',
          accentColor: data.accent_color || '#F19100',
          customCss: '',
        });
      }
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  }

  function handleChange(key: string, value: string) {
    setSettings(prev => ({ ...prev, [key]: value }));
  }

  async function handleSave() {
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      if (res.ok) {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      }
    } catch (err) {
      alert('Lỗi lưu cài đặt');
    }
  }

  const tabs = [
    { id: 'general', label: '📋 Thông tin chung' },
    { id: 'theme', label: '🎨 Giao diện & Màu sắc' },
    { id: 'contact', label: '📞 Liên hệ' },
  ];

  if (loading) return <div style={{ padding: 40, textAlign: 'center', color: '#94a3b8' }}>Đang tải cài đặt...</div>;

  return (
    <div>
      <div style={{ background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 40 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: '#1e293b' }}>Cài đặt trang web</h1>
          <p style={{ margin: '2px 0 0', fontSize: 13, color: '#64748b' }}>Quản lý thông tin và giao diện toàn trang</p>
        </div>
        <button onClick={handleSave} style={{ background: saved ? '#16a34a' : '#BAE6FD', color: '#0f172a', padding: '9px 18px', borderRadius: 6, fontSize: 13, fontWeight: 600, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, transition: 'background 0.3s' }}>
          <Save size={15} /> {saved ? '✓ Đã lưu!' : 'Lưu thay đổi'}
        </button>
      </div>

      <div style={{ padding: 24 }}>
        {/* Tabs */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 20, borderBottom: '2px solid #e2e8f0', paddingBottom: 0 }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id as any)} style={{
              padding: '10px 18px',
              border: 'none',
              background: 'none',
              fontSize: 13.5,
              fontWeight: tab === t.id ? 700 : 500,
              color: tab === t.id ? '#1e293b' : '#64748b',
              cursor: 'pointer',
              borderBottom: tab === t.id ? '2px solid #BAE6FD' : '2px solid transparent',
              marginBottom: -2,
            }}>
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'general' && (
          <div style={{ maxWidth: 640 }}>
            <div style={{ background: '#fff', borderRadius: 8, border: '1px solid #e2e8f0', padding: 24 }}>
              <h2 style={{ margin: '0 0 20px', fontSize: 15, fontWeight: 700, color: '#1e293b' }}>Thông tin trường</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 700, color: '#374151', display: 'block', marginBottom: 6 }}>Tên trường</label>
                  <input value={settings.schoolName} onChange={e => handleChange('schoolName', e.target.value)} style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 6, padding: '10px 12px', fontSize: 14, boxSizing: 'border-box' }} />
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 700, color: '#374151', display: 'block', marginBottom: 6 }}>Cơ quan chủ quản</label>
                  <input value={settings.parentName} onChange={e => handleChange('parentName', e.target.value)} style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 6, padding: '10px 12px', fontSize: 14, boxSizing: 'border-box' }} />
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 700, color: '#374151', display: 'block', marginBottom: 6 }}>Logo URL</label>
                  <input value={settings.logoUrl} onChange={e => handleChange('logoUrl', e.target.value)} placeholder="https://..." style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 6, padding: '10px 12px', fontSize: 13, boxSizing: 'border-box' }} />
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 700, color: '#374151', display: 'block', marginBottom: 6 }}>Ảnh banner header</label>
                  <input value={settings.bannerUrl} onChange={e => handleChange('bannerUrl', e.target.value)} placeholder="https://..." style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 6, padding: '10px 12px', fontSize: 13, boxSizing: 'border-box' }} />
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'theme' && (
          <div style={{ maxWidth: 640 }}>
            <div style={{ background: '#fff', borderRadius: 8, border: '1px solid #e2e8f0', padding: 24 }}>
              <h2 style={{ margin: '0 0 20px', fontSize: 15, fontWeight: 700, color: '#1e293b' }}>Màu sắc & Giao diện</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 700, color: '#374151', display: 'block', marginBottom: 6 }}>Màu chủ đạo (header, nav, widget headers)</label>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <input type="color" value={settings.primaryColor} onChange={e => handleChange('primaryColor', e.target.value)} style={{ width: 50, height: 40, border: '1px solid #ddd', borderRadius: 4, cursor: 'pointer' }} />
                    <input value={settings.primaryColor} onChange={e => handleChange('primaryColor', e.target.value)} placeholder="#BAE6FD" style={{ flex: 1, border: '1px solid #e2e8f0', borderRadius: 6, padding: '8px 12px', fontSize: 13, fontFamily: 'monospace' }} />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 700, color: '#374151', display: 'block', marginBottom: 6 }}>Màu phụ (nút nhanh, highlights)</label>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <input type="color" value={settings.accentColor} onChange={e => handleChange('accentColor', e.target.value)} style={{ width: 50, height: 40, border: '1px solid #ddd', borderRadius: 4, cursor: 'pointer' }} />
                    <input value={settings.accentColor} onChange={e => handleChange('accentColor', e.target.value)} placeholder="#F19100" style={{ flex: 1, border: '1px solid #e2e8f0', borderRadius: 6, padding: '8px 12px', fontSize: 13, fontFamily: 'monospace' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'contact' && (
          <div style={{ maxWidth: 640 }}>
            <div style={{ background: '#fff', borderRadius: 8, border: '1px solid #e2e8f0', padding: 24 }}>
              <h2 style={{ margin: '0 0 20px', fontSize: 15, fontWeight: 700, color: '#1e293b' }}>Thông tin liên hệ</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {[
                  { key: 'address', label: 'Địa chỉ', icon: MapPin, placeholder: 'Tây Ninh, Việt Nam' },
                  { key: 'phone', label: 'Số điện thoại', icon: Phone, placeholder: '+84 276 xxx xxx' },
                  { key: 'email', label: 'Email', icon: Mail, placeholder: 'info@school.edu.vn' },
                  { key: 'website', label: 'Website', icon: Globe, placeholder: 'https://...' },
                ].map(field => (
                  <div key={field.key}>
                    <label style={{ fontSize: 12, fontWeight: 700, color: '#374151', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 5 }}>
                      <field.icon size={13} color="#BAE6FD" /> {field.label}
                    </label>
                    <input
                      value={(settings as any)[field.key]}
                      onChange={e => handleChange(field.key, e.target.value)}
                      placeholder={field.placeholder}
                      style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 6, padding: '10px 12px', fontSize: 13, boxSizing: 'border-box' }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
