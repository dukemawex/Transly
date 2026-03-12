'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import type { Order } from '@/types';
import { Search, Package, CheckCircle, Clock, XCircle, FileText } from 'lucide-react';

const STATUS_CONFIG: Record<
  Order['status'],
  { label: string; variant: 'success' | 'warning' | 'info' | 'destructive' | 'default'; icon: React.ElementType }
> = {
  delivered: { label: 'Delivered', variant: 'success', icon: CheckCircle },
  processing: { label: 'Processing', variant: 'info', icon: Clock },
  pending: { label: 'Pending', variant: 'warning', icon: Clock },
  cancelled: { label: 'Cancelled', variant: 'destructive', icon: XCircle },
};

export default function OrdersPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const { data: orders = [], isLoading } = useQuery<Order[]>({
    queryKey: ['orders'],
    queryFn: () => apiClient.get('/orders'),
  });

  const filtered = orders.filter((o) => {
    const matchesSearch =
      o.projectName.toLowerCase().includes(search.toLowerCase()) ||
      o.id.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Orders</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
          Track your translation orders and delivery status.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          <Input
            type="search"
            placeholder="Search orders..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="w-full sm:w-48"
        >
          <option value="all">All statuses</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </Select>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Spinner size="lg" className="text-brand-600" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <Package className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
            No orders found
          </h3>
          <p className="text-slate-500 text-sm">
            {search || statusFilter !== 'all'
              ? 'Try adjusting your filters.'
              : 'Your translation orders will appear here.'}
          </p>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80">
                  {['Order', 'Project', 'Words', 'Amount', 'Status', 'Date'].map((h) => (
                    <th key={h} className="text-left px-5 py-3.5 font-semibold text-slate-600 dark:text-slate-400">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((order, idx) => {
                  const cfg = STATUS_CONFIG[order.status];
                  const Icon = cfg.icon;
                  return (
                    <tr
                      key={order.id}
                      className={`border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors ${
                        idx === filtered.length - 1 ? 'border-b-0' : ''
                      }`}
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center">
                            <FileText className="w-3.5 h-3.5 text-slate-500" />
                          </div>
                          <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
                            #{order.id.slice(0, 8).toUpperCase()}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="font-medium text-slate-900 dark:text-white">
                          {order.projectName}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-slate-600 dark:text-slate-400">
                        {order.wordCount.toLocaleString()}
                      </td>
                      <td className="px-5 py-4 font-medium text-slate-900 dark:text-white">
                        ${order.amount.toFixed(2)}
                      </td>
                      <td className="px-5 py-4">
                        <Badge variant={cfg.variant} className="gap-1">
                          <Icon className="w-3 h-3" />
                          {cfg.label}
                        </Badge>
                      </td>
                      <td className="px-5 py-4 text-slate-500 text-xs">
                        {new Date(order.createdAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
