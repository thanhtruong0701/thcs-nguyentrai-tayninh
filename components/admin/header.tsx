'use client';

import { useRouter } from 'next/navigation';
import { LogOut, User } from 'lucide-react';
import { useState } from 'react';

export function AdminHeader() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
      router.push('/admin/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <header className="h-16 border-b border-border bg-background flex items-center justify-between px-6">
      <div>
        <h2 className="text-xl font-semibold text-foreground">Quản lý nội dung</h2>
      </div>

      <div className="relative">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-secondary transition-colors"
        >
          <User size={20} />
          <span className="text-sm font-medium">Admin</span>
        </button>

        {menuOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-card rounded-lg shadow-lg border border-border z-50">
            <button
              onClick={() => {
                setMenuOpen(false);
                router.push('/admin/settings');
              }}
              className="w-full text-left px-4 py-2 hover:bg-secondary transition-colors flex items-center gap-2"
            >
              <User size={16} />
              Cài đặt tài khoản
            </button>
            <button
              onClick={() => {
                setMenuOpen(false);
                handleLogout();
              }}
              className="w-full text-left px-4 py-2 hover:bg-secondary transition-colors flex items-center gap-2 text-destructive"
            >
              <LogOut size={16} />
              Đăng xuất
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
