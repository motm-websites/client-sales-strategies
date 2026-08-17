import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, ArrowRight, Building2, Clock } from 'lucide-react';
import LeadForm from '../components/lead/LeadForm';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay },
  }),
};

export default function Contact() {
  useEffect(() => {
    document.title = 'Contact MOTM Technologies | Reach Out & Connect';
  }, []);

  return (
    <main className="bg-[#0d1117] min-h-screen">
      {/* Page Hero */}
      <section className="pt-32 pb-16 px-6 border-b border-white/5 relative overflow-hidden">
        {/* Faint grid texture */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(205,62,45,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(205,62,45,0.6) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.span
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="inline-block text-xs tracking-[0.2em] uppercase text-[#cd3e2d] font-medium mb-4"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            Reach Out &amp; Connect
          </motion.span>
          <motion.h1
            custom={0.08}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-[clamp(2.8rem,5.5vw,5rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-white"
            style={{ fontFamily: 'Urbanist, sans-serif' }}
          >
            Let's Build Your
            <br />
            <span className="text-[#cd3e2d]">Predictable Pipeline</span>
          </motion.h1>
          <motion.p
            custom={0.16}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-6 text-[#9ca3af] text-lg leading-relaxed max-w-[58ch]"
            style={{ fontFamily: 'Figtree, sans-serif' }}
          >
            Book your free strategy call today and grow your sales pipeline. Our team is ready to
            understand your business and define the right growth direction.
          </motion.p>
        </div>
      </section>

      {/* Main Content: Left Info + Right Form */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-[1fr_1.1fr] gap-16 items-start">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            >
              <h2
                className="text-3xl font-semibold text-white mb-3 tracking-[-0.01em]"
                style={{ fontFamily: 'Urbanist, sans-serif' }}
              >
                Need to do Business with us?
              </h2>
              <p
                className="text-[#9ca3af] leading-relaxed mb-10 max-w-[50ch]"
                style={{ fontFamily: 'Figtree, sans-serif' }}
              >
                We work with engineering and manufacturing companies to generate qualified B2B leads,
                strengthen sales processes, and build sustainable, measurable growth. Fill in the
                form and we will get back to you promptly.
              </p>

              {/* Contact Cards */}
              <div className="space-y-4">
                {/* Address */}
                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6 flex gap-4 hover:border-[#cd3e2d]/30 transition-colors duration-300">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#cd3e2d]/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-[#cd3e2d]" />
                  </div>
                  <div>
                    <p
                      className="text-xs tracking-[0.15em] uppercase text-[#4a4a55] mb-1"
                      style={{ fontFamily: 'Outfit, sans-serif' }}
                    >
                      Office Address
                    </p>
                    <p
                      className="text-[#e2e2e5] text-sm leading-relaxed"
                      style={{ fontFamily: 'Figtree, sans-serif' }}
                    >
                      Beside Mahindra Showroom, First Floor,
                      <br />
                      Reality Warehousing Pvt Ltd,
                      <br />
                      Gat No.-1337/1, Pune-Nagar Road,
                      <br />
                      Wagholi, Pune - 412207
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6 flex gap-4 hover:border-[#066aab]/30 transition-colors duration-300">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#066aab]/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-[#066aab]" />
                  </div>
                  <div>
                    <p
                      className="text-xs tracking-[0.15em] uppercase text-[#4a4a55] mb-1"
                      style={{ fontFamily: 'Outfit, sans-serif' }}
                    >
                      Email Us
                    </p>
                    <a
                      href="mailto:info@motmtechnologies.com"
                      className="text-[#e2e2e5] text-sm hover:text-[#066aab] transition-colors"
                      style={{ fontFamily: 'Figtree, sans-serif' }}
                    >
                      info@motmtechnologies.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6 flex gap-4 hover:border-[#cd3e2d]/30 transition-colors duration-300">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#cd3e2d]/10 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-[#cd3e2d]" />
                  </div>
                  <div>
                    <p
                      className="text-xs tracking-[0.15em] uppercase text-[#4a4a55] mb-1"
                      style={{ fontFamily: 'Outfit, sans-serif' }}
                    >
                      Call Us
                    </p>
                    <a
                      href="tel:+919999999999"
                      className="text-[#e2e2e5] text-sm hover:text-[#cd3e2d] transition-colors"
                      style={{ fontFamily: 'Figtree, sans-serif' }}
                    >
                      +91 99999 99999
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6 flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-white/[0.05] flex items-center justify-center">
                    <Clock className="w-5 h-5 text-[#9ca3af]" />
                  </div>
                  <div>
                    <p
                      className="text-xs tracking-[0.15em] uppercase text-[#4a4a55] mb-1"
                      style={{ fontFamily: 'Outfit, sans-serif' }}
                    >
                      Business Hours
                    </p>
                    <p
                      className="text-[#e2e2e5] text-sm"
                      style={{ fontFamily: 'Figtree, sans-serif' }}
                    >
                      Monday to Saturday, 9:00 AM to 6:30 PM IST
                    </p>
                  </div>
                </div>
              </div>

              {/* Proof strip */}
              <div className="mt-10 pt-8 border-t border-white/[0.06]">
                <div className="flex gap-8">
                  <div>
                    <p
                      className="text-3xl font-bold text-white tabular-nums"
                      style={{ fontFamily: 'Urbanist, sans-serif' }}
                    >
                      140+
                    </p>
                    <p
                      className="text-xs tracking-[0.12em] uppercase text-[#4a4a55] mt-1"
                      style={{ fontFamily: 'Outfit, sans-serif' }}
                    >
                      Businesses Supported
                    </p>
                  </div>
                  <div className="w-px bg-white/[0.07]" />
                  <div>
                    <p
                      className="text-3xl font-bold text-white tabular-nums"
                      style={{ fontFamily: 'Urbanist, sans-serif' }}
                    >
                      100+
                    </p>
                    <p
                      className="text-xs tracking-[0.12em] uppercase text-[#4a4a55] mt-1"
                      style={{ fontFamily: 'Outfit, sans-serif' }}
                    >
                      Engineers &amp; Specialists
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: LeadForm */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.22 }}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-8 lg:p-10"
            >
              <p
                className="text-xs tracking-[0.2em] uppercase text-[#cd3e2d] font-medium mb-3"
                style={{ fontFamily: 'Outfit, sans-serif' }}
              >
                Free Strategy Call
              </p>
              <h3
                className="text-2xl font-semibold text-white mb-2 tracking-[-0.01em]"
                style={{ fontFamily: 'Urbanist, sans-serif' }}
              >
                Book Your Discovery Session
              </h3>
              <p
                className="text-[#9ca3af] text-sm leading-relaxed mb-8"
                style={{ fontFamily: 'Figtree, sans-serif' }}
              >
                Share your details and we will reach out within one business day to understand your
                current sales situation and explore how MOTM can accelerate your pipeline.
              </p>
              <LeadForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Embed Placeholder */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p
              className="text-xs tracking-[0.2em] uppercase text-[#4a4a55] mb-4"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Find Us
            </p>
            <div className="relative w-full h-[380px] rounded-2xl overflow-hidden border border-white/[0.07]">
              {/* Fallback gradient map panel */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(135deg, #0d1117 0%, #111827 40%, #0f1c2e 70%, #0d1117 100%)',
                }}
              />
              {/* Faint grid lines mimicking a map grid */}
              <div
                className="absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(6,106,171,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(6,106,171,0.8) 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                }}
              />
              {/* Decorative roads */}
              <svg
                className="absolute inset-0 w-full h-full opacity-10"
                viewBox="0 0 800 380"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <line x1="0" y1="190" x2="800" y2="190" stroke="#066aab" strokeWidth="3" />
                <line x1="0" y1="130" x2="800" y2="260" stroke="#066aab" strokeWidth="1.5" />
                <line x1="200" y1="0" x2="300" y2="380" stroke="#066aab" strokeWidth="1.5" />
                <line x1="500" y1="0" x2="600" y2="380" stroke="#066aab" strokeWidth="1.5" />
                <circle cx="400" cy="190" r="12" fill="#cd3e2d" opacity="0.9" />
                <circle cx="400" cy="190" r="24" stroke="#cd3e2d" strokeWidth="1.5" opacity="0.3" />
                <circle cx="400" cy="190" r="40" stroke="#cd3e2d" strokeWidth="1" opacity="0.15" />
              </svg>

              {/* Center pin label */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#cd3e2d] flex items-center justify-center shadow-lg shadow-[#cd3e2d]/30">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div className="text-center">
                  <p
                    className="text-white font-semibold text-base"
                    style={{ fontFamily: 'Urbanist, sans-serif' }}
                  >
                    MOTM Technologies
                  </p>
                  <p
                    className="text-[#9ca3af] text-sm mt-1"
                    style={{ fontFamily: 'Figtree, sans-serif' }}
                  >
                    Wagholi, Pune - 412207
                  </p>
                </div>
                <a
                  href="https://maps.google.com/?q=Wagholi,Pune,412207"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#066aab] hover:text-[#cd3e2d] transition-colors uppercase tracking-[0.12em]"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  Open in Google Maps
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bottom CTA strip */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-[#cd3e2d]/20 bg-gradient-to-br from-[#cd3e2d]/10 to-[#066aab]/5 p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#cd3e2d]/10 border border-[#cd3e2d]/20 flex items-center justify-center">
                <Building2 className="w-6 h-6 text-[#cd3e2d]" />
              </div>
              <div>
                <h4
                  className="text-xl font-semibold text-white tracking-[-0.01em]"
                  style={{ fontFamily: 'Urbanist, sans-serif' }}
                >
                  140+ businesses have grown with MOTM.
                </h4>
                <p
                  className="text-[#9ca3af] text-sm mt-1 max-w-[50ch]"
                  style={{ fontFamily: 'Figtree, sans-serif' }}
                >
                  Engineering and manufacturing companies across India trust MOTM for transparent,
                  accountable B2B growth execution.
                </p>
              </div>
            </div>
            <a
              href="/work"
              className="flex-shrink-0 inline-flex items-center gap-2 rounded-xl bg-[#cd3e2d] hover:bg-[#d90a2c] text-white text-sm font-medium px-6 py-3 transition-colors duration-200"
              style={{ fontFamily: 'Figtree, sans-serif' }}
            >
              View Case Studies
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}