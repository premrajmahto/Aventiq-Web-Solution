import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from 'lucide-react';
import BrandLogo from './BrandLogo';

const QUICK_LINKS = [
  { label: 'Home', target: 'hero', path: '/' },
  { label: 'About Us', target: 'about', path: '/#about' },
  { label: 'Portfolio', target: 'portfolio', path: '/#portfolio' },
  { label: 'Pricing', target: 'pricing', path: '/#pricing' },
  { label: 'Insights & Blog', target: null, path: '/blog' },
  { label: 'Contact', target: 'contact', path: '/#contact' },
];

const SERVICE_LINKS = [
  'Website Development',
  'Digital Marketing',
  'SEO Optimization',
  'Social Media Marketing',
  'Meta & Google Ads',
  'Graphic Design & Branding',
];

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLink = (e, target, path) => {
    if (path === '/blog') return;
    e.preventDefault();
    const doScroll = () => {
      if (target === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(target);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 82;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    };
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(doScroll, 120);
    } else {
      doScroll();
    }
  };

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#060912]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#4563FF]/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
              Aventiq is a creative web engineering and performance marketing agency helping
              forward-thinking businesses transform ambitious ideas into scalable digital growth.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {[
                { Icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/aventiqwebsolution/' },
                { Icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
                { Icon: Twitter, label: 'X / Twitter', href: 'https://x.com' },
                { Icon: Facebook, label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61593654046189' },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#A1A1AA] transition hover:border-[#4563FF]/50 hover:bg-[#4563FF]/15 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.path}
                    onClick={(e) => handleLink(e, item.target, item.path)}
                    className="group inline-flex items-center gap-1 text-sm text-[#A1A1AA] transition hover:text-white"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 text-[#22D3EE]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {SERVICE_LINKS.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    onClick={(e) => handleLink(e, 'services', '/#services')}
                    className="text-sm text-[#A1A1AA] transition hover:text-[#22D3EE]"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Get in Touch
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-[#A1A1AA]">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
                <a
                  href="mailto:hello@aventiq.studio"
                  className="transition hover:text-white"
                >
                  info@aventiq.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#4563FF]" />
                <a href="tel:+918239988743" className="transition hover:text-white">
                  +19 (823) 998-8743
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A855F7]" />
                <span>
                  Road No. 6 , Haider Ali , Kokar , Ranchi
                  <br />
                  Jhrkahnd , India
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-[#A1A1AA] sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Aventiq Web Soltion. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href="#faq"
              onClick={(e) => handleLink(e, 'faq', '/#faq')}
              className="transition hover:text-white"
            >
              FAQ
            </a>
            <a
              href="#contact"
              onClick={(e) => handleLink(e, 'contact', '/#contact')}
              className="transition hover:text-white"
            >
              Start a Project
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
