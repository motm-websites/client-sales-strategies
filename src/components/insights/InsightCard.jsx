import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, TrendingUp, Target, Users, BarChart2, Megaphone, Lightbulb, Layers, Zap } from 'lucide-react'

const iconMap = {
  BookOpen,
  TrendingUp,
  Target,
  Users,
  BarChart2,
  Megaphone,
  Lightbulb,
  Layers,
  Zap,
}

export default function InsightCard({ post, index }) {
  const IconComponent = iconMap[post.icon] || BookOpen

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group relative flex flex-col rounded-2xl border border-[#1e2a3a] bg-[#0d1117] overflow-hidden hover:border-l-4 hover:border-l-[#066aab] hover:border-[#066aab]/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#066aab]/10"
    >
      <div className="flex flex-col flex-1 p-7">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-[#cd3e2d]/10 border border-[#cd3e2d]/20 shrink-0">
            <IconComponent className="w-5 h-5 text-[#cd3e2d]" />
          </div>
          <span
            className="inline-block px-3 py-1 rounded-full text-[10px] tracking-[0.15em] uppercase font-semibold text-white shrink-0"
            style={{ fontFamily: 'Outfit, sans-serif', backgroundColor: '#cd3e2d' }}
          >
            {post.category}
          </span>
        </div>

        <h3
          className="text-lg font-semibold text-white leading-snug mb-3 group-hover:text-[#cd3e2d] transition-colors duration-200"
          style={{ fontFamily: 'Urbanist, sans-serif', fontWeight: 600 }}
        >
          {post.title}
        </h3>

        <p
          className="text-[#9ca3af] text-sm leading-relaxed flex-1 mb-6"
          style={{ fontFamily: 'Figtree, sans-serif' }}
        >
          {post.excerpt}
        </p>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#1e2a3a]">
          <div
            className="flex items-center gap-3 text-[#4a4a55]"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            <span className="text-[11px] tracking-wide">{post.date}</span>
            <span className="w-1 h-1 rounded-full bg-[#4a4a55]" />
            <span className="text-[11px] tracking-wide">{post.readTime}</span>
          </div>

          <Link
            to={`/insights/${post.slug}`}
            className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.1em] uppercase text-[#066aab] hover:text-[#cd3e2d] transition-colors duration-200 group/link"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            Read Article
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  )
}