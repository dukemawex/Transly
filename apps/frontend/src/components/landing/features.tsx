import {
  Zap,
  Globe,
  Shield,
  Code2,
  Users,
  BarChart3,
  Clock,
  Layers,
  Sparkles,
} from 'lucide-react';

const FEATURES = [
  {
    icon: Sparkles,
    title: 'AI-Powered Translations',
    description:
      'State-of-the-art neural machine translation models deliver human-quality results at machine speed.',
    color: 'bg-brand-50 dark:bg-brand-900/20 text-brand-600',
  },
  {
    icon: Users,
    title: 'Human Expert Review',
    description:
      'Every AI translation can be reviewed by certified professional translators for maximum accuracy.',
    color: 'bg-violet-50 dark:bg-violet-900/20 text-violet-600',
  },
  {
    icon: Globe,
    title: '100+ Languages',
    description:
      'From major world languages to regional dialects, we support over 100 language pairs with dialect options.',
    color: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description:
      'Get AI translations in seconds. Human review available within 24 hours for most language pairs.',
    color: 'bg-amber-50 dark:bg-amber-900/20 text-amber-600',
  },
  {
    icon: Code2,
    title: 'Developer API',
    description:
      'REST API, webhooks, and SDKs for JavaScript, Python, and Ruby. Integrate translation into any workflow.',
    color: 'bg-green-50 dark:bg-green-900/20 text-green-600',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description:
      'SOC 2 Type II certified, GDPR compliant, end-to-end encryption, and SSO/SAML support.',
    color: 'bg-red-50 dark:bg-red-900/20 text-red-600',
  },
  {
    icon: Layers,
    title: 'Translation Memory',
    description:
      'Automatically reuse previously translated content to ensure consistency and reduce costs over time.',
    color: 'bg-cyan-50 dark:bg-cyan-900/20 text-cyan-600',
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description:
      'Track usage, costs, quality scores, and turnaround times with detailed dashboards and reports.',
    color: 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600',
  },
  {
    icon: Clock,
    title: 'Version Control',
    description:
      'Full history of all translations with diff views, rollbacks, and side-by-side comparison tools.',
    color: 'bg-orange-50 dark:bg-orange-900/20 text-orange-600',
  },
];

export function Features() {
  return (
    <section
      id="features"
      className="py-24 bg-slate-50 dark:bg-slate-900/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-400 rounded-full text-sm font-medium mb-4">
            Features
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Everything you need to go global
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Transly combines the speed of AI with the quality of human expertise, wrapped in a
            developer-friendly platform.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map(({ icon: Icon, title, description, color }) => (
            <div
              key={title}
              className="group bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 hover:shadow-md hover:border-brand-200 dark:hover:border-brand-700 transition-all"
            >
              <div
                className={`inline-flex w-11 h-11 items-center justify-center rounded-xl mb-4 ${color}`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
                {title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>

        {/* Supported integrations */}
        <div className="mt-16 text-center">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
            Integrates with your favorite tools
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {[
              'GitHub', 'Figma', 'Notion', 'Shopify', 'WordPress', 'Contentful', 'Strapi', 'Lokalise',
            ].map((tool) => (
              <div
                key={tool}
                className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400"
              >
                {tool}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
