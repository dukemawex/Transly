'use client';

import Link from 'next/link';
import { useProjects } from '@/hooks/useProjects';
import { Badge } from '@/components/ui/badge';
import { Spinner } from '@/components/ui/spinner';
import { ArrowRight, FileText } from 'lucide-react';
import type { Project } from '@/types';

const STATUS_VARIANT: Record<Project['status'], 'success' | 'info' | 'warning' | 'destructive' | 'default'> = {
  completed: 'success',
  in_progress: 'info',
  pending: 'warning',
  failed: 'destructive',
  draft: 'default',
};

const STATUS_LABEL: Record<Project['status'], string> = {
  completed: 'Done',
  in_progress: 'Active',
  pending: 'Pending',
  failed: 'Failed',
  draft: 'Draft',
};

export function RecentProjects() {
  const { projects, isLoading } = useProjects();
  const recent = projects.slice(0, 5);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 h-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold text-slate-900 dark:text-white">
          Recent Projects
        </h2>
        <Link
          href="/projects"
          className="text-xs text-brand-600 hover:text-brand-700 font-medium flex items-center gap-1 group"
        >
          View all
          <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-10">
          <Spinner size="md" className="text-brand-600" />
        </div>
      ) : recent.length === 0 ? (
        <div className="text-center py-8">
          <FileText className="w-8 h-8 text-slate-300 mx-auto mb-2" />
          <p className="text-sm text-slate-500">No projects yet</p>
          <Link
            href="/projects/new"
            className="text-xs text-brand-600 hover:text-brand-700 font-medium mt-1 inline-block"
          >
            Create one →
          </Link>
        </div>
      ) : (
        <ul className="space-y-2">
          {recent.map((project) => (
            <li key={project.id}>
              <Link
                href={`/projects/${project.id}`}
                className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors group"
              >
                <div className="w-8 h-8 bg-brand-50 dark:bg-brand-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="w-3.5 h-3.5 text-brand-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 dark:text-white truncate group-hover:text-brand-600 transition-colors">
                    {project.name}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {project.wordCount.toLocaleString()} words
                  </p>
                </div>
                <Badge variant={STATUS_VARIANT[project.status]} className="text-xs flex-shrink-0">
                  {STATUS_LABEL[project.status]}
                </Badge>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
