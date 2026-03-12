'use client';

import { useAuthContext } from '@/context/AuthContext';
import { StatsCard } from '@/components/dashboard/stats-card';
import { RecentProjects } from '@/components/dashboard/recent-projects';
import { UsageChart } from '@/components/dashboard/usage-chart';
import { Button } from '@/components/ui/button';
import {
  FileText,
  Languages,
  TrendingUp,
  Zap,
  ArrowRight,
  Plus,
} from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const { user } = useAuthContext();

  const stats = [
    {
      title: 'Total Projects',
      value: '24',
      delta: '+3 this month',
      trend: 'up' as const,
      icon: FileText,
      color: 'blue',
    },
    {
      title: 'Words Translated',
      value: '142,830',
      delta: '+18,200 this week',
      trend: 'up' as const,
      icon: Languages,
      color: 'indigo',
    },
    {
      title: 'Languages Used',
      value: '18',
      delta: '+2 new this month',
      trend: 'up' as const,
      icon: TrendingUp,
      color: 'violet',
    },
    {
      title: 'API Calls',
      value: '8,491',
      delta: '-4% vs last month',
      trend: 'down' as const,
      icon: Zap,
      color: 'amber',
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Welcome back, {user?.name?.split(' ')[0] ?? 'there'} 👋
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
            Here&apos;s what&apos;s happening with your translations today.
          </p>
        </div>
        <Link href="/projects/new">
          <Button variant="primary" size="md">
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((stat) => (
          <StatsCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Usage Banner */}
      <div className="bg-gradient-to-r from-brand-600 to-indigo-600 rounded-2xl p-6 text-white">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-indigo-200 text-sm font-medium mb-1">
              Monthly Usage · Pro Plan
            </p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold">28,560</span>
              <span className="text-indigo-200">/ 50,000 words</span>
            </div>
            <div className="mt-3 h-2 bg-white/20 rounded-full w-64 overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all"
                style={{ width: '57.1%' }}
              />
            </div>
            <p className="text-indigo-200 text-xs mt-1.5">57% used · Resets in 14 days</p>
          </div>
          <Link href="/billing">
            <Button
              variant="outline"
              size="sm"
              className="border-white/40 text-white hover:bg-white/10 hover:border-white whitespace-nowrap"
            >
              Upgrade Plan
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Charts & Recent Projects */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <UsageChart />
        </div>
        <div>
          <RecentProjects />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
        <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'New Project', href: '/projects/new', icon: Plus, color: 'bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-400' },
            { label: 'View Projects', href: '/projects', icon: FileText, color: 'bg-slate-50 text-slate-700 dark:bg-slate-700 dark:text-slate-300' },
            { label: 'My Orders', href: '/orders', icon: TrendingUp, color: 'bg-slate-50 text-slate-700 dark:bg-slate-700 dark:text-slate-300' },
            { label: 'Billing', href: '/billing', icon: Zap, color: 'bg-slate-50 text-slate-700 dark:bg-slate-700 dark:text-slate-300' },
          ].map(({ label, href, icon: Icon, color }) => (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center gap-2 p-4 rounded-xl ${color} hover:opacity-80 transition-opacity`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs font-medium">{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
