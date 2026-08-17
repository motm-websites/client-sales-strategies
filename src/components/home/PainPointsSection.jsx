import { motion } from 'framer-motion';
import {
  TrendingDown,
  AlertTriangle,
  Crosshair,
  EyeOff,
  LayoutDashboard,
  Navigation,
  BarChart2,
  GitMerge
} from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';

const painPoints = [
  {
    icon: TrendingDown,
    title: 'No Consistent Lead Generation',
    description: 'Manufacturing companies lack a repeatable system to generate qualified B2B leads month after month.'
  },
  {
    icon: AlertTriangle,
    title: 'Opportunities Lost to Weak Follow-Ups',
    description: 'Promising deals slip away because follow-up is inconsistent, delayed, or simply does not happen.'
  },
  {
    icon: Crosshair,
    title: 'Wrong Targeting',
    description: 'Outreach lands on the wrong industries, companies, or contacts, wasting time and budget on poor-fit prospects.'
  },
  {
    icon: EyeOff,
    title: 'Poor Market Visibility',
    description: 'The right customers cannot find or trust the business, leaving real demand on the table for competitors.'
  },
  {
    icon: LayoutDashboard,
    title: 'No Structured Sales Approach',
    description: 'Business development runs on intuition and habit rather than a disciplined, repeatable process.'
  },
  {
    icon: Navigation,
    title: 'No Clear Sales Strategy',
    description: 'Engineering and manufacturing companies often operate without a sales strategy built for their specific industrial context.'
  },
  {
    icon: BarChart2,
    title: 'Low Sales Conversion',
    description: 'Even when leads exist, conversion rates suffer because the pitch, follow-through, or stakeholder engagement is misaligned.'
  },
  {
    icon: GitMerge,
    title: 'Over-Reliance on Referrals',
    description: 'Growth stalls when the entire pipeline depends on referrals with no proactive outreach to build new opportunities.'
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1]
    }
  }
};

export default function PainPointsSection() {
  return (
    <section className="bg-[#f4f4f5] py-24 md:py-36">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <SectionHeader
          eyebrow="The Problem"
          heading="Why Industrial Companies Struggle to Grow"
          subheading="Engineering and manufacturing businesses face predictable, structural barriers to B2B growth. MOTM is built to resolve each one."
          align="center"
        />

        <motion.div
          className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {painPoints.map((point, index) => {
            const Icon = point.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="group rounded-2xl border border-[#e2e2e5] bg-white p-8 hover:border-[#cd3e2d]/40 hover:shadow-sm transition-all duration-300"
              >
                <div className="flex items-start gap-5">
                  <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-[#cd3e2d]/8 flex items-center justify-center group-hover:bg-[#cd3e2d]/14 transition-colors duration-300">
                    <Icon
                      className="w-5 h-5 text-[#cd3e2d]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0d1117] text-[1.0625rem] leading-snug mb-2" style={{ fontFamily: 'Urbanist, sans-serif' }}>
                      {point.title}
                    </h3>
                    <p className="text-[0.9375rem] text-[#4b4b56] leading-relaxed" style={{ fontFamily: 'Figtree, sans-serif' }}>
                      {point.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-[0.9375rem] text-[#4b4b56] max-w-[56ch] mx-auto leading-relaxed" style={{ fontFamily: 'Figtree, sans-serif' }}>
            These are not unique problems. They are structural patterns across industrial B2B sales. MOTM has built a methodology to address every one of them, systematically.
          </p>
        </motion.div>
      </div>
    </section>
  );
}