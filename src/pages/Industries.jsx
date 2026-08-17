import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Target, CheckCircle2, Building2, Cog, Zap, Factory, Users, TrendingUp, ArrowRight } from 'lucide-react';
import { industries } from '../data/industries';
import { images } from '../data/images';
import LeadForm from '../components/lead/LeadForm';
import SectionHeader from '../components/ui/SectionHeader';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
};

const industryIcons = [Building2, Factory, Cog, Zap, Users, TrendingUp, Target, ArrowRight];

function IndustryFallback({ index, name }) {
  const hues = ['#cd3e2d', '#066aab', '#1a2333', '#cd3e2d', '#066aab', '#1a2333'];
  const bg = hues[index % hues.length];
  const Icon = industryIcons[index % industryIcons.length];
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center gap-3"
      style={{ background: `linear-gradient(135deg, ${bg}22 0%, ${bg}11 100%)` }}
    >
      <div
        className="rounded-xl p-3 border"
        style={{ borderColor: `${bg}44`, background: `${bg}18` }}
      >
        <Icon style={{ color: bg }} className="w-8 h-8" />
      </div>
      <span
        className="text-xs tracking-widest uppercase font-medium"
        style={{ color: bg, fontFamily: 'Outfit, sans-serif' }}
      >
        {name}
      </span>
    </div>
  );
}

function IndustryCard({ industry, index }) {
  const imageKey = industry.imageKey;
  const img = imageKey ? images[imageKey] : undefined;

  return (
    <motion.div
      custom={index}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      className="rounded-2xl border border-[#e2e2e5] bg-white overflow-hidden flex flex-col hover:border-[#cd3e2d]/40 hover:shadow-lg transition-all duration-300 group"
    >
      {/* Image / Fallback panel */}
      <div className="relative h-44 bg-[#f4f4f5] overflow-hidden">
        {img ? (
          <img
            src={img}
            alt={industry.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <IndustryFallback index={index} name={industry.name} />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent pointer-events-none" />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-7">
        <h3
          className="text-xl font-bold text-[#0d1117] leading-snug"
          style={{ fontFamily: 'Urbanist, sans-serif', letterSpacing: '-0.01em' }}
        >
          {industry.name}
        </h3>
        <p
          className="mt-3 text-[15px] text-[#4a4a55] leading-relaxed"
          style={{ fontFamily: 'Figtree, sans-serif' }}
        >
          {industry.description}
        </p>

        {industry.challenges && industry.challenges.length > 0 && (
          <div className="mt-6">
            <p
              className="text-xs tracking-[0.18em] uppercase font-semibold text-[#cd3e2d] mb-3"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Challenges We Solve
            </p>
            <ul className="space-y-2">
              {industry.challenges.map((challenge, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#cd3e2d]"
                    strokeWidth={2.5}
                  />
                  <span
                    className="text-[14px] text-[#4a4a55] leading-snug"
                    style={{ fontFamily: 'Figtree, sans-serif' }}
                  >
                    {challenge}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </motion.div>
  );
}

const abmPrinciples = [
  {
    icon: Target,
    title: 'Right Industries, Right Accounts',
    body: 'MOTM begins every engagement by identifying the industries and companies most likely to convert at premium value, not just those easiest to reach.',
  },
  {
    icon: Users,
    title: 'Decision-Maker Mapping',
    body: 'We identify the specific roles, titles, and individuals who hold buying authority, so every touchpoint reaches someone who can say yes.',
  },
  {
    icon: Zap,
    title: 'High-Value Account Focus',
    body: 'Not all customers are equal. ABM means concentrating effort on dream accounts that can drive meaningful, sustainable revenue, not scattered volume.',
  },
  {
    icon: TrendingUp,
    title: 'Omnichannel Pursuit',
    body: 'Target accounts are engaged across Calling, Email, LinkedIn, WhatsApp, and Direct Visits, so your brand stays visible across every channel they use.',
  },
  {
    icon: Cog,
    title: 'Personalized at Scale',
    body: 'Messaging is tailored to each target account\'s industry context, pain points, and decision-maker role, delivering relevance that generic outreach never can.',
  },
  {
    icon: Building2,
    title: 'Pipeline You Can See',
    body: 'Every targeted account and every interaction is tracked, giving you a clear, structured pipeline view, not a black box of referrals and guesswork.',
  },
];

export default function Industries() {
  useEffect(() => {
    document.title = 'Industries We Serve | MOTM Technologies';
  }, []);

  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0d1117] pt-32 pb-24 md:pt-40 md:pb-32">
        {/* Blueprint grid texture */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(#cd3e2d 1px, transparent 1px), linear-gradient(90deg, #cd3e2d 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        {/* Red accent glow */}
        <div
          className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(205,62,45,0.14) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute -bottom-24 right-0 w-[400px] h-[400px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(6,106,171,0.10) 0%, transparent 70%)',
          }}
        />

        <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <span
              className="inline-block text-xs tracking-[0.22em] uppercase font-semibold text-[#cd3e2d] mb-5"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Industries We Serve
            </span>
            <h1
              className="text-[clamp(2.8rem,6vw,5.5rem)] font-bold text-white leading-[1.05] tracking-[-0.02em] max-w-3xl"
              style={{ fontFamily: 'Urbanist, sans-serif' }}
            >
              We Understand Your World
            </h1>
            <p
              className="mt-6 max-w-[62ch] text-[17px] text-[#9ca3af] leading-relaxed"
              style={{ fontFamily: 'Figtree, sans-serif' }}
            >
              MOTM works exclusively with engineering and manufacturing businesses. We speak your language, understand your sales cycles, and know exactly which challenges are keeping you from predictable growth.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Industry Cards */}
      <section className="bg-[#f4f4f5] py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-14"
          >
            <SectionHeader
              eyebrow="Sectors"
              heading="Industries Where We Drive Results"
              subheading="We don't serve everyone. We focus exclusively on industrial and engineering B2B markets where our team's domain knowledge and execution methodology create the highest impact."
            />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {industries.map((industry, index) => (
              <IndustryCard key={industry.id || index} industry={industry} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ABM Targeting Principles */}
      <section className="bg-white py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <span
              className="inline-block text-xs tracking-[0.22em] uppercase font-semibold text-[#cd3e2d] mb-4"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Our ABM Approach
            </span>
            <h2
              className="text-[clamp(2rem,4vw,3.2rem)] font-bold text-[#0d1117] leading-tight tracking-[-0.02em] max-w-2xl"
              style={{ fontFamily: 'Urbanist, sans-serif' }}
            >
              Targeting Principles That Drive Qualified Growth
            </h2>
            <p
              className="mt-5 max-w-[65ch] text-[16px] text-[#4a4a55] leading-relaxed"
              style={{ fontFamily: 'Figtree, sans-serif' }}
            >
              Account-Based Marketing means choosing precision over volume. MOTM identifies the right industries, the right companies, and the right decision-makers, then executes with discipline across every channel until the right conversations happen.
            </p>
          </motion.div>

          {/* ABM Principle Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {abmPrinciples.map((principle, index) => {
              const Icon = principle.icon;
              return (
                <motion.div
                  key={index}
                  custom={index}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-60px' }}
                  className="rounded-2xl border border-[#e2e2e5] bg-[#f4f4f5] p-7 hover:border-[#cd3e2d]/40 hover:shadow-sm transition-all duration-300"
                >
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#cd3e2d]/10 border border-[#cd3e2d]/20 mb-5">
                    <Icon className="w-5 h-5 text-[#cd3e2d]" strokeWidth={2} />
                  </div>
                  <h3
                    className="text-[17px] font-bold text-[#0d1117] mb-3 leading-snug"
                    style={{ fontFamily: 'Urbanist, sans-serif' }}
                  >
                    {principle.title}
                  </h3>
                  <p
                    className="text-[14px] text-[#4a4a55] leading-relaxed"
                    style={{ fontFamily: 'Figtree, sans-serif' }}
                  >
                    {principle.body}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* ABM Flow Callout */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-14 rounded-2xl border border-[#cd3e2d]/20 bg-[#0d1117] p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-10"
          >
            <div className="flex-1">
              <p
                className="text-xs tracking-[0.2em] uppercase font-semibold text-[#cd3e2d] mb-3"
                style={{ fontFamily: 'Outfit, sans-serif' }}
              >
                The ABM Difference
              </p>
              <p
                className="text-[17px] text-white font-medium leading-relaxed max-w-[55ch]"
                style={{ fontFamily: 'Urbanist, sans-serif' }}
              >
                Not all customers are equal. MOTM's ABM approach focuses your sales energy on high-value accounts that move the revenue needle, not scattered outreach that drains your team.
              </p>
            </div>
            <div className="flex flex-col gap-3 shrink-0">
              {['Right Industry', 'Right Company', 'Right Decision-Maker', 'Right Channel'].map((step, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span
                    className="w-6 h-6 rounded-full bg-[#cd3e2d] flex items-center justify-center text-white text-xs font-bold shrink-0"
                    style={{ fontFamily: 'Outfit, sans-serif' }}
                  >
                    {i + 1}
                  </span>
                  <span
                    className="text-[14px] text-[#9ca3af]"
                    style={{ fontFamily: 'Figtree, sans-serif' }}
                  >
                    {step}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Lead Form CTA */}
      <section className="bg-[#f4f4f5] py-24 md:py-32">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="text-center mb-12"
          >
            <span
              className="inline-block text-xs tracking-[0.22em] uppercase font-semibold text-[#cd3e2d] mb-4"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Reach Out and Connect
            </span>
            <h2
              className="text-[clamp(1.9rem,4vw,3rem)] font-bold text-[#0d1117] leading-tight tracking-[-0.02em]"
              style={{ fontFamily: 'Urbanist, sans-serif' }}
            >
              Ready to Build Predictable Growth?
            </h2>
            <p
              className="mt-4 max-w-[55ch] mx-auto text-[16px] text-[#4a4a55] leading-relaxed"
              style={{ fontFamily: 'Figtree, sans-serif' }}
            >
              Book your free strategy call today. Tell us about your business and we'll show you exactly how MOTM can generate qualified opportunities in your industry.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="bg-white rounded-2xl border border-[#e2e2e5] p-8 md:p-12 shadow-sm"
          >
            <LeadForm />
          </motion.div>
        </div>
      </section>
    </div>
  );
}