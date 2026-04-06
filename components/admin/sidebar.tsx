'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FileText,
  Menu,
  Settings,
  FolderOpen,
  Image as ImageIcon,
} from 'lucide-react';

const menuItems = [
  {
    label: 'Tổng quan',
    href: '/admin/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'Bài viết',
    href: '/admin/posts',
    icon: FileText,
  },
  {
    label: 'Danh mục',
    href: '/admin/categories',
    icon: FolderOpen,
  },
  {
    label: 'Menu',
    href: '/admin/menu',
    icon: Menu,
  },
  {
    label: 'Hình ảnh',
    href: '/admin/images',
    icon: ImageIcon,
  },
  {
    label: 'Cài đặt',
    href: '/admin/settings',
    icon: Settings,
  },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <Link href="/admin/dashboard" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-sidebar-primary rounded-lg flex items-center justify-center">
            <span className="text-sidebar-primary-foreground font-bold">NT</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-sidebar-foreground">THCS NT</h1>
            <p className="text-xs text-sidebar-foreground/60">Admin</p>
          </div>
        </Link>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 overflow-auto py-6">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-6 py-3 transition-colors ${
                isActive
                  ? 'bg-sidebar-primary text-sidebar-primary-foreground border-r-4 border-sidebar-primary'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-sidebar-border p-6">
        <p className="text-xs text-sidebar-foreground/60">
          © 2024 Trường THCS Nguyễn Trãi
        </p>
      </div>
    </div>
  );
}
