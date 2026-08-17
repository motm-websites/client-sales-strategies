import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { images } from '../../data/images';

export default function IndustryCard({ industry, index = 0 }) {
  const {
    name,
    description,
    challenges = [],
    icon: Icon,
    imageKey,
  } = industry;

  const fallbackImage = imageKey ? images[imageKey] : undefined;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{
        y: -6,
        boxShadow: '0 16px 48px rgba(6, 106, 171, 0.18)',
      }}
      className="rounded-2xl border border-[#1e2a3a] bg-[#111923] overflow-hidden flex flex-col transition-colors duration-300 hover:border-[#066aab]/50"
    >
      {/* Image / Fallback Panel */}
      <div className="relative w-full h-44 overflow-hidden bg-[#0d1117]">
        {fallbackImage ? (
          <img
            src={fallbackImage}
            alt={name}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#0d1117] to-[#1a2333] border-b border-[#1e2a3a]">
            {Icon && (
              <div className="flex flex-col items-center gap-3">
                <div className="w-16 h-16 rounded-xl border border-[#cd3e2d]/30 bg-[#cd3e2d]/10 flex items-center justify-center">
                  <Icon className="w-8 h-8 text-[#cd3e2d]" />
                </div>
                <div className="flex gap-1">
                  {[...Array(3)].map((_, i) => (
                    <span
                      key={i}
                      className="block w-1.5 h-1.5 rounded-full bg-[#cd3e2d]/40"
                    />
                  ))}
                </div>
              </div>
            )}
            {!Icon && (
              <div className="w-12 h-12 rounded-xl border border-[#066aab]/30 bg-[#066aab]/10 flex items-center justify-center">
                <span className="text-[#066aab] text-lg font-bold font-['Urbanist']">
                  {name ? name.charAt(0) : 'I'}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Subtle overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111923]/60 to-transparent pointer-events-none" />
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-7">
        {/* Icon accent + Name */}
        <div className="flex items-start gap-4 mb-4">
          {Icon && (
            <div className="shrink-0 w-10 h-10 rounded-lg border border-[#cd3e2d]/25 bg-[#cd3e2d]/10 flex items-center justify-center mt-0.5">
              <Icon className="w-5 h-5 text-[#cd3e2d]" />
            </div>
          )}
          <h3
            className="font-['Urbanist'] font-semibold text-xl leading-snug tracking-[-0.01em] text-white"
          >
            {name}
          </h3>
        </div>

        {/* Description */}
        {description && (
          <p className="font-['Figtree'] text-[15px] leading-relaxed text-[#9ca3af] mb-6">
            {description}
          </p>
        )}

        {/* Hairline divider */}
        {challenges.length > 0 && (
          <div className="border-t border-[#1e2a3a] mb-5" />
        )}

        {/* Challenges list */}
        {challenges.length > 0 && (
          <div className="flex flex-col gap-2.5 flex-1">
            <span className="text-[10px] font-['Outfit'] tracking-[0.18em] uppercase text-[#9ca3af] mb-1">
              Key Challenges We Solve
            </span>
            <ul className="flex flex-col gap-2">
              {challenges.map((challenge, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="shrink-0 mt-0.5 w-4 h-4 text-[#cd3e2d]"
                    strokeWidth={2}
                  />
                  <span className="font-['Figtree'] text-sm leading-relaxed text-[#cbd5e1]">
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