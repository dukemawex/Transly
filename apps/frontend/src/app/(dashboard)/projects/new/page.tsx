'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Alert } from '@/components/ui/alert';
import { Spinner } from '@/components/ui/spinner';
import { Badge } from '@/components/ui/badge';
import { apiClient } from '@/lib/api';
import { LANGUAGES } from '@/lib/constants';
import { ArrowLeft, ArrowRight, Check, X, Plus } from 'lucide-react';

const STEPS = [
  { id: 1, label: 'Project Details' },
  { id: 2, label: 'Language Pair' },
  { id: 3, label: 'Settings' },
  { id: 4, label: 'Review' },
];

interface NewProjectForm {
  name: string;
  description: string;
  sourceLanguage: string;
  targetLanguages: string[];
  type: 'document' | 'website' | 'software' | 'marketing' | 'legal';
  quality: 'ai' | 'ai_human' | 'human';
  glossaryEnabled: boolean;
  tmEnabled: boolean;
}

const PROJECT_TYPES = [
  { value: 'document', label: 'Document', description: 'PDF, Word, TXT files' },
  { value: 'website', label: 'Website', description: 'HTML, web content' },
  { value: 'software', label: 'Software', description: 'UI strings, JSON, YAML' },
  { value: 'marketing', label: 'Marketing', description: 'Campaigns, ads, social' },
  { value: 'legal', label: 'Legal', description: 'Contracts, agreements' },
] as const;

const QUALITY_OPTIONS = [
  {
    value: 'ai',
    label: 'AI Only',
    description: 'Fast, cost-effective AI translation',
    badge: 'Best Value',
    price: '$0.02/word',
  },
  {
    value: 'ai_human',
    label: 'AI + Human Review',
    description: 'AI translated, then reviewed by a professional',
    badge: 'Popular',
    price: '$0.08/word',
  },
  {
    value: 'human',
    label: 'Human Only',
    description: 'Expert human translators only',
    badge: 'Premium',
    price: '$0.15/word',
  },
] as const;

export default function NewProjectPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<NewProjectForm>({
    name: '',
    description: '',
    sourceLanguage: 'en',
    targetLanguages: [],
    type: 'document',
    quality: 'ai_human',
    glossaryEnabled: true,
    tmEnabled: true,
  });

  const update = <K extends keyof NewProjectForm>(key: K, val: NewProjectForm[K]) =>
    setForm((prev) => ({ ...prev, [key]: val }));

  const toggleTargetLanguage = (code: string) => {
    setForm((prev) => ({
      ...prev,
      targetLanguages: prev.targetLanguages.includes(code)
        ? prev.targetLanguages.filter((l) => l !== code)
        : [...prev.targetLanguages, code],
    }));
  };

  const canProceed = () => {
    if (step === 1) return form.name.trim().length >= 3;
    if (step === 2) return form.sourceLanguage && form.targetLanguages.length > 0;
    return true;
  };

  const handleSubmit = async () => {
    setError(null);
    setIsSubmitting(true);
    try {
      const project = await apiClient.post<{ id: string }>('/projects', form);
      router.push(`/projects/${project.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create project.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <button
          onClick={() => (step > 1 ? setStep(step - 1) : router.back())}
          className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">New Project</h1>
          <p className="text-sm text-slate-500">
            Step {step} of {STEPS.length}
          </p>
        </div>
      </div>

      {/* Step indicators */}
      <div className="flex items-center gap-2 mb-8">
        {STEPS.map((s, i) => (
          <div key={s.id} className="flex items-center gap-2 flex-1">
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0 transition-colors ${
                step > s.id
                  ? 'bg-brand-600 text-white'
                  : step === s.id
                  ? 'bg-brand-100 text-brand-700 ring-2 ring-brand-600 ring-offset-1'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-400'
              }`}
            >
              {step > s.id ? <Check className="w-3.5 h-3.5" /> : s.id}
            </div>
            <span
              className={`text-xs hidden sm:block font-medium ${
                step === s.id ? 'text-brand-700 dark:text-brand-400' : 'text-slate-400'
              }`}
            >
              {s.label}
            </span>
            {i < STEPS.length - 1 && (
              <div
                className={`flex-1 h-px mx-1 ${
                  step > s.id ? 'bg-brand-600' : 'bg-slate-200 dark:bg-slate-700'
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Card */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 sm:p-8">
        {error && (
          <Alert variant="destructive" className="mb-6">
            {error}
          </Alert>
        )}

        {/* Step 1: Project Details */}
        {step === 1 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">
                Project Details
              </h2>
              <p className="text-sm text-slate-500">Give your project a name and description.</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Project name <span className="text-red-500">*</span>
              </label>
              <Input
                type="text"
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
                placeholder="e.g. Marketing Website Q1 2025"
                autoFocus
                maxLength={100}
              />
              <p className="text-xs text-slate-400 mt-1">{form.name.length}/100 characters</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Description{' '}
                <span className="text-slate-400 font-normal">(optional)</span>
              </label>
              <textarea
                value={form.description}
                onChange={(e) => update('description', e.target.value)}
                placeholder="Briefly describe what you need translated..."
                rows={3}
                maxLength={500}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 px-3 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                Project type
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {PROJECT_TYPES.map((t) => (
                  <button
                    key={t.value}
                    type="button"
                    onClick={() => update('type', t.value)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      form.type === t.value
                        ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 ring-1 ring-brand-500'
                        : 'border-slate-200 dark:border-slate-600 hover:border-brand-300 dark:hover:border-brand-600'
                    }`}
                  >
                    <p className="text-sm font-medium text-slate-900 dark:text-white">
                      {t.label}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{t.description}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Language Pair */}
        {step === 2 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">
                Language Pair
              </h2>
              <p className="text-sm text-slate-500">
                Select source language and one or more target languages.
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Source language
              </label>
              <Select
                value={form.sourceLanguage}
                onChange={(e) => update('sourceLanguage', e.target.value)}
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.name} ({l.native})
                  </option>
                ))}
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Target languages{' '}
                <span className="text-red-500">*</span>
                {form.targetLanguages.length > 0 && (
                  <span className="text-brand-600 ml-1 font-normal">
                    ({form.targetLanguages.length} selected)
                  </span>
                )}
              </label>

              {form.targetLanguages.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {form.targetLanguages.map((code) => {
                    const lang = LANGUAGES.find((l) => l.code === code);
                    return (
                      <span
                        key={code}
                        className="inline-flex items-center gap-1 px-2.5 py-1 bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-400 rounded-full text-xs font-medium"
                      >
                        {lang?.name ?? code}
                        <button
                          onClick={() => toggleTargetLanguage(code)}
                          className="hover:text-brand-900"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    );
                  })}
                </div>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-56 overflow-y-auto scrollbar-thin pr-1">
                {LANGUAGES.filter((l) => l.code !== form.sourceLanguage).map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => toggleTargetLanguage(l.code)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-left transition-colors ${
                      form.targetLanguages.includes(l.code)
                        ? 'bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-400 border border-brand-200 dark:border-brand-700'
                        : 'bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-brand-50 dark:hover:bg-brand-900/20 border border-transparent'
                    }`}
                  >
                    {form.targetLanguages.includes(l.code) && (
                      <Check className="w-3 h-3 flex-shrink-0 text-brand-600" />
                    )}
                    <span className="truncate">{l.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Settings */}
        {step === 3 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">
                Translation Settings
              </h2>
              <p className="text-sm text-slate-500">Configure quality and advanced options.</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                Quality level
              </label>
              <div className="space-y-2.5">
                {QUALITY_OPTIONS.map((q) => (
                  <button
                    key={q.value}
                    type="button"
                    onClick={() => update('quality', q.value)}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border text-left transition-all ${
                      form.quality === q.value
                        ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 ring-1 ring-brand-500'
                        : 'border-slate-200 dark:border-slate-600 hover:border-brand-300'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full border-2 flex-shrink-0 ${
                        form.quality === q.value
                          ? 'border-brand-600 bg-brand-600'
                          : 'border-slate-300 dark:border-slate-500'
                      }`}
                    >
                      {form.quality === q.value && (
                        <div className="w-full h-full rounded-full bg-white scale-50" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-slate-900 dark:text-white text-sm">
                          {q.label}
                        </span>
                        <Badge variant="default" className="text-xs">
                          {q.badge}
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">{q.description}</p>
                    </div>
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex-shrink-0">
                      {q.price}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-2">
              {[
                {
                  key: 'tmEnabled' as const,
                  label: 'Translation Memory',
                  description: 'Reuse previous translations for consistency and cost savings',
                },
                {
                  key: 'glossaryEnabled' as const,
                  label: 'Custom Glossary',
                  description: 'Apply your brand-specific terminology',
                },
              ].map(({ key, label, description }) => (
                <label
                  key={key}
                  className="flex items-start gap-3 cursor-pointer group"
                >
                  <div className="relative mt-0.5">
                    <input
                      type="checkbox"
                      checked={form[key]}
                      onChange={(e) => update(key, e.target.checked)}
                      className="sr-only"
                    />
                    <div
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                        form[key]
                          ? 'bg-brand-600 border-brand-600'
                          : 'border-slate-300 dark:border-slate-500 group-hover:border-brand-400'
                      }`}
                    >
                      {form[key] && <Check className="w-3 h-3 text-white" />}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{label}</p>
                    <p className="text-xs text-slate-500">{description}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Review */}
        {step === 4 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">
                Review & Create
              </h2>
              <p className="text-sm text-slate-500">
                Confirm your project settings before creating.
              </p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-5 space-y-4 text-sm">
              {[
                { label: 'Project Name', value: form.name },
                { label: 'Type', value: PROJECT_TYPES.find((t) => t.value === form.type)?.label },
                {
                  label: 'Source Language',
                  value: LANGUAGES.find((l) => l.code === form.sourceLanguage)?.name,
                },
                {
                  label: 'Target Languages',
                  value: form.targetLanguages
                    .map((code) => LANGUAGES.find((l) => l.code === code)?.name)
                    .join(', '),
                },
                {
                  label: 'Quality',
                  value: QUALITY_OPTIONS.find((q) => q.value === form.quality)?.label,
                },
                { label: 'Translation Memory', value: form.tmEnabled ? 'Enabled' : 'Disabled' },
                { label: 'Custom Glossary', value: form.glossaryEnabled ? 'Enabled' : 'Disabled' },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between gap-4">
                  <span className="text-slate-500 flex-shrink-0">{label}</span>
                  <span className="text-slate-900 dark:text-white font-medium text-right">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
          {step > 1 ? (
            <Button
              variant="outline"
              size="md"
              onClick={() => setStep(step - 1)}
              disabled={isSubmitting}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          ) : (
            <div />
          )}

          {step < STEPS.length ? (
            <Button
              variant="primary"
              size="md"
              onClick={() => setStep(step + 1)}
              disabled={!canProceed()}
            >
              Continue
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button
              variant="primary"
              size="md"
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <Spinner size="sm" />
                  Creating...
                </span>
              ) : (
                <>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Project
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
