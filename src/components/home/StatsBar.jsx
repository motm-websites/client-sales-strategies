import { motion } from 'framer-motion';

const stats = [
  {
    value: '140+',
    label: 'Businesses Supported',
  },
  {
    value: '100+',
    label: 'Team of Engineers & Specialists',
  },
  {
    value: '4-Phase',
    label: 'Proven Methodology',
  },
];

export default function StatsBar() {
  return (
    <section className="bg-[#0a0a0a] border-t border-b border-[#1a1a1a] py-12 md:py-16">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-center divide-y md:divide-y-0 md:divide-x divide-[#cd3e2d]/40">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col items-center text-center px-8 md:px-16 py-8 md:py-0 first:pt-0 last:pb-0 md:first:pt-0 md:last:pb-0"
            >
              <span
                className="font-display font-bold text-[clamp(2.5rem,5vw,4rem)] leading-none tracking-[-0.02em] text-[#cd3e2d]"
                style={{ fontFamily: "'Urbanist', sans-serif" }}
              >
                {stat.value}
              </span>
              <span
                className="mt-3 text-[15px] leading-snug text-[#a0a0a0] max-w-[180px]"
                style={{ fontFamily: "'Figtree', sans-serif" }}
              >
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}