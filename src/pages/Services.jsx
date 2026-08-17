import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, Phone, Mail, Linkedin, MessageCircle, MapPin } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import LeadForm from '../components/lead/LeadForm';
import { services } from '../data/services';
import { images } from '../data/images';

const CHANNELS = [
  { label: 'Calling', icon: Phone },
  { label: 'Email', icon: Mail },
  { label: 'LinkedIn', icon: Linkedin },
  { label: 'WhatsApp', icon: MessageCircle },
  { label: 'Direct Visits', icon: MapPin },
];

function ServiceFallback({ index }) {
  const patterns = [
    'from-red-950 to-stone-900',
    'from-stone-900 to-red-950',
    'from-zinc-900 to-red-900',
    'from-red-900 to-zinc-900',
    'from-stone-950 to-red-950',
    'from-zinc-950 to-red-900',
  ];
  const gradient = patterns[index % patterns.length];
  return (
    <div
      className={`w-full h-44 rounded-xl bg-gradient-to-br ${gradient} border border-white/10 flex items-center justify-center`}
    >
      <div className="w-10 h-10 rounded-full border border-red-500/40 flex items-center justify-center">
        <span
          className="font-display font-bold text-lg"
          style={{ color: '#cd3e2d' }}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
    </div>
  );
}

function ServiceCard({ service, index }) {
  const imageKey = service.imageKey;
  const imageSrc = imageKey ? images[imageKey] : undefined;

  const phaseLabels = {
    1: 'Phase 1: Understand',
    2: 'Phase 2: Define',
    3: 'Phase 3: Execute',
    4: 'Phase 4: Improve',
  };

  const phaseLabel =
    service.phase != null ? phaseLabels[service.phase] ?? `Phase ${service.phase}` : null;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="rounded-2xl border border-[#e2e2e5] bg-white overflow-hidden hover:border-[#cd3e2d]/40 transition-colors group"
    >
      <div className="p-6 pb-0">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={service.title}
            loading="lazy"
            className="w-full h-44 object-cover rounded-xl"
          />
        ) : (
          <ServiceFallback index={index} />
        )}
      </div>

      <div className="p-6 pt-5">
        {phaseLabel && (
          <span
            className="inline-block text-xs tracking-[0.15em] uppercase font-medium mb-3 px-2.5 py-1 rounded-md border"
            style={{
              fontFamily: "'Outfit', sans-serif",
              color: '#cd3e2d',
              borderColor: '#cd3e2d40',
              backgroundColor: '#cd3e2d0d',
            }}
          >
            {phaseLabel}
          </span>
        )}

        <h3
          className="text-xl font-semibold leading-snug mb-3 group-hover:text-[#cd3e2d] transition-colors"
          style={{ fontFamily: "'Urbanist', sans-serif", color: '#0d1117' }}
        >
          {service.title}
        </h3>

        <p
          className="text-[15px] leading-relaxed mb-5"
          style={{ fontFamily: "'Figtree', sans-serif", color: '#4a4a55' }}
        >
          {service.description}
        </p>

        {service.features && service.features.length > 0 && (
          <ul className="space-y-2">
            {service.features.map((feature, fi) => (
              <li key={fi} className="flex items-start gap-2.5">
                <Check
                  className="flex-shrink-0 mt-0.5 w-4 h-4"
                  style={{ color: '#cd3e2d' }}
                />
                <span
                  className="text-sm leading-relaxed"
                  style={{ fontFamily: "'Figtree', sans-serif", color: '#4a4a55' }}
                >
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.article>
  );
}

function ChannelStrip() {
  return (
    <section className="py-16 bg-[#0d1117]">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <p
          className="text-xs tracking-[0.2em] uppercase mb-3"
          style={{ fontFamily: "'Outfit', sans-serif", color: '#cd3e2d' }}
        >
          Outreach Channels
        </p>
        <h2
          className="text-2xl font-semibold mb-2"
          style={{ fontFamily: "'Urbanist', sans-serif", color: '#f4f4f5' }}
        >
          360° B2B Outreach Across Every Channel
        </h2>
        <p
          className="text-sm max-w-xl mx-auto mb-10"
          style={{ fontFamily: "'Figtree', sans-serif", color: '#9ca3af' }}
        >
          Personalized communication across all relevant B2B touchpoints ensures no opportunity is missed.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          {CHANNELS.map(({ label, icon: Icon }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex flex-col items-center gap-3 px-8 py-6 rounded-2xl border"
              style={{
                borderColor: 'rgba(205,62,45,0.25)',
                backgroundColor: 'rgba(205,62,45,0.06)',
                minWidth: '130px',
              }}
            >
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center"
                style={{ backgroundColor: 'rgba(205,62,45,0.15)' }}
              >
                <Icon className="w-5 h-5" style={{ color: '#cd3e2d' }} />
              </div>
              <span
                className="text-sm font-medium"
                style={{ fontFamily: "'Outfit', sans-serif", color: '#f4f4f5' }}
              >
                {label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Services() {
  useEffect(() => {
    document.title = 'Services | MOTM Technologies — B2B Growth for Engineering & Manufacturing';
  }, []);

  return (
    <main>
      {/* Intro hero */}
      <section className="pt-28 pb-16 bg-[#f4f4f5]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <span
              className="text-xs tracking-[0.2em] uppercase font-medium"
              style={{ fontFamily: "'Outfit', sans-serif", color: '#cd3e2d' }}
            >
              What We Do
            </span>
            <h1
              className="mt-4 font-semibold leading-[1.08] tracking-[-0.02em]"
              style={{
                fontFamily: "'Urbanist', sans-serif",
                fontSize: 'clamp(2.8rem, 5.5vw, 5.5rem)',
                color: '#0d1117',
              }}
            >
              Services Built for Industrial Growth
            </h1>
            <p
              className="mt-6 text-lg leading-relaxed max-w-[62ch]"
              style={{ fontFamily: "'Figtree', sans-serif", color: '#4a4a55' }}
            >
              Every service MOTM delivers is designed for engineering and manufacturing companies that need more than advice. We execute across the full B2B growth cycle — from strategy and targeting through outreach, conversion, and pipeline improvement.
            </p>
          </motion.div>

          <div
            className="mt-10 h-px w-full"
            style={{ backgroundColor: '#e2e2e5' }}
          />
        </div>
      </section>

      {/* Services grid */}
      <section className="py-20 bg-[#f4f4f5]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            eyebrow="Our Services"
            heading="Six Core Capabilities"
            subheading="Structured, executable, and measurable — each service maps to a specific gap in the B2B growth process for industrial companies."
          />

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard key={service.id ?? index} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Channel strip */}
      <ChannelStrip />

      {/* CTA + LeadForm */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <span
              className="text-xs tracking-[0.2em] uppercase font-medium"
              style={{ fontFamily: "'Outfit', sans-serif", color: '#cd3e2d' }}
            >
              Get Started
            </span>
            <h2
              className="mt-4 font-semibold tracking-[-0.02em]"
              style={{
                fontFamily: "'Urbanist', sans-serif",
                fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                color: '#0d1117',
              }}
            >
              Book Your Free Strategy Call
            </h2>
            <p
              className="mt-4 text-lg max-w-[58ch] mx-auto leading-relaxed"
              style={{ fontFamily: "'Figtree', sans-serif", color: '#4a4a55' }}
            >
              Tell us about your business and we will identify the right service mix to generate qualified B2B opportunities and build a predictable pipeline.
            </p>
          </div>

          <div
            className="rounded-2xl border p-8 md:p-12"
            style={{ borderColor: '#e2e2e5', backgroundColor: '#f4f4f5' }}
          >
            <LeadForm />
          </div>
        </div>
      </section>
    </main>
  );
}