import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Zap,
  Target,
  BarChart2,
  Users,
  Globe,
  ShieldCheck,
  TrendingUp,
  Cpu,
  MapPin,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import LeadForm from '../components/lead/LeadForm';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1], delay },
  }),
};

const phases = [
  {
    phase: 1,
    label: 'Understanding Your Business',
    description:
      'Understand the client\'s business, target customers, current sales process, and gaps in lead generation and conversion to identify the right opportunities.',
  },
  {
    phase: 2,
    label: 'Defining the Right Direction',
    description:
      'Define the right strategy by identifying ideal customers, building a targeted B2B lead generation approach, and aligning sales and marketing communication.',
  },
  {
    phase: 3,
    label: 'Executing Across the Market',
    description:
      'Execute the strategy through multi-channel outreach, industrial marketing visibility, and consistent stakeholder engagement to generate real opportunities.',
  },
  {
    phase: 4,
    label: 'Continuous Improvement',
    description:
      'Track performance, improve conversion rates, strengthen the sales process, and build a predictable growth pipeline.',
  },
];

const differentiators = [
  {
    icon: Zap,
    title: 'Strategy + Execution Partner',
    body: 'Not just advisory. Hands-on execution at every stage of the growth process.',
  },
  {
    icon: Users,
    title: 'Embedded Growth Engine',
    body: 'Works like an internal team, not an external vendor. Accountability is built in.',
  },
  {
    icon: Cpu,
    title: 'Engineering Domain Understanding',
    body: 'A team of engineers and specialists who speak the language of industrial B2B.',
  },
  {
    icon: Target,
    title: 'Account-Based Marketing Focus',
    body: 'Prioritizes high-value accounts over volume. The right targets, not the most targets.',
  },
  {
    icon: Globe,
    title: 'Omnichannel Growth Support',
    body: 'Calling, email, LinkedIn, WhatsApp, and direct visits — all channels, consistently managed.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent and Accountable',
    body: 'Measurable outcomes and transparent processes. No guesswork, no vague promises.',
  },
  {
    icon: TrendingUp,
    title: 'Proven Track Record',
    body: '140+ businesses supported across industrial and engineering sectors.',
  },
  {
    icon: BarChart2,
    title: 'Industrial B2B Exclusive',
    body: 'Focused exclusively on industrial and engineering B2B — no generalist distraction.',
  },
];

const stats = [
  { value: '140+', label: 'Businesses Supported' },
  { value: '100+', label: 'Engineers and Specialists' },
  { value: '4', label: 'Phase Proven Methodology' },
];

export default function About() {
  useEffect(() => {
    document.title = 'About MOTM Technologies | Embedded B2B Growth Partner';
  }, []);

  return (
    <main className="bg-white text-[#0d1117]">

      {/* ── 1. PAGE HERO ── */}
      <section className="relative overflow-hidden bg-[#0d1117] pt-28 pb-24 md:pt-36 md:pb-32">
        {/* subtle grid texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(205,62,45,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(205,62,45,0.6) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        {/* red gradient glow top-right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-[480px] w-[480px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #cd3e2d 0%, transparent 70%)' }}
        />

        <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="inline-block text-[11px] font-medium tracking-[0.22em] uppercase text-[#cd3e2d] mb-5"
          >
            Who We Are
          </motion.span>
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.08}
            className="font-display font-semibold tracking-[-0.02em] text-[clamp(2.6rem,5.5vw,5rem)] leading-[1.06] text-white max-w-3xl"
          >
            An Embedded Growth Partner{' '}
            <span className="text-[#cd3e2d]">for Industrial B2B</span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.16}
            className="mt-6 max-w-[62ch] text-[1.0625rem] leading-relaxed text-[#9ca3af]"
          >
            MOTM Technologies combines strategy, execution, and omnichannel outreach to generate
            qualified opportunities for engineering and manufacturing companies — measurable results,
            full accountability.
          </motion.p>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.22}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#cd3e2d] px-6 py-3 font-medium text-white hover:bg-[#b8351f] transition-colors"
            >
              Book Free Strategy Call <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3 font-medium text-white hover:border-white/40 transition-colors"
            >
              View Our Work
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── 2. STORY / POSITIONING BLOCK ── */}
      <section className="py-20 md:py-28 bg-[#f4f4f5]">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0}
            >
              <span className="inline-block text-[11px] font-medium tracking-[0.22em] uppercase text-[#cd3e2d] mb-4">
                Our Story
              </span>
              <h2 className="font-display font-semibold tracking-[-0.02em] text-[clamp(1.75rem,3.5vw,2.75rem)] leading-[1.15] text-[#0d1117]">
                Many Businesses Have Potential. Few Build Predictable Growth.
              </h2>
              <p className="mt-6 text-[1.0625rem] leading-relaxed text-[#4a4a55]">
                MOTM Technologies was built to close that gap. We are a B2B growth partner built
                specifically for engineering and manufacturing companies — not a generalist agency,
                not a consultancy that stops at strategy.
              </p>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-[#4a4a55]">
                Our model is embedded execution. We work inside your growth process — building
                targeted outreach, managing the pipeline, and driving measurable outcomes with the
                discipline of an in-house team.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0.1}
              className="relative"
            >
              <div className="rounded-2xl border border-[#e2e2e5] bg-white p-8 shadow-sm">
                <div className="mb-6 h-1 w-12 rounded-full bg-[#cd3e2d]" />
                <blockquote className="text-[1.125rem] font-medium leading-relaxed text-[#0d1117] italic">
                  "Focused on real execution in B2B lead generation, industrial sales, and industrial
                  marketing with measurable outcomes and accountability."
                </blockquote>
                <p className="mt-6 text-sm font-semibold tracking-wide uppercase text-[#cd3e2d]">
                  MOTM Technologies
                </p>
                <p className="mt-1 text-sm text-[#4a4a55]">
                  B2B Growth Partner for Engineering and Manufacturing
                </p>
              </div>

              {/* accent bar */}
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 h-full w-full rounded-2xl border border-[#cd3e2d]/20 -z-10"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 3. FOUR-PHASE METHODOLOGY ── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="inline-block text-[11px] font-medium tracking-[0.22em] uppercase text-[#cd3e2d] mb-4">
              How We Work
            </span>
            <h2 className="font-display font-semibold tracking-[-0.02em] text-[clamp(1.75rem,3.5vw,2.75rem)] leading-[1.15] text-[#0d1117]">
              A Growth Partner That Understands and Executes
            </h2>
            <p className="mt-4 mx-auto max-w-[58ch] text-[1.0625rem] leading-relaxed text-[#4a4a55]">
              Four disciplined phases — from understanding your business to building a predictable
              pipeline. No skipped steps, no guesswork.
            </p>
          </motion.div>

          {/* Desktop: horizontal flow */}
          <div className="hidden md:grid grid-cols-4 gap-0 relative">
            {/* connector line */}
            <div
              aria-hidden="true"
              className="absolute top-[2.25rem] left-[calc(12.5%-1px)] right-[calc(12.5%-1px)] h-px bg-[#e2e2e5] z-0"
            />
            {phases.map((p, i) => (
              <motion.div
                key={p.phase}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i * 0.08}
                className="relative z-10 flex flex-col items-center text-center px-5"
              >
                <div className="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full bg-[#cd3e2d] text-white font-display font-bold text-xl shadow-md mb-6">
                  {p.phase}
                </div>
                <h3 className="font-display font-semibold text-[1rem] leading-snug text-[#0d1117] mb-3">
                  {p.label}
                </h3>
                <p className="text-sm leading-relaxed text-[#4a4a55]">{p.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Mobile: vertical */}
          <div className="md:hidden flex flex-col gap-6">
            {phases.map((p, i) => (
              <motion.div
                key={p.phase}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i * 0.08}
                className="flex gap-5 items-start rounded-2xl border border-[#e2e2e5] bg-[#f4f4f5] p-6"
              >
                <div className="flex-shrink-0 flex h-11 w-11 items-center justify-center rounded-full bg-[#cd3e2d] text-white font-display font-bold text-base">
                  {p.phase}
                </div>
                <div>
                  <h3 className="font-display font-semibold text-[1rem] text-[#0d1117] mb-1">
                    {p.label}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4a4a55]">{p.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. STATS ROW ── */}
      <section className="py-16 md:py-20 bg-[#0d1117]">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#cd3e2d]/30">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i * 0.09}
                className="flex flex-col items-center text-center py-10 sm:py-8 px-6"
              >
                <span className="font-display font-bold tabular-nums text-[clamp(2.5rem,5vw,3.75rem)] leading-none text-[#cd3e2d]">
                  {s.value}
                </span>
                <span className="mt-3 text-sm tracking-wide uppercase text-[#9ca3af]">
                  {s.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. DIFFERENTIATORS GRID ── */}
      <section className="py-20 md:py-28 bg-[#f4f4f5]">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="inline-block text-[11px] font-medium tracking-[0.22em] uppercase text-[#cd3e2d] mb-4">
              Why MOTM
            </span>
            <h2 className="font-display font-semibold tracking-[-0.02em] text-[clamp(1.75rem,3.5vw,2.75rem)] leading-[1.15] text-[#0d1117]">
              What Sets Us Apart
            </h2>
            <p className="mt-4 mx-auto max-w-[56ch] text-[1.0625rem] leading-relaxed text-[#4a4a55]">
              Proven, transparent, and measurable — eight reasons industrial companies choose MOTM
              as their growth partner.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {differentiators.map((d, i) => {
              const Icon = d.icon;
              return (
                <motion.div
                  key={d.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={i * 0.07}
                  className="rounded-2xl border border-[#e2e2e5] bg-white p-7 hover:border-[#cd3e2d]/40 transition-colors group"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#cd3e2d]/10 group-hover:bg-[#cd3e2d]/20 transition-colors mb-5">
                    <Icon className="h-5 w-5 text-[#cd3e2d]" />
                  </div>
                  <h3 className="font-display font-semibold text-[0.9375rem] text-[#0d1117] mb-2 leading-snug">
                    {d.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4a4a55]">{d.body}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 6. TEAM ETHOS BLOCK ── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left: visual panel */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0}
              className="order-2 lg:order-1"
            >
              <div className="rounded-2xl border border-[#e2e2e5] bg-[#0d1117] p-8 relative overflow-hidden">
                {/* grid texture */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.05]"
                  style={{
                    backgroundImage:
                      'linear-gradient(rgba(205,62,45,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(205,62,45,0.8) 1px, transparent 1px)',
                    backgroundSize: '32px 32px',
                  }}
                />
                <div className="relative z-10">
                  <span className="inline-block text-[11px] font-medium tracking-[0.22em] uppercase text-[#cd3e2d] mb-5">
                    The Team
                  </span>
                  <p className="font-display font-bold text-[clamp(2rem,4vw,3rem)] leading-none text-white tabular-nums">
                    100+
                  </p>
                  <p className="mt-2 text-[#9ca3af] text-sm tracking-wide uppercase">
                    Engineers and Specialists
                  </p>
                  <div className="mt-8 h-px bg-[#cd3e2d]/30" />
                  <ul className="mt-6 flex flex-col gap-3">
                    {[
                      'Embedded in your growth process',
                      'Engineering domain credibility',
                      'Accountable for measurable outcomes',
                      'Structured, systematic methodology',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2 className="h-4 w-4 mt-0.5 text-[#cd3e2d] flex-shrink-0" />
                        <span className="text-sm text-[#d1d5db] leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Right: copy */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0.1}
              className="order-1 lg:order-2"
            >
              <span className="inline-block text-[11px] font-medium tracking-[0.22em] uppercase text-[#cd3e2d] mb-4">
                Our People
              </span>
              <h2 className="font-display font-semibold tracking-[-0.02em] text-[clamp(1.75rem,3.5vw,2.75rem)] leading-[1.15] text-[#0d1117]">
                An Embedded Team Focused on Sustainable Growth
              </h2>
              <p className="mt-6 text-[1.0625rem] leading-relaxed text-[#4a4a55]">
                Our 100+ team of engineers and specialists is not a support desk. They are active
                participants in your pipeline — researching the right accounts, executing outreach,
                managing follow-ups, and improving conversion at every stage.
              </p>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-[#4a4a55]">
                Because our team understands engineering and manufacturing, they engage decision-makers
                in the right language — building trust faster and creating opportunities that generic
                agencies simply cannot access.
              </p>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-[#4a4a55]">
                This is what makes the embedded model work. No handoffs, no briefing cycles. Just
                consistent, structured execution.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 7. ADDRESS / LOCATION CARD ── */}
      <section className="py-16 md:py-20 bg-[#f4f4f5]">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-5 rounded-2xl border border-[#e2e2e5] bg-white p-8"
          >
            <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-xl bg-[#cd3e2d]/10">
              <MapPin className="h-6 w-6 text-[#cd3e2d]" />
            </div>
            <div>
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#cd3e2d] mb-1">
                Our Location
              </p>
              <p className="text-[1rem] leading-relaxed text-[#0d1117] font-medium">
                Beside Mahindra Showroom, First Floor, Reality Warehousing Pvt Ltd, Gat
                No.-1337/1, Pune-Nagar Road, Wagholi, Pune-412207.
              </p>
            </div>
            <div className="sm:ml-auto flex-shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#cd3e2d] hover:text-[#b8351f] transition-colors"
              >
                Get in Touch <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 8. LEAD FORM CTA ── */}
      <section className="py-20 md:py-28 bg-[#0d1117] relative overflow-hidden">
        {/* grid texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(205,62,45,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(205,62,45,0.6) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-32 h-[480px] w-[480px] rounded-full opacity-[0.08]"
          style={{ background: 'radial-gradient(circle, #cd3e2d 0%, transparent 70%)' }}
        />

        <div className="relative mx-auto max-w-3xl px-6 lg:px-8 text-center">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="inline-block text-[11px] font-medium tracking-[0.22em] uppercase text-[#cd3e2d] mb-4"
          >
            Reach Out and Connect
          </motion.span>
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.07}
            className="font-display font-semibold tracking-[-0.02em] text-[clamp(1.75rem,3.5vw,2.75rem)] leading-[1.15] text-white mb-4"
          >
            Book your free strategy call today and grow your sales pipeline.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.12}
            className="text-[1.0625rem] leading-relaxed text-[#9ca3af] mb-10"
          >
            Tell us about your business. We will identify the right approach and show you exactly
            how MOTM drives qualified B2B opportunities for engineering and manufacturing companies.
          </motion.p>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.18}
            className="rounded-2xl border border-white/10 bg-white/[0.04] p-8"
          >
            <LeadForm />
          </motion.div>
        </div>
      </section>
    </main>
  );
}