'use client';

import { use } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Spinner } from '@/components/ui/spinner';
import type { Project } from '@/types';
import {
  ArrowLeft,
  Download,
  Upload,
  Settings,
  Globe,
  Calendar,
  FileText,
  Languages,
  CheckCircle,
  Clock,
  AlertCircle,
} from 'lucide-react';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ProjectDetailPage({ params }: PageProps) {
  const { id } = use(params);

  const { data: project, isLoading, error } = useQuery<Project>({
    queryKey: ['project', id],
    queryFn: () => apiClient.get(`/projects/${id}`),
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner size="lg" className="text-brand-600" />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="text-center py-20">
        <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
          Project not found
        </h2>
        <p className="text-slate-500 text-sm mb-6">
          This project may have been deleted or you don&apos;t have access to it.
        </p>
        <Link href="/projects">
          <Button variant="outline" size="md">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Projects
          </Button>
        </Link>
      </div>
    );
  }

  const completionPct =
    project.wordCount > 0
      ? Math.round((project.translatedWordCount / project.wordCount) * 100)
      : 0;

  const statusConfig = {
    completed: { label: 'Completed', variant: 'success' as const, icon: CheckCircle },
    in_progress: { label: 'In Progress', variant: 'info' as const, icon: Clock },
    pending: { label: 'Pending', variant: 'warning' as const, icon: Clock },
    failed: { label: 'Failed', variant: 'destructive' as const, icon: AlertCircle },
    draft: { label: 'Draft', variant: 'default' as const, icon: FileText },
  };

  const sc = statusConfig[project.status];
  const StatusIcon = sc.icon;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="flex items-start gap-3">
          <Link href="/projects">
            <button className="mt-1 p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </button>
          </Link>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                {project.name}
              </h1>
              <Badge variant={sc.variant} className="gap-1">
                <StatusIcon className="w-3 h-3" />
                {sc.label}
              </Badge>
            </div>
            <p className="text-slate-500 text-sm mt-1">Project ID: {project.id}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 pl-9 sm:pl-0">
          <Button variant="outline" size="sm">
            <Upload className="w-3.5 h-3.5 mr-1.5" />
            Upload Files
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-3.5 h-3.5 mr-1.5" />
            Download
          </Button>
          <Button variant="outline" size="sm">
            <Settings className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Words', value: project.wordCount.toLocaleString(), icon: FileText, color: 'text-slate-600' },
          { label: 'Translated', value: project.translatedWordCount.toLocaleString(), icon: CheckCircle, color: 'text-green-600' },
          { label: 'Languages', value: project.targetLanguages.length.toString(), icon: Languages, color: 'text-brand-600' },
          { label: 'Est. Cost', value: `$${(project.wordCount * 0.08).toFixed(2)}`, icon: Globe, color: 'text-amber-600' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4"
          >
            <div className={`${color} mb-2`}>
              <Icon className="w-4 h-4" />
            </div>
            <p className="text-xl font-bold text-slate-900 dark:text-white">{value}</p>
            <p className="text-xs text-slate-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Progress */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Translation Progress
          </h2>
          <span className="text-2xl font-bold text-brand-600">{completionPct}%</span>
        </div>
        <Progress value={completionPct} className="h-3 mb-3" />
        <div className="flex items-center justify-between text-sm text-slate-500">
          <span>{project.translatedWordCount.toLocaleString()} words translated</span>
          <span>{(project.wordCount - project.translatedWordCount).toLocaleString()} remaining</span>
        </div>
      </div>

      {/* Languages */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
        <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-4">
          Target Languages
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {project.targetLanguages.map((lang) => (
            <div
              key={lang}
              className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-700/50"
            >
              <div className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-brand-600" />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  {lang}
                </span>
              </div>
              <Badge variant="info" className="text-xs">
                In Progress
              </Badge>
            </div>
          ))}
        </div>
      </div>

      {/* Meta */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
        <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-4">
          Project Details
        </h2>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          {[
            { label: 'Created', value: new Date(project.createdAt).toLocaleDateString('en-US', { dateStyle: 'long' }) },
            { label: 'Last Updated', value: new Date(project.updatedAt).toLocaleDateString('en-US', { dateStyle: 'long' }) },
            { label: 'Source Language', value: project.sourceLanguage },
            { label: 'Project Type', value: 'Document' },
          ].map(({ label, value }) => (
            <div key={label} className="flex items-start gap-2">
              <Calendar className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
              <div>
                <dt className="text-slate-500">{label}</dt>
                <dd className="font-medium text-slate-900 dark:text-white mt-0.5">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
