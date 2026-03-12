'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useProjects } from '@/hooks/useProjects';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Spinner } from '@/components/ui/spinner';
import { Select } from '@/components/ui/select';
import {
  Plus,
  Search,
  Languages,
  Clock,
  CheckCircle,
  XCircle,
  MoreVertical,
  FileText,
} from 'lucide-react';
import type { Project } from '@/types';

const STATUS_CONFIG: Record<
  Project['status'],
  { label: string; variant: 'success' | 'warning' | 'info' | 'destructive' | 'default'; icon: React.ElementType }
> = {
  completed: { label: 'Completed', variant: 'success', icon: CheckCircle },
  in_progress: { label: 'In Progress', variant: 'info', icon: Clock },
  pending: { label: 'Pending', variant: 'warning', icon: Clock },
  failed: { label: 'Failed', variant: 'destructive', icon: XCircle },
  draft: { label: 'Draft', variant: 'default', icon: FileText },
};

export default function ProjectsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const { projects, isLoading, error } = useProjects();

  const filtered = projects.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sourceLanguage.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Projects</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
            Manage and track all your translation projects.
          </p>
        </div>
        <Link href="/projects/new">
          <Button variant="primary" size="md">
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          <Input
            type="search"
            placeholder="Search projects..."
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
          <option value="draft">Draft</option>
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
          <option value="failed">Failed</option>
        </Select>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Spinner size="lg" className="text-brand-600" />
        </div>
      ) : error ? (
        <div className="text-center py-20 text-red-500">
          Failed to load projects. Please try again.
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Languages className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
            {search || statusFilter !== 'all' ? 'No projects found' : 'No projects yet'}
          </h3>
          <p className="text-slate-500 text-sm mb-6 max-w-xs mx-auto">
            {search || statusFilter !== 'all'
              ? 'Try adjusting your filters or search query.'
              : 'Create your first translation project to get started.'}
          </p>
          {!search && statusFilter === 'all' && (
            <Link href="/projects/new">
              <Button variant="primary" size="md">
                <Plus className="w-4 h-4 mr-2" />
                Create your first project
              </Button>
            </Link>
          )}
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80">
                  <th className="text-left px-5 py-3.5 font-semibold text-slate-600 dark:text-slate-400">
                    Project
                  </th>
                  <th className="text-left px-5 py-3.5 font-semibold text-slate-600 dark:text-slate-400">
                    Languages
                  </th>
                  <th className="text-left px-5 py-3.5 font-semibold text-slate-600 dark:text-slate-400">
                    Words
                  </th>
                  <th className="text-left px-5 py-3.5 font-semibold text-slate-600 dark:text-slate-400">
                    Status
                  </th>
                  <th className="text-left px-5 py-3.5 font-semibold text-slate-600 dark:text-slate-400">
                    Updated
                  </th>
                  <th className="px-5 py-3.5" />
                </tr>
              </thead>
              <tbody>
                {filtered.map((project, idx) => {
                  const statusCfg = STATUS_CONFIG[project.status];
                  const Icon = statusCfg.icon;
                  return (
                    <tr
                      key={project.id}
                      className={`border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors ${
                        idx === filtered.length - 1 ? 'border-b-0' : ''
                      }`}
                    >
                      <td className="px-5 py-4">
                        <Link
                          href={`/projects/${project.id}`}
                          className="flex items-center gap-3 group"
                        >
                          <div className="w-9 h-9 bg-brand-100 dark:bg-brand-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                            <FileText className="w-4 h-4 text-brand-600" />
                          </div>
                          <div>
                            <p className="font-medium text-slate-900 dark:text-white group-hover:text-brand-600 transition-colors">
                              {project.name}
                            </p>
                            <p className="text-slate-500 text-xs mt-0.5">
                              {project.id}
                            </p>
                          </div>
                        </Link>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1.5">
                          <span className="text-slate-700 dark:text-slate-300">
                            {project.sourceLanguage}
                          </span>
                          <span className="text-slate-400">→</span>
                          <span className="text-slate-700 dark:text-slate-300">
                            {project.targetLanguages.slice(0, 2).join(', ')}
                            {project.targetLanguages.length > 2 && (
                              <span className="text-slate-400">
                                {' '}+{project.targetLanguages.length - 2}
                              </span>
                            )}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-slate-700 dark:text-slate-300">
                        {project.wordCount.toLocaleString()}
                      </td>
                      <td className="px-5 py-4">
                        <Badge variant={statusCfg.variant} className="gap-1">
                          <Icon className="w-3 h-3" />
                          {statusCfg.label}
                        </Badge>
                      </td>
                      <td className="px-5 py-4 text-slate-500 text-xs">
                        {new Date(project.updatedAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </td>
                      <td className="px-5 py-4">
                        <button className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {/* Pagination hint */}
          <div className="px-5 py-3 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between text-sm text-slate-500">
            <span>Showing {filtered.length} project{filtered.length !== 1 ? 's' : ''}</span>
          </div>
        </div>
      )}
    </div>
  );
}
