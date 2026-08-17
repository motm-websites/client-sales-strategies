import { motion } from 'framer-motion';

export default function SectionHeader({ eyebrow, heading, subheading, align = 'left' }) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col gap-4 ${isCenter ? 'items-center text-center' : 'items-start text-left'}`}
    >
      {eyebrow && (
        <span
          className="inline-block text-xs tracking-[0.18em] uppercase font-semibold"
          style={{ fontFamily: "'Outfit', sans-serif", color: '#cd3e2d' }}
        >
          {eyebrow}
        </span>
      )}

      {heading && (
        <h2
          className="text-[clamp(2rem,4vw,3.5rem)] font-semibold tracking-[-0.02em] leading-[1.1] text-gray-950"
          style={{ fontFamily: "'Urbanist', sans-serif" }}
        >
          {heading}
        </h2>
      )}

      {subheading && (
        <p
          className={`text-lg leading-relaxed text-gray-500 ${isCenter ? 'max-w-[60ch]' : 'max-w-[65ch]'}`}
          style={{ fontFamily: "'Figtree', sans-serif" }}
        >
          {subheading}
        </p>
      )}
    </motion.div>
  );
}