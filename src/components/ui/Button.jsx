import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const variantClasses = {
  primary: 'bg-[#cd3e2d] hover:bg-[#b8351f] text-white border border-transparent',
  secondary: 'bg-[#066aab] hover:bg-[#055490] text-white border border-transparent',
  outline: 'bg-transparent hover:bg-[#cd3e2d]/8 text-[#cd3e2d] border border-[#cd3e2d]',
  ghost: 'bg-transparent hover:bg-white/8 text-current border border-transparent',
}

const sizeClasses = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  children,
  className = '',
  disabled = false,
  type = 'button',
  external = false,
  ...rest
}) {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-colors duration-200 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cd3e2d] focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none'

  const combined = [base, variantClasses[variant] ?? variantClasses.primary, sizeClasses[size] ?? sizeClasses.md, className].join(' ')

  const motionProps = {
    whileTap: disabled ? {} : { scale: 0.97 },
    whileHover: disabled ? {} : { scale: 1.02 },
    transition: { duration: 0.15, ease: [0.16, 1, 0.3, 1] },
  }

  if (href) {
    if (external || href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel')) {
      return (
        <motion.a
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          className={combined}
          style={{ fontFamily: "'Outfit', sans-serif" }}
          {...motionProps}
          {...rest}
        >
          {children}
        </motion.a>
      )
    }

    return (
      <motion.div className="inline-flex" {...motionProps}>
        <Link
          to={href}
          className={combined}
          style={{ fontFamily: "'Outfit', sans-serif" }}
          {...rest}
        >
          {children}
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combined}
      style={{ fontFamily: "'Outfit', sans-serif" }}
      {...motionProps}
      {...rest}
    >
      {children}
    </motion.button>
  )
}