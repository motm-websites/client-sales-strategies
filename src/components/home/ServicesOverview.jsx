import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Target,
  Radio,
  BarChart2,
  Users,
  Eye,
  ArrowRight,
  TrendingUp,
  Megaphone,
} from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'
import { images } from '../../data/images'
import { services } from '../../data/services'

const iconMap = {
  Target,
  Radio,
  BarChart2,
  Users,
  Eye,
  TrendingUp,
  Megaphone,
}

const fallbackServices = [
  {
    id: 'b2b-lead-generation',
    icon: 'Target',
    title: 'B2B Lead Generation',
    description:
      'Structured outreach campaigns that identify and engage the right decision-makers at high-value industrial accounts.',
  },
  {
    id: 'account-based-marketing',
    icon: 'Users',
    title: 'Account-Based Marketing',
    description:
      'Precision ABM targeting specific companies and contacts rather than broad volume-led approaches that dilute quality.',
  },
  {
    id: 'omnichannel-outreach',
    icon: 'Radio',
    title: 'Omnichannel Outreach',
    description:
      'Coordinated engagement across calling, email, LinkedIn, WhatsApp, and direct visits for consistent pipeline flow.',
  },
  {
    id: 'industrial-marketing',
    icon: 'Megaphone',
    title: 'Industrial Marketing',
    description:
      'Build market visibility so the right customers find and trust your business before you even reach out.',
  },
  {
    id: 'sales-strategy',
    icon: 'TrendingUp',
    title: 'Sales Strategy',
    description:
      'Define a clear, structured sales approach tailored to engineering and manufacturing B2B environments.',
  },
  {
    id: 'pipeline-performance',
    icon: 'BarChart2',
    title: 'Pipeline Performance',
    description:
      'Track conversions, strengthen follow-up discipline, and build a predictable, measurable growth pipeline.',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.52,
      delay: i * 0.08,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
}

export default function ServicesOverview() {
  let displayServices = []

  try {
    if (Array.isArray(services) && services.length > 0) {
      displayServices = services.slice(0, 6)
    } else {
      displayServices = fallbackServices
    }
  } catch {
    displayServices = fallbackServices
  }

  if (displayServices.length < 6) {
    displayServices = fallbackServices
  }

  return (
    <section
      className="py-[120px] md:py-[160px] bg-white"
      aria-labelledby="services-overview-heading"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <SectionHeader
          eyebrow="What We Do"
          heading="Services Built for Industrial B2B Growth"
          subheading="Every service is designed for execution, not theory. MOTM works as an embedded growth partner, combining strategy and hands-on outreach to generate real, qualified opportunities."
          align="center"
        />

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayServices.map((service, index) => {
            const iconKey = service.icon || 'Target'
            const IconComponent = iconMap[iconKey] || Target
            const imageKey = service.imageKey || null
            const imageUrl = imageKey && images[imageKey] ? images[imageKey] : null

            return (
              <motion.div
                key={service.id || index}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                variants={cardVariants}
              >
                <Link
                  to="/services"
                  className="group block h-full rounded-2xl border border-[#e2e2e5] bg-white p-8 hover:border-[#cd3e2d] hover:shadow-lg transition-all duration-300 relative overflow-hidden focus:outline-none focus:ring-2 focus:ring-[#cd3e2d] focus:ring-offset-2"
                  aria-label={`Learn more about ${service.title}`}
                >
                  {/* Brand red top border accent on hover */}
                  <span
                    className="absolute inset-x-0 top-0 h-[3px] bg-[#cd3e2d] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-t-2xl"
                    aria-hidden="true"
                  />

                  {/* Card lift shadow accent */}
                  <div className="transition-transform duration-300 group-hover:-translate-y-1">
                    {/* Image or fallback */}
                    {imageUrl ? (
                      <div className="mb-6 rounded-xl overflow-hidden h-36">
                        <img
                          src={imageUrl}
                          alt={service.title}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#cd3e2d]/10 border border-[#cd3e2d]/20">
                        <IconComponent
                          className="h-6 w-6 text-[#cd3e2d]"
                          aria-hidden="true"
                        />
                      </div>
                    )}

                    <h3
                      className="font-display font-semibold text-xl text-[#0d1117] leading-snug tracking-[-0.01em]"
                      style={{ fontFamily: 'Urbanist, sans-serif' }}
                    >
                      {service.title}
                    </h3>

                    <p
                      className="mt-3 text-[#4b5260] leading-relaxed text-[15px]"
                      style={{ fontFamily: 'Figtree, sans-serif' }}
                    >
                      {service.description || service.shortDescription || ''}
                    </p>

                    <span
                      className="mt-6 inline-flex items-center gap-1.5 text-[#cd3e2d] font-medium text-sm group-hover:gap-2.5 transition-all duration-200"
                      style={{ fontFamily: 'Outfit, sans-serif' }}
                      aria-hidden="true"
                    >
                      Learn More
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>

        {/* Footer CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 flex justify-center"
        >
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-xl bg-[#cd3e2d] px-7 py-3.5 text-white font-medium text-[15px] hover:bg-[#b8351f] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#cd3e2d] focus:ring-offset-2"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            Explore All Services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}