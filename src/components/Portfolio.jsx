import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ExternalLink, Sparkles, X } from 'lucide-react';
import SectionHeader from './SectionHeader';

import projectYatranest from '../assets/project-yatranest.jpg';
import projectAnamika from '../assets/project-anamika.svg';
import projectInteriors from '../assets/project-interiors.svg';
import projectPackaging from '../assets/project-packaging.svg';
import projectFintech from '../assets/project-fintech.jpg';
import projectEcommerce from '../assets/project-ecommerce.jpg';
import projectMarketing from '../assets/project-marketing.jpg';
import projectBranding from '../assets/project-branding.jpg';
import projectSaas from '../assets/project-saas.jpg';
import projectSocial from '../assets/project-social.jpg';

const CATEGORIES = [
  'All Projects',
  'Website Development',
  'E-commerce',
  'Digital Marketing',
  'Branding & Design',
];

const PROJECTS = [
  {
    id: 'yatranest-journeys',
    title: 'YatraNest Journeys',
    category: 'Website Development',
    client: 'YatraNest Journeys',
    liveUrl: 'https://yatranestjourneys.in/',
    image: projectYatranest,
    description:
      'Custom travel and holiday package website engineered for seamless itinerary discovery and high-intent tour inquiries.',
    impact: [
      { label: 'Tour Inquiries', value: '+220%' },
      { label: 'Page Speed', value: '97/100' },
      { label: 'Mobile Bookings', value: '3.1x' },
    ],
    challenge:
      'YatraNest Journeys needed a high-converting travel storefront capable of showcasing curated domestic and heritage packages without overwhelming mobile travelers.',
    solution:
      'We crafted an intuitive destination discovery experience with clean itinerary cards, fast inquiry funnels, and local & regional SEO architecture.',
    deliverables: ['Responsive Travel Website', 'Itinerary Showcase UI', 'Lead Capture & SEO'],
  },
  {
    id: 'anamika-mishra',
    title: 'Anamika Mishra',
    category: 'Branding & Design',
    client: 'Anamika Mishra',
    liveUrl: 'https://anamikamishra.in/',
    image: projectAnamika,
    description:
      'Personal brand, author showcase, and editorial digital presence for an acclaimed writer, travel blogger, and keynote speaker.',
    impact: [
      { label: 'Reader Engagement', value: '+185%' },
      { label: 'Speaking Leads', value: '2.9x' },
      { label: 'Core Web Vitals', value: '98/100' },
    ],
    challenge:
      'Consolidating published books, long-form travel journals, and speaking/coaching inquiries into a cohesive, memorable personal brand hub.',
    solution:
      'We built an editorial-first digital layout highlighting featured publications, storytelling milestones, and streamlined media/booking contact flows.',
    deliverables: ['Personal Brand Identity', 'Editorial Web Design', 'Content & Book Showcase'],
  },
  {
    id: 'home-renovation-interiors',
    title: 'Home Renovation Interiors',
    category: 'Website Development',
    client: 'Home Renovation Interiors',
    liveUrl: 'https://homerenovationinteriors.in/',
    image: projectInteriors,
    description:
      'Modern architectural remodeling and turnkey interior design website showcasing residential transformations and modular spaces.',
    impact: [
      { label: 'Consultation Leads', value: '+190%' },
      { label: 'Local SEO Rank', value: 'Top 3' },
      { label: 'Bounce Rate', value: '-36%' },
    ],
    challenge:
      'Homeowners evaluating turnkey renovation partners needed immediate visual proof of craftsmanship and an effortless way to book site consultations.',
    solution:
      'We designed a high-trust visual gallery paired with service breakdowns for modular kitchens, 3D visualization, and fast consultation forms.',
    deliverables: ['Business Website', 'Project Gallery UX', 'Local SEO & Lead Funnel'],
  },
  {
    id: 'secure-packaging',
    title: 'Secure Packaging',
    category: 'Website Development',
    client: 'Secure Packaging',
    liveUrl: 'https://securepackaging.in/',
    image: projectPackaging,
    description:
      'B2B industrial packaging website built to showcase export-grade wooden crates, pallets, and custom protective packing solutions.',
    impact: [
      { label: 'B2B RFQ Inquiries', value: '+210%' },
      { label: 'Search Visibility', value: '+165%' },
      { label: 'Load Speed', value: '0.8s' },
    ],
    challenge:
      'Industrial procurement teams required clear product specifications, compliance details, and rapid bulk-quote workflows across desktop and mobile.',
    solution:
      'We engineered a structured B2B product catalog with specification highlights, industrial trust signals, and frictionless RFQ submission.',
    deliverables: ['B2B Product Catalog', 'Technical SEO', 'Bulk Quote Funnel'],
  },
  {
    id: 'kinetix-fintech',
    title: 'Kinetix Treasury Platform',
    category: 'Website Development',
    client: 'Kinetix Financial',
    image: projectFintech,
    description:
      'Custom React web application and real-time analytics experience for an enterprise B2B treasury platform.',
    impact: [
      { label: 'Conversion Lift', value: '+168%' },
      { label: 'Lighthouse Score', value: '99/100' },
      { label: 'Demo Bookings', value: '3.4x' },
    ],
    challenge:
      'Kinetix needed a high-trust digital flagship capable of explaining complex liquidity workflows while accelerating enterprise demo requests.',
    solution:
      'We designed a dark architectural UI system with interactive product sandboxes, sub-second page transitions, and technical SEO landing hubs.',
    deliverables: ['Custom React Web App', 'Interactive Dashboard UI', 'Technical SEO Architecture'],
  },
  {
    id: 'sonora-audio',
    title: 'Sonora Acoustics Storefront',
    category: 'E-commerce',
    client: 'Sonora Labs',
    image: projectEcommerce,
    description:
      'Luxury headless e-commerce experience engineered for high-ticket audio hardware and seamless mobile checkout.',
    impact: [
      { label: 'Revenue Growth', value: '+240%' },
      { label: 'Checkout Speed', value: '0.9s' },
      { label: 'Cart Recovery', value: '+44%' },
    ],
    challenge:
      'Their legacy store suffered from slow mobile load times and a fragmented product discovery flow that hurt average order value.',
    solution:
      'We re-architected the storefront with rich visual storytelling, streamlined 1-page checkout, and dynamic bundle upsells.',
    deliverables: ['Headless E-commerce', 'Custom Product Configurator', 'CRO Optimization'],
  },
  {
    id: 'verve-growth',
    title: 'Verve Cloud Paid & SEO Engine',
    category: 'Digital Marketing',
    client: 'Verve Cloud Systems',
    image: projectMarketing,
    description:
      'Full-funnel Google Search, Meta Ads, and organic SEO campaign scaling qualified B2B pipeline across North America.',
    impact: [
      { label: 'Blended ROAS', value: '4.6x' },
      { label: 'Organic Traffic', value: '+315%' },
      { label: 'CAC Reduction', value: '-38%' },
    ],
    challenge:
      'Rising paid acquisition costs and stagnant search rankings were limiting Verve Cloud’s quarterly enterprise pipeline.',
    solution:
      'We rebuilt keyword clusters, launched high-intent Google Search funnels paired with retargeting creatives, and optimized landing page relevance.',
    deliverables: ['Google & Meta Ads', 'Technical & Content SEO', 'Attribution Dashboard'],
  },
  {
    id: 'obsidian-atelier',
    title: 'Monarch Atelier Identity System',
    category: 'Branding & Design',
    client: 'Monarch Architectural Group',
    image: projectBranding,
    description:
      'Complete brand identity, bespoke monogram, packaging guidelines, and digital design language for a luxury studio.',
    impact: [
      { label: 'Brand Recall', value: '+92%' },
      { label: 'Inbound Inquiries', value: '2.8x' },
      { label: 'Design System', value: '48 Tokens' },
    ],
    challenge:
      'Monarch had outgrown its early startup visual identity and needed a cohesive luxury system across print and digital touchpoints.',
    solution:
      'We crafted an unmistakable geometric emblem, refined typographic hierarchy, tactile print specs, and modular web guidelines.',
    deliverables: ['Logo & Monogram', 'Brand Guidelines', 'Stationery & Campaign Kit'],
  },
  {
    id: 'nexus-workflow',
    title: 'Nexus AI Operations Hub',
    category: 'Website Development',
    client: 'Nexus Automation',
    image: projectSaas,
    description:
      'High-converting SaaS marketing site and interactive product tour built to turn organic visitors into trial signups.',
    impact: [
      { label: 'Trial Signups', value: '+195%' },
      { label: 'Bounce Rate', value: '-41%' },
      { label: 'Page Speed', value: '98/100' },
    ],
    challenge:
      'Prospective buyers struggled to visualize how Nexus’s workflow automation integrated with their existing enterprise stack.',
    solution:
      'We created interactive UI walkthrough modules, crisp micro-animations, and role-specific landing pages.',
    deliverables: ['React & Framer Motion', 'Interactive Product Tour', 'On-Page SEO'],
  },
  {
    id: 'lumina-botanicals',
    title: 'Lumina Skincare Social & Ads',
    category: 'Digital Marketing',
    client: 'Lumina Botanicals',
    image: projectSocial,
    description:
      'Viral Instagram marketing, UGC creative production, and Meta Ads scaling for a direct-to-consumer skincare launch.',
    impact: [
      { label: 'Meta Ads ROAS', value: '5.1x' },
      { label: 'Social Reach', value: '2.4M+' },
      { label: 'New Customers', value: '14,800' },
    ],
    challenge:
      'Launching a new D2C skincare line in a saturated feed required scroll-stopping creative differentiation and sharp audience testing.',
    solution:
      'We combined editorial product visuals, dynamic Reels storytelling, and structured Meta prospecting + retargeting funnels.',
    deliverables: ['Instagram & Facebook Ads', 'Social Media Creatives', 'Content Calendar'],
  },
];

export default function Portfolio({ onProjectInquiry }) {
  const [activeCategory, setActiveCategory] = useState('All Projects');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === 'All Projects'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const handleStartSimilar = (project) => {
    setSelectedProject(null);
    if (onProjectInquiry) {
      const categoryToService = {
        'Website Development': 'Website Development',
        'E-commerce': 'Website Development',
        'Digital Marketing': 'Digital Marketing',
        'Branding & Design': 'Graphic Design & Branding',
      };
      onProjectInquiry(categoryToService[project.category] || 'Website Development');
    }
    const el = document.getElementById('contact');
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 82;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="portfolio" className="relative py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Selected Work"
          title="Crafted Digital Flagships &"
          highlight="Growth Stories."
          description="Explore how we blend elevated aesthetics, modern code, and performance marketing to deliver standout business outcomes."
        />

        {/* Category Filters */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2.5">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-full px-5 py-2.5 text-xs font-semibold transition sm:text-sm cursor-pointer ${
                  active
                    ? 'text-white'
                    : 'border border-white/10 bg-white/[0.03] text-[#A1A1AA] hover:border-white/25 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="portfolio-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="btn-primary-glow absolute inset-0 -z-10 rounded-full"
                  />
                )}
                {category}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <motion.div layout className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35 }}
                className="glass-card group flex flex-col overflow-hidden rounded-3xl"
              >
                {/* Project Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#101729]">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B16] via-[#080B16]/20 to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full border border-white/15 bg-[#080B16]/80 px-3 py-1 text-[11px] font-medium text-[#22D3EE] backdrop-blur-md">
                    {project.category}
                  </span>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-[#22D3EE]">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4">
                    <span className="font-mono text-xs text-white/60">
                      {project.impact[0].label}:{' '}
                      <strong className="text-[#22D3EE]">{project.impact[0].value}</strong>
                    </span>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white transition hover:border-[#4563FF] hover:bg-[#4563FF] cursor-pointer"
                    >
                      View Project
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#080B16]/85 text-white transition hover:border-[#22D3EE] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="overflow-hidden rounded-2xl border border-white/10">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#4563FF]/15 px-3 py-1 text-xs font-semibold text-[#22D3EE]">
                    <Sparkles className="h-3.5 w-3.5" />
                    {selectedProject.category}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm text-[#A1A1AA]">Client: {selectedProject.client}</p>
                </div>
              </div>

              {/* Impact Metrics */}
              <div className="mt-6 grid grid-cols-3 gap-4 rounded-2xl border border-white/[0.08] bg-[#080B16]/75 p-4 text-center">
                {selectedProject.impact.map((m) => (
                  <div key={m.label}>
                    <p className="font-display text-xl font-bold text-[#22D3EE] sm:text-2xl">
                      {m.value}
                    </p>
                    <p className="mt-1 text-xs text-[#A1A1AA]">{m.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
                    The Challenge
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {selectedProject.challenge}
                  </p>
                </div>
                <div>
                  <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
                    Our Solution
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-white/[0.08] pt-5">
                <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                  Key Deliverables
                </h4>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {selectedProject.deliverables.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs text-white"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#22D3EE]" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-[#A1A1AA] transition hover:text-white cursor-pointer"
                >
                  Close
                </button>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-5 py-2.5 text-sm font-semibold text-[#22D3EE] transition hover:bg-[#22D3EE]/20"
                  >
                    Visit Live Site
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => handleStartSimilar(selectedProject)}
                  className="btn-primary-glow inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white cursor-pointer"
                >
                  Start a Similar Project
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
