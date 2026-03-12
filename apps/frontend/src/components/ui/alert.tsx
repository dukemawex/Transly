import { type HTMLAttributes } from 'react';
import { twMerge } from 'tailwind-merge';
import { clsx } from 'clsx';
import { AlertCircle, CheckCircle, Info, XCircle, X } from 'lucide-react';
import { useState } from 'react';

export type AlertVariant = 'default' | 'success' | 'warning' | 'destructive' | 'info';

interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
  dismissible?: boolean;
  title?: string;
}

const VARIANT_CLASSES: Record<AlertVariant, string> = {
  default:
    'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300',
  success:
    'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-800 dark:text-green-300',
  warning:
    'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300',
  destructive:
    'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-800 dark:text-red-300',
  info: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-300',
};

const ICONS: Record<AlertVariant, React.ElementType | null> = {
  default: Info,
  success: CheckCircle,
  warning: AlertCircle,
  destructive: XCircle,
  info: Info,
};

export function Alert({
  variant = 'default',
  dismissible = false,
  title,
  className,
  children,
  ...props
}: AlertProps) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  const Icon = ICONS[variant];

  return (
    <div
      role="alert"
      className={twMerge(
        clsx(
          'flex gap-3 rounded-xl border p-4 text-sm',
          VARIANT_CLASSES[variant],
          className
        )
      )}
      {...props}
    >
      {Icon && <Icon className="w-4 h-4 flex-shrink-0 mt-0.5" />}
      <div className="flex-1 min-w-0">
        {title && <p className="font-semibold mb-0.5">{title}</p>}
        <div>{children}</div>
      </div>
      {dismissible && (
        <button
          onClick={() => setDismissed(true)}
          className="flex-shrink-0 p-0.5 rounded opacity-60 hover:opacity-100 transition-opacity"
          aria-label="Dismiss"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}
