import { type ElementType } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { clsx } from 'clsx';

interface StatsCardProps {
  title: string;
  value: string;
  delta: string;
  trend: 'up' | 'down' | 'neutral';
  icon: ElementType;
  color: 'blue' | 'indigo' | 'violet' | 'amber' | 'green' | 'red';
}

const COLOR_MAP = {
  blue: { bg: 'bg-blue-50 dark:bg-blue-900/20', icon: 'text-blue-600 dark:text-blue-400' },
  indigo: { bg: 'bg-indigo-50 dark:bg-indigo-900/20', icon: 'text-indigo-600 dark:text-indigo-400' },
  violet: { bg: 'bg-violet-50 dark:bg-violet-900/20', icon: 'text-violet-600 dark:text-violet-400' },
  amber: { bg: 'bg-amber-50 dark:bg-amber-900/20', icon: 'text-amber-600 dark:text-amber-400' },
  green: { bg: 'bg-green-50 dark:bg-green-900/20', icon: 'text-green-600 dark:text-green-400' },
  red: { bg: 'bg-red-50 dark:bg-red-900/20', icon: 'text-red-600 dark:text-red-400' },
};

export function StatsCard({ title, value, delta, trend, icon: Icon, color }: StatsCardProps) {
  const colors = COLOR_MAP[color];
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</span>
        <div className={clsx('w-9 h-9 rounded-xl flex items-center justify-center', colors.bg)}>
          <Icon className={clsx('w-4.5 h-4.5', colors.icon)} />
        </div>
      </div>
      <p className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
        {value}
      </p>
      <div className="flex items-center gap-1 mt-1.5">
        {trend === 'up' && <TrendingUp className="w-3.5 h-3.5 text-green-500" />}
        {trend === 'down' && <TrendingDown className="w-3.5 h-3.5 text-red-500" />}
        <span
          className={clsx(
            'text-xs font-medium',
            trend === 'up' && 'text-green-600 dark:text-green-400',
            trend === 'down' && 'text-red-600 dark:text-red-400',
            trend === 'neutral' && 'text-slate-500'
          )}
        >
          {delta}
        </span>
      </div>
    </div>
  );
}
