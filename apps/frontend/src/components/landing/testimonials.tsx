import { Star, Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Sarah Chen',
    title: 'VP of Engineering',
    company: 'Shopwave',
    avatar: 'S',
    rating: 5,
    text: 'Transly cut our localization time from weeks to hours. We now ship to 12 markets simultaneously with zero quality issues. The Translation Memory feature alone saves us thousands per month.',
    metrics: 'Reduced localization time by 87%',
    color: 'bg-blue-100 text-blue-700',
  },
  {
    id: 2,
    name: 'Marcus Weber',
    title: 'Product Manager',
    company: 'FlowTech GmbH',
    avatar: 'M',
    rating: 5,
    text: 'The human review quality is exceptional. Our German and French markets have seen a 40% increase in engagement since switching to Transly. The API integration took less than an hour.',
    metrics: '40% increase in user engagement',
    color: 'bg-violet-100 text-violet-700',
  },
  {
    id: 3,
    name: 'Priya Patel',
    title: 'Head of Content',
    company: 'NovaBlog',
    avatar: 'P',
    rating: 5,
    text: 'We publish 50+ articles weekly across 8 languages. Transly\'s AI translation is fast, and the glossary feature keeps our brand voice consistent everywhere. Absolutely game-changing.',
    metrics: '50+ articles localized weekly',
    color: 'bg-green-100 text-green-700',
  },
  {
    id: 4,
    name: 'James O\'Sullivan',
    title: 'CTO',
    company: 'Legalyze',
    avatar: 'J',
    rating: 5,
    text: 'For legal documents, accuracy is non-negotiable. The AI + Human Review tier gives us confidence that every contract is translated accurately. GDPR compliance was a huge factor in our choice.',
    metrics: '100% accuracy on legal docs',
    color: 'bg-amber-100 text-amber-700',
  },
  {
    id: 5,
    name: 'Ana Rodrigues',
    title: 'Localization Lead',
    company: 'PixelApp',
    avatar: 'A',
    rating: 5,
    text: 'The team collaboration features are incredible. Our in-house translators use the glossary, our PM tracks progress in real-time, and our engineers integrate via the API. Best tool by far.',
    metrics: 'Team of 8 translators, fully coordinated',
    color: 'bg-pink-100 text-pink-700',
  },
  {
    id: 6,
    name: 'Takeshi Yamamoto',
    title: 'Founder',
    company: 'TechStart Tokyo',
    avatar: 'T',
    rating: 5,
    text: 'Transly made our US expansion possible. We had our entire SaaS UI and marketing site translated into English in 3 days. The quality was excellent — our US users assumed it was written natively.',
    metrics: 'Full app localized in 3 days',
    color: 'bg-cyan-100 text-cyan-700',
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-sm font-medium mb-4">
            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            Customer Stories
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Loved by teams worldwide
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Join 10,000+ teams that trust Transly to power their global communication.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 flex flex-col group hover:shadow-md hover:border-slate-300 dark:hover:border-slate-600 transition-all"
            >
              {/* Quote icon */}
              <Quote className="w-6 h-6 text-slate-300 dark:text-slate-600 mb-4 flex-shrink-0" />

              {/* Stars */}
              <div className="flex items-center gap-0.5 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-amber-400 fill-amber-400"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed flex-1 mb-5">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Metric */}
              <div
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold mb-5 w-fit ${t.color}`}
              >
                {t.metrics}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${t.color}`}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {t.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {t.title} · {t.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats bar */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8">
          {[
            { value: '10K+', label: 'Teams worldwide' },
            { value: '100+', label: 'Languages' },
            { value: '1B+', label: 'Words translated' },
            { value: '99.9%', label: 'Uptime SLA' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-3xl font-bold text-brand-600 mb-1">{value}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
