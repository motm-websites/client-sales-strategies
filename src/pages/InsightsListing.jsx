import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import SectionHeader from '../components/ui/SectionHeader';
import InsightCard from '../components/insights/InsightCard';
import { posts } from '../data/posts';

export default function InsightsListing() {
  useEffect(() => {
    document.title = 'Insights | MOTM Technologies';
  }, []);

  return (
    <main className="min-h-screen bg-[#0d1117]">
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 relative overflow-hidden">
        {/* Blueprint grid texture */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(205,62,45,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(205,62,45,0.4) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        {/* Radial accent */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#cd3e2d]/8 blur-[120px] pointer-events-none rounded-full" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <SectionHeader
              eyebrow="Insights"
              heading="B2B Growth Intelligence for Industrial Companies"
              align="center"
            />
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-[#9ca3af] text-lg leading-relaxed max-w-[60ch] mx-auto text-center font-[Figtree]"
            >
              Practical strategies, frameworks, and execution principles for engineering and manufacturing companies building predictable B2B sales pipelines.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-px bg-gradient-to-r from-transparent via-[#cd3e2d]/30 to-transparent" />
      </div>

      {/* Posts Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {posts && posts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {posts.map((post, index) => (
                <InsightCard key={post.slug} post={post} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24">
              <p className="text-[#9ca3af] font-[Figtree] text-lg">
                No insights published yet. Check back soon.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA band */}
      <section className="pb-20 md:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-[#cd3e2d]/20 bg-[rgba(205,62,45,0.05)] p-10 md:p-14 flex flex-col md:flex-row md:items-center md:justify-between gap-8"
          >
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#cd3e2d] font-[Outfit] mb-3">
                Ready to Act on These Insights?
              </p>
              <h3 className="font-[Urbanist] font-semibold text-white text-2xl md:text-3xl tracking-tight max-w-md leading-snug">
                Book your free strategy call and grow your sales pipeline.
              </h3>
              <p className="mt-3 text-[#9ca3af] font-[Figtree] text-base max-w-sm leading-relaxed">
                MOTM works exclusively with industrial and engineering companies ready to build structured, predictable B2B growth.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-[#cd3e2d] text-white font-[Urbanist] font-semibold text-sm tracking-wide hover:bg-[#b83525] transition-colors"
              >
                Book a Strategy Call
              </Link>
              <Link
                to="/work"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl border border-[#9ca3af]/30 text-[#e2e2e5] font-[Urbanist] font-medium text-sm tracking-wide hover:border-[#cd3e2d]/50 hover:text-white transition-colors"
              >
                View Case Studies
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}