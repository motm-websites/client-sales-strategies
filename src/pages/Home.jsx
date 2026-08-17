import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Factory, Cog, Zap, Target, TrendingUp, Users } from 'lucide-react';
import HeroSection from '../components/home/HeroSection';
import StatsBar from '../components/home/StatsBar';
import PainPointsSection from '../components/home/PainPointsSection';
import ProcessSection from '../components/home/ProcessSection';
import ServicesOverview from '../components/home/ServicesOverview';
import CaseStudyPreview from '../components/home/CaseStudyPreview';
import HomeCTASection from '../components/home/HomeCTASection';

const industries = [
  {
    icon: Factory,
    label: 'EPC Companies',
    description: 'Engineering, Procurement and Construction'
  },
  {
    icon: Cog,
    label: 'Precision Manufacturing',
    description: 'Component manufacturers and MNCs'
  },
  {
    icon: Zap,
    label: 'Industrial Automation',
    description: 'Premium automation and control systems'
  },
  {
    icon: Target,
    label: 'Engineering Products',
    description: 'Industrial equipment and product manufacturers'
  },
  {
    icon: TrendingUp,
    label: 'B2B Industrial',
    description: 'Industrial sales and business development'
  },
  {
    icon: Users,
    label: 'Manufacturing Sector',
    description: 'Broad engineering and manufacturing companies'
  }
];

export default function Home() {
  useEffect(() => {
    document.title = 'MOTM Technologies | B2B Growth for Engineering & Manufacturing';
  }, []);

  return (
    <main>
      <HeroSection />
      <StatsBar />
      <PainPointsSection />
      <ProcessSection />
      <ServicesOverview />
      <CaseStudyPreview />

      {/* Industries Teaser */}
      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#cd3e2d]"
              >
                Industries We Serve
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="mt-3 font-display text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-tight tracking-[-0.02em] text-[#0d1117]"
              >
                Built for Industrial B2B
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.14 }}
                className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#4a4a55]"
              >
                We focus exclusively on engineering and manufacturing companies where domain credibility and targeted outreach make the difference between a cold list and a qualified pipeline.
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Link
                to="/industries"
                className="group inline-flex items-center gap-2 rounded-xl border border-[#e2e2e5] px-6 py-3 font-medium text-[#0d1117] transition-all duration-200 hover:border-[#cd3e2d] hover:text-[#cd3e2d]"
              >
                Explore All Industries
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <motion.div
                  key={industry.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group rounded-2xl border border-[#e2e2e5] bg-[#f4f4f5] p-6 transition-all duration-200 hover:border-[#cd3e2d]/40 hover:bg-white hover:shadow-sm"
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-sm">
                    <Icon className="h-5 w-5 text-[#cd3e2d]" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-[#0d1117]">
                    {industry.label}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4a4a55]">
                    {industry.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="mt-10 flex justify-center"
          >
            <Link
              to="/industries"
              className="group inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.15em] text-[#cd3e2d] transition-opacity duration-200 hover:opacity-75"
            >
              See How We Work Across Your Sector
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </section>

      <HomeCTASection />
    </main>
  );
}