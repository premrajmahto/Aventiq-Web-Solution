import { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, LineChart, Code2, ShieldCheck, Rocket } from 'lucide-react';
import SectionHeader from './SectionHeader';

const STEPS = [
  {
    number: '01',
    title: 'Discovery & Planning',
    icon: Compass,
    duration: 'Week 1',
    summary:
      'We align on your business goals, target audience, competitive landscape, and technical requirements to establish a rock-solid roadmap.',
    deliverables: ['Stakeholder Workshop', 'Project Scope & KPIs', 'Technical Architecture'],
  },
  {
    number: '02',
    title: 'Strategy & Research',
    icon: LineChart,
    duration: 'Week 1–2',
    summary:
      'Deep keyword intelligence, conversion funnel mapping, and UX wireframing ensure every design and marketing decision is grounded in data.',
    deliverables: ['SEO & Market Audit', 'Information Architecture', 'Growth Funnel Plan'],
  },
  {
    number: '03',
    title: 'Design & Development',
    icon: Code2,
    duration: 'Week 2–5',
    summary:
      'Our designers and engineers craft bespoke UI systems, interactive animations, and clean React/web architecture in parallel sprints.',
    deliverables: ['Visual UI System', 'Responsive Frontend', 'CMS & Integrations'],
  },
  {
    number: '04',
    title: 'Testing & Optimization',
    icon: ShieldCheck,
    duration: 'Week 5–6',
    summary:
      'Rigorous cross-device QA, Core Web Vitals tuning, technical SEO validation, and conversion tracking checks before anything goes live.',
    deliverables: ['Speed & Vitals 95+', 'Cross-Browser QA', 'Analytics & Pixel Setup'],
  },
  {
    number: '05',
    title: 'Launch & Growth',
    icon: Rocket,
    duration: 'Ongoing',
    summary:
      'Zero-downtime deployment followed by active SEO, paid media scaling, and continuous conversion rate optimization.',
    deliverables: ['Seamless Deployment', 'Campaign Activation', 'Monthly Growth Sprints'],
  },
];

export default function Process() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="process" className="relative bg-[#0B1020]/60 py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Working Process"
          title="A Proven 5-Step Blueprint from Concept to"
          highlight="Market Leadership."
          description="Structured sprint execution removes friction, accelerates launch timelines, and ensures measurable outcomes at every milestone."
        />

        {/* Desktop Horizontal Interactive Timeline */}
        <div className="mt-16 hidden lg:block">
          {/* Connector Bar */}
          <div className="relative mx-auto mb-10 flex items-center justify-between px-10">
            <div className="absolute inset-x-14 top-1/2 h-[2px] -translate-y-1/2 bg-white/10" />
            <motion.div
              className="absolute left-14 top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-[#22D3EE] via-[#4563FF] to-[#A855F7]"
              animate={{ width: `${(activeIndex / (STEPS.length - 1)) * 88}%` }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />

            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = idx === activeIndex;
              const isPassed = idx <= activeIndex;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="group relative z-10 flex flex-col items-center cursor-pointer focus:outline-none"
                >
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl border transition-all duration-300 ${
                      isActive
                        ? 'scale-110 border-[#22D3EE] bg-gradient-to-br from-[#4563FF] to-[#A855F7] text-white shadow-[0_0_30px_rgba(69,99,255,0.55)]'
                        : isPassed
                        ? 'border-[#4563FF]/50 bg-[#101729] text-[#22D3EE]'
                        : 'border-white/15 bg-[#080B16] text-[#A1A1AA] group-hover:border-white/35 group-hover:text-white'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span
                    className={`mt-3 font-mono text-xs font-semibold ${
                      isActive ? 'text-[#22D3EE]' : 'text-[#A1A1AA]'
                    }`}
                  >
                    {step.number}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 5 Cards Row */}
          <div className="grid grid-cols-5 gap-4">
            {STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  onClick={() => setActiveIndex(idx)}
                  className={`cursor-pointer rounded-2xl border p-5 transition-all duration-300 ${
                    isActive
                      ? 'glass-panel border-[#4563FF]/60 shadow-[0_20px_50px_-15px_rgba(69,99,255,0.28)]'
                      : 'border-white/[0.07] bg-[#101729]/45 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#22D3EE]">
                      {step.number}
                    </span>
                    <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 text-[11px] text-[#A1A1AA]">
                      {step.duration}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-base font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                    {step.summary}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-white/[0.07] pt-3">
                    {step.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-[11px] text-white/80">
                        <span className="h-1 w-1 rounded-full bg-[#4563FF]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet Vertical Timeline */}
        <div className="relative mt-12 space-y-6 lg:hidden">
          <div className="absolute top-4 bottom-4 left-6 w-[2px] bg-gradient-to-b from-[#22D3EE] via-[#4563FF] to-[#A855F7]/30" />
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="relative flex gap-5 pl-1"
              >
                <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#4563FF]/50 bg-[#101729] text-[#22D3EE] shadow-[0_0_20px_rgba(69,99,255,0.25)]">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="glass-card flex-1 rounded-2xl p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#22D3EE]">
                      {step.number}. {step.duration}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {step.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {step.deliverables.map((d) => (
                      <span
                        key={d}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-white/80"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
