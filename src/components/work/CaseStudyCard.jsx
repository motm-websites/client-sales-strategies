import { motion } from 'framer-motion';
import { Tag, Target, Lightbulb, TrendingUp } from 'lucide-react';
import { images } from '../../data/images';

function CaseStudyFallbackHeader({ industry, index }) {
  const gradients = [
    'from-[#cd3e2d]/80 via-[#0d1117] to-[#1a2333]',
    'from-[#066aab]/80 via-[#0d1117] to-[#1a2333]',
    'from-[#d90a2c]/80 via-[#0d1117] to-[#1a2333]',
  ];
  const gradient = gradients[index % gradients.length];

  return (
    <div className={`w-full h-48 bg-gradient-to-br ${gradient} flex items-end p-6 relative overflow-hidden`}>
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      <div className="relative z-10">
        <span
          className="inline-block px-3 py-1 rounded text-xs tracking-[0.15em] uppercase font-medium text-white/90 border border-white/20 bg-white/10"
          style={{ fontFamily: 'Outfit, sans-serif' }}
        >
          {industry}
        </span>
      </div>
    </div>
  );
}

export default function CaseStudyCard({ study, index }) {
  const imageKey = study.imageKey;
  const imageSrc = imageKey ? images[imageKey] : undefined;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.09, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl border border-white/10 bg-[#111823] overflow-hidden hover:border-[#cd3e2d]/30 transition-colors duration-300"
    >
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={study.headline}
          loading="lazy"
          className="w-full h-48 object-cover"
        />
      ) : (
        <CaseStudyFallbackHeader industry={study.industry} index={index} />
      )}

      <div className="p-8">
        <div className="flex items-center gap-3 mb-5">
          <Tag className="h-4 w-4 text-[#cd3e2d] shrink-0" />
          <span
            className="text-xs tracking-[0.15em] uppercase text-[#cd3e2d] font-medium"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            {study.industry}
          </span>
        </div>

        <h2
          className="text-2xl font-semibold text-white leading-tight tracking-[-0.01em] mb-6"
          style={{ fontFamily: 'Urbanist, sans-serif' }}
        >
          {study.headline}
        </h2>

        <div className="space-y-6 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Target className="h-4 w-4 text-[#066aab] shrink-0" />
              <span
                className="text-xs tracking-[0.15em] uppercase text-[#066aab] font-medium"
                style={{ fontFamily: 'Outfit, sans-serif' }}
              >
                Challenge
              </span>
            </div>
            <p
              className="text-[#9ca3af] leading-relaxed text-[15px] max-w-[70ch]"
              style={{ fontFamily: 'Figtree, sans-serif' }}
            >
              {study.challenge}
            </p>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <Lightbulb className="h-4 w-4 text-[#066aab] shrink-0" />
              <span
                className="text-xs tracking-[0.15em] uppercase text-[#066aab] font-medium"
                style={{ fontFamily: 'Outfit, sans-serif' }}
              >
                Approach
              </span>
            </div>
            <p
              className="text-[#9ca3af] leading-relaxed text-[15px] max-w-[70ch]"
              style={{ fontFamily: 'Figtree, sans-serif' }}
            >
              {study.approach}
            </p>
          </div>
        </div>

        <div
          className="border-l-4 border-[#cd3e2d] bg-[#cd3e2d]/05 rounded-r-xl px-6 py-5 mb-6"
          style={{ backgroundColor: 'rgba(205, 62, 45, 0.06)' }}
        >
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="h-4 w-4 text-[#cd3e2d] shrink-0" />
            <span
              className="text-xs tracking-[0.15em] uppercase text-[#cd3e2d] font-semibold"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Outcome
            </span>
          </div>
          <p
            className="text-white font-semibold text-[15px] leading-relaxed"
            style={{ fontFamily: 'Figtree, sans-serif' }}
          >
            {study.outcome}
          </p>
        </div>

        {study.tags && study.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {study.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full text-xs font-medium text-[#9ca3af] border border-white/10 bg-white/[0.03] tracking-wide"
                style={{ fontFamily: 'Outfit, sans-serif' }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}