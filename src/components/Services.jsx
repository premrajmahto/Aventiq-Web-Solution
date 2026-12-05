import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Code2,
  Megaphone,
  Palette,
  SearchCheck,
  Share2,
  Target,
} from 'lucide-react';
import SectionHeader from './SectionHeader';

const SERVICES = [
  {
    id: 'Website Development',
    title: 'Website Development',
    icon: Code2,
    accent: 'text-[#22D3EE] bg-[#22D3EE]/12 border-[#22D3EE]/25',
    glow: 'group-hover:shadow-[0_20px_50px_-15px_rgba(34,211,238,0.22)]',
    description:
      'High-converting, responsive digital products engineered for performance, accessibility, and effortless scalability.',
    items: [
      'Business Websites',
      'Portfolio Websites',
      'E-commerce Websites',
      'Landing Pages',
      'Custom Web Applications',
    ],
  },
  {
    id: 'Digital Marketing',
    title: 'Digital Marketing',
    icon: Megaphone,
    accent: 'text-[#4563FF] bg-[#4563FF]/15 border-[#4563FF]/30',
    glow: 'group-hover:shadow-[0_20px_50px_-15px_rgba(69,99,255,0.28)]',
    description:
      'Data-backed omnichannel growth engines built to amplify brand authority and capture qualified demand.',
    items: [
      'Digital Marketing Strategy',
      'Online Brand Promotion',
      'Lead Generation',
      'Marketing Campaigns',
    ],
  },
  {
    id: 'SEO Optimization',
    title: 'SEO Optimization',
    icon: SearchCheck,
    accent: 'text-[#A855F7] bg-[#A855F7]/15 border-[#A855F7]/30',
    glow: 'group-hover:shadow-[0_20px_50px_-15px_rgba(168,85,247,0.25)]',
    description:
      'Search architectures designed to climb competitive rankings, capture high-intent organic traffic, and compound ROI.',
    items: [
      'On-page SEO',
      'Technical SEO',
      'Local SEO',
      'Keyword Research',
    ],
  },
  {
    id: 'Social Media Marketing',
    title: 'Social Media Marketing',
    icon: Share2,
    accent: 'text-[#22D3EE] bg-[#22D3EE]/12 border-[#22D3EE]/25',
    glow: 'group-hover:shadow-[0_20px_50px_-15px_rgba(34,211,238,0.22)]',
    description:
      'Scroll-stopping storytelling and community growth systems that turn passive followers into brand advocates.',
    items: [
      'Instagram Marketing',
      'Facebook Marketing',
      'Social Media Management',
      'Content Strategy',
    ],
  },
  {
    id: 'Meta Ads & Google Ads',
    title: 'Meta Ads & Google Ads',
    icon: Target,
    accent: 'text-[#4563FF] bg-[#4563FF]/15 border-[#4563FF]/30',
    glow: 'group-hover:shadow-[0_20px_50px_-15px_rgba(69,99,255,0.28)]',
    description:
      'Precision-targeted paid media campaigns engineered for lower acquisition costs and predictable pipeline growth.',
    items: [
      'Facebook & Instagram Ads',
      'Google Search Ads',
      'Lead Generation Ads',
      'Campaign Optimization',
    ],
  },
  {
    id: 'Graphic Design & Branding',
    title: 'Graphic Design & Branding',
    icon: Palette,
    accent: 'text-[#A855F7] bg-[#A855F7]/15 border-[#A855F7]/30',
    glow: 'group-hover:shadow-[0_20px_50px_-15px_rgba(168,85,247,0.25)]',
    description:
      'Cohesive visual identities, distinctive typography, and high-impact campaign creatives that command instant trust.',
    items: [
      'Logo Design',
      'Social Media Creatives',
      'Brand Identity',
      'Marketing Posters',
    ],
  },
];

export default function Services({ onSelectService }) {
  const handleRequest = (serviceTitle) => {
    if (onSelectService) {
      onSelectService(serviceTitle);
    }
    const el = document.getElementById('contact');
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 82;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="relative bg-[#0B1020]/60 py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4563FF]/8 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Capabilities"
          title="End-to-End Digital Solutions Built for"
          highlight="Scale."
          description="From bespoke React web applications to high-ROAS paid acquisition, every service is structured to work together seamlessly."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.07 }}
                className={`glass-card group relative flex flex-col justify-between rounded-3xl p-7 ${service.glow}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-13 w-13 items-center justify-center rounded-2xl border ${service.accent} transition-transform duration-300 group-hover:scale-110`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-mono text-xs text-white/30">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/[0.07] pt-5">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm text-white/85"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleRequest(service.title)}
                  className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-[#22D3EE] transition group-hover:text-white cursor-pointer"
                >
                  <span>Discuss {service.title}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
