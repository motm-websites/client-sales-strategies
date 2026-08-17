import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, TrendingUp } from 'lucide-react';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Industries', to: '/industries' },
  { label: 'Work', to: '/work' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={[
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-white shadow-[0_1px_0_0_rgba(0,0,0,0.08)] backdrop-blur-sm'
            : 'bg-transparent',
        ].join(' ')}
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">

            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2 group flex-shrink-0"
              aria-label="MOTM Technologies — Home"
            >
              <span
                className={[
                  'flex items-center justify-center w-8 h-8 rounded-lg transition-colors duration-300',
                  scrolled ? 'bg-primary' : 'bg-primary',
                ].join(' ')}
              >
                <TrendingUp className="w-4 h-4 text-white" strokeWidth={2.5} />
              </span>
              <span
                className={[
                  'font-urbanist font-bold text-xl tracking-tight transition-colors duration-300',
                  scrolled ? 'text-neutral-900' : 'text-white',
                ].join(' ')}
              >
                MOTM
                <span className="text-primary">.</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    [
                      'relative px-3 py-2 font-urbanist text-sm font-medium tracking-wide transition-colors duration-200 rounded-md group',
                      isActive
                        ? scrolled
                          ? 'text-primary'
                          : 'text-white'
                        : scrolled
                          ? 'text-neutral-600 hover:text-neutral-900'
                          : 'text-white/80 hover:text-white',
                    ].join(' ')
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-underline"
                          className="absolute bottom-0 left-3 right-3 h-[2px] bg-primary rounded-full"
                          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center">
              <Link
                to="/contact"
                className="font-urbanist font-semibold text-sm px-5 py-2.5 rounded-lg bg-primary text-white hover:bg-accent transition-colors duration-200 shadow-sm"
              >
                Book Strategy Call
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className={[
                'lg:hidden p-2 rounded-lg transition-colors duration-200',
                scrolled
                  ? 'text-neutral-700 hover:bg-neutral-100'
                  : 'text-white hover:bg-white/10',
              ].join(' ')}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen
                ? <X className="w-5 h-5" />
                : <Menu className="w-5 h-5" />
              }
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] lg:hidden"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />

            {/* Drawer */}
            <motion.div
              key="drawer"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-0 left-0 right-0 z-50 bg-white shadow-xl lg:hidden"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-6 h-16 border-b border-neutral-100">
                <Link
                  to="/"
                  className="flex items-center gap-2"
                  aria-label="MOTM Technologies — Home"
                >
                  <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary">
                    <TrendingUp className="w-4 h-4 text-white" strokeWidth={2.5} />
                  </span>
                  <span className="font-urbanist font-bold text-xl tracking-tight text-neutral-900">
                    MOTM<span className="text-primary">.</span>
                  </span>
                </Link>
                <button
                  className="p-2 rounded-lg text-neutral-600 hover:bg-neutral-100 transition-colors"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer nav */}
              <nav className="px-4 py-4" aria-label="Mobile navigation">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.2 }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      className={({ isActive }) =>
                        [
                          'flex items-center justify-between px-4 py-3 rounded-lg font-urbanist font-medium text-base transition-colors duration-150',
                          isActive
                            ? 'text-primary bg-primary/5'
                            : 'text-neutral-700 hover:text-neutral-900 hover:bg-neutral-50',
                        ].join(' ')
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span>{link.label}</span>
                          {isActive && (
                            <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                          )}
                        </>
                      )}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              {/* Drawer CTA */}
              <div className="px-4 pb-6 pt-2 border-t border-neutral-100 mt-2">
                <Link
                  to="/contact"
                  className="block w-full text-center font-urbanist font-semibold text-sm px-5 py-3 rounded-lg bg-primary text-white hover:bg-accent transition-colors duration-200 shadow-sm"
                >
                  Book Strategy Call
                </Link>
                <p className="mt-3 text-center text-xs text-neutral-400 font-urbanist">
                  Free. No commitment required.
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}