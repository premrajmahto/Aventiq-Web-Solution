import { motion } from 'framer-motion';
import {
  BadgeDollarSign,
  Clock3,
  Cpu,
  Headphones,
  MessagesSquare,
  Search,
  Sparkles,
} from 'lucide-react';
import SectionHeader from './SectionHeader';

const REASONS = [
  {
    title: 'Creative & Unique Designs',
    desc: 'Zero cookie-cutter templates. Every interface and brand asset is custom-crafted to elevate your market positioning.',
    icon: Sparkles,
    span: 'lg:col-span-2',
  },
  {
    title: 'Affordable Solutions',
    desc: 'Transparent, milestone-friendly packages engineered to deliver agency-grade impact without enterprise bloat.',
    icon: BadgeDollarSign,
    span: 'lg:col-span-1',
  },
  {
    title: 'Modern Technologies',
    desc: 'Built on React, Vite, Tailwind CSS, and modern edge infrastructure for instant load speeds and effortless maintenance.',
    icon: Cpu,
    span: 'lg:col-span-1',
  },
  {
    title: 'SEO-Friendly Websites',
    desc: 'Semantic HTML5, structured metadata, clean URL hierarchies, and Core Web Vitals optimization baked in from day one.',
    icon: Search,
    span: 'lg:col-span-1',
  },
  {
    title: 'Transparent Communication',
    desc: 'Weekly progress walkthroughs, shared roadmaps, and direct Slack/WhatsApp access with zero guesswork.',
    icon: MessagesSquare,
    span: 'lg:col-span-1',
  },
  {
    title: 'On-Time Delivery',
    desc: 'Disciplined sprint planning and proactive QA ensure your website or campaign launches right on schedule.',
    icon: Clock3,
    span: 'lg:col-span-1',
  },
  {
    title: 'Dedicated Support',
    desc: 'Ongoing post-launch optimization, analytics monitoring, and priority technical assistance as your business scales.',
    icon: Headphones,
    span: 'lg:col-span-2',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="relative py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="The Aventiq Advantage"
          title="Why Ambitious Brands"
          highlight="Choose Us."
          description="We combine boutique creative direction with disciplined engineering and relentless performance accountability."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className={`glass-card group relative overflow-hidden rounded-3xl p-7 ${item.span}`}
              >
                <div className="pointer-events-none absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-[#4563FF]/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100 opacity-0" />

                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-[#4563FF]/20 to-[#22D3EE]/10 text-[#22D3EE] transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
