import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Target, BarChart3, Zap } from 'lucide-react';
import { images } from '../../data/images';

const BRAND_RED = '#cd3e2d';
const BRAND_BLUE = '#066aab';

function GeometricFallback() {
  return (
    <div
      className="relative w-full h-full min-h-[420px] rounded-2xl overflow-hidden flex items-center justify-center"
      style={{ background: 'linear-gradient(135deg, #0d1117 0%, #0f1923 50%, #0a0f16 100%)' }}
      aria-hidden="true"
    >
      {/* Blueprint grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(6,106,171,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(6,106,171,0.08) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Decorative geometric shapes */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 480 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Large outer hexagon outline */}
        <polygon
          points="240,40 400,130 400,310 240,400 80,310 80,130"
          stroke={BRAND_BLUE}
          strokeWidth="1"
          strokeOpacity="0.25"
          fill="none"
        />
        {/* Inner hexagon */}
        <polygon
          points="240,100 360,165 360,295 240,360 120,295 120,165"
          stroke={BRAND_RED}
          strokeWidth="1"
          strokeOpacity="0.2"
          fill="none"
        />
        {/* Center crosshair */}
        <line x1="240" y1="190" x2="240" y2="270" stroke={BRAND_RED} strokeWidth="1" strokeOpacity="0.4" />
        <line x1="200" y1="230" x2="280" y2="230" stroke={BRAND_RED} strokeWidth="1" strokeOpacity="0.4" />
        <circle cx="240" cy="230" r="6" stroke={BRAND_RED} strokeWidth="1.5" strokeOpacity="0.6" fill="none" />
        <circle cx="240" cy="230" r="2" fill={BRAND_RED} fillOpacity="0.7" />
        {/* Corner brackets */}
        <path d="M90 120 L90 90 L120 90" stroke={BRAND_BLUE} strokeWidth="1.5" strokeOpacity="0.5" fill="none" />
        <path d="M390 120 L390 90 L360 90" stroke={BRAND_BLUE} strokeWidth="1.5" strokeOpacity="0.5" fill="none" />
        <path d="M90 340 L90 370 L120 370" stroke={BRAND_BLUE} strokeWidth="1.5" strokeOpacity="0.5" fill="none" />
        <path d="M390 340 L390 370 L360 370" stroke={BRAND_BLUE} strokeWidth="1.5" strokeOpacity="0.5" fill="none" />
        {/* Diagonal lines */}
        <line x1="80" y1="130" x2="120" y2="165" stroke={BRAND_BLUE} strokeWidth="0.5" strokeOpacity="0.3" />
        <line x1="400" y1="130" x2="360" y2="165" stroke={BRAND_BLUE} strokeWidth="0.5" strokeOpacity="0.3" />
        <line x1="80" y1="310" x2="120" y2="295" stroke={BRAND_BLUE} strokeWidth="0.5" strokeOpacity="0.3" />
        <line x1="400" y1="310" x2="360" y2="295" stroke={BRAND_BLUE} strokeWidth="0.5" strokeOpacity="0.3" />
        {/* Small accent dots */}
        <circle cx="240" cy="40" r="3" fill={BRAND_BLUE} fillOpacity="0.5" />
        <circle cx="400" cy="130" r="3" fill={BRAND_BLUE} fillOpacity="0.5" />
        <circle cx="400" cy="310" r="3" fill={BRAND_BLUE} fillOpacity="0.5" />
        <circle cx="240" cy="400" r="3" fill={BRAND_BLUE} fillOpacity="0.5" />
        <circle cx="80" cy="310" r="3" fill={BRAND_BLUE} fillOpacity="0.5" />
        <circle cx="80" cy="130" r="3" fill={BRAND_BLUE} fillOpacity="0.5" />
        {/* Data readout lines */}
        <line x1="250" y1="230" x2="340" y2="200" stroke={BRAND_RED} strokeWidth="0.75" strokeOpacity="0.35" strokeDasharray="4 3" />
        <rect x="340" y="190" width="60" height="20" rx="2" stroke={BRAND_RED} strokeWidth="0.75" strokeOpacity="0.3" fill="none" />
        <text x="350" y="204" fill={BRAND_RED} fillOpacity="0.5" fontSize="8" fontFamily="monospace">ABM x360</text>
        <line x1="230" y1="236" x2="160" y2="280" stroke={BRAND_BLUE} strokeWidth="0.75" strokeOpacity="0.35" strokeDasharray="4 3" />
        <rect x="100" y="272" width="60" height="20" rx="2" stroke={BRAND_BLUE} strokeWidth="0.75" strokeOpacity="0.3" fill="none" />
        <text x="110" y="286" fill={BRAND_BLUE} fillOpacity="0.5" fontSize="8" fontFamily="monospace">140+ biz</text>
        {/* Faint arc */}
        <path
          d="M 140 230 A 100 100 0 0 1 340 230"
          stroke={BRAND_BLUE}
          strokeWidth="0.5"
          strokeOpacity="0.15"
          fill="none"
        />
      </svg>

      {/* Floating stat chips */}
      <div className="absolute top-6 right-6 flex flex-col gap-2">
        {[
          { icon: TrendingUp, label: '140+ Businesses', color: BRAND_RED },
          { icon: Target, label: 'ABM Strategy', color: BRAND_BLUE },
          { icon: BarChart3, label: 'Measurable ROI', color: BRAND_RED },
        ].map(({ icon: Icon, label, color }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.8 + i * 0.12 }}
            className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-mono tracking-wide"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: `1px solid ${color}22`,
              color: color,
            }}
          >
            <Icon size={12} />
            {label}
          </motion.div>
        ))}
      </div>

      {/* Bottom label */}
      <div
        className="absolute bottom-5 left-5 right-5 flex items-center gap-2"
      >
        <Zap size={14} style={{ color: BRAND_RED, opacity: 0.7 }} />
        <span
          className="text-xs tracking-widest uppercase font-mono"
          style={{ color: 'rgba(255,255,255,0.3)' }}
        >
          B2B Growth Engine. Built for Industrial Scale.
        </span>
      </div>

      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(5,10,20,0.55) 100%)',
        }}
      />
    </div>
  );
}

export default function HeroSection() {
  const heroRef = useRef(null);

  const heroImage = images.heroBackground;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: '#06090f' }}
    >
      {/* Background grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(6,106,171,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(6,106,171,0.05) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
        aria-hidden="true"
      />

      {/* Subtle radial vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 30% 50%, rgba(205,62,45,0.04) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Grain overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' opacity=\'1\'/%3E%3C/svg%3E")',
          backgroundRepeat: 'repeat',
          backgroundSize: '128px 128px',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 lg:px-10 py-24 lg:py-0 lg:min-h-screen flex items-center">
        <div className="w-full grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left: Copy */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col"
          >
            {/* Eyebrow */}
            <motion.div variants={itemVariants} className="mb-5">
              <span
                className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-semibold px-3 py-1.5 rounded-full"
                style={{
                  color: '#cd3e2d',
                  background: 'rgba(205,62,45,0.08)',
                  border: '1px solid rgba(205,62,45,0.2)',
                  fontFamily: 'Outfit, sans-serif',
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{ background: '#cd3e2d' }}
                />
                B2B Growth Partner for Engineering &amp; Manufacturing
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-display font-semibold leading-[1.04] tracking-[-0.02em]"
              style={{
                fontFamily: 'Urbanist, sans-serif',
                fontSize: 'clamp(2.75rem, 5.5vw, 5.5rem)',
                color: '#f0f4f8',
              }}
            >
              Build{' '}
              <span style={{ color: '#cd3e2d' }}>Predictable</span>
              <br />
              Growth. Not Just{' '}
              <span
                className="relative inline-block"
                style={{ color: '#cd3e2d' }}
              >
                Potential.
                <span
                  className="absolute bottom-1 left-0 w-full h-px"
                  style={{ background: 'rgba(205,62,45,0.4)' }}
                  aria-hidden="true"
                />
              </span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="mt-6 leading-relaxed max-w-[58ch]"
              style={{
                fontFamily: 'Figtree, sans-serif',
                fontSize: '1.0625rem',
                color: 'rgba(210,225,240,0.7)',
                lineHeight: '1.65',
              }}
            >
              Many businesses have potential. Few build predictable growth. MOTM partners with engineering and manufacturing companies to generate qualified B2B opportunities through strategy, execution, and omnichannel outreach.
            </motion.p>

            {/* Stats strip */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex items-center gap-6 flex-wrap"
            >
              {[
                { stat: '140+', label: 'Businesses Supported' },
                { stat: '100+', label: 'Engineers & Specialists' },
                { stat: '360°', label: 'Outreach Coverage' },
              ].map(({ stat, label }) => (
                <div key={stat} className="flex flex-col">
                  <span
                    className="font-display font-bold tabular-nums leading-none"
                    style={{
                      fontFamily: 'Urbanist, sans-serif',
                      fontSize: '1.5rem',
                      color: '#cd3e2d',
                    }}
                  >
                    {stat}
                  </span>
                  <span
                    className="mt-0.5 text-xs tracking-wide uppercase"
                    style={{
                      fontFamily: 'Figtree, sans-serif',
                      color: 'rgba(180,200,220,0.55)',
                      letterSpacing: '0.08em',
                    }}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* Divider */}
            <motion.div
              variants={itemVariants}
              className="mt-8 h-px w-16"
              style={{ background: 'rgba(205,62,45,0.25)' }}
              aria-hidden="true"
            />

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap gap-4 items-center"
            >
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 font-semibold text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent"
                style={{
                  fontFamily: 'Outfit, sans-serif',
                  fontSize: '0.9375rem',
                  background: '#cd3e2d',
                  boxShadow: '0 4px 24px rgba(205,62,45,0.28)',
                  focusRingColor: '#cd3e2d',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = '#b8351f';
                  e.currentTarget.style.boxShadow = '0 6px 32px rgba(205,62,45,0.38)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = '#cd3e2d';
                  e.currentTarget.style.boxShadow = '0 4px 24px rgba(205,62,45,0.28)';
                }}
              >
                Book Free Strategy Call
                <ArrowRight size={16} />
              </Link>

              <Link
                to="/work"
                className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2"
                style={{
                  fontFamily: 'Outfit, sans-serif',
                  fontSize: '0.9375rem',
                  color: '#cd3e2d',
                  border: '1px solid rgba(205,62,45,0.4)',
                  background: 'transparent',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(205,62,45,0.07)';
                  e.currentTarget.style.borderColor = 'rgba(205,62,45,0.7)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.borderColor = 'rgba(205,62,45,0.4)';
                }}
              >
                View Our Work
                <ArrowRight size={16} />
              </Link>
            </motion.div>

            {/* Trust chips */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap gap-2"
            >
              {['Proven', 'Transparent', 'Measurable Outcomes', 'Accountability'].map(chip => (
                <span
                  key={chip}
                  className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full"
                  style={{
                    fontFamily: 'Figtree, sans-serif',
                    color: 'rgba(150,180,210,0.7)',
                    background: 'rgba(6,106,171,0.07)',
                    border: '1px solid rgba(6,106,171,0.15)',
                  }}
                >
                  <span
                    className="w-1 h-1 rounded-full"
                    style={{ background: '#066aab', opacity: 0.7 }}
                    aria-hidden="true"
                  />
                  {chip}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Visual panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative hidden lg:block"
          >
            <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: '9/10' }}>
              {heroImage ? (
                <>
                  <img
                    src={heroImage}
                    alt="Industrial engineering and manufacturing growth"
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(135deg, rgba(5,9,18,0.5) 0%, rgba(205,62,45,0.1) 50%, rgba(5,9,18,0.3) 100%)',
                    }}
                    aria-hidden="true"
                  />
                </>
              ) : (
                <GeometricFallback />
              )}

              {/* Floating overlay card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.0 }}
                className="absolute bottom-6 left-6 right-6 rounded-xl px-5 py-4"
                style={{
                  background: 'rgba(6,9,15,0.85)',
                  border: '1px solid rgba(205,62,45,0.2)',
                  backdropFilter: 'blur(12px)',
                }}
              >
                <p
                  className="text-xs tracking-[0.15em] uppercase mb-1"
                  style={{
                    fontFamily: 'Outfit, sans-serif',
                    color: '#cd3e2d',
                  }}
                >
                  Our Approach
                </p>
                <p
                  className="text-sm leading-snug"
                  style={{
                    fontFamily: 'Figtree, sans-serif',
                    color: 'rgba(210,225,240,0.85)',
                  }}
                >
                  Strategy + Execution. Not just advice. An embedded growth engine for industrial B2B.
                </p>
              </motion.div>
            </div>

            {/* Decorative corner accent */}
            <div
              className="absolute -top-3 -right-3 w-24 h-24 rounded-full blur-2xl pointer-events-none"
              style={{ background: 'rgba(205,62,45,0.12)' }}
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-3 -left-3 w-20 h-20 rounded-full blur-2xl pointer-events-none"
              style={{ background: 'rgba(6,106,171,0.1)' }}
              aria-hidden="true"
            />
          </motion.div>

        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent, rgba(6,9,15,0.6))',
        }}
        aria-hidden="true"
      />
    </section>
  );
}