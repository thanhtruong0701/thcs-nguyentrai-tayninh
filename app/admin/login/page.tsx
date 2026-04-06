'use client';

import { useState, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        router.push('/admin/dashboard');
      } else {
        setError(data.error || 'Đăng nhập thất bại');
      }
    } catch {
      setError('Có lỗi xảy ra. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #BAE6FD 0%, #7DD3FC 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20,
      fontFamily: "'Be Vietnam Pro', sans-serif",
    }}>
      <div style={{
        background: '#fff',
        borderRadius: 10,
        padding: '40px 36px',
        width: '100%',
        maxWidth: 400,
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{
            width: 70,
            height: 70,
            background: 'linear-gradient(135deg, #BAE6FD 0%, #7DD3FC 100%)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 32,
            margin: '0 auto 12px',
            boxShadow: '0 4px 12px rgba(192,0,26,0.3)',
          }}>
            🏫
          </div>
          <h1 style={{ fontSize: 18, fontWeight: 800, color: '#1a1a1a', margin: 0 }}>
            Quản trị hệ thống
          </h1>
          <p style={{ fontSize: 13, color: '#888', margin: '4px 0 0' }}>
            Trường THCS Nguyễn Trãi
          </p>
        </div>

        {error && (
          <div style={{
            background: '#fff5f5',
            border: '1px solid #fca5a5',
            color: '#b91c1c',
            padding: '10px 14px',
            borderRadius: 6,
            fontSize: 13,
            marginBottom: 16,
          }}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 5 }}>
              Tên đăng nhập / Email
            </label>
            <input
              type="text"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="diemquan0909"
              required
              style={{
                width: '100%',
                border: '1.5px solid #e5e7eb',
                borderRadius: 6,
                padding: '10px 12px',
                fontSize: 13,
                outline: 'none',
                transition: 'border 0.15s',
                boxSizing: 'border-box',
              }}
              onFocus={e => (e.target.style.borderColor = '#BAE6FD')}
              onBlur={e => (e.target.style.borderColor = '#e5e7eb')}
            />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 5 }}>
              Mật khẩu
            </label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              style={{
                width: '100%',
                border: '1.5px solid #e5e7eb',
                borderRadius: 6,
                padding: '10px 12px',
                fontSize: 13,
                outline: 'none',
                transition: 'border 0.15s',
                boxSizing: 'border-box',
              }}
              onFocus={e => (e.target.style.borderColor = '#BAE6FD')}
              onBlur={e => (e.target.style.borderColor = '#e5e7eb')}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              background: loading ? '#999' : '#BAE6FD',
              color: '#0f172a',
              border: 'none',
              borderRadius: 6,
              padding: '12px',
              fontSize: 14,
              fontWeight: 700,
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'background 0.2s',
              marginTop: 4,
            }}
          >
            {loading ? '⏳ Đang đăng nhập...' : '🔐 Đăng nhập'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: 20 }}>
          <Link href="/" style={{ color: '#888', fontSize: 12 }}>
            ← Quay về trang chủ
          </Link>
        </div>
      </div>
    </div>
  );
}
