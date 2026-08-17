import { motion } from 'framer-motion';

export default function StatCard({ stat, label, description, index = 0, accentColor = 'red' }) {
  const accentClass = accentColor === 'blue' ? '#066aab' : '#cd3e2d';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.2, ease: 'easeOut' } }}
      className="relative rounded-2xl border border-gray-200 bg-white p-8 hover:border-[#cd3e2d]/30 hover:shadow-lg transition-all duration-300 group"
    >
      <div
        className="absolute inset-x-0 top-0 h-[3px] rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: accentClass }}
      />

      <div
        className="font-display text-[clamp(2.5rem,4vw,3.5rem)] font-bold leading-none tracking-[-0.02em] tabular-nums"
        style={{
          fontFamily: "'Urbanist', sans-serif",
          color: accentClass,
        }}
      >
        {stat}
      </div>

      <div
        className="mt-3 text-base font-semibold text-gray-900 leading-snug"
        style={{ fontFamily: "'Urbanist', sans-serif" }}
      >
        {label}
      </div>

      {description && (
        <p
          className="mt-2 text-sm text-gray-500 leading-relaxed"
          style={{ fontFamily: "'Figtree', sans-serif" }}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}