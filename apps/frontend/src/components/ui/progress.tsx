import { type HTMLAttributes } from 'react';
import { twMerge } from 'tailwind-merge';
import { clsx } from 'clsx';

interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  showLabel?: boolean;
  color?: 'brand' | 'green' | 'amber' | 'red';
}

const COLOR_CLASSES = {
  brand: 'bg-brand-600',
  green: 'bg-green-500',
  amber: 'bg-amber-500',
  red: 'bg-red-500',
};

export function Progress({
  value,
  max = 100,
  showLabel = false,
  color = 'brand',
  className,
  ...props
}: ProgressProps) {
  const pct = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div className={twMerge('w-full', className)} {...props}>
      {showLabel && (
        <div className="flex items-center justify-between text-sm mb-1.5">
          <span className="text-slate-600 dark:text-slate-400">{value.toLocaleString()} / {max.toLocaleString()}</span>
          <span className="font-medium text-slate-900 dark:text-white">{Math.round(pct)}%</span>
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        className={clsx(
          'w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden',
          !className?.includes('h-') && 'h-2'
        )}
      >
        <div
          className={clsx(
            'h-full rounded-full transition-all duration-500 ease-out',
            COLOR_CLASSES[color]
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
