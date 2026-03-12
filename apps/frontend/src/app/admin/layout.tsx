'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthContext } from '@/context/AuthContext';
import { Spinner } from '@/components/ui/spinner';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuthContext();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      if (!user) {
        router.replace('/login');
      } else if (user.role !== 'admin') {
        router.replace('/dashboard');
      }
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <Spinner size="lg" className="text-brand-400" />
      </div>
    );
  }

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      {/* Admin Topbar */}
      <header className="h-14 border-b border-slate-700 flex items-center px-6 gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-brand-500 rounded flex items-center justify-center text-white font-black text-xs">
            T
          </div>
          <span className="font-semibold text-slate-100">Transly Admin</span>
        </div>
        <span className="px-2 py-0.5 bg-red-500/20 text-red-400 text-xs rounded-full font-medium border border-red-500/30">
          Admin Panel
        </span>
        <div className="ml-auto flex items-center gap-3">
          <span className="text-sm text-slate-400">{user.email}</span>
        </div>
      </header>

      <div className="flex">
        {/* Admin Sidebar */}
        <aside className="w-56 min-h-[calc(100vh-3.5rem)] border-r border-slate-700 p-4 space-y-1">
          {[
            { label: 'Overview', href: '/admin' },
            { label: 'Users', href: '/admin/users' },
            { label: 'Projects', href: '/admin/projects' },
            { label: 'Orders', href: '/admin/orders' },
            { label: 'Revenue', href: '/admin/revenue' },
            { label: 'System', href: '/admin/system' },
          ].map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="block px-3 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            >
              {label}
            </a>
          ))}
        </aside>

        {/* Admin Content */}
        <main className="flex-1 p-8">{children}</main>
      </div>
    </div>
  );
}
