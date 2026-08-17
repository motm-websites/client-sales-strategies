import { motion } from 'framer-motion'
import { Phone, Mail, Linkedin, MessageCircle, MapPin } from 'lucide-react'

const channels = [
  {
    id: 'calling',
    label: 'Calling',
    icon: Phone,
    accent: '#cd3e2d',
  },
  {
    id: 'email',
    label: 'Email',
    icon: Mail,
    accent: '#066aab',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    icon: Linkedin,
    accent: '#cd3e2d',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    icon: MessageCircle,
    accent: '#066aab',
  },
  {
    id: 'direct-visits',
    label: 'Direct Visits',
    icon: MapPin,
    accent: '#cd3e2d',
  },
]

export default function ChannelStrip({ className = '' }) {
  return (
    <div className={`w-full ${className}`}>
      <p
        className="mb-4 text-xs tracking-[0.18em] uppercase text-gray-400"
        style={{ fontFamily: 'Outfit, sans-serif' }}
      >
        360° Outreach Channels
      </p>
      <div className="flex flex-wrap gap-3">
        {channels.map((channel, index) => {
          const Icon = channel.icon
          return (
            <motion.div
              key={channel.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -2, scale: 1.03 }}
              className="flex items-center gap-2 rounded-full border px-4 py-2 transition-colors duration-200"
              style={{
                borderColor: `${channel.accent}33`,
                backgroundColor: `${channel.accent}0d`,
              }}
            >
              <Icon
                className="h-4 w-4 flex-shrink-0"
                style={{ color: channel.accent }}
                aria-hidden="true"
              />
              <span
                className="text-sm font-medium text-gray-100"
                style={{ fontFamily: 'Outfit, sans-serif', letterSpacing: '0.01em' }}
              >
                {channel.label}
              </span>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}