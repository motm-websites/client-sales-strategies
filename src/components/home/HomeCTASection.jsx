import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import LeadForm from '../lead/LeadForm';

export default function HomeCTASection() {
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <section className="relative overflow-hidden bg-[#0d1117] py-24 md:py-32">
        {/* Background gradient accent */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          {/* Brand red radial glow left */}
          <div
            style={{
              background:
                'radial-gradient(ellipse 60% 60% at 0% 50%, rgba(205,62,45,0.18) 0%, transparent 70%)',
            }}
            className="absolute inset-0"
          />
          {/* Brand red radial glow right */}
          <div
            style={{
              background:
                'radial-gradient(ellipse 40% 50% at 100% 50%, rgba(217,10,44,0.12) 0%, transparent 70%)',
            }}
            className="absolute inset-0"
          />
          {/* Hairline top border with red gradient */}
          <div
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, #cd3e2d 30%, #d90a2c 70%, transparent 100%)',
            }}
            className="absolute top-0 left-0 right-0 h-px opacity-60"
          />
          {/* Subtle grid texture */}
          <div
            style={{
              backgroundImage:
                'linear-gradient(rgba(205,62,45,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(205,62,45,0.04) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
            className="absolute inset-0"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            {/* Left: Copy */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <span
                className="inline-block text-xs font-semibold tracking-[0.2em] uppercase mb-4"
                style={{ color: '#cd3e2d', fontFamily: 'Figtree, sans-serif' }}
              >
                Reach Out &amp; Connect
              </span>

              <h2
                className="font-bold leading-[1.08] tracking-[-0.02em] text-white"
                style={{
                  fontFamily: 'Urbanist, sans-serif',
                  fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                }}
              >
                Book your free strategy call{' '}
                <span
                  style={{
                    background:
                      'linear-gradient(90deg, #cd3e2d 0%, #d90a2c 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  today
                </span>{' '}
                and grow your sales pipeline.
              </h2>

              <p
                className="mt-6 text-base leading-relaxed max-w-[58ch]"
                style={{
                  fontFamily: 'Figtree, sans-serif',
                  color: 'rgba(255,255,255,0.62)',
                  fontSize: '17px',
                }}
              >
                MOTM works as an embedded growth engine for engineering and
                manufacturing companies. Tell us about your business and we will
                identify exactly where your pipeline is leaking and how to fix
                it with a structured, accountable approach.
              </p>

              {/* Stats row */}
              <div className="mt-10 flex flex-wrap gap-8">
                {[
                  { value: '140+', label: 'Businesses Supported' },
                  { value: '100+', label: 'Engineers and Specialists' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p
                      className="text-3xl font-bold leading-none"
                      style={{
                        fontFamily: 'Urbanist, sans-serif',
                        color: '#cd3e2d',
                      }}
                    >
                      {stat.value}
                    </p>
                    <p
                      className="mt-1 text-sm"
                      style={{
                        fontFamily: 'Figtree, sans-serif',
                        color: 'rgba(255,255,255,0.5)',
                      }}
                    >
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Secondary CTA */}
              <div className="mt-10">
                <button
                  onClick={() => navigate('/work')}
                  className="inline-flex items-center gap-2 rounded-xl border px-6 py-3 text-sm font-medium transition-colors duration-200 hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
                  style={{
                    fontFamily: 'Figtree, sans-serif',
                    borderColor: 'rgba(255,255,255,0.18)',
                    color: 'rgba(255,255,255,0.75)',
                  }}
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  View Our Case Studies
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>

            {/* Right: Embedded LeadForm */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border p-8 md:p-10"
              style={{
                background: 'rgba(255,255,255,0.04)',
                borderColor: 'rgba(205,62,45,0.18)',
              }}
            >
              <p
                className="mb-6 text-sm font-semibold tracking-[0.15em] uppercase"
                style={{
                  fontFamily: 'Figtree, sans-serif',
                  color: 'rgba(255,255,255,0.4)',
                }}
              >
                Get Started
              </p>
              <LeadForm compact />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Modal (kept for programmatic triggers from other components) */}
      <AnimatePresence>
        {showModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
              onClick={() => setShowModal(false)}
              aria-hidden="true"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              role="dialog"
              aria-modal="true"
              aria-label="Book your free strategy call"
            >
              <div
                className="relative w-full max-w-lg rounded-2xl border p-8 shadow-2xl"
                style={{
                  background: '#0d1117',
                  borderColor: 'rgba(205,62,45,0.25)',
                }}
              >
                <button
                  onClick={() => setShowModal(false)}
                  className="absolute top-4 right-4 rounded-lg p-2 transition-colors hover:bg-white/8 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/20"
                  aria-label="Close dialog"
                >
                  <X className="h-5 w-5 text-white/50" aria-hidden="true" />
                </button>

                <p
                  className="mb-1 text-xs font-semibold tracking-[0.18em] uppercase"
                  style={{
                    fontFamily: 'Figtree, sans-serif',
                    color: '#cd3e2d',
                  }}
                >
                  Free Strategy Call
                </p>
                <h3
                  className="mb-6 text-xl font-bold text-white leading-snug"
                  style={{ fontFamily: 'Urbanist, sans-serif' }}
                >
                  Tell us about your business
                </h3>

                <LeadForm compact />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}