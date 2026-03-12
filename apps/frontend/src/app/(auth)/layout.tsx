import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Authentication',
  description: 'Sign in or create your Transly account.',
  robots: { index: false, follow: false },
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-950 flex flex-col">
      {/* Header */}
      <header className="py-6 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xl font-bold text-brand-600"
        >
          <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white font-black text-sm">
            T
          </div>
          Transly
        </Link>
      </header>

      {/* Main content */}
      <main className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">{children}</div>
      </main>

      {/* Footer */}
      <footer className="py-6 px-4 text-center text-sm text-slate-500">
        <p>
          &copy; {new Date().getFullYear()} Transly. All rights reserved.{' '}
          <Link href="/privacy" className="hover:text-brand-600 transition-colors">
            Privacy
          </Link>{' '}
          &middot;{' '}
          <Link href="/terms" className="hover:text-brand-600 transition-colors">
            Terms
          </Link>
        </p>
      </footer>
    </div>
  );
}
