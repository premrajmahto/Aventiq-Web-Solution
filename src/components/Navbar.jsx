import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';

const NAV_LINKS = [
  { label: 'Home', target: 'hero', path: '/' },
  { label: 'About', target: 'about', path: '/#about' },
  { label: 'Services', target: 'services', path: '/#services' },
  { label: 'Portfolio', target: 'portfolio', path: '/#portfolio' },
  { label: 'Pricing', target: 'pricing', path: '/#pricing' },
  { label: 'Blog', target: null, path: '/blog' },
  { label: 'Contact', target: 'contact', path: '/#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      if (location.pathname === '/blog') return;

      const sectionIds = ['hero', 'about', 'services', 'portfolio', 'pricing', 'contact'];
      const offset = 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.getBoundingClientRect().top <= offset) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleNavClick = (e, item) => {
    if (item.path === '/blog') {
      setMobileOpen(false);
      return;
    }

    e.preventDefault();
    setMobileOpen(false);

    const scrollToEl = () => {
      if (item.target === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(item.target);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 82;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    };

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(scrollToEl, 120);
    } else {
      scrollToEl();
    }
  };

  const isLinkActive = (item) => {
    if (location.pathname === '/blog') {
      return item.path === '/blog';
    }
    return item.target === activeSection;
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/[0.08] bg-[#080B16]/80 py-3.5 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={(e) => handleNavClick(e, NAV_LINKS[0])}
          aria-label="Aventiq Home"
          className="focus:outline-none"
        >
          <BrandLogo />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-1.5 backdrop-blur-md lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const active = isLinkActive(item);
            return (
              <Link
                key={item.label}
                to={item.path}
                onClick={(e) => handleNavClick(e, item)}
                className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  active ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-white/[0.09] border border-white/10"
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={(e) =>
              handleNavClick(e, { label: 'Contact', target: 'contact', path: '/#contact' })
            }
            className="btn-primary-glow hidden items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold text-white sm:inline-flex"
          >
            Let&apos;s Talk
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition hover:border-white/25 lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className="overflow-hidden border-b border-white/10 bg-[#080B16]/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-5 sm:px-6">
              {NAV_LINKS.map((item) => {
                const active = isLinkActive(item);
                return (
                  <Link
                    key={item.label}
                    to={item.path}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition ${
                      active
                        ? 'bg-[#4563FF]/15 text-white border border-[#4563FF]/35'
                        : 'text-[#A1A1AA] hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" />}
                  </Link>
                );
              })}

              <a
                href="#contact"
                onClick={(e) =>
                  handleNavClick(e, { label: 'Contact', target: 'contact', path: '/#contact' })
                }
                className="btn-primary-glow mt-3 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-white"
              >
                Let&apos;s Talk
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
