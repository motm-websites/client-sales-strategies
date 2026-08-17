import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, ChevronRight, Tag, Target, Lightbulb, TrendingUp, ArrowRight } from 'lucide-react';
import { caseStudies } from '../data/caseStudies';
import LeadForm from '../components/lead/LeadForm';
import SectionHeader from '../components/ui/SectionHeader';

const industryColors = [
  { bg: 'from-[#cd3e2d]/20 to-[#066aab]/10', border: '#cd3e2d', icon: '#cd3e2d' },
  { bg: 'from-[#066aab]/20 to-[#cd3e2d]/10', border: '#066aab', icon: '#066aab' },
  { bg: 'from-[#d90a2c]/15 to-[#066aab]/10', border: '#d90a2c', icon: '#d90a2c' },
];

function CaseStudyFallbackHeader({ industry, index }) {
  const theme = industryColors[index % industryColors.length];
  return (
    <div
      className={`w-full h-48 rounded-t-2xl bg-gradient-to-br ${theme.bg} flex items-center justify-center relative overflow-hidden border-b border-[#e2e2e5]`}
    >
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, #cd3e2d 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
      <div className="flex flex-col items-center gap-2 z-10">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
          style={{ backgroundColor: theme.icon }}
        >
          {index + 1}
        </div>
        <span
          className="text-xs font-semibold uppercase tracking-widest"
          style={{ fontFamily: 'Outfit, sans-serif', color: theme.icon }}
        >
          {industry}
        </span>
      </div>
    </div>
  );
}

function OutcomeBadge({ children }) {
  return (
    <div className="inline-flex items-center gap-2 bg-[#cd3e2d]/10 border border-[#cd3e2d]/20 rounded-lg px-4 py-2">
      <TrendingUp className="w-4 h-4 text-[#cd3e2d] flex-shrink-0" />
      <span className="text-sm font-semibold text-[#cd3e2d]" style={{ fontFamily: 'Urbanist, sans-serif' }}>
        {children}
      </span>
    </div>
  );
}

function CaseStudyCard({ study, index, unlocked }) {
  const theme = industryColors[index % industryColors.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="w-full rounded-2xl border border-[#e2e2e5] bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow"
    >
      <CaseStudyFallbackHeader industry={study.industry} index={index} />

      <div className="p-8">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span
            className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full border"
            style={{
              fontFamily: 'Outfit, sans-serif',
              color: theme.icon,
              borderColor: theme.icon + '40',
              backgroundColor: theme.icon + '12',
            }}
          >
            {study.industry}
          </span>
          <span className="text-xs text-[#9ca3af]" style={{ fontFamily: 'Outfit, sans-serif' }}>
            {study.clientType}
          </span>
        </div>

        <h2
          className="text-2xl font-bold text-[#0d1117] leading-snug mb-6"
          style={{ fontFamily: 'Urbanist, sans-serif', letterSpacing: '-0.01em' }}
        >
          {study.headline}
        </h2>

        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-[#cd3e2d]" />
              <span
                className="text-xs font-semibold uppercase tracking-widest text-[#cd3e2d]"
                style={{ fontFamily: 'Outfit, sans-serif' }}
              >
                Challenge
              </span>
            </div>
            <p className="text-[#4a4a55] leading-relaxed text-base" style={{ fontFamily: 'Figtree, sans-serif' }}>
              {study.challenge}
            </p>
          </div>

          <AnimatePresence>
            {unlocked && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Lightbulb className="w-4 h-4 text-[#066aab]" />
                    <span
                      className="text-xs font-semibold uppercase tracking-widest text-[#066aab]"
                      style={{ fontFamily: 'Outfit, sans-serif' }}
                    >
                      Approach
                    </span>
                  </div>
                  <p className="text-[#4a4a55] leading-relaxed text-base" style={{ fontFamily: 'Figtree, sans-serif' }}>
                    {study.approach}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="w-4 h-4 text-[#cd3e2d]" />
                    <span
                      className="text-xs font-semibold uppercase tracking-widest text-[#cd3e2d]"
                      style={{ fontFamily: 'Outfit, sans-serif' }}
                    >
                      Outcome
                    </span>
                  </div>
                  <p className="text-[#4a4a55] leading-relaxed text-base mb-4" style={{ fontFamily: 'Figtree, sans-serif' }}>
                    {study.outcome}
                  </p>
                  <OutcomeBadge>{study.resultStatement || study.outcome}</OutcomeBadge>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {!unlocked && (
            <div className="rounded-xl border border-dashed border-[#e2e2e5] bg-[#f7f8fa] p-5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#cd3e2d]/10 flex items-center justify-center flex-shrink-0">
                <Lock className="w-5 h-5 text-[#cd3e2d]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0d1117]" style={{ fontFamily: 'Urbanist, sans-serif' }}>
                  Full details locked
                </p>
                <p className="text-xs text-[#9ca3af] mt-0.5" style={{ fontFamily: 'Figtree, sans-serif' }}>
                  Enter your details above to view the complete case study.
                </p>
              </div>
            </div>
          )}

          {study.tags && study.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {study.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2.5 py-1 rounded-md bg-[#f0f1f3] text-[#4a4a55] font-medium"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Work() {
  const [unlocked, setUnlocked] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <title>Case Studies | MOTM Technologies</title>

      {/* Page Hero */}
      <section className="pt-32 pb-16 px-4 bg-[#0d1117] relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'linear-gradient(#cd3e2d 1px, transparent 1px), linear-gradient(90deg, #cd3e2d 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#cd3e2d] to-[#d90a2c]" />
        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span
              className="text-xs font-semibold uppercase tracking-[0.2em] text-[#cd3e2d] block mb-4"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Client Results
            </span>
            <h1
              className="text-white font-bold leading-tight mb-6"
              style={{
                fontFamily: 'Urbanist, sans-serif',
                fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                letterSpacing: '-0.02em',
              }}
            >
              Real Growth. Real Companies.
            </h1>
            <p
              className="text-[#9ca3af] text-lg max-w-[60ch] leading-relaxed"
              style={{ fontFamily: 'Figtree, sans-serif' }}
            >
              How MOTM Technologies helped engineering and manufacturing companies move beyond referrals and build predictable, qualified sales pipelines.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gate + Form Section */}
      <section className="py-12 px-4 bg-[#f7f8fa] border-b border-[#e2e2e5]">
        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            {!unlocked ? (
              <motion.div
                key="gate"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-2xl border border-[#e2e2e5] p-8 shadow-sm"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#cd3e2d]/10 flex items-center justify-center flex-shrink-0">
                    <Lock className="w-6 h-6 text-[#cd3e2d]" />
                  </div>
                  <div>
                    <h2
                      className="text-xl font-bold text-[#0d1117] mb-1"
                      style={{ fontFamily: 'Urbanist, sans-serif' }}
                    >
                      Enter Your Details to View the Full Case Studies
                    </h2>
                    <p className="text-[#9ca3af] text-sm leading-relaxed" style={{ fontFamily: 'Figtree, sans-serif' }}>
                      Get instant access to the complete challenge, approach, and outcome for all three case studies below.
                    </p>
                  </div>
                </div>
                <LeadForm
                  ctaPrompt="Enter Your Details to View the Case Studies"
                  onSuccess={() => setUnlocked(true)}
                  buttonLabel="Unlock Case Studies"
                />
              </motion.div>
            ) : (
              <motion.div
                key="unlocked"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#cd3e2d]/10 border border-[#cd3e2d]/25 rounded-2xl p-6 flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-full bg-[#cd3e2d] flex items-center justify-center flex-shrink-0">
                  <ChevronRight className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-bold text-[#0d1117]" style={{ fontFamily: 'Urbanist, sans-serif' }}>
                    All case studies are now unlocked.
                  </p>
                  <p className="text-sm text-[#4a4a55]" style={{ fontFamily: 'Figtree, sans-serif' }}>
                    Scroll down to read the complete approach and outcomes for each client.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Case Studies List */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12">
            <SectionHeader
              eyebrow="Case Studies"
              title="How We Drive Measurable B2B Growth"
              subtitle="Each engagement is built on structured outreach, targeted account selection, and consistent execution across channels."
            />
          </div>

          <div className="flex flex-col gap-10">
            {caseStudies.map((study, index) => (
              <CaseStudyCard
                key={study.id || index}
                study={study}
                index={index}
                unlocked={unlocked}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 px-4 bg-[#0d1117] relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'linear-gradient(#cd3e2d 1px, transparent 1px), linear-gradient(90deg, #cd3e2d 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#cd3e2d] to-[#d90a2c]" />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <span
              className="text-xs font-semibold uppercase tracking-[0.2em] text-[#cd3e2d] block mb-4"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Ready to Grow?
            </span>
            <h2
              className="text-white font-bold mb-4"
              style={{
                fontFamily: 'Urbanist, sans-serif',
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                letterSpacing: '-0.02em',
              }}
            >
              Book your free strategy call today and grow your sales pipeline.
            </h2>
            <p
              className="text-[#9ca3af] text-base leading-relaxed mb-8 max-w-[52ch] mx-auto"
              style={{ fontFamily: 'Figtree, sans-serif' }}
            >
              Join 140+ engineering and manufacturing businesses that partnered with MOTM Technologies to build a predictable, qualified B2B growth engine.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#cd3e2d] hover:bg-[#b83526] text-white font-semibold px-8 py-4 rounded-xl transition-colors"
              style={{ fontFamily: 'Urbanist, sans-serif' }}
            >
              Book a Free Strategy Call
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}