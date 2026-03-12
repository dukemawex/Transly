'use client';

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';
import { Spinner } from '@/components/ui/spinner';
import { Badge } from '@/components/ui/badge';
import {
  Users,
  FolderOpen,
  DollarSign,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
} from 'lucide-react';

interface AdminStats {
  totalUsers: number;
  activeUsers: number;
  totalProjects: number;
  mrr: number;
  mrrGrowth: number;
  wordsTranslated: number;
  newUsersToday: number;
}

export default function AdminPage() {
  const { data: stats, isLoading } = useQuery<AdminStats>({
    queryKey: ['admin', 'stats'],
    queryFn: () => apiClient.get('/admin/stats'),
    // Fallback data for demo purposes
    placeholderData: {
      totalUsers: 10482,
      activeUsers: 3241,
      totalProjects: 48203,
      mrr: 87340,
      mrrGrowth: 12.4,
      wordsTranslated: 94200000,
      newUsersToday: 47,
    },
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner size="lg" className="text-brand-400" />
      </div>
    );
  }

  if (!stats) return null;

  const kpis = [
    {
      label: 'Total Users',
      value: stats.totalUsers.toLocaleString(),
      sub: `${stats.newUsersToday} new today`,
      icon: Users,
      trend: 'up',
      color: 'text-blue-400',
      bg: 'bg-blue-500/10',
    },
    {
      label: 'Active Users (30d)',
      value: stats.activeUsers.toLocaleString(),
      sub: `${Math.round((stats.activeUsers / stats.totalUsers) * 100)}% of total`,
      icon: Activity,
      trend: 'up',
      color: 'text-green-400',
      bg: 'bg-green-500/10',
    },
    {
      label: 'Total Projects',
      value: stats.totalProjects.toLocaleString(),
      sub: 'All time',
      icon: FolderOpen,
      trend: 'up',
      color: 'text-violet-400',
      bg: 'bg-violet-500/10',
    },
    {
      label: 'MRR',
      value: `$${(stats.mrr / 1000).toFixed(1)}k`,
      sub: `${stats.mrrGrowth > 0 ? '+' : ''}${stats.mrrGrowth}% vs last month`,
      icon: DollarSign,
      trend: stats.mrrGrowth > 0 ? 'up' : 'down',
      color: 'text-amber-400',
      bg: 'bg-amber-500/10',
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-white">Admin Overview</h1>
        <p className="text-slate-400 mt-1 text-sm">
          Real-time metrics for Transly platform.
        </p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map(({ label, value, sub, icon: Icon, trend, color, bg }) => (
          <div
            key={label}
            className="bg-slate-800 rounded-2xl border border-slate-700 p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-slate-400">{label}</span>
              <div className={`w-8 h-8 ${bg} rounded-lg flex items-center justify-center`}>
                <Icon className={`w-4 h-4 ${color}`} />
              </div>
            </div>
            <p className="text-2xl font-bold text-white">{value}</p>
            <div className="flex items-center gap-1 mt-1">
              {trend === 'up' ? (
                <ArrowUpRight className="w-3.5 h-3.5 text-green-400" />
              ) : (
                <ArrowDownRight className="w-3.5 h-3.5 text-red-400" />
              )}
              <span className={`text-xs ${trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                {sub}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Words Translated */}
      <div className="bg-slate-800 rounded-2xl border border-slate-700 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-white">Words Translated (All Time)</h2>
          <TrendingUp className="w-4 h-4 text-slate-400" />
        </div>
        <p className="text-4xl font-bold text-white">
          {(stats.wordsTranslated / 1_000_000).toFixed(1)}
          <span className="text-xl text-slate-400 font-normal"> million</span>
        </p>
        <p className="text-sm text-slate-400 mt-1">
          Average 3.2M words translated per month
        </p>
      </div>

      {/* Recent Activity */}
      <div className="bg-slate-800 rounded-2xl border border-slate-700 p-6">
        <h2 className="text-base font-semibold text-white mb-4">Recent Signups</h2>
        <div className="space-y-3">
          {[
            { name: 'Alice Johnson', email: 'alice@acme.com', plan: 'Pro', time: '2m ago' },
            { name: 'Bob Chen', email: 'bob@techco.io', plan: 'Free', time: '15m ago' },
            { name: 'Carol Williams', email: 'carol@startup.com', plan: 'Business', time: '1h ago' },
            { name: 'David Kim', email: 'david@enterprise.net', plan: 'Pro', time: '2h ago' },
          ].map((u) => (
            <div
              key={u.email}
              className="flex items-center justify-between py-2.5 border-b border-slate-700 last:border-0"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-brand-500/20 rounded-full flex items-center justify-center text-brand-400 font-semibold text-sm">
                  {u.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{u.name}</p>
                  <p className="text-xs text-slate-500">{u.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge
                  variant={
                    u.plan === 'Business' ? 'info' : u.plan === 'Pro' ? 'success' : 'default'
                  }
                  className="text-xs"
                >
                  {u.plan}
                </Badge>
                <span className="text-xs text-slate-500">{u.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
