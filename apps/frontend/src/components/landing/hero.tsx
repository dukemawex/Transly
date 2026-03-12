import Link from 'next/link';
import { ArrowRight, Play, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

const MARQUEE_LANGS = [
  'English', 'Spanish', 'French', 'German', 'Japanese', 'Chinese', 'Portuguese',
  'Arabic', 'Korean', 'Italian', 'Russian', 'Dutch', 'Polish', 'Turkish', 'Hindi',
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white dark:bg-slate-900 pt-16 pb-20 sm:pt-24 sm:pb-28">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-hero-pattern opacity-40" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-radial from-brand-100/60 to-transparent dark:from-brand-900/20 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-radial from-indigo-100/60 to-transparent dark:from-indigo-900/20 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Announcement badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-400 rounded-full text-sm font-medium border border-brand-100 dark:border-brand-800 mb-8 animate-fade-in">
          <span className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-pulse-slow" />
          Now supporting 100+ languages with AI + Human review
          <ArrowRight className="w-3.5 h-3.5" />
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight mb-6 animate-slide-up">
          Translate at{' '}
          <span className="gradient-text">Scale</span>
          <br />
          <span className="text-slate-700 dark:text-slate-300">Without Compromise</span>
        </h1>

        {/* Subheadline */}
        <p className="max-w-2xl mx-auto text-lg sm:text-xl text-slate-600 dark:text-slate-400 mb-10 animate-slide-up leading-relaxed">
          The professional translation platform built for modern teams. Ship localized products
          faster with AI-powered translations reviewed by human experts.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10 animate-slide-up">
          <Link href="/signup">
            <Button variant="primary" size="xl" className="shadow-lg shadow-brand-500/25">
              Start for free
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
          <button className="inline-flex items-center gap-2.5 px-6 py-3 text-base font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors group">
            <div className="w-9 h-9 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow border border-slate-200 dark:border-slate-700">
              <Play className="w-3.5 h-3.5 text-brand-600 ml-0.5" fill="currentColor" />
            </div>
            Watch demo (2 min)
          </button>
        </div>

        {/* Social proof */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-slate-500 dark:text-slate-400 animate-fade-in">
          <div className="flex items-center gap-1.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
            ))}
            <span className="ml-1">4.9/5 from 2,400+ reviews</span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-slate-300 dark:bg-slate-600" />
          <span>10,000+ teams worldwide</span>
          <div className="hidden sm:block w-px h-4 bg-slate-300 dark:bg-slate-600" />
          <span>SOC 2 Type II certified</span>
        </div>
      </div>

      {/* Language marquee */}
      <div className="mt-16 overflow-hidden">
        <div className="flex">
          {[...MARQUEE_LANGS, ...MARQUEE_LANGS].map((lang, i) => (
            <span
              key={`${lang}-${i}`}
              className="flex-shrink-0 inline-flex items-center gap-2 mx-4 text-sm font-medium text-slate-400 dark:text-slate-500"
            >
              <span className="w-1.5 h-1.5 bg-brand-400 rounded-full" />
              {lang}
            </span>
          ))}
        </div>
      </div>

      {/* Dashboard preview */}
      <div className="max-w-5xl mx-auto mt-16 px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl overflow-hidden shadow-2xl ring-1 ring-slate-900/10 dark:ring-white/10">
          <div className="bg-slate-100 dark:bg-slate-800 h-8 flex items-center px-4 gap-1.5">
            {['bg-red-400', 'bg-yellow-400', 'bg-green-400'].map((color) => (
              <div key={color} className={`w-3 h-3 rounded-full ${color}`} />
            ))}
            <div className="ml-4 flex-1 bg-white dark:bg-slate-700 rounded-md h-5 max-w-xs" />
          </div>
          <div className="bg-white dark:bg-slate-900 p-6">
            {/* Mock dashboard */}
            <div className="grid grid-cols-4 gap-4 mb-6">
              {[
                { label: 'Projects', value: '24', color: 'bg-brand-50 dark:bg-brand-900/20' },
                { label: 'Words', value: '142K', color: 'bg-green-50 dark:bg-green-900/20' },
                { label: 'Languages', value: '18', color: 'bg-violet-50 dark:bg-violet-900/20' },
                { label: 'API Calls', value: '8.4K', color: 'bg-amber-50 dark:bg-amber-900/20' },
              ].map(({ label, value, color }) => (
                <div key={label} className={`${color} rounded-xl p-4`}>
                  <p className="text-xs text-slate-500 mb-1">{label}</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
                </div>
              ))}
            </div>
            <div className="h-32 bg-gradient-to-r from-brand-50 to-indigo-50 dark:from-brand-900/10 dark:to-indigo-900/10 rounded-xl flex items-center justify-center">
              <div className="flex items-end gap-2 h-20">
                {[40, 65, 50, 80, 70, 90, 75].map((h, i) => (
                  <div
                    key={i}
                    className="w-8 bg-brand-500 rounded-t-md opacity-80"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
