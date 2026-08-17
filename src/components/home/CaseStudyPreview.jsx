import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Target, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { caseStudies } from '../../data/caseStudies';
import { images } from '../../data/images';
import SectionHeader from '../ui/SectionHeader';

const industryIcons = {
  'EPC (Engineering, Procurement, and Construction)': TrendingUp,
  'Precision Component Manufacturing': Target,
  'Industrial Automation': Zap,
};

const industryColors = {
  'EPC (Engineering, Procurement, and Construction)': '#cd3e2d',
  'Precision Component Manufacturing': '#066aab',
  'Industrial Automation': '#cd3e2d',
};

function CaseStudyFallback({ industry, index }) {
  const gradients = [
    'from-[#cd3e2d]/20 via-[#0d1117]/60 to-[#0d1117]',
    'from-[#066aab]/20 via-[#0d1117]/60 to-[#0d1117]',
    'from-[#d90a2c]/20 via-[#0d1117]/60 to-[#0d1117]',
  ];
  const Icon = industryIcons[industry] || TrendingUp;
  return (
    <div
      className={`w-full h-48 rounded-t-2xl bg-gradient-to-br ${gradients[index % gradients.length]} flex items-center justify-center border-b border-[#e2e2e5]/10`}
    >
      <div className="flex flex-col items-center gap-3">
        <div className="w-14 h-14 rounded-xl border border-[#cd3e2d]/30 bg-[#cd3e2d]/10 flex items-center justify-center">
          <Icon className="w-7 h-7 text-[#cd3e2d]" />
        </div>
        <div className="h-px w-12 bg-gradient-to-r from-transparent via-[#cd3e2d]/50 to-transparent" />
      </div>
    </div>
  );
}

export default function CaseStudyPreview() {
  const previews = caseStudies.slice(0, 3);

  return (
    <section className="py-[120px] bg-[#f4f4f5]">
      <div className="max-w-[1280px] mx-auto px-6">
        <SectionHeader
          eyebrow="Client Results"
          heading="Real Growth for Real Businesses"
          subheading="See how MOTM has helped engineering and manufacturing companies move beyond referrals to build structured, scalable sales pipelines."
          align="center"
        />

        {/* Cards */}
        <div className="mt-14 flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory md:overflow-visible md:pb-0 md:grid md:grid-cols-3 md:gap-6">
          {previews.map((study, index) => {
            const imageKey = study.imageKey;
            const hasImage = imageKey && images[imageKey];
            const accentColor = industryColors[study.industry] || '#cd3e2d';
            const Icon = industryIcons[study.industry] || TrendingUp;

            return (
              <motion.div
                key={study.id || index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="snap-start shrink-0 w-[85vw] sm:w-[72vw] md:w-auto group bg-white rounded-2xl border border-[#e2e2e5] hover:border-[#cd3e2d]/40 transition-colors duration-300 overflow-hidden flex flex-col"
              >
                {/* Card header image or fallback */}
                {hasImage ? (
                  <div className="w-full h-48 rounded-t-2xl overflow-hidden">
                    <img
                      src={images[imageKey]}
                      alt={study.headline || study.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <CaseStudyFallback industry={study.industry} index={index} />
                )}

                {/* Card body */}
                <div className="p-7 flex flex-col flex-1">
                  {/* Industry tag */}
                  <span
                    className="inline-block self-start px-3 py-1 rounded-full text-[11px] tracking-[0.15em] uppercase font-medium mb-4"
                    style={{
                      color: accentColor,
                      backgroundColor: `${accentColor}14`,
                      fontFamily: 'Outfit, sans-serif',
                      border: `1px solid ${accentColor}30`,
                    }}
                  >
                    {study.industry}
                  </span>

                  {/* Headline */}
                  <h3
                    className="text-[#0d1117] font-semibold leading-[1.2] text-lg mb-3 group-hover:text-[#cd3e2d] transition-colors duration-200"
                    style={{ fontFamily: 'Urbanist, sans-serif' }}
                  >
                    {study.headline || study.title}
                  </h3>

                  {/* Challenge snippet */}
                  <p
                    className="text-[#4b5563] text-sm leading-relaxed mb-6 flex-1"
                    style={{ fontFamily: 'Figtree, sans-serif' }}
                  >
                    {study.challenge
                      ? study.challenge.length > 120
                        ? study.challenge.slice(0, 120).trimEnd() + '...'
                        : study.challenge
                      : ''}
                  </p>

                  {/* View Case Study link */}
                  <Link
                    to="/work"
                    className="inline-flex items-center gap-2 text-[#cd3e2d] text-sm font-medium transition-gap duration-200 group/link"
                    style={{ fontFamily: 'Figtree, sans-serif' }}
                  >
                    <span className="border-b border-[#cd3e2d]/30 group-hover/link:border-[#cd3e2d] transition-colors duration-200">
                      View Case Study
                    </span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 flex justify-center"
        >
          <Link
            to="/work"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#e2e2e5] bg-white text-[#0d1117] text-sm font-medium hover:border-[#cd3e2d]/50 hover:text-[#cd3e2d] transition-all duration-200"
            style={{ fontFamily: 'Figtree, sans-serif' }}
          >
            See All Case Studies
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}