import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, ArrowUpRight, Linkedin, Twitter, Youtube } from 'lucide-react';

const BRAND_RED = '#cd3e2d';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Industries', to: '/industries' },
  { label: 'Work', to: '/work' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' },
];

const serviceLinks = [
  { label: 'B2B Lead Generation', to: '/services' },
  { label: 'Account-Based Marketing', to: '/services' },
  { label: 'Industrial Marketing & Visibility', to: '/services' },
  { label: 'Sales Strategy & Process Design', to: '/services' },
  { label: 'Omnichannel Outreach Execution', to: '/services' },
  { label: 'Sales Performance & Pipeline', to: '/services' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="relative bg-[#0a0a0a] text-white overflow-hidden"
      role="contentinfo"
      aria-label="Site footer"
    >
      {/* Subtle grid texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Top accent line */}
      <div className="relative h-px w-full" style={{ background: `linear-gradient(90deg, transparent, ${BRAND_RED}, transparent)` }} />

      <div className="relative max-w-[1280px] mx-auto px-6 lg:px-12 pt-20 pb-12">
        {/* Main columns grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10">

          {/* Column 1: Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-1"
          >
            {/* Logo */}
            <Link to="/" className="inline-block mb-5 group" aria-label="MOTM Technologies home">
              <span
                className="font-['Urbanist'] font-bold text-2xl tracking-[-0.02em]"
                style={{ color: BRAND_RED }}
              >
                MOTM
              </span>
              <span className="font-['Urbanist'] font-bold text-2xl tracking-[-0.02em] text-white ml-1">
                Technologies
              </span>
            </Link>

            {/* Tagline */}
            <p className="font-['Urbanist'] font-semibold text-sm tracking-[0.12em] uppercase text-[#cd3e2d] mb-4 leading-snug">
              Many Businesses Have Potential.<br />Few Build Predictable Growth.
            </p>

            {/* Short description */}
            <p className="font-['Figtree'] text-sm text-white/55 leading-relaxed mb-8 max-w-[30ch]">
              B2B growth partner for engineering and manufacturing companies. Strategy, execution, and omnichannel outreach that generates qualified opportunities.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {[
                { Icon: Linkedin, label: 'LinkedIn' },
                { Icon: Twitter, label: 'Twitter' },
                { Icon: Youtube, label: 'YouTube' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-white/40 transition-all duration-200 hover:border-[#cd3e2d]/50 hover:text-[#cd3e2d] hover:bg-[#cd3e2d]/08"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Column 2: Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="font-['Urbanist'] text-xs font-semibold tracking-[0.18em] uppercase text-white/35 mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="font-['Figtree'] text-sm text-white/60 hover:text-[#cd3e2d] transition-colors duration-200 flex items-center gap-1.5 group"
                  >
                    <span
                      className="w-1 h-1 rounded-full bg-[#cd3e2d] opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex-shrink-0"
                      aria-hidden="true"
                    />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3: Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="font-['Urbanist'] text-xs font-semibold tracking-[0.18em] uppercase text-white/35 mb-6">
              Services
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="font-['Figtree'] text-sm text-white/60 hover:text-[#cd3e2d] transition-colors duration-200 flex items-center gap-1.5 group"
                  >
                    <span
                      className="w-1 h-1 rounded-full bg-[#cd3e2d] opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex-shrink-0"
                      aria-hidden="true"
                    />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4: Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="font-['Urbanist'] text-xs font-semibold tracking-[0.18em] uppercase text-white/35 mb-6">
              Contact
            </h3>

            <ul className="space-y-5">
              {/* Address */}
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: BRAND_RED }} aria-hidden="true" />
                <address className="font-['Figtree'] text-sm text-white/55 not-italic leading-relaxed">
                  Beside Mahindra Showroom, First Floor,<br />
                  Reality Warehousing Pvt Ltd,<br />
                  Gat No.-1337/1, Pune-Nagar Road,<br />
                  Wagholi, Pune-412207.
                </address>
              </li>

              {/* CTA email */}
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 flex-shrink-0" style={{ color: BRAND_RED }} aria-hidden="true" />
                <a
                  href="mailto:hello@motmtechnologies.com"
                  className="font-['Figtree'] text-sm text-white/60 hover:text-[#cd3e2d] transition-colors duration-200"
                >
                  hello@motmtechnologies.com
                </a>
              </li>

              {/* Phone */}
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 flex-shrink-0" style={{ color: BRAND_RED }} aria-hidden="true" />
                <a
                  href="tel:+919999999999"
                  className="font-['Figtree'] text-sm text-white/60 hover:text-[#cd3e2d] transition-colors duration-200"
                >
                  +91 99999 99999
                </a>
              </li>
            </ul>

            {/* CTA */}
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 mt-8 px-5 py-3 rounded-xl text-sm font-['Urbanist'] font-semibold text-white transition-all duration-200 hover:brightness-110 group"
              style={{ backgroundColor: BRAND_RED }}
            >
              Book Strategy Call
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="mt-16 mb-8 h-px bg-white/8" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-['Figtree'] text-xs text-white/35 tabular-nums">
            &copy; {currentYear} MOTM Technologies. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link
              to="/contact"
              className="font-['Figtree'] text-xs text-white/35 hover:text-[#cd3e2d] transition-colors duration-200"
            >
              Privacy Policy
            </Link>
            <Link
              to="/contact"
              className="font-['Figtree'] text-xs text-white/35 hover:text-[#cd3e2d] transition-colors duration-200"
            >
              Terms of Use
            </Link>
            <span className="font-['Figtree'] text-xs text-white/20 tracking-[0.12em] uppercase">
              Pune, India
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}