import { motion } from 'framer-motion';
import {
  Target,
  Cog,
  Users,
  BarChart3,
  Globe,
  Eye,
  Award,
  Wrench,
  Zap,
  TrendingUp,
  CheckCircle,
  Star,
  Layers,
  MessageSquare,
  Phone,
  Mail,
  Linkedin,
  ArrowRight,
  Shield,
  Cpu,
} from 'lucide-react';

const iconMap = {
  Target,
  Cog,
  Users,
  BarChart3,
  Globe,
  Eye,
  Award,
  Wrench,
  Zap,
  TrendingUp,
  CheckCircle,
  Star,
  Layers,
  MessageSquare,
  Phone,
  Mail,
  Linkedin,
  ArrowRight,
  Shield,
  Cpu,
};

export default function DifferentiatorCard({ icon, title, description, index = 0 }) {
  const IconComponent = iconMap[icon] || CheckCircle;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group relative bg-white rounded-2xl border border-slate-200 p-8 hover:border-t-4 hover:border-t-[#cd3e2d] hover:shadow-md transition-all duration-300 overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-0 group-hover:h-1 bg-[#cd3e2d] transition-all duration-300 rounded-t-2xl" />

      <div className="flex items-start gap-5">
        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#cd3e2d]/10 flex items-center justify-center group-hover:bg-[#cd3e2d]/15 transition-colors duration-300">
          <IconComponent className="h-6 w-6 text-[#cd3e2d]" strokeWidth={1.75} />
        </div>

        <div className="flex-1 min-w-0">
          <h3
            className="text-lg font-semibold text-[#0d1117] leading-snug mb-2"
            style={{ fontFamily: "'Urbanist', sans-serif", letterSpacing: '-0.01em' }}
          >
            {title}
          </h3>
          <p
            className="text-[15px] text-slate-500 leading-relaxed"
            style={{ fontFamily: "'Figtree', sans-serif" }}
          >
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}