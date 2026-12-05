import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import SectionHeader from './SectionHeader';

const FAQS = [
  {
    q: 'How long does it take to design and build a custom website?',
    a: 'A Starter 5-page business website typically launches in 2 to 3 weeks. Professional multi-page websites take 3 to 5 weeks, while custom web applications or full e-commerce platforms generally run 5 to 8 weeks depending on integrations and content readiness.',
  },
  {
    q: 'Are your websites SEO-friendly and optimized for mobile & speed?',
    a: 'Yes. Every website we engineer follows semantic HTML5 structure, mobile-first responsive layouts, compressed modern assets, schema-ready metadata, and Core Web Vitals optimization targeting 95+ Lighthouse performance scores.',
  },
  {
    q: 'Do you manage both Meta Ads (Instagram/Facebook) and Google Ads?',
    a: 'Absolutely. We handle campaign architecture, audience research, ad creative production, conversion pixel/CAPI setup, A/B testing, and weekly ROAS optimization across Meta Ads and Google Search & Performance Max.',
  },
  {
    q: 'How does pricing work, and can packages be customized?',
    a: 'Our Starter, Professional, and Premium packages cover the most common business milestones with transparent flat rates. If you need a bespoke combination—such as custom React engineering paired with monthly SEO and paid ads—we craft a tailored proposal with milestone-based billing.',
  },
  {
    q: 'When will I start seeing results from SEO and digital marketing?',
    a: 'Paid media campaigns (Meta & Google Ads) begin generating traffic and leads within the first 7–14 days as algorithms calibrate. Technical and on-page SEO typically show measurable ranking and organic traffic momentum within 60 to 90 days, compounding month over month.',
  },
  {
    q: 'Do you provide ongoing maintenance and support after launch?',
    a: 'Yes. Every project includes post-launch handover training, documentation, and a support window. We also offer flexible monthly retainers for continuous feature updates, conversion experiments, SEO expansion, and priority technical support.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Common Questions"
          title="Everything You Need to Know"
          highlight="Before Starting."
          description="Clear answers on timelines, SEO, marketing ROI, pricing flexibility, and post-launch support."
        />

        <div className="mt-14 space-y-4">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? 'glass-panel border-[#4563FF]/50'
                    : 'border-white/[0.08] bg-[#101729]/45 hover:border-white/20'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                >
                  <span className="font-display text-base font-semibold text-white sm:text-lg">
                    {item.q}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 transition-transform duration-300 ${
                      isOpen
                        ? 'rotate-180 border-[#22D3EE]/50 bg-[#22D3EE]/15 text-[#22D3EE]'
                        : 'bg-white/[0.04] text-[#A1A1AA]'
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="border-t border-white/[0.06] px-6 pt-4 pb-6 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
