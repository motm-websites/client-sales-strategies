import { motion } from 'framer-motion';

export default function PhaseCard({ phaseNumber, label, description, isLast }) {
  return (
    <div className="relative flex flex-col items-center md:flex-row md:items-start gap-6 md:gap-0">
      <div className="flex flex-col items-center md:items-center flex-shrink-0" style={{ minWidth: '80px' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex items-center justify-center rounded-full border-2 text-white font-bold text-lg"
          style={{
            width: '56px',
            height: '56px',
            backgroundColor: '#cd3e2d',
            borderColor: '#cd3e2d',
            fontFamily: 'Urbanist, sans-serif',
            fontSize: '1.25rem',
            fontWeight: 700,
            flexShrink: 0,
          }}
        >
          {phaseNumber}
        </motion.div>

        {!isLast && (
          <div
            className="hidden md:block mt-2"
            style={{
              width: '2px',
              height: '100%',
              minHeight: '80px',
              background: 'linear-gradient(to bottom, #cd3e2d 0%, rgba(205,62,45,0.15) 100%)',
              flexShrink: 0,
            }}
          />
        )}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="md:ml-8 pb-10 md:pb-12 flex-1"
        style={{ paddingBottom: isLast ? 0 : undefined }}
      >
        <div
          className="rounded-2xl border p-6 md:p-8 hover:border-opacity-60 transition-colors"
          style={{
            backgroundColor: 'rgba(255,255,255,0.03)',
            borderColor: 'rgba(205,62,45,0.18)',
          }}
        >
          <span
            className="block uppercase tracking-widest text-xs mb-3"
            style={{
              color: '#cd3e2d',
              fontFamily: 'Outfit, sans-serif',
              letterSpacing: '0.15em',
            }}
          >
            Phase {phaseNumber}
          </span>
          <h3
            className="text-xl font-bold mb-3 leading-snug"
            style={{
              fontFamily: 'Urbanist, sans-serif',
              fontWeight: 700,
              color: '#f1f5f9',
              fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
            }}
          >
            {label}
          </h3>
          <p
            className="leading-relaxed"
            style={{
              fontFamily: 'Figtree, sans-serif',
              color: '#9ca3af',
              fontSize: '1rem',
              lineHeight: '1.65',
              maxWidth: '60ch',
            }}
          >
            {description}
          </p>
        </div>
      </motion.div>
    </div>
  );
}