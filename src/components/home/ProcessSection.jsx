import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search, Compass, Zap, TrendingUp, ArrowRight } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';

const phases = [
  {
    phase: 1,
    label: 'Understanding Your Business',
    description:
      'Understand the client\'s business, target customers, current sales process, and gaps in lead generation and conversion to identify the right opportunities.',
    icon: Search,
  },
  {
    phase: 2,
    label: 'Defining the Right Direction',
    description:
      'Define the right strategy by identifying ideal customers, building a targeted B2B lead generation approach, and aligning sales and marketing communication.',
    icon: Compass,
  },
  {
    phase: 3,
    label: 'Executing Across the Market',
    description:
      'Execute the strategy through multi-channel outreach, industrial marketing visibility, and consistent stakeholder engagement to generate real opportunities.',
    icon: Zap,
  },
  {
    phase: 4,
    label: 'Continuous Improvement',
    description:
      'Track performance, improve conversion rates, strengthen the sales process, and build a predictable growth pipeline.',
    icon: TrendingUp,
  },
];

function DesktopProcess() {
  return (
    <div className="hidden lg:block">
      <div className="relative">
        {/* Connector line */}
        <div
          className="absolute top-[52px] left-[calc(12.5%+16px)] right-[calc(12.5%+16px)] h-px"
          style={{ backgroundColor: '#e2e2e5' }}
          aria-hidden="true"
        />

        <div className="grid grid-cols-4 gap-6">
          {phases.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.phase}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.09, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center text-center group"
              >
                {/* Phase badge + number */}
                <div className="relative z-10 flex flex-col items-center mb-8">
                  <div
                    className="w-[104px] h-[104px] rounded-full flex flex-col items-center justify-center border-4 border-white shadow-md transition-transform duration-300 group-hover:-translate-y-1"
                    style={{ backgroundColor: '#cd3e2d' }}
                  >
                    <span
                      className="font-bold leading-none"
                      style={{
                        fontFamily: 'Outfit, sans-serif',
                        fontSize: '11px',
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                        color: 'rgba(255,255,255,0.65)',
                        marginBottom: '2px',
                      }}
                    >
                      Phase
                    </span>
                    <span
                      className="font-bold leading-none"
                      style={{
                        fontFamily: 'Urbanist, sans-serif',
                        fontSize: '32px',
                        fontWeight: 800,
                        color: '#ffffff',
                      }}
                    >
                      {String(item.phase).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Arrow connector (all but last) */}
                  {index < phases.length - 1 && (
                    <div
                      className="absolute top-[50px] left-[calc(100%+4px)] hidden xl:flex items-center justify-center"
                      aria-hidden="true"
                      style={{ color: '#cd3e2d', opacity: 0.4 }}
                    >
                      <ArrowRight size={16} strokeWidth={2} />
                    </div>
                  )}
                </div>

                {/* Card body */}
                <div
                  className="w-full rounded-2xl border px-6 py-6 transition-all duration-300 group-hover:border-[#cd3e2d]/40 group-hover:shadow-sm"
                  style={{ borderColor: '#e2e2e5', backgroundColor: '#ffffff' }}
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center mb-4 mx-auto"
                    style={{ backgroundColor: 'rgba(205,62,45,0.08)' }}
                  >
                    <Icon size={18} style={{ color: '#cd3e2d' }} strokeWidth={2} />
                  </div>

                  <h3
                    className="font-bold leading-snug mb-3"
                    style={{
                      fontFamily: 'Urbanist, sans-serif',
                      fontSize: '17px',
                      fontWeight: 700,
                      color: '#0d1117',
                    }}
                  >
                    {item.label}
                  </h3>

                  <p
                    className="leading-relaxed"
                    style={{
                      fontFamily: 'Figtree, sans-serif',
                      fontSize: '14px',
                      lineHeight: '1.65',
                      color: '#4b5563',
                    }}
                  >
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function MobileAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="lg:hidden flex flex-col gap-3">
      {phases.map((item, index) => {
        const Icon = item.icon;
        const isOpen = openIndex === index;

        return (
          <motion.div
            key={item.phase}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border overflow-hidden"
            style={{ borderColor: isOpen ? '#cd3e2d' : '#e2e2e5', backgroundColor: '#ffffff' }}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              className="w-full flex items-center gap-4 px-5 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cd3e2d]/50"
              aria-expanded={isOpen}
            >
              {/* Phase circle */}
              <div
                className="flex-shrink-0 w-11 h-11 rounded-full flex flex-col items-center justify-center"
                style={{ backgroundColor: '#cd3e2d' }}
              >
                <span
                  style={{
                    fontFamily: 'Urbanist, sans-serif',
                    fontSize: '16px',
                    fontWeight: 800,
                    color: '#ffffff',
                    lineHeight: 1,
                  }}
                >
                  {item.phase}
                </span>
              </div>

              <div className="flex items-center gap-2 flex-1 min-w-0">
                <Icon
                  size={15}
                  strokeWidth={2}
                  style={{ color: '#cd3e2d', flexShrink: 0 }}
                />
                <span
                  className="font-bold truncate"
                  style={{
                    fontFamily: 'Urbanist, sans-serif',
                    fontSize: '15px',
                    fontWeight: 700,
                    color: '#0d1117',
                  }}
                >
                  {item.label}
                </span>
              </div>

              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.25 }}
                className="flex-shrink-0"
                style={{ color: '#cd3e2d' }}
              >
                <ChevronDown size={18} strokeWidth={2} />
              </motion.div>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div
                    className="px-5 pb-5 pt-1 border-t"
                    style={{ borderColor: '#f0f0f2' }}
                  >
                    <p
                      className="leading-relaxed"
                      style={{
                        fontFamily: 'Figtree, sans-serif',
                        fontSize: '15px',
                        lineHeight: '1.7',
                        color: '#4b5563',
                      }}
                    >
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}

export default function ProcessSection() {
  return (
    <section
      aria-label="Our 4-Phase Process"
      className="w-full"
      style={{ backgroundColor: '#ffffff', paddingTop: '120px', paddingBottom: '120px' }}
    >
      <div className="mx-auto px-4 sm:px-6 lg:px-8" style={{ maxWidth: '1280px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 lg:mb-16"
        >
          <SectionHeader
            eyebrow="How We Work"
            heading="A Growth Partner That Understands and Executes"
            subheading="Four structured phases that take you from identifying the right opportunities to building a predictable, measurable sales pipeline."
            align="center"
          />
        </motion.div>

        <DesktopProcess />
        <MobileAccordion />

        {/* Bottom connector note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-14 flex items-center justify-center gap-3"
        >
          <div
            className="h-px flex-1 max-w-[80px]"
            style={{ backgroundColor: '#e2e2e5' }}
            aria-hidden="true"
          />
          <span
            style={{
              fontFamily: 'Outfit, sans-serif',
              fontSize: '11px',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#cd3e2d',
              fontWeight: 600,
            }}
          >
            Structured. Accountable. Measurable.
          </span>
          <div
            className="h-px flex-1 max-w-[80px]"
            style={{ backgroundColor: '#e2e2e5' }}
            aria-hidden="true"
          />
        </motion.div>
      </div>
    </section>
  );
}