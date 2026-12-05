import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Calendar, Clock, Sparkles, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import projectFintech from '../assets/project-fintech.jpg';
import projectMarketing from '../assets/project-marketing.jpg';
import projectEcommerce from '../assets/project-ecommerce.jpg';
import projectBranding from '../assets/project-branding.jpg';

const BLOG_POSTS = [
  {
    id: 'conversion-focused-web-architecture',
    title: 'How High-Craft Web Architecture Doubles B2B Demo Conversions',
    category: 'Web Development',
    readTime: '6 min read',
    date: 'Nov 2026',
    image: projectFintech,
    excerpt:
      'Why visual hierarchy, sub-second React loading speeds, and interactive product proof outperform bloated marketing templates.',
    content: [
      'Most corporate websites fail within the first five seconds—not because the product is weak, but because cognitive friction obscures the core value proposition. Modern buyers evaluate trust through speed, clarity, and visual craft.',
      'At Aventiq, we pair Core Web Vitals engineering with deliberate conversion architecture: tight typographic contrast, interactive UI previews right above the fold, and frictionless inquiry flows that guide visitors naturally toward action.',
      'Across 40+ B2B redesigns, streamlining navigation and replacing generic stock imagery with interactive product storytelling delivered an average 140% lift in qualified demo requests within 60 days of launch.',
    ],
  },
  {
    id: 'full-funnel-seo-paid-media',
    title: 'Combining Technical SEO with Meta & Google Ads for Compounding ROI',
    category: 'Digital Marketing',
    readTime: '5 min read',
    date: 'Nov 2026',
    image: projectMarketing,
    excerpt:
      'Stop running paid acquisition and organic search in silos. Here is the unified data framework we use to lower CAC by 35%.',
    content: [
      'When paid search teams and SEO strategists operate separately, brands end up bidding heavily on keywords they could win organically—or sending expensive ad clicks to slow, unoptimized pages.',
      'By aligning keyword intent data from Google Search campaigns directly with high-converting landing hubs and technical schema markup, every ad test feeds long-term organic authority.',
      'The result is a dual-engine pipeline: immediate lead velocity from Meta and Google Ads while organic rankings steadily drive down blended customer acquisition cost.',
    ],
  },
  {
    id: 'luxury-ecommerce-ux-playbook',
    title: 'The 2026 E-Commerce UX Playbook: Speed, Story, and Checkout Trust',
    category: 'E-commerce',
    readTime: '7 min read',
    date: 'Oct 2026',
    image: projectEcommerce,
    excerpt:
      'Key micro-interactions and mobile checkout optimizations that turn casual product browsers into repeat buyers.',
    content: [
      'Over 74% of modern e-commerce discovery happens on mobile devices—yet many storefronts still treat mobile as a compressed afterthought of desktop layouts.',
      'Studio-grade product framing, instant variant switching, sticky add-to-cart feedback, and transparent delivery expectations eliminate hesitation right at the decision point.',
      'Pair these UX fundamentals with automated cart recovery flows and server-side conversion tracking to maximize every visitor you acquire.',
    ],
  },
  {
    id: 'brand-identity-digital-trust',
    title: 'Why Cohesive Brand Identity Commands Higher Pricing Power Online',
    category: 'Branding & Design',
    readTime: '4 min read',
    date: 'Oct 2026',
    image: projectBranding,
    excerpt:
      'Consistent typography, purposeful color systems, and bespoke art direction instantly differentiate market leaders from commodities.',
    content: [
      'Before a prospect reads a single testimonial, they form an instinctive impression of your brand’s caliber from your logo, color discipline, and layout rhythm.',
      'A unified brand identity bridges every touchpoint—from your website hero and social media creatives to investor decks and ad banners—making your business instantly recognizable.',
    ],
  },
];

const BLOG_CATEGORIES = [
  'All Articles',
  'Web Development',
  'Digital Marketing',
  'E-commerce',
  'Branding & Design',
];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Articles');
  const [activePost, setActivePost] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const filteredPosts =
    selectedCategory === 'All Articles'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <main className="relative min-h-screen pt-32 pb-24">
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-50" />
      <div className="pointer-events-none absolute top-20 left-1/3 h-[420px] w-[420px] rounded-full bg-[#4563FF]/15 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#A1A1AA] transition hover:text-[#22D3EE]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Agency Home
        </Link>

        <div className="mt-8 max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider text-[#22D3EE]">
            <Sparkles className="h-3.5 w-3.5" />
            Aventiq Insights
          </div>
          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Strategies on <span className="text-gradient">Design, Code &amp; Growth.</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            Actionable playbooks from our senior web engineers, creative directors, and paid
            acquisition specialists.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          {BLOG_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm cursor-pointer ${
                  active
                    ? 'btn-primary-glow text-white'
                    : 'border border-white/10 bg-white/[0.03] text-[#A1A1AA] hover:border-white/25 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Articles Grid */}
        <div className="mt-12 grid gap-7 md:grid-cols-2">
          {filteredPosts.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              onClick={() => setActivePost(post)}
              className="glass-card group flex cursor-pointer flex-col overflow-hidden rounded-3xl"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-[#101729]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B16] via-transparent to-transparent" />
                <span className="absolute top-4 left-4 rounded-full border border-white/15 bg-[#080B16]/85 px-3 py-1 text-xs font-medium text-[#22D3EE] backdrop-blur-md">
                  {post.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <div className="flex items-center gap-4 text-xs text-[#A1A1AA]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#4563FF]" />
                      {post.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#22D3EE]" />
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-xl font-bold text-white transition-colors group-hover:text-[#22D3EE] sm:text-2xl">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#22D3EE]">
                  Read Full Article
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activePost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePost(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 sm:p-9"
            >
              <button
                type="button"
                onClick={() => setActivePost(null)}
                aria-label="Close article"
                className="absolute top-5 right-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#080B16]/85 text-white transition hover:border-[#22D3EE] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <span className="inline-block rounded-full bg-[#4563FF]/15 px-3 py-1 text-xs font-semibold text-[#22D3EE]">
                {activePost.category}
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                {activePost.title}
              </h2>
              <div className="mt-3 flex items-center gap-4 text-xs text-[#A1A1AA]">
                <span>{activePost.date}</span>
                <span>•</span>
                <span>{activePost.readTime}</span>
              </div>

              <img
                src={activePost.image}
                alt={activePost.title}
                className="mt-6 aspect-[16/9] w-full rounded-2xl border border-white/10 object-cover"
              />

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#A1A1AA]">
                {activePost.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
