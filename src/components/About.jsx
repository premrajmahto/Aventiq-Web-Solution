import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Cpu, HeartHandshake, Lightbulb, Target } from 'lucide-react';
import SectionHeader from './SectionHeader';

const PILLARS = [
  {
    title: 'Creative Thinking',
    desc: 'Distinctive visual storytelling and bespoke brand experiences engineered to stand out in crowded markets.',
    icon: Lightbulb,
    accent: 'from-[#22D3EE]/20 to-[#4563FF]/10 text-[#22D3EE]',
  },
  {
    title: 'Modern Technology',
    desc: 'Lightning-fast React, Next-gen frontends, and clean scalable architectures built for speed and security.',
    icon: Cpu,
    accent: 'from-[#4563FF]/20 to-[#A855F7]/10 text-[#4563FF]',
  },
  {
    title: 'Result-Oriented Strategies',
    desc: 'Every pixel and ad dollar is tied to measurable KPIs—traffic quality, lead velocity, and revenue lift.',
    icon: Target,
    accent: 'from-[#A855F7]/20 to-[#4563FF]/10 text-[#A855F7]',
  },
  {
    title: 'Customer-Focused Solutions',
    desc: 'Transparent sprints, proactive communication, and tailored roadmaps built around your unique business goals.',
    icon: HeartHandshake,
    accent: 'from-[#22D3EE]/20 to-[#A855F7]/10 text-[#22D3EE]',
  },
];

const STATS = [
  { value: 80, suffix: '+', label: 'Projects Completed' },
  { value: 65, suffix: '+', label: 'Happy Clients' },
  { value: 5, suffix: '+', label: 'Years of Experience' },
  { value: 480, suffix: '+', label: 'Campaigns Delivered' },
];

function AnimatedCounter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1400;
    const startTime = performance.now();

    let rafId;
    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * value);
      if (current !== start) {
        start = current;
        setCount(current);
      }
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setCount(value);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
      {count}
      <span className="text-[#22D3EE]">{suffix}</span>
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-5">
            <SectionHeader
              align="left"
              eyebrow="About Aventiq"
              title="Your Growth Partner in the"
              highlight="Digital World."
              description="We bridge world-class web engineering with performance-driven digital marketing. Instead of treating design and customer acquisition as separate silos, our multidisciplinary team crafts cohesive digital ecosystems that attract attention, earn trust, and convert visitors into loyal customers."
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-8 rounded-2xl border border-white/[0.08] bg-[#101729]/70 p-6"
            >
              <p className="text-sm leading-relaxed text-[#A1A1AA]">
                Whether launching an ambitious startup, scaling a high-velocity e-commerce
                storefront, or transforming an established brand&apos;s online funnel, we
                combine aesthetic rigor with full-funnel analytics to turn your website into
                your highest-performing growth asset.
              </p>
            </motion.div>
          </div>

          {/* Right 4 Pillars Grid */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  className="glass-card group rounded-2xl p-6"
                >
                  <div
                    className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${pillar.accent} border border-white/10 transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {pillar.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Animated Statistics Bar */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="glass-panel mt-16 grid grid-cols-2 gap-8 rounded-3xl px-6 py-10 sm:px-10 lg:grid-cols-4"
        >
          {STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center text-center ${
                idx !== STATS.length - 1
                  ? 'lg:border-r lg:border-white/[0.08]'
                  : ''
              }`}
            >
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              <span className="mt-2 text-xs font-medium uppercase tracking-wider text-[#A1A1AA] sm:text-sm">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
