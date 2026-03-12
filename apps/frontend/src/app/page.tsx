import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/components/landing/hero';
import { Features } from '@/components/landing/features';
import { Pricing } from '@/components/landing/pricing';
import { Testimonials } from '@/components/landing/testimonials';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Transly – Translate at Scale',
  description:
    'Professional translation and localization platform. Translate your content into 100+ languages with AI-powered accuracy.',
};

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Features />
        <Testimonials />
        <Pricing />

        {/* CTA Section */}
        <section className="py-24 bg-gradient-to-r from-brand-600 to-indigo-700">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to go global?
            </h2>
            <p className="text-xl text-indigo-200 mb-10">
              Join 10,000+ businesses already using Transly to reach global
              audiences. Start free today, no credit card required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/signup"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold bg-white text-brand-700 rounded-xl hover:bg-indigo-50 transition-colors shadow-lg"
              >
                Start for free
              </a>
              <a
                href="/login"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold bg-transparent text-white border-2 border-white/40 rounded-xl hover:border-white/80 hover:bg-white/10 transition-colors"
              >
                Sign in
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
